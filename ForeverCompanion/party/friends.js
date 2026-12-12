'use strict';
const friendsPage = (() => {
const guideBase = 'https://kruppenb.github.io/wow-tank-atlas/#';
const classes = new Set(['druid','hunter','mage','paladin','priest','rogue','shaman','warlock','warrior']);
const preferenceKey = 'forever-companion.party.v1';
let roster = [];
let lastRoster = '';
let friendRequest = 0;
let preferences = {};
try {
  const saved = JSON.parse(localStorage.getItem(preferenceKey));
  if (saved && typeof saved === 'object') preferences = saved;
} catch {}
let excluded = new Set(Array.isArray(preferences.excluded) ? preferences.excluded : []);
let draftExcluded;

function element(tag, className, value) {
  const node = text(tag, value ?? '');
  if (className) node.className = className;
  return node;
}
function externalLink(label, url, style) {
  const link = element('a', style, label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noreferrer';
  return link;
}
function memberClass(friend) {
  const name = friend.profile?.class?.toLowerCase();
  return classes.has(name) ? name : 'unknown';
}
function knownLevel(value) {
  return Number.isInteger(value) && value > 0;
}
function professionList(skills) {
  const list = element('dl', 'profession-list');
  for (const [skill, [rank, cap]] of skills) {
    const entry = element('div', 'profession');
    entry.append(element('dt', '', skill), element('dd', '', rank + '/' + cap));
    list.append(entry);
  }
  return list;
}
function friendCard(friend, expanded) {
  const profile = friend.profile;
  const name = profile?.name || friend.name;
  const className = memberClass(friend);
  const card = element('article', 'friend-card');
  card.dataset.class = className;
  card.dataset.friend = friend.id;
  const head = element('div', 'character-emblem');
  if (className !== 'unknown') {
    const icon = element('img', 'class-icon');
    icon.src = '/party/classes/' + className + '.jpg';
    icon.width = icon.height = 38;
    icon.alt = '';
    head.append(icon);
  } else {
    head.append(element('span', 'class-initial', name.slice(0,1)));
  }
  const level = element('div', 'level-seal');
  level.append(element('span', '', 'Level'), element('strong', '', profile?.level ?? '—'));
  const identity = [friend.nickname, friend.region.toUpperCase()].filter(Boolean).join(' · ');
  const character = element('div', 'character-name');
  character.append(element('h4', '', name), element('p', 'character-identity', identity));
  head.append(character, level);
  card.append(head);
  const skills = Object.entries(profile?.skills || {});
  if (profile) card.append(element('p', 'character-class', [profile.race, profile.class].filter(Boolean).join(' ')));
  if (skills.length) card.append(professionList(skills.slice(0, 2)));
  else if (profile) card.append(element('p', 'profession-empty', 'No professions reported.'));
  else if (!friend.error) card.append(element('p', 'profession-empty', 'Waiting for Armory levels.'));
  if (friend.error) {
    card.append(element('p', 'friend-warning', profile ? 'Saved profile · Check failed' : 'Armory check failed'));
  }
  const details = element('details', 'character-history');
  details.dataset.friend = friend.id;
  details.open = expanded.has(String(friend.id));
  details.append(text('summary','Skills & history'));
  if (skills.length) {
    details.append(element('h5', '', 'All professions'), professionList(skills));
  }
  details.append(element('h5', '', 'Progress history'));
  const list = element('ol', 'history-list');
  for (const entry of friend.history) {
    const item = element('li');
    const time = text('time', age(entry.observed));
    time.dateTime = new Date(entry.observed * 1000).toISOString();
    item.append(time, text('span', entry.changes));
    list.append(item);
  }
  if (list.children.length) details.append(list);
  else line(details, 'History starts with the first successful check.');
  if (profile?.updated) line(details, 'Armory updated ' + age(profile.updated));
  if (friend.checked) line(details, 'Last checked ' + age(friend.checked));
  if (friend.error) line(details, friend.error + ' The tracker will retry.');
  const stop = element('button', 'stop-tracking', 'Stop tracking');
  stop.type = 'button';
  stop.onclick = async () => {
    stop.disabled = true;
    try {
      await changeFriend('/api/friends/' + friend.id, {method:'DELETE'});
      $('friend-feedback').textContent = 'Stopped tracking ' + name + '. Adding this character again restores its history.';
      await loadFriends();
    } catch (error) {
      $('friend-feedback').textContent = error.message;
      stop.disabled = false;
    }
  };
  details.append(stop);
  const footer = element('div', 'character-footer');
  const armory = externalLink('Armory ↗', friend.url, 'armory-link');
  armory.setAttribute('aria-label', name + ' on the Armory');
  footer.append(details, armory);
  card.append(footer);
  return card;
}

function regions() {
  const counts = new Map();
  for (const friend of roster) counts.set(friend.region, (counts.get(friend.region) || 0) + 1);
  return [...counts.keys()].sort((a,b) => counts.get(b) - counts.get(a) || a.localeCompare(b));
}
function currentRegion() {
  const available = regions();
  return available.includes(preferences.region) ? preferences.region : available[0] || 'us';
}
function members() {
  const region = currentRegion();
  const result = roster.filter(friend => friend.region === region && !excluded.has(friend.url))
    .map(friend => ({
      name: friend.nickname || friend.name, level: friend.profile?.level,
      className: memberClass(friend), stale: Boolean(friend.error && friend.profile)
    }));
  if (knownLevel(preferences.level) && preferences.level <= 60) {
    result.push({name:'You', level:preferences.level, className:'unknown'});
  }
  return result.sort((a,b) => (b.level || 0) - (a.level || 0) || a.name.localeCompare(b.name));
}
function routeArt(route) {
  const art = element('img', 'route-art');
  art.src = '/party/routes/level-' + route.atlasId + '.webp';
  art.alt = '';
  return art;
}
const questDialog = element('dialog', 'quest-dialog');
questDialog.id = 'quest-prep-dialog';
questDialog.setAttribute('aria-labelledby', 'quest-prep-title');
const questHeading = element('h3', '', 'Alliance quest prep');
questHeading.id = 'quest-prep-title';
const questClose = element('button', 'quest-control', 'Close');
questClose.type = 'button';
questClose.onclick = () => questDialog.close();
const questHeader = element('header', 'quest-header');
questHeader.append(questHeading, questClose);

const questSelect = element('select');
questSelect.autofocus = true;
questSelect.append(...partyRoutes.map(route => new Option(route.name + ' · Level ' + route.level, route.slug)));
const questLabel = element('label', 'quest-picker', 'Dungeon');
questLabel.append(questSelect);
const copyQuest = element('button', 'quest-control', 'Copy for party chat');
copyQuest.type = 'button';
const questFeedback = element('span', 'quest-feedback');
questFeedback.setAttribute('role', 'status');
const questActions = element('div', 'quest-actions');
questActions.append(copyQuest, questFeedback);
const questFallback = element('details', 'quest-fallback');
const questText = element('textarea');
questText.readOnly = true;
questText.rows = 5;
questText.setAttribute('aria-label', 'Party-chat text');
questFallback.append(element('summary', '', 'Show party-chat text'), questText);
const questList = element('div', 'quest-list');
questDialog.append(questHeader, questLabel, questActions, questFallback, questList);
$('friends-panel').append(questDialog);
let questOpener;
let questRevision = 0;
const chatEncoder = new TextEncoder();

function wrapChatLine(value) {
  const lines = [];
  let line = '';
  for (const word of value.split(/\s+/)) {
    const candidate = line ? line + ' ' + word : word;
    if (line && chatEncoder.encode(candidate).length > 240) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  return [...lines, line];
}

function renderQuestPrep() {
  const route = partyRoutes.find(dungeon => dungeon.slug === questSelect.value);
  const quests = typeof partyQuestPrep === 'undefined' ? [] : partyQuestPrep[route.slug] || [];
  const guide = guideBase + route.slug;
  questRevision++;
  copyQuest.textContent = 'Copy for party chat';
  questFeedback.textContent = '';
  questList.replaceChildren(...quests.map(quest => {
    const entry = element('article', 'quest-entry');
    const start = element('p');
    start.append(element('strong', '', 'Pick up'), ' ' + quest.start);
    const inside = element('p');
    inside.append(element('strong', '', 'In the dungeon'), ' ' + quest.inside);
    entry.append(element('h4', '', quest.name), start, inside);
    if (quest.source) entry.append(externalLink('Quest source ↗', quest.source, 'quest-source'));
    return entry;
  }));
  if (!quests.length) line(questList, 'No Alliance quest notes are available for this dungeon.');
  questList.append(externalLink('Open route guide ↗', guide, 'quest-source'));
  questText.value = [
    route.name + ' (target level ' + route.level + ') · Alliance quest prep',
    ...quests.flatMap(quest => [
      quest.name,
      ...wrapChatLine('Pick up — ' + quest.start),
      ...wrapChatLine('In the dungeon — ' + quest.inside)
    ]),
    'Route guide — ' + guide
  ].join('\n');
}
questSelect.onchange = renderQuestPrep;
copyQuest.onclick = async () => {
  const revision = questRevision;
  try {
    await navigator.clipboard.writeText(questText.value);
    if (revision !== questRevision || !questDialog.open) return;
    copyQuest.textContent = 'Copied';
    questFeedback.textContent = 'Party-chat text copied.';
  } catch {
    if (revision !== questRevision || !questDialog.open) return;
    questFallback.open = true;
    questText.focus();
    questText.select();
    questFeedback.textContent = 'Party-chat text selected for manual copying.';
  }
};
questDialog.addEventListener('close', () => {
  questRevision++;
  const replacement = [...$('run-planner').querySelectorAll('[data-quest-opener]')]
    .find(button => button.dataset.questOpener === questOpener?.dataset.questOpener);
  (questOpener?.isConnected ? questOpener : replacement || $('edit-party')).focus();
});
function questButton(route, compact = false) {
  const button = element('button', 'quest-control', 'Quest prep');
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', questDialog.id);
  if (route) button.setAttribute('aria-label', 'Quest prep for ' + route.name);
  button.dataset.questOpener = compact ? route.slug : 'featured';
  button.onclick = () => {
    questOpener = button;
    questSelect.value = route?.slug || partyRoutes[0].slug;
    questFallback.open = false;
    renderQuestPrep();
    questDialog.showModal();
  };
  return button;
}
function renderPlanner() {
  const party = members();
  const levels = party.map(member => member.level).filter(knownLevel);
  const feature = $('run-feature');
  const list = $('readiness-list');
  const next = $('next-routes');
  const focusedQuest = document.activeElement?.dataset.questOpener;
  $('run-planner').hidden = false;
  feature.replaceChildren();
  list.replaceChildren();
  next.replaceChildren();
  next.hidden = true;
  const copy = element('div', 'feature-copy');
  copy.append(element('p', 'feature-label', 'Suggested dungeon'));
  const actions = element('div', 'feature-actions');
  if (!levels.length) {
    copy.append(element('h3', '', 'Choose your party'));
    line(copy, party.length ? 'Suggestions will appear when a selected character has a level.' :
      'Select characters or enter your level to find a dungeon.');
    actions.append(questButton());
    copy.append(actions);
    feature.append(copy);
    if (focusedQuest) actions.firstElementChild.focus();
    $('readiness-summary').textContent = party.length ? 'Waiting for Armory levels.' : 'No characters selected.';
    for (const member of party) list.append(readinessRow(member, null));
    return;
  }
  const lowest = Math.min(...levels);
  // Center the suggestions on the latest Atlas target everyone with a known level has reached.
  let index = 0;
  while (index + 1 < partyRoutes.length && partyRoutes[index + 1].level <= lowest) index++;
  const route = partyRoutes[index];
  feature.append(routeArt(route));
  copy.append(element('h3', '', route.name), element('p', 'feature-meta',
    route.zone + (route.levelRange === '60' ? ' · Level 60' : ' · Polestar best at ' + route.level + ' · Dungeon range ' + route.levelRange) + (route.optional ? ' · Optional route' : '')));
  actions.append(externalLink('Open route guide ↗', guideBase + route.slug, 'route-button'), questButton(route));
  copy.append(actions);
  feature.append(copy);
  const atTarget = levels.filter(level => level >= route.level).length;
  $('readiness-summary').textContent = atTarget + ' of ' + party.length + ' at the level ' + route.level + ' target' +
    (party.length > 5 ? ' · Five players per run' : '');
  for (const member of party) list.append(readinessRow(member, route.level));
  const upcoming = partyRoutes.slice(index+1, index+3);
  if (upcoming.length) {
    next.hidden = false;
    next.append(element('h3', '', 'Coming up'));
  }
  for (const dungeon of upcoming) {
    const row = element('div', 'next-route-item');
    const link = externalLink('', guideBase + dungeon.slug, 'next-route');
    const description = element('span', 'next-copy');
    const count = levels.filter(level => level >= dungeon.level).length;
    const nearest = dungeon.level - Math.max(...levels);
    const progress = count ? count + '/' + party.length + ' at target' :
      'Nearest is ' + nearest + (nearest === 1 ? ' level away' : ' levels away');
    description.append(element('strong', '', dungeon.name), element('small', '',
      'Target ' + dungeon.level + ' · ' + progress));
    link.append(routeArt(dungeon), description, element('span', 'route-arrow', '↗'));
    row.append(link, questButton(dungeon, true));
    next.append(row);
  }
  if (focusedQuest) {
    const replacement = [...$('run-planner').querySelectorAll('[data-quest-opener]')]
      .find(button => button.dataset.questOpener === focusedQuest);
    (replacement || actions.lastElementChild).focus();
  }
}
function readinessRow(member, target) {
  const row = element('li', 'readiness-row');
  row.dataset.class = member.className;
  const label = element('span', 'member-name', member.name);
  if (knownLevel(member.level)) label.append(element('small', '', 'Lv ' + member.level + (member.stale ? ' · saved' : '')));
  const gap = knownLevel(member.level) && target !== null ? Math.max(0, target - member.level) : null;
  const status = gap === null ? 'Level pending' : gap === 0 ? 'At target' : gap + (gap === 1 ? ' level away' : ' levels away');
  row.append(label, element('span', gap === 0 ? 'at-target' : 'below-target', status));
  return row;
}

function drawChoices(region) {
  const choices = $('party-choices');
  choices.replaceChildren();
  const friends = roster.filter(friend => friend.region === region);
  for (const friend of friends) {
    const label = element('label', 'party-choice');
    const input = element('input');
    input.type = 'checkbox';
    input.checked = !draftExcluded.has(friend.url);
    input.onchange = () => input.checked ? draftExcluded.delete(friend.url) : draftExcluded.add(friend.url);
    label.append(input, text('span', [friend.name, friend.nickname].filter(Boolean).join(' · ')),
      text('small', friend.profile ? 'Lv ' + friend.profile.level : 'Pending'));
    choices.append(label);
  }
  if (!friends.length) line(choices, 'Your roster is empty. You can plan with your own level below.');
}
$('edit-party').onclick = () => {
  draftExcluded = new Set(excluded);
  const region = currentRegion();
  const available = regions();
  const select = $('party-region');
  select.replaceChildren(...(available.length ? available : [region]).map(code => new Option(code.toUpperCase(), code)));
  select.value = region;
  $('region-choice').hidden = available.length < 2;
  $('my-level').value = preferences.level || '';
  drawChoices(region);
  $('party-dialog').showModal();
};
$('party-region').onchange = event => drawChoices(event.target.value);
$('cancel-party').onclick = () => $('party-dialog').close();
$('party-dialog').querySelector('form').onsubmit = event => {
  event.preventDefault();
  excluded = draftExcluded;
  preferences = {region: $('party-region').value, level: Number($('my-level').value) || null, excluded: [...excluded]};
  try { localStorage.setItem(preferenceKey, JSON.stringify(preferences)); } catch {}
  renderPlanner();
  $('party-dialog').close();
};

async function loadFriends() {
  const request = ++friendRequest;
  try {
    const response = await fetch('/api/friends', {cache:'no-store'});
    if (!response.ok) throw Error();
    const {friends} = await response.json();
    if (request !== friendRequest) return;
    $('roster-error').hidden = true;
    const revision = JSON.stringify(friends);
    if (revision === lastRoster) return;
    const grid = $('roster');
    const expanded = new Set(Array.from(grid.querySelectorAll('details[open]'), details => details.dataset.friend));
    const focused = document.activeElement;
    const focusedFriend = focused?.closest('.friend-card')?.dataset.friend;
    const focusTarget = ['summary', '.armory-link', '.stop-tracking'].find(selector => focused?.matches(selector));
    roster = friends;
    const levels = roster.map(friend => friend.profile?.level).filter(knownLevel);
    const min = Math.min(...levels), max = Math.max(...levels);
    const band = levels.length ? (min === max ? 'Level ' + min : 'Levels ' + min + '–' + max) : '';
    $('party-summary').textContent = [roster.length + (roster.length === 1 ? ' character' : ' characters'), band]
      .filter(Boolean).join(' · ');
    grid.replaceChildren(...roster.map(friend => friendCard(friend, expanded)));
    if (!roster.length) line(grid, 'Add a friend to start tracking their character.');
    if (focusedFriend && focusTarget) {
      const replacement = [...grid.children].find(card => card.dataset.friend === focusedFriend);
      (replacement?.querySelector(focusTarget) || $('add-friend')).focus({preventScroll:true});
    }
    renderPlanner();
    lastRoster = revision;
  } catch {
    if (request !== friendRequest) return;
    $('roster-error').textContent = 'The local friend tracker is unavailable. Check that the dashboard service is running.';
    $('roster-error').hidden = false;
    if (!lastRoster) {
      $('party-summary').textContent = 'Roster unavailable';
      $('roster').replaceChildren();
      renderPlanner();
    }
  }
}
async function changeFriend(url,options){
  const response=await fetch(url,options).catch(()=>{throw Error('Could not reach the local dashboard.')});
  if(!response.ok){
    const result=await response.json().catch(()=>({}));
    throw Error(result.error||'Could not update the friend list.');
  }
}
const friendForm=$('friend-form');
function showFriendForm(open){
  friendForm.hidden=!open;
  $('add-friend').setAttribute('aria-expanded',String(open));
  if(open)friendForm.elements.name.focus();
}
$('add-friend').onclick=()=>showFriendForm(friendForm.hidden);
friendForm.onsubmit=async event=>{
  event.preventDefault();
  const submit=friendForm.querySelector('button[type=submit]');
  submit.disabled=true;
  const fields=Object.fromEntries(new FormData(friendForm));
  try{
    await changeFriend('/api/friends',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields)});
    $('friend-feedback').textContent='Tracking '+fields.name.trim()+'.';
    friendForm.reset();
    showFriendForm(false);
    $('add-friend').focus();
    await loadFriends();
  }catch(error){$('friend-feedback').textContent=error.message}
  finally{submit.disabled=false}
};
renderPlanner();
return {refresh: loadFriends};
})();
