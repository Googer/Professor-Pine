# Announcement drafts (plan 8L-2)

Two drafts for Matt to post by hand; nothing here is posted by the bot or by an agent. Each text to post is the content of its fenced block, as Discord markdown.

## 1. Pittsburgh's #bot-updates post

The text and how to post it are a page of their own since 2026-11-10, for whoever posts it (Matt: Airalyn may post it, and reword it): [`docs/announcements/pittsburgh-pine-2.md`](../../announcements/pittsburgh-pine-2.md). Rewritten on 2026-11-09, the night after the cutover, for Pine as it runs in Pittsburgh then (5,400 gyms, the boards, `#pogo-events`, the live map, `/request` on, the remote raid channel off); the Read screenshot sentence came with 2.0.1. Posted when Matt says.

## 2. The official Professor Pine Discord post (for admins of other instances)

**Posted** by Matt, its headline "~~2.0.0~~, ~~2.0.1~~, 2.0.2" (the last-minute fixes before the release, struck through).

Matt posts it now that version 2.0.2 is released (`master` and the tag `v2.0.2`, 2026-11-10, the same night as `v2.0.0` and `v2.0.1`, which were never announced; the `legacy` branch has been on GitHub since the first push), in the style of that server's earlier release posts: titled by version, a list of changes, the upgrade requirements as notes after it. `package.json` said `2.0.2`, as the title does (2.0.3 has a post of its own, section 3). `@Pine Admins` is that server's role: retype it in the message box so that it pings. Three messages, one right after the other, as the larger releases there were: the list of changes alone is over Discord's 2,000 characters, so it runs over all three, and the notes follow it in the third. Checked against the code and brought up to date on 2026-11-10 (the board, Manage…, "Today’s Stops", Pokebattler's four roles, the events forum, `/stats`, the map as it is, `/settings` as one panel, the warning about `git pull`).

```md
**v2.0.2 Released**

Pine has been rewritten from the ground up:

- TypeScript on current discord.js; every command is a slash command, with options Discord explains as you type (`/help` lists them all)
- One forum post per raid, max battle, train and meetup instead of a channel per raid, in a board (a forum) beside each region's channel, whose pinned post lists what is on today and coming up
- Buttons on the post instead of reactions, with the legacy reaction icons: Interested, Join, Here, Done and Leave; Meet… (the group's meeting time, from a list with the in-game RSVP times), ⬇️, ⬆️ and Remote; Group… and Manage…. Legacy `!group`, `!new` and `!meet` are Group…, Meet… and `/group`, `/meet`; a group nobody is in goes by itself
- Screenshots of raids and max battles read with `/raid` and `/max`, a mention of the bot, or Apps › Read screenshot on a message; a split screen is read pane by pane
- The raid boss list keeps itself current, from Leek Duck's
- Max battles (`/max`) at power spots, with lobbies of 4 (Dynamax) and 100 (Gigantamax) that Join fills, the bosses from Pokebattler with the event's boss first, and DMs by the Dynamax and Gigantamax boxes of `/want`
- Trains (`/train`) of raids or max battles, with a route and a conductor, planned days ahead if you like (`start:`); a Gigantamax Train's groups are filled up to its lobby
- Meetups (`/meetup`); if you turn it on, one at a map pin or at a place that sounds private waits for a moderator's approval
```

The list goes on in the second message, right after it:

```md
- Field research: `/research report` at up to five PokéStops, gathered in "Today’s Stops" on the region's board, DMs for wanted rewards; `/pokestop add` for sponsored stops
- Team GO Rocket: `/rocket report` posts a grunt for half an hour and puts leaders, Giovanni and decoys in "Today’s Stops"; `/want` a grunt type, a leader or Giovanni, and the Shadow box covers Rocket catches
- `/counters` for a max battle: the team of three Pokebattler suggests for your role (Attacker, Defensive, Healer or Shielder), with a link to its Lobby
- An events forum (optional): the game's events from Leek Duck, with a post for each bigger one
- Members report a raid, max battle, train, meetup or single message to your moderators privately (`/report`, or Apps › Report to moderators on a message); `/delete` is for staff and asks whether to archive the post or delete it
- Gyms, PokéStops and power spots imported from Wayfarer (`/gym import`; ask for the export tool at <https://profpine.com/userscript>), regions from KML (`/region import`)
- A history of every ended raid, max battle, train and meetup: `/stats` shows raids by region, boards of who did the most and a member's own numbers. Members are named in it only if they opt in (`/settings`), and can then add what they did with the old bot
- Optional web map (`/maps`): your regions, gyms and stops, the raids and trains going on, reporting and joining from it, and a region editor for staff (`/region edit`)
- One `/settings` panel for a member's pings, DMs and privacy; `/admin tutorial` posts a tutorial for your members
```

