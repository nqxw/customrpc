# CustomRpc+

Endcord Mobile's CustomRPC as a standalone plugin, with presets and up to five RPCs at once. Needs Sycord or a client with the same plugin interface.
Not yet tested on a phone. Turn off the built-in CustomRPC before using this one.

Install address: `https://raw.githubusercontent.com/<you>/<repository>/main/`

Build: `npm install && npm run build`. License: GPL-3.0-or-later.

Original code © 2026 rootpoi and contributors (Endcord). Modified December 2026 by sy.

- **GTA VI** preset: Discord's own Grand Theft Auto VI application (id 1445160676522856458, from its list of detectable games) with the PlayStation 5 device, the game's icon as Discord has it; no small picture.

## Crunchyroll episode

The Crunchyroll preset has an Episode or season field. Numbers can be any length: `S39182982E928203829` shows as "Season 39182982, Episode 928203829". Also understood: `S2E5 - Title`, `2x5`, `Ep 5`, `S3` (Season 3). Anything else, like `hi` or `Finale part 2`, is shown exactly as typed (up to 128 characters). With State empty, it is shown as the status line and as the large picture's hover text. The settings show a "Shows as" preview under the box. You can use Episode and State together: State takes the status line and the episode moves to the picture's text. Turn on "Episode and State on one line" to show "Episode · State" instead; this also happens by itself if Large image text is filled in too or there's no picture, so the episode isn't lost. To overwrite the episode completely, clear the Episode field. "Show the episode exactly as typed" turns off the Season/Episode wording. The preset's picture is now a real Crunchyroll icon.

## Buttons

Presets never add buttons of their own. Only the buttons you write in the Button fields are sent (up to two, each with text up to 32 characters and a link starting with https://). Discord shows buttons only on a status that has an application, so a preset with no application ID gets the shared one when you add a button.

## Spotify

The Spotify preset is Discord's own Spotify card by default, sent in the same shape rpc.py uses (the name Spotify, Listening, no application, no id of its own, flags 48, a spotify: party and cover): "Listening to Spotify" with the Spotify mark after it, the song, artist, cover and bar, and a Play on Spotify button when you give a track link. That card draws its own button, so your button fields don't apply to it. Turn on "Show the Spotify logo and cover as pictures" for a plain status with the logo and cover as pictures that can carry your own buttons.
