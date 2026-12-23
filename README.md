# CustomRpc+

Endcord Mobile's CustomRPC as a standalone plugin, with presets and up to five RPCs at once. Needs Sycord or a client with the same plugin interface.
Not yet tested on a phone. Turn off the built-in CustomRPC before using this one.

Install address: `https://raw.githubusercontent.com/<you>/<repository>/main/`

Build: `npm install && npm run build`. License: GPL-3.0-or-later.

Original code © 2026 rootpoi and contributors (Endcord). Modified December 2026 by sy.

- **GTA VI** preset: Discord's own Grand Theft Auto VI application (id 1445160676522856458, from its list of detectable games) with the PlayStation 5 device, the game's icon as Discord has it; no small picture.

## Crunchyroll episode

The Crunchyroll preset has an Episode or season field. Numbers can be any length: `S39182982E928203829` shows as "Season 39182982, Episode 928203829". Also understood: `S2E5 - Title`, `2x5`, `Ep 5`, `S3` (Season 3). Anything else, like `hi` or `Finale part 2`, is shown exactly as typed (up to 128 characters). With State empty, it is shown as the status line and as the large picture's hover text. The settings show a "Shows as" preview under the box. You can use Episode and State together: State takes the status line and the episode moves to the picture's text. Turn on "Episode and State on one line" to show "Episode · State" instead; this also happens by itself if Large image text is filled in too or there's no picture, so the episode isn't lost. To overwrite the episode completely, clear the Episode field. "Show the episode exactly as typed" turns off the Season/Episode wording. The preset's picture is now a real Crunchyroll icon.

## Your own name

The Name field works on every preset, Spotify included. A name of your own is sent under the shared application instead of the preset's (Crunchyroll, a game and so on), because a recognised application can make Discord show its own name. The preset's picture and device stay; a mark tied to that application may not. Leave Name blank to get the preset exactly as before. If you fill in Application ID, it is used as typed. Discord's own Spotify card is always titled Spotify, so a custom name there switches to the picture style.

## Buttons

Presets never add buttons of their own. Only the buttons you write in the Button fields are sent (up to two, each with text up to 32 characters and a link starting with https://). Discord shows buttons only on a status that has an application, so a preset with no application ID gets the shared one when you add a button.

## Spotify

For the genuine "Listening to Spotify" card, connect Spotify in Discord's settings under Connections and play music; Discord shows that itself, and this preset isn't needed. The preset is for showing a song you choose.

If nothing shows: check that Discord's activity sharing is on, then tap "Copy what is being sent" in the RPC's settings. Requests for the track and pictures are given up on after 8 seconds and tried again a minute later, up to 5 times.

By default the preset is a "Listening to Spotify" status with the song, artist, cover, Spotify logo, progress bar and up to two buttons of your own. It works the same way as the other presets.

Paste a full track link (`https://open.spotify.com/track/...`) to fill in the title and cover from Spotify's public oEmbed information. That doesn't include the artist, album or length, so type those in Artist, Album and Track length (3:25 is assumed otherwise, unless End is set).

"Use Discord's own Spotify card (experimental)" sends the shape of Discord's real card instead (name Spotify, no application, flags 48, a spotify: party and cover, the shape rpc.py sends). Discord may not show it from a plugin; turn it off if nothing appears.
