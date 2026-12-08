// SPDX-License-Identifier: GPL-3.0-or-later
// CustomRPC from Endcord Mobile, © 2026 rootpoi and contributors. Modified December 2026: standalone, with presets.

const bunny = (window as any).bunny;
const { React, ReactNative, FluxDispatcher } = bunny.metro.common;
const { TableRow, TableRowGroup, TableSwitchRow, TextInput, Stack, Text } = bunny.metro.common.components;
const store = vendetta.plugin.storage as any;

// The cover rpc.py shows when a Spotify status has no track
const DEFAULT_COVER = "ab67616d0000b273f7f74100d5cc850e01172cbf";
const SOCKET = "customrpc:standalone";
const SLOTS = 5;
// Used only to turn image links into Discord image paths when no application is chosen
const ASSET_APP = "1108588077900898414";

// key: [label, activity type, application ID, website for the icon, device]
// Presets that rpc.py (fade) defines follow it: its application IDs (YouTube, Twitch and Netflix have none), activity types,
// pictures and buttons. The others use the IDs PreMiD publishes, which I checked against Discord's public app lookup.
// Spotify is built separately (see spotify()) and uses no application.
const PRESETS: Record<string, [string, number, string, string, string?]> = {
    none: ["None", 0, "", ""],
    youtube: ["YouTube", 3, "", "youtube.com"],
    youtubeMusic: ["YouTube Music", 2, "463151177836658699", "music.youtube.com"],
    twitch: ["Twitch", 1, "", "twitch.tv"],
    kick: ["Kick", 3, "1125405319594512404", "kick.com"],
    netflix: ["Netflix", 3, "", "netflix.com"],
    disney: ["Disney+", 3, "630236276829716483", "disneyplus.com"],
    prime: ["Prime Video", 3, "705139844883677224", "primevideo.com"],
    hulu: ["Hulu", 3, "607719679011848220", "hulu.com"],
    crunchyroll: ["Crunchyroll", 3, "981509069309354054", "crunchyroll.com"],
    plex: ["Plex", 3, "645028677033132033", "plex.tv"],
    tiktok: ["TikTok", 3, "809093093600133165", "tiktok.com"],
    spotify: ["Spotify", 2, "", "spotify.com"],
    appleMusic: ["Apple Music", 2, "842112189618978897", "music.apple.com"],
    soundcloud: ["SoundCloud", 2, "802958833214423081", "soundcloud.com"],
    instagram: ["Instagram", 3, "547436289960574977", "instagram.com"],
    reddit: ["Reddit", 3, "609183409440555018", "reddit.com"],
    github: ["GitHub", 0, "607587875122446359", "github.com"],
    vscode: ["Visual Studio Code", 0, "383226320970055681", "code.visualstudio.com"],
    roblox: ["Roblox", 0, "963434583335854120", "roblox.com"],
    minecraft: ["Minecraft", 0, "356875770142195712", "minecraft.net"],
    fortnite: ["Fortnite", 0, "432980957394370572", "fortnite.com"],
    valorant: ["VALORANT", 0, "700785226400399401", "playvalorant.com"],
    league: ["League of Legends", 0, "401518684763717642", "leagueoflegends.com"],
    // No application ID: the one fade's rpc.py has for VRChat belongs to an unrelated app. The device shows the Quest label
    vrchat: ["VRChat", 0, "", "vrchat.com", "meta_quest"],
    quest: ["Meta Quest", 0, "", "meta.com", "meta_quest"],
    xbox: ["Xbox", 0, "622174530214821906", "xbox.com", "xbox"],
    ps5: ["PlayStation 5", 0, "1470539864909943067", "playstation.com", "ps5"],
    ps4: ["PlayStation 4", 0, "1470539864909943067", "playstation.com", "ps4"],
};
// The picture a preset uses instead of its site's icon, and the two buttons it comes with (your own buttons replace them)
const EXTRA: Record<string, { image?: string; asset?: string; buttons?: string[][]; }> = {
    xbox: { buttons: [["Xbox", "https://www.xbox.com"], ["Store", "https://www.xbox.com/games/store"]] },
    ps5: { buttons: [["PlayStation", "https://www.playstation.com"], ["Store", "https://store.playstation.com"]] },
    ps4: { buttons: [["PlayStation", "https://www.playstation.com"], ["Store", "https://store.playstation.com"]] },
    youtube: { image: "https://www.youtube.com/s/desktop/6e3eeab2/img/favicon_144x144.png", buttons: [["YouTube", "https://www.youtube.com"], ["Trending", "https://www.youtube.com/feed/trending"]] },
    twitch: { image: "https://static-cdn.jtvnw.net/ttv-boxart/Twitch-285x380.png", buttons: [["Twitch", "https://www.twitch.tv"], ["Browse", "https://www.twitch.tv/directory"]] },
    netflix: { image: "https://assets.nflxext.com/ffe/siteui/common/icons/nficon2016.png", buttons: [["Netflix", "https://www.netflix.com"], ["Browse", "https://www.netflix.com/browse"]] },
    roblox: { buttons: [["Roblox", "https://www.roblox.com"], ["Discover", "https://www.roblox.com/discover"]] },
    minecraft: { buttons: [["Minecraft", "https://www.minecraft.net"], ["Marketplace", "https://www.minecraft.net/en-us/marketplace"]] },
    fortnite: { buttons: [["Fortnite", "https://www.fortnite.com"], ["Status", "https://status.epicgames.com"]] },
    valorant: { buttons: [["VALORANT", "https://playvalorant.com"], ["Tracker", "https://tracker.gg/valorant"]] },
    league: { buttons: [["League", "https://www.leagueoflegends.com"], ["Universe", "https://universe.leagueoflegends.com"]] },
    crunchyroll: { asset: "crunchyroll", buttons: [["Watch", "https://www.crunchyroll.com"], ["Browse", "https://www.crunchyroll.com/videos/popular"]] },
    quest: { image: "https://static.xx.fbcdn.net/rsrc.php/v3/y2/r/y69PlA_drVE.png", buttons: [["Meta Quest", "https://www.meta.com/quest"], ["Store", "https://www.meta.com/quest/experiences"]] },
    vscode: { buttons: [["VS Code", "https://code.visualstudio.com"], ["Marketplace", "https://marketplace.visualstudio.com"]] },
};
const TYPES = [["auto", "From the preset"], ["0", "Playing"], ["1", "Streaming"], ["2", "Listening to"], ["3", "Watching"], ["5", "Competing in"]];
const FIELDS = [
    ["name", "Name (blank uses the preset's)"], ["details", "Details"], ["state", "State"], ["streamUrl", "Stream link (for Streaming)"],
    ["largeImage", "Large image link"], ["largeText", "Large image text"], ["smallImage", "Small image link"], ["smallText", "Small image text"],
    ["button1Text", "First button text"], ["button1Url", "First button link"], ["button2Text", "Second button text"], ["button2Url", "Second button link"],
    ["appId", "Application ID (blank uses the preset's)"],
];
// The Spotify preset has its own fields: Discord draws that card itself
const SPOTIFY_FIELDS = [
    ["track", "Spotify track link (fills in the title and cover)"], ["details", "Song title (blank uses the track's)"], ["state", "Artist"],
    ["largeText", "Album"], ["length", "Track length, like 3:25"], ["largeImage", "Cover image link (blank uses the track's)"],
];
const DEFAULTS: Record<string, unknown> = { on: true, preset: "none", type: "auto", showElapsed: true, ...Object.fromEntries([...FIELDS, ...SPOTIFY_FIELDS].map(([key]) => [key, ""])) };