The third message, right after it:

```md
- Terms of Service and a Privacy Policy that say what the code keeps (`docs/legal/`), and `/admin forget` for the owner to remove a member's data on request
- Runs as a Docker stack with nightly verified backups, a watchdog, DMs to the owner when something is wrong, and `./pine update`
- Your existing database, regions, gyms and member settings are taken over as they are
- Rewritten by Matt with Claude, an AI that wrote a great deal of code and never once asked for a coffee break

IMPORTANT NOTE: once the servers of a bot reach 10,000 users, Discord reviews whether it may keep its privileged intents (Server Members, Presence, Message Content). An application that did not apply loses them on the date given in Discord's e-mail to its owner, and from then on the legacy bot's login is refused. Pine 2 needs **no** privileged intents.

Pine 2 needs Docker and git on the host instead of Node and MySQL. The move, step by step (settings converter, database restore, readiness check, forums, cleanup of the old raid channels; those of trains, meetups and saved parties stay): <https://github.com/Googer/Professor-Pine/blob/master/docs/guides/migrating-a-legacy-instance.md>
New instances: <https://github.com/Googer/Professor-Pine/blob/master/docs/guides/new-instance.md>

**Do not `git pull` in your legacy bot's folder any more:** `master` is Pine 2 now, and the old bot breaks on it. Update it only from the `legacy` branch.

@Pine Admins Please check your e-mail from Discord for your date, and move before it. Not ready in time? The `legacy` branch runs the old bot without Server Members and Presence: notifications then reach only members the bot has seen since it started, there is no auto role, and commands need a mention of the bot itself (not its role) instead of `!` (`@Professor Pine join`). The guide says how to switch. The legacy bot gets no further updates.

Questions? Ask here.
```

## 3. The official post of 2.0.3 (a small bug-fix release)

**Posted** by Matt on 2026-11-11, as below. Released that day (`master`, tag `v2.0.3`; Matt: "an official release announcement as a small bug-fix release"). Fixes of how screenshots are read, from production's screenshots of that day (`docs/superpowers/ocr-improvements.md`, causes 21 to 23). Nothing to do but update: no new commands to deploy, no change to the database or the settings.

```md
**v2.0.3 Released**

A small bug-fix release: screenshots are read better.

- A max battle with less than an hour to go: its countdown (shown as minutes and seconds) is now read, so the battle ends when the game says, not at `/max`'s default end
- A raid whose CP the Pokémon's head partly covers: the CP is read again on its own, so the boss and the tier come out right instead of a wrong tier
- A split screen whose raid shows a long gym name with faint words: no longer taken for two screens and refused

Update with `./pine update`; no new commands to deploy.
```

## 4. The official post of 2.1 (2.1.0 to 2.1.4)

**Posted 2026-11-19** (Matt: "I've posted all of them now, including this one for 2.1.4"). Drafted on 2026-11-15 for 2.1.0 and 2.1.1 (Matt: "We can make release notes as well for 2.1.0 and 2.1.1 since I never actually officially announced 2.1.0 either"), and on 2026-11-16 made one post for 2.1.0 to 2.1.3 (Matt: "I never actually annoucned 2.1 at all still"; the draft of 2.1.2 and 2.1.3 that was section 5 is folded in). A changelog per release (Matt: "You can do as incremental changelogs between each release"); one post of two messages (Matt: "one post, or two if it ends up long enough"), each under Discord's 2,000 characters (about 1,630 and 1,970). Checked against the code and the guides on 2026-11-15 and 2026-11-16. `@Pine Admins`: retype it so that it pings.

