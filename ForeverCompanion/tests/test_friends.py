import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError

from friends import FriendTracker, parse_profile


def armory_page(level=16, rank=53):
    character = {
        'region': 'us', 'slug': 'sample-hunter', 'name': 'Sample', 'surname': 'Hunter',
        'level': level, 'race': {'name': 'Human'}, 'class': {'name': 'Hunter'},
        'lastUpdatedTimestamp': {'epoch': 2000000},
        'professions': {'primaries': [{'name': 'Tailoring', 'tiers': [
            {'name': 'Tailoring', 'skillPoints': rank, 'maxSkillPoints': 75}]}]},
    }
    return ('<script type="text/javascript" id="character-profile-mount-initial-state">'
            'var characterProfileInitialState = ' + json.dumps({'character': character}) + ';</script>')


class FriendTests(unittest.TestCase):
    def test_profile_identity_and_progress(self):
        page = armory_page()
        for region, slug in [('eu', 'sample-hunter'), ('us', 'someone-else')]:
            with self.assertRaises(ValueError):
                parse_profile(page, region, slug)
        profile = parse_profile(page, 'us', 'sample-hunter')
        self.assertEqual((profile['level'], profile['skills'], profile['updated']),
                         (16, {'Tailoring': [53, 75]}, 2000))
        with self.assertRaises(ValueError):
            parse_profile('<html>Unavailable</html>', 'us', 'sample-hunter')

    def test_history_refresh_failure_and_refollow(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / 'friends.sqlite3'
            tracker = FriendTracker(path)
            tracker.follow(' Sample   Hunter ', 'Friend', 'us')
            tracker.follow('sample-hunter', 'Friend', 'us')
            self.assertEqual(len(tracker.roster()), 1)
            with patch('friends.fetch_profile') as fetch, patch('friends.time.time') as now:
                now.return_value = 4000
                fetch.return_value = parse_profile(armory_page(), 'us', 'sample-hunter')
                tracker.refresh_due()
                tracker.refresh_due()
                fetch.assert_called_once_with('us', 'sample-hunter')
                now.return_value += 3600
                tracker.refresh_due()
                self.assertEqual(len(tracker.roster()[0]['history']), 1)
                now.return_value += 3600
                fetch.return_value = parse_profile(armory_page(17, 56), 'us', 'sample-hunter')
                tracker.refresh_due()
                now.return_value += 3600
                fetch.side_effect = HTTPError('https://example.test', 404, 'Not found', {}, None)
                tracker.refresh_due()
                friend = FriendTracker(path).roster()[0]
                self.assertEqual(friend['profile']['level'], 17)
                self.assertIn('not found', friend['error'])
                self.assertEqual(len(friend['history']), 2)
                self.assertIn('Level 16 → 17', friend['history'][0]['changes'])
                self.assertIn('Tailoring 53/75 → 56/75', friend['history'][0]['changes'])
                tracker.unfollow(friend['id'])
                self.assertEqual(tracker.roster(), [])
                tracker.follow('Sample Hunter', 'Nickname', 'us')
                self.assertEqual(tracker.roster()[0]['history'], friend['history'])

    def test_invalid_friend_details(self):
        with tempfile.TemporaryDirectory() as folder:
            tracker = FriendTracker(Path(folder) / 'friends.sqlite3')
            for name, nickname, region in [('Sample', '', 'us'), ('One Two', '', 'invalid'),
                                            ('One Two', 'x'*65, 'us'), (None, '', 'us')]:
                with self.assertRaises(ValueError):
                    tracker.follow(name, nickname, region)
            self.assertEqual(tracker.roster(), [])