// Settings from before there were slots become the first one
if (!store.slots) store.slots = Array.from({ length: SLOTS }, (_, i) =>
    Object.fromEntries(Object.entries(DEFAULTS).map(([key, value]) => [key, (i === 0 ? store[key] : undefined) ?? value])));
for (let i = 0; i < SLOTS; i++) {
    store.slots[i] ??= {};
    for (const key in DEFAULTS) store.slots[i][key] ??= DEFAULTS[key];
}

const cache = new Map<string, string>();
const tracks = new Map<string, { title?: string; cover?: string; }>();
const live = new Set<number>();
const starts: number[] = [];
let running = false;
let generation = 0;
let timer: any;
let loop: any;

async function image(appId: string, url: string) {
    if (!/^https?:\/\//.test(url)) return url || undefined;
    if (!cache.has(url)) {
        try {
            const http = bunny.metro.findByProps("getAPIBaseURL", "get");
            const res = await http.post({ url: `/applications/${appId}/external-assets`, body: { urls: [url] } });
            const path = (res?.body ?? res)?.[0]?.external_asset_path;
            if (path) cache.set(url, `mp:${path}`);
        } catch (e) {
            vendetta.logger.warn("CustomRPC couldn't load an image", e);
        }
    }
    return cache.get(url);
}

// A Spotify cover is named by the last part of its address
const spotifyCover = (url: string) => url.match(/^(?:spotify:|https:\/\/(?:i\.scdn\.co|[\w-]+\.spotifycdn\.com)\/image\/)([0-9a-f]+)/)?.[1];

/** The title and cover of a track, from Spotify's public embed information; nothing is signed in */
async function trackInfo(id: string) {
    if (!tracks.has(id)) {
        try {
            const data = await (await fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${id}`)).json();
            tracks.set(id, { title: data.title, cover: spotifyCover(String(data.thumbnail_url ?? "")) });
        } catch (e) {
            vendetta.logger.warn("CustomRPC couldn't look up the track", e);
        }
    }
    return tracks.get(id) ?? {};
}

function seconds(value: string) {
    const parts = value.split(":").map(Number);
    const total = parts.reduce((sum, n) => sum * 60 + n, 0);
    return total >= 1 && total < 86400 ? total : 210;
}

async function spotify(slot: any, index: number) {
    const text = (key: string) => String(slot[key] ?? "").trim();
    const track = text("track").match(/track[/:]([A-Za-z0-9]{22})/)?.[1];
    const info: { title?: string; cover?: string; } = track ? await trackInfo(track) : {};
    const own = text("largeImage");
    const ownCover = spotifyCover(own);
    const cover = ownCover ? `spotify:${ownCover}` : own ? await image(ASSET_APP, own) : `spotify:${info.cover ?? DEFAULT_COVER}`;
    const length = seconds(text("length")) * 1000;
    // The song starts over when it ends
    const start = Date.now() - (Date.now() - starts[index]) % length;
    const userId = bunny.metro.findByStoreName("UserStore")?.getCurrentUser()?.id;
    if (!userId) return null;
    return {
        name: "Spotify",
        type: 2,
        party: { id: `spotify:${userId}` },
        session_id: bunny.metro.findByStoreName("AuthenticationStore")?.getSessionId?.(),
        sync_id: track,
        // "Play on Spotify" needs a real track to open
        flags: track ? 48 : undefined,
        details: text("details") || info.title || "Spotify",
        state: text("state") || undefined,
        timestamps: { start, end: start + length },
        assets: { large_image: cover || undefined, large_text: text("largeText") || undefined },
    };
}

async function build(slot: any, index: number) {
    if (!slot.on) return null;
    if (slot.preset === "spotify") return spotify(slot, index);
    const text = (key: string) => String(slot[key] ?? "").trim();
    const [label, presetType, presetApp, site, presetDevice] = PRESETS[slot.preset] ?? PRESETS.none;
    const name = text("name") || (slot.preset !== "none" ? label : "");
    // Nothing is shown until there's something to show
    if (!name) return null;
    const appId = text("appId") || presetApp || "0";
    const assetApp = appId !== "0" ? appId : ASSET_APP;
    const extra = EXTRA[slot.preset];
    const icon = extra?.image ?? (site ? `https://www.google.com/s2/favicons?domain=${site}&sz=256` : "");
    const own = text("largeImage");
    const [large, small] = await Promise.all([
        own || !extra?.asset ? image(assetApp, own || icon) : extra.asset,
        image(assetApp, text("smallImage")),
    ]);
    const type = slot.type === "auto" ? presetType : Number(slot.type);
    // Only the console and headset presets set a device
    const platform = presetDevice || undefined;
    const mine = [1, 2].map(n => [text(`button${n}Text`), text(`button${n}Url`)]).filter(([t, url]) => t && /^https?:\/\//.test(url));
    const buttons = mine.length ? mine : extra?.buttons ?? [];
    return {
        name,
        // A device status with no application (VRChat, Meta Quest) is just the name and the device, with no ID at all
        application_id: appId === "0" && platform ? undefined : appId,
        type,
        url: type === 1 ? text("streamUrl") || undefined : undefined,
        // "Instance" means a match that will end, which a console or headset status isn't
        flags: platform ? undefined : 1,
        platform,
        details: text("details") || undefined,
        state: text("state") || undefined,
        timestamps: slot.showElapsed ? { start: starts[index] } : undefined,
        assets: { large_image: large, large_text: large ? text("largeText") || undefined : undefined, small_image: small, small_text: small ? text("smallText") || undefined : undefined },
        buttons: buttons.length ? buttons.map(([t]) => t) : undefined,
        metadata: buttons.length ? { button_urls: buttons.map(([, url]) => url) } : undefined,
    };
}

// Each slot is its own "connection", which is how Discord holds several activities at once
const send = (index: number, activity: object) => FluxDispatcher.dispatch({ type: "LOCAL_ACTIVITY_UPDATE", activity, socketId: `${SOCKET}:${index}` });

async function update() {
    const current = ++generation;
    clearTimeout(loop);
    const activities = await Promise.all(Array.from({ length: SLOTS }, (_, i) => build(store.slots[i], i).catch(e => {
        vendetta.logger.error(`CustomRPC: RPC ${i + 1} failed`, e);
        return null;
    })));
    if (!running || current !== generation) return;
    activities.forEach((activity: any, i) => {
        if (activity) {
            live.add(i);
            send(i, activity);
        } else if (live.delete(i)) send(i, {});
    });
    const ends = activities.map((a: any) => a?.timestamps?.end).filter(Boolean);
    if (ends.length) loop = setTimeout(update, Math.max(1000, Math.min(...ends) - Date.now() + 500));
}

function change(index: number, key: string, value: unknown) {
    store.slots[index][key] = value;
    if (key === "preset" || key === "track" || key === "on") starts[index] = Date.now();
    if (!running) return;
    clearTimeout(timer);
    timer = setTimeout(update, 1500);
}

function Choice({ title, value, options, onPick }: { title: string; value: string; options: string[][]; onPick: (value: string) => void; }) {
    const [open, setOpen] = React.useState(false);
    const chosen = options.find(([v]) => v === value)?.[1];
    return <TableRowGroup title={title}>
        <TableRow label={chosen ?? title} subLabel={open ? "Tap to close" : "Tap to change"} onPress={() => setOpen(!open)} />
        {open && options.map(([v, label]) => <TableRow key={v} label={label} onPress={() => { onPick(v); setOpen(false); }} />)}
    </TableRowGroup>;
}

function summary(slot: any) {
    const name = String(slot.name ?? "").trim();
    const what = slot.preset === "spotify" ? "Spotify" : name || (slot.preset !== "none" ? PRESETS[slot.preset]?.[0] : "");
    return !what ? "Empty" : slot.on ? what : `${what} (off)`;
}

function Settings() {
    vendetta.storage.useProxy(store);
    const [index, setIndex] = React.useState(0);
    const slot = store.slots[index];
    const isSpotify = slot.preset === "spotify";
    return <ReactNative.ScrollView contentContainerStyle={{ padding: 16 }}>
        <Stack spacing={16}>
            <TableRowGroup title="Your RPCs (tap one to edit it)">
                {Array.from({ length: SLOTS }, (_, i) => <TableRow key={i} label={`RPC ${i + 1}`} subLabel={summary(store.slots[i])}
                    trailing={i === index ? <Text variant="text-md/bold">✓</Text> : undefined} onPress={() => setIndex(i)} />)}
            </TableRowGroup>
            <TableRowGroup title={`RPC ${index + 1}`}>
                <TableSwitchRow label="Show this RPC" value={slot.on} onValueChange={(v: boolean) => change(index, "on", v)} />
                <TableRow label="Clear this RPC" onPress={() => Object.entries(DEFAULTS).forEach(([key, value]) => change(index, key, value))} />
            </TableRowGroup>
            <Choice key={`preset${index}`} title="Preset" value={slot.preset} options={Object.entries(PRESETS).map(([v, [label]]) => [v, label])} onPick={v => change(index, "preset", v)} />
            {!isSpotify && <>
                <Choice key={`type${index}`} title="Activity type" value={slot.type} options={TYPES} onPick={v => change(index, "type", v)} />
                <TableRowGroup title="Time">
                    <TableSwitchRow label="Show elapsed time" value={slot.showElapsed} onValueChange={(v: boolean) => change(index, "showElapsed", v)} />
                </TableRowGroup>
            </>}
            {(isSpotify ? SPOTIFY_FIELDS : FIELDS).map(([key, label]) => <Stack key={`${index}${isSpotify}${key}`} spacing={4}>
                <Text variant="text-sm/semibold">{label}</Text>
                <TextInput value={slot[key]} onChange={(v: string) => change(index, key, v)} />
            </Stack>)}
        </Stack>
    </ReactNative.ScrollView>;
}

export default {
    onLoad() {
        running = true;
        for (let i = 0; i < SLOTS; i++) starts[i] = Date.now();
        update().catch(e => vendetta.logger.error("CustomRPC failed", e));
    },
    onUnload() {
        running = false;
        clearTimeout(timer);
        clearTimeout(loop);
        live.forEach(i => send(i, {}));
        live.clear();
    },
    settings: Settings,
};
