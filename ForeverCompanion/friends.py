"""Follow public WoW Forever Armory profiles and keep observed progress locally."""
import json
import re
import sqlite3
import time
import unicodedata
from contextlib import contextmanager
from http.client import HTTPException
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen


REGIONS = ('us', 'eu', 'kr', 'tw')
HOUR = 3600
ARMORY = 'https://worldofwarcraft.blizzard.com/en-us/forever'
PROFILE_STATE = re.compile(
    r'<script\b[^>]*\bid=["\']character-profile-mount-initial-state["\'][^>]*>'
    r'\s*var\s+characterProfileInitialState\s*=\s*', re.I)


def armory_url(region, slug):
    return f'{ARMORY}/{region}/armory/character/{quote(slug, safe="")}/'


def parse_profile(page, region, slug):
    match = PROFILE_STATE.search(page)
    if not match:
        raise ValueError('Armory profile data is unavailable.')
    state, _ = json.JSONDecoder().raw_decode(page, match.end())
    character = state['character']
    if character.get('slug') != slug or character.get('region') != region:
        raise ValueError('The Armory returned a different character.')
    level = character.get('level')
    if type(level) is not int or level < 1:
        raise ValueError('The Armory did not return a character level.')
    skills = {}
    professions = character.get('professions') or {}
    for group in ('primaries', 'secondaries'):
        for profession in professions.get(group, []):
            for tier in profession.get('tiers', []):
                rank, cap = tier.get('skillPoints'), tier.get('maxSkillPoints')
                name = tier.get('name') or profession.get('name')
                if name and type(rank) is int and type(cap) is int and 0 <= rank <= cap:
                    skills[name] = [rank, cap]
    stamp = (character.get('lastUpdatedTimestamp') or {}).get('epoch')
    return {
        'name': ' '.join([character['name'], character['surname']]),
        'level': level, 'race': (character.get('race') or {}).get('name'),
        'class': (character.get('class') or {}).get('name'), 'skills': skills,
        'updated': stamp // 1000 if type(stamp) is int and stamp > 0 else None,
    }


def fetch_profile(region, slug):
    request = Request(armory_url(region, slug), headers={
        'User-Agent': 'ForeverCompanion/0.1 (local character tracker)', 'Accept': 'text/html'})
    with urlopen(request, timeout=20) as response:
        page = response.read(4 * 1024 * 1024).decode('utf-8')
    return parse_profile(page, region, slug)


def progress_changes(previous, profile):
    if previous is None:
        return [f"First observed at level {profile['level']}"]
    changes = []
    if previous['level'] != profile['level']:
        changes.append(f"Level {previous['level']} → {profile['level']}")
    for name, (rank, cap) in profile['skills'].items():
        before = previous['skills'].get(name)
        if before is None:
            changes.append(f'{name} first seen at {rank}/{cap}')
        elif before != [rank, cap]:
            changes.append(f'{name} {before[0]}/{before[1]} → {rank}/{cap}')
    return changes


class FriendTracker:
    def __init__(self, path):
        self.path = path
        with self.connect() as db:
            db.executescript('''
                CREATE TABLE IF NOT EXISTS friends (
                    id INTEGER PRIMARY KEY, region TEXT NOT NULL, slug TEXT NOT NULL,
                    name TEXT NOT NULL, nickname TEXT NOT NULL, active INTEGER DEFAULT 1,
                    checked INTEGER DEFAULT 0, error TEXT, profile TEXT, UNIQUE(region, slug));
                CREATE TABLE IF NOT EXISTS history (
                    id INTEGER PRIMARY KEY, friend INTEGER NOT NULL, observed INTEGER NOT NULL,
                    changes TEXT NOT NULL);
                CREATE INDEX IF NOT EXISTS history_by_friend ON history(friend, id);
            ''')

    @contextmanager
    def connect(self):
        db = sqlite3.connect(self.path)
        db.row_factory = sqlite3.Row
        try:
            with db:
                yield db
        finally:
            db.close()

    def follow(self, name, nickname, region):
        if not isinstance(name, str) or not isinstance(nickname, str) or region not in REGIONS:
            raise ValueError('Enter a character name and choose a region.')
        parts = unicodedata.normalize('NFC', name).strip().replace('-', ' ').split()
        if len(parts) != 2 or any(not part.isalpha() or len(part) > 24 for part in parts):
            raise ValueError('Enter the character’s first name and surname.')
        if len(nickname.strip()) > 64:
            raise ValueError('Use a nickname of 64 characters or fewer.')
        slug = '-'.join(parts).lower()
        with self.connect() as db:
            db.execute('''INSERT INTO friends(region,slug,name,nickname) VALUES(?,?,?,?)
                ON CONFLICT(region,slug) DO UPDATE SET active=1, nickname=excluded.nickname,
                checked=CASE WHEN friends.active=0 THEN 0 ELSE friends.checked END''',
                (region, slug, ' '.join(parts), nickname.strip()))

    def unfollow(self, friend_id):
        with self.connect() as db:
            db.execute('UPDATE friends SET active=0 WHERE id=?', (friend_id,))

    def roster(self):
        with self.connect() as db:
            rows = db.execute('SELECT * FROM friends WHERE active=1 ORDER BY name COLLATE NOCASE,region')
            friends = []
            for row in rows:
                history = db.execute('''SELECT observed,changes FROM history WHERE friend=?
                    ORDER BY id DESC LIMIT 12''', (row['id'],))
                friends.append({
                    **{k: row[k] for k in ('id','region','name','nickname','checked','error')},
                    'url': armory_url(row['region'], row['slug']),
                    'profile': json.loads(row['profile']) if row['profile'] else None,
                    'history': [dict(entry) for entry in history],
                })
            return friends

    def refresh_due(self):
        with self.connect() as db:
            due = db.execute('SELECT id,region,slug FROM friends WHERE active=1 AND checked<=?',
                             (int(time.time()) - HOUR,)).fetchall()
        for friend in due:
            error = None
            try:
                profile = fetch_profile(friend['region'], friend['slug'])
            except HTTPError as exc:
                error = ('Profile not found. Check the spelling and region.'
                         if exc.code == 404 else f'Armory request failed (HTTP {exc.code}).')
            except (OSError, HTTPException, ValueError, KeyError, TypeError, AttributeError):
                error = 'The Armory profile could not be read.'
            checked = int(time.time())
            with self.connect() as db:
                db.execute('UPDATE friends SET checked=?, error=? WHERE id=? AND active=1',
                           (checked, error, friend['id']))
                if error:
                    continue
                row = db.execute('SELECT profile FROM friends WHERE id=? AND active=1',
                                 (friend['id'],)).fetchone()
                if row is None:
                    continue
                previous = json.loads(row['profile']) if row['profile'] else None
                if previous and previous['updated'] and profile['updated'] and profile['updated'] < previous['updated']:
                    continue
                changes = progress_changes(previous, profile)
                db.execute('UPDATE friends SET profile=? WHERE id=?', (json.dumps(profile), friend['id']))
                if changes:
                    db.execute('INSERT INTO history(friend,observed,changes) VALUES(?,?,?)',
                               (friend['id'], checked, ' · '.join(changes)))