```md
**v2.1.0 to v2.1.4 Released**

**2.1.0**: one Pine can now serve many Discord servers, each with its own setup. Nothing changes for a single server's members.

- `/admin settings`: a server's channels, roles, features and distance units, set on Discord. The settings file's values are only a new server's defaults
- A time zone per server, in `/admin settings`: times, the boss list's changes, events and "Today's Stops" follow it
- Gyms, PokéStops, power spots, nicknames and gym requests belong to each server; one server's import never touches another's
- `/admin setup`: a server that adds Pine starts in setup, and lists what its staff must set before raids can be reported there
- `/operator` for what every server shares: the boss list's overrides, the event window, the image cache, and `/operator forget` (was `/admin forget`) to remove a member's data on request. The owner (`OWNER_ID`) and the `operators` of the settings file use it; on a closed instance a server's bot staff may too, in their own server
- The `servers` setting says which servers this Pine serves: unset, closed to new servers; a list of server ids; or `"open"`. A server not served is told so and left
- A server that removes Pine is kept 30 days, then its data is deleted
- Neighbors (`/admin neighbors`): two servers whose staff agree each see the other's party at the same gym or power spot on their posts
- Servers take turns: DMs, the screenshot reader, post updates and Google lookups are shared fairly

**2.1.1**
- When a screenshot's CP and name fit two bosses (Black and White Kyurem), Pine posts the raid, then asks whoever sent it which one
```

The second message, right after it:

```md
**2.1.2**, for whoever runs a Pine
- A guide for an Oracle Cloud Always Free VM, with the snags of a Linux host: <https://github.com/Googer/Professor-Pine/blob/master/docs/guides/oracle-cloud-host.md>
- `scripts/host/offsite-upload.sh`: the nightly backups, encrypted, to a Cloudflare R2 bucket, with a DM to the owner when an upload fails (the guide's "Backups off the VM")
- `./pine tell-owner <text>`: a DM to the owner from a script on the host
- `./pine` makes the backup folder when `BACKUP_DIR` is blank, and checks that the bot can read the settings file before it starts it

**2.1.3**
- A Pokémon's Candy as a research reward was taken for its Mega Energy (`/want eternatus` offered Eternatus Mega Energy for the Eternatus Candy tasks). Candy is now a reward of its own, and a want of Eternatus Mega Energy gains one for its Candy
- A task whose reward is not known yet ("one of Drampa, Duraludon") is listed first in `/research` and on the map, and is found by "encounter" or "any"

**2.1.4**
- On the web map every form opens in the side pane, or on a phone in the bottom card, never in a small popup. Report waits until the form is complete and says what is missing

To update: `./pine update` (it backs up first and migrates the database), then `./pine deploy-commands` if you are coming from 2.0.x.
- Leave `servers` unset to keep your Pine as it was; a server added later starts in setup
- `OWNER_ID` in `.env` must be your own Discord user ID: it may use `/operator` everywhere and gets the bot's alerts
- If you set `/admin`'s roles in Server Settings › Integrations, set `/operator` the same way: Discord does not carry it over
- The web login now also asks which servers you are in; the Privacy Policy and Terms in `docs/legal/` changed with it
- Before offering your Pine to other communities, read "A public Pine": <https://github.com/Googer/Professor-Pine/blob/master/docs/guides/new-instance.md#9-a-public-pine>

@Pine Admins Questions? Ask here.
```

## 5. The official post of 2.1.5 to 2.1.7

**Posted by Matt by 2026-12-02.** Drafted on 2026-11-29 (Matt: "Also generate release notes for 2.1.5 - 2.1.7 (last announced version was 2.1.4)"). One message, under Discord's 2,000 characters. The releases are in order, oldest first (Matt). Only 2.1.7 asks something of the admins: the address in their `pine-settings.json`. `@Pine Admins`: retype it so that it pings.

