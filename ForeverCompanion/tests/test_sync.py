import tempfile, unittest
from pathlib import Path
from unittest.mock import patch
from sync import normalize_market,normalize_recipes,lua,parse_export,snapshots,install,enrich_snapshot,recipe_catalog,saved_recipes,get_root,serve,KEY
class SyncTests(unittest.TestCase):
    def test_missing_game_is_optional_only_for_dashboard(self):
        with patch.object(Path, 'is_dir', return_value=False):
            self.assertIsNone(get_root(None, required=False))
            with self.assertRaises(SystemExit):
                get_root(None)
            with self.assertRaises(SystemExit):
                get_root('invalid-game-path', required=False)

    def test_addon_free_startup_runs_only_the_friend_worker(self):
        with tempfile.TemporaryDirectory() as folder:
            data = Path(folder)
            game = data / '_forever_'
            game.mkdir()
            for root in (None, game):
                with self.subTest(root=root), patch('sync.DATA_DIR', data), \
                     patch('sync.ThreadingHTTPServer'), patch('sync.threading.Thread') as thread, \
                     patch('sync.webbrowser.open') as browser:
                    serve(root, 8765)
                    thread.assert_called_once()
                    thread.return_value.start.assert_called_once_with()
                    self.assertEqual(thread.call_args.kwargs['target'].__name__, 'update_friends')
                    browser.assert_called_once_with('http://127.0.0.1:8765/#friends')
                    self.assertTrue((data / 'friends.sqlite3').is_file())
                    self.assertEqual(list(game.iterdir()), [])

    def test_market_order_and_null(self):
        d={'house':{'key':KEY},'t':1795990000000,'f':['vol24','ask','extra'],'items':[{'id':100,'name':'Herb','q':'COMMON','o':[None,65,'ignored']}]}
        m=normalize_market(d); self.assertEqual(m['items'][100]['ask'],65); self.assertNotIn('vol',m['items'][100]);self.assertEqual(m['timestamp'],1795990000)
        d['house']['key']='wrong';self.assertRaises(ValueError,normalize_market,d)
    def test_recipe_data(self):
        v,i=normalize_recipes({'vendor':{'300':4,'bad':1},'items':{'300':{'name':'Vial','sell':1}}});self.assertEqual(v,{300:4});self.assertEqual(i[300]['name'],'Vial')
    def test_lua_escaping(self):
        s=lua('x"; os.execute("bad")\\\n☃');self.assertIn('\\034',s);self.assertIn('\\092',s);self.assertIn('\\010',s);self.assertIn('\\226',s)
    def test_snapshot_no_execution(self):
        s='FCExport = "meta|100|A%20B|R|14|200|90|Westfall|us-2-111|2000;bag|1|Herb|2|AUCTION|20|38|1|"\nother = os.execute("bad")';x=parse_export(s);self.assertEqual(x['meta']['character'],'A B');self.assertEqual(x['bag'][0]['net'],38);self.assertIsNone(x['bag'][0]['volume'])
        self.assertRaises(ValueError,parse_export,'FCExport = os.execute("bad")')
    def test_install_and_per_character_snapshot(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'_forever_';p.mkdir();install(p);a=p/'Interface/AddOns/ForeverCompanion/Market.lua';a.write_text('custom');install(p);self.assertEqual(a.read_text(),'custom')
            f=p/'WTF/Account/ACCOUNT/Realm/Character/SavedVariables/ForeverCompanion.lua';f.parent.mkdir(parents=True);f.write_text('FCExport = "meta|100|A|R|14|200|90|Westfall|us-2-111|2000"');self.assertEqual(snapshots(p)[0]['meta']['character'],'A')
    def test_mock_client_export(self):
        p=Path('tests/mock_export.tmp')
        if not p.exists(): self.skipTest('Run lua_harness.py first')
        x=parse_export(p.read_text());self.assertEqual(x['meta']['character'],'TestDruid');self.assertEqual(x['skill'][0]['cap'],75);self.assertEqual(x['gear'][0]['id'],600)
    def test_recipe_and_weapon_enrichment_is_safe_and_uses_spell_id(self):
        export='FCExport = "meta|100|A|R|14|200|90|Westfall|us-2-111|2000;profit|Sulfuric%20Acid||10|10|1|2|1249633|AH|1;material|1249633|249391|Sulfur%20Powder|2;weapon|600|12.5|9.25;gear|600|Sword|100|10||MAINHAND"'
        state='FCState = { ["recipes"] = { [1249633] = { ["output"] = 249410, ["mats"] = { { ["id"] = 249391, ["qty"] = 2 } } } } }'
        catalog={'recipes':[{'id':54456,'name':'Sulfuric Acid','prof':'Alchemy','item':249410,'r':[[999,4]]},{'id':88,'name':'Sulfuric Acid','prof':'Cooking','item':77,'r':[[66,1]]}],'items':{249391:{'name':'Wrong fallback'}}}
        x=enrich_snapshot(parse_export(export),saved_recipes(state),catalog)
        self.assertEqual(x['profit'][0]['materials'],[{'id':249391,'name':'Sulfur Powder','quantity':2}])
        self.assertEqual(x['profit'][0]['profession'],'Alchemy')
        self.assertEqual(x['gear'][0]['dps'],12.5);self.assertEqual(x['gear'][0]['equipped_dps'],9.25)
    def test_old_or_malformed_optional_rows_do_not_break_snapshot(self):
        export='FCExport = "meta|100|A|R|14|200|90|Westfall|us-2-111|2000;profit|Unique||10|10|1|2|7|AH|1;weapon|600|nan|0;material|truncated;gear|600|Sword|100|10||MAINHAND"'
        catalog={'recipes':[{'name':'Unique','prof':'Alchemy','r':[[55,3]]}],'items':{55:{'name':'Ore'}}}
        x=enrich_snapshot(parse_export(export),{},catalog)
        self.assertEqual(x['profit'][0]['materials'],[{'id':55,'name':'Ore','quantity':3}])
        self.assertNotIn('dps',x['gear'][0]);self.assertNotIn('equipped_dps',x['gear'][0])
    def test_malformed_saved_recipe_is_not_partially_returned(self):
        export='FCExport = "meta|100|A|R|14|200|90|Westfall|us-2-111|2000;profit|Exact||10|10|1|2|9|AH|1"'
        recipes={9:{'mats':[{'id':3,'qty':2},{'id':'bad','qty':1}]}}
        x=enrich_snapshot(parse_export(export),recipes,{'recipes':[],'items':{}})
        self.assertNotIn('materials',x['profit'][0])
    def test_weaponscan_validation_keeps_unmeasured_dps(self):
        export='FCExport = "meta|100|A|R|14|200|90|Westfall|us-2-111|2000;weaponscan|Worn%20Sword||10|7;weaponscan|||5|0;weaponscan|Zero|0|1|0;weaponscan|Bad|3|2|3;weaponscan|Also%20bad|-1|1|1"'
        x=enrich_snapshot(parse_export(export),{}, {'recipes':[],'items':{}})
        self.assertEqual(x['weaponscan'],[
            {'equipped_name':'Worn Sword','equipped_dps':None,'eligible_count':10,'measured_count':7},
            {'equipped_name':'','equipped_dps':None,'eligible_count':5,'measured_count':0},
            {'equipped_name':'Zero','equipped_dps':None,'eligible_count':1,'measured_count':0},
            {'equipped_name':'Also bad','equipped_dps':None,'eligible_count':1,'measured_count':1},
        ])
        self.assertEqual(enrich_snapshot(parse_export('FCExport = "meta|1|A|R|1|1|1|Z|us-2-111|1"'),{}, {'recipes':[],'items':{}})['weaponscan'],[])
    def test_bad_cached_metadata_is_ignored(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'recipes.json';p.write_text('{"recipes":{},"items":[]}')
            self.assertEqual(recipe_catalog(p),{'recipes':[],'items':{}})
    def test_snapshots_reads_saved_recipe_without_lua_execution(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)/'_forever_'; f=root/'WTF/Account/A/R/C/SavedVariables/ForeverCompanion.lua';f.parent.mkdir(parents=True)
            f.write_text('FCState = { ["recipes"] = { [1249633] = { ["mats"] = { { ["id"] = 249391, ["qty"] = 2 } } } } }\nFCExport = "meta|100|Rathos|R|14|200|90|Westfall|us-2-111|2000;profit|Sulfuric%20Acid||10|10|1|2|1249633|AH|1"')
            with patch('sync.recipe_catalog',return_value={'recipes':[],'items':{249391:{'name':'Sulfur Powder'}}}):
                self.assertEqual(snapshots(root)[0]['profit'][0]['materials'],[{'id':249391,'name':'Sulfur Powder','quantity':2}])
if __name__=='__main__': unittest.main()