```md
**v2.1.5 to v2.1.7 Released**

Newer game data, and updates to what Pine is built on.

**2.1.5**
- Newer versions of the Cloudflare tunnel (cloudflared 2026.11.1), the Docker socket proxy and the npm packages

**2.1.6**
- Updates with security fixes for the Cloudflare tunnel (cloudflared 2026.11.2); newer versions of the web server's file handling, image processing and development packages

**2.1.7**
- Pine's game data now comes from <https://github.com/alexelgt/game_masters>: the PokeMiners file it used was last updated in August. This adds Mega Clefable, Mega Staraptor, Mega Chandelure, Hisuian Sliggoo and Goodra, Minior's Meteor forms, newer costumes, Dynamax Pokémon and moves. `/rank` finds the new megas, also with a Pokémon's family
- The pictures of megas without an icon now come from <https://github.com/JabLuszko/pogo_assets>, which has Mega Clefable's. If you set `megaPortraitsUrl` yourself, remove it or point it there
- Minior without a form now has its Core stats, no longer its Meteor ones
- Charmander, Charmeleon and Charizard in goggles count as costumes, not as forms of their own

**To update, change your settings first.** Your `pine-settings.json` holds the old address, and an update does not change it. Under `gameData`, set:
`"gameMasterUrl": "https://raw.githubusercontent.com/alexelgt/game_masters/master/GAME_MASTER.json",`
Then run `./pine update`. If you already updated, run `./pine restart` after the change; the new data comes with the next daily refresh.
- 2.1.7 downloads its game data anew at its first start, so the host must reach GitHub then
- Coming from 2.1.x: no new commands to deploy, no change to the database. The update also fetches the newest MySQL 9.7 build

@Pine Admins Questions? Ask here.
```

## 6. The official post of 2.1.8

**Not posted on its own:** folded into section 8. Drafted on 2026-12-02 (Matt: "also generate release notes / changelog for it even though it's just dependency updates"). One message, under Discord's 2,000 characters. Section 5 (2.1.5 to 2.1.7) was not posted yet either: post it first, since its 2.1.7 asks admins to change a setting. `@Pine Admins`: retype it so that it pings.

```md
**v2.1.8 Released**

A small release: updates to what Pine is built on, for security fixes published this week.

- `ws`, which carries Pine's connection to Discord: a peer could make it buffer replies until it ran out of memory. Pine only connects to Discord, so the risk was low
- `glob` and `minimatch`, which the web server uses to find its files at startup: long patterns could take a very long time or a lot of memory. Pine only gives them one fixed pattern
- `cross-spawn`, used by the development tools: on Windows it could run a different command than intended. It isn't part of the bot itself
- A newer version of the build tool (`vite`)

Update with `./pine update`. No new commands to deploy, no change to the database or the settings. If you're coming from 2.1.6 or older, read the 2.1.7 notes first: its game data address has to be changed in your `pine-settings.json`.

@Pine Admins Questions? Ask here.
```

## 7. The official post of 2.1.9

**Not posted on its own:** folded into section 8. Drafted on 2026-12-02. One message, under Discord's 2,000 characters. Post sections 5 and 6 first if they haven't gone out. `@Pine Admins`: retype it so that it pings.

```md
**v2.1.9 Released**

Another small release, this time for how Pine talks to its database.

- Pine now connects to MySQL through MySQL's local socket file instead of a network connection inside the stack. The newest version of Pine's MySQL library (`mysql2`) won't sign in to MySQL 8.4 or 9 over a plain network connection anymore, since that could expose the password. The socket is private to the stack, so none of that applies
- `mysql2` is updated to 3.26.0

Update with `./pine update`. MySQL restarts once during the update, since its container gets a new shared folder for the socket. No new commands to deploy, no change to the database, and nothing to change in `.env` or `pine-settings.json`. If you run Pine outside Docker, set `DB_SOCKET` in `.env` to your MySQL's socket path.

@Pine Admins Questions? Ask here.
```

## 8. The official post of 2.1.8 and 2.1.9

**Not posted yet.** Drafted on 2026-12-02 (Matt: "can you give me a copy-paste for 2.1.8 + 2.1.9 as a single post?"): sections 6 and 7 in one message, under Discord's 2,000 characters. `@Pine Admins`: retype it so that it pings.

```md
**v2.1.8 and v2.1.9 Released**

Two small releases: updates to what Pine is built on, mostly for security fixes published this week.

**2.1.8**
- `ws`, which carries Pine's connection to Discord: a peer could make it buffer replies until it ran out of memory. Pine only connects to Discord, so the risk was low
- `glob` and `minimatch`, which the web server uses to find its files at startup: long patterns could take a very long time or a lot of memory. Pine only gives them one fixed pattern
- `cross-spawn`, used by the development tools: on Windows it could run a different command than intended. It isn't part of the bot itself
- A newer version of the build tool (`vite`)

**2.1.9**
- Pine now connects to MySQL through MySQL's local socket file instead of a network connection inside the stack. The newest version of Pine's MySQL library (`mysql2`, now 3.26.0) won't sign in to MySQL 8.4 or 9 over a plain network connection anymore, since that could expose the password. The socket is private to the stack, so none of that applies

Update with `./pine update`. MySQL restarts once during the update, since its container gets a new shared folder for the socket. No new commands to deploy, no change to the database, and nothing to change in `.env` or `pine-settings.json`. If you run Pine outside Docker, set `DB_SOCKET` in `.env` to your MySQL's socket path. If you're coming from 2.1.6 or older, read the 2.1.7 notes first: its game data address has to be changed in your `pine-settings.json`.

@Pine Admins Questions? Ask here.
```

## 9. The official post of 2.1.10

**Not posted yet.** Drafted on 2026-12-13 (Matt: "also generate release notes for 2.1.10"). One message, under Discord's 2,000 characters. `@Pine Admins`: retype it so that it pings.

```md
**v2.1.10 Released**

A small release: updates to what Pine is built on, with a few security fixes.

- `fastify`, the web server behind the map and the other web pages. Two of its four security fixes are rated high. In the first, someone who disconnected at the right moment could get past a login check; Pine's pages don't do the slow work that needs, so the risk was low. In the second, a request sent in lots of tiny pieces could use up a lot of memory
- `mysql2`, which Pine uses to talk to its database: several security fixes for bad data coming from the database server. Pine only connects to its own, so the risk was low
- The Cloudflare tunnel (`cloudflared` 2026.12.0): better reconnecting after Cloudflare moves an account to another region
- The map's drawing tools (`leaflet-geoman`): small fixes to the toolbar and its buttons
- Newer versions of the development tools. They aren't part of the bot itself

Update with `./pine update`. MySQL and the Cloudflare tunnel (if you use it) restart once during the update, since there's a newer image of each. No new commands to deploy, no change to the database or the settings. If you're coming from 2.1.6 or older, read the 2.1.7 notes first: its game data address has to be changed in your `pine-settings.json`.

@Pine Admins Questions? Ask here.
```

## 10. The official post of 2.1.11

**Not posted yet.** Drafted on 2026-12-29. One message, under Discord's 2,000 characters. `@Pine Admins`: retype it so that it pings.

```md
**v2.1.11 Released**

A small release: updates to what Pine is built on. Nothing changes in how Pine works.

- The Cloudflare tunnel (`cloudflared` 2026.12.2): stricter encryption between the tunnel and Cloudflare, and security updates to what it's built with
- `discord.js` 14.29, which Pine uses to talk to Discord: a batch of bug fixes
- `fastify` 5.12.10, the web server behind the map and the other web pages. It has a security fix for HTTP/2, which Pine doesn't use, so Pine wasn't affected
- `kysely` and `mysql2`, which Pine uses to talk to its database: when one step of a group of changes fails, the others are now stopped cleanly before anything is undone
- The map's drawing tools (`leaflet-geoman`) and the search (`minisearch`): small updates
- Newer versions of the development tools. They aren't part of the bot itself

Update with `./pine update`. MySQL and the Cloudflare tunnel (if you use it) restart once during the update, since there's a newer image of each. No new commands to deploy, no change to the database or the settings. If you're coming from 2.1.6 or older, read the 2.1.7 notes first: its game data address has to be changed in your `pine-settings.json`.

@Pine Admins Questions? Ask here.
```
