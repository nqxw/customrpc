// SPDX-License-Identifier: GPL-3.0-or-later
// CustomRPC from Endcord Mobile, © 2026 rootpoi and contributors. Modified December 2026: standalone, with presets.

const bunny = (window as any).bunny;
const { React, ReactNative, FluxDispatcher } = bunny.metro.common;
const RN = ReactNative;
const parts = bunny.metro.common.components;

// Discord's components arrive as lazy proxies. React calls a proxy like a function, which fails ("target is not callable")
// when the real component is a memo/forwardRef object, or is missing. Each one is therefore unwrapped when first drawn,
// and swapped for a plain React Native stand-in if it can't be used.
const unwrap = (c: any, depth = 0): any => {
    if (!c || depth > 4) return null;
    if (typeof c === "string") return c;
    const tag = c.$$typeof;
    if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
    const name = String(tag?.description ?? tag);
    if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
    if (name.includes("memo")) { const inner = unwrap(c.type, depth + 1); return inner ? React.memo(inner, c.compare) : null; }
    return null;
};
const resolved: Record<string, any> = {};
function part(name: string, fallback: any): any {
    if (name in resolved) return resolved[name];
    let real: any = null;
    try { real = unwrap(parts?.[name]); } catch (e) { vendetta.logger.warn?.(`CustomRPC: ${name} unavailable`, e); }
    return resolved[name] = real ?? fallback;
}
const fbText = (p: any) => <RN.Text style={{ color: "#dbdee1", fontSize: p.variant?.startsWith?.("heading") ? 20 : 14, fontWeight: p.variant?.includes?.("bold") || p.variant?.includes?.("semibold") ? "600" : "400" }} selectable={p.selectable}>{p.children}</RN.Text>;
const fbStack = (p: any) => <RN.View style={{ gap: p.spacing ?? 8 }}>{p.children}</RN.View>;
const fbGroup = (p: any) => <RN.View style={{ marginVertical: 8 }}>
    {p.title ? <RN.Text style={{ color: "#949ba4", fontSize: 12, marginBottom: 4, marginHorizontal: 16 }}>{p.title}</RN.Text> : null}
    {p.children}
</RN.View>;
const fbRow = (p: any) => <RN.Pressable onPress={p.onPress} style={{ padding: 14 }}>
    <RN.Text style={{ color: "#f2f3f5", fontSize: 16 }}>{p.label}</RN.Text>
    {p.subLabel ? <RN.Text style={{ color: "#949ba4", fontSize: 12 }}>{p.subLabel}</RN.Text> : null}
</RN.Pressable>;
const fbSwitch = (p: any) => <RN.View style={{ padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
    <RN.View style={{ flex: 1, paddingRight: 8 }}>
        <RN.Text style={{ color: "#f2f3f5", fontSize: 16 }}>{p.label}</RN.Text>
        {p.subLabel ? <RN.Text style={{ color: "#949ba4", fontSize: 12 }}>{p.subLabel}</RN.Text> : null}
    </RN.View>
    <RN.Switch value={!!p.value} onValueChange={p.onValueChange} />
</RN.View>;
const fbInput = (p: any) => <RN.TextInput value={p.value} onChangeText={p.onChange} style={{ color: "#f2f3f5", backgroundColor: "#1e1f22", borderRadius: 8, padding: 10 }} placeholderTextColor="#949ba4" autoCapitalize="none" autoCorrect={false} />;

// Each wrapper picks the real component the first time it is drawn, so a failure never reaches React as a broken element type
function wrap(name: string, fallback: any) {
    const Wrapped = (props: any) => { const C = part(name, fallback); return <C {...props} />; };
    (Wrapped as any).displayName = `CustomRpc${name}`;
    return Wrapped;
}
const Text: any = wrap("Text", fbText);
const Stack: any = wrap("Stack", fbStack);
const TableRowGroup: any = wrap("TableRowGroup", fbGroup);
const TableRow: any = wrap("TableRow", fbRow);
const TableSwitchRow: any = wrap("TableSwitchRow", fbSwitch);
const TextInput: any = wrap("TextInput", fbInput);
const store = vendetta.plugin.storage as any;

// The cover rpc.py shows when a Spotify status has no track
const DEFAULT_COVER = "ab67616d0000b273f7f74100d5cc850e01172cbf";
const SOCKET = "customrpc:standalone";
const SLOTS = 5;
// Used only to turn image links into Discord image paths when no application is chosen
const ASSET_APP = "1108588077900898414";
// The pictures rpc.py uses for its Spotify status
const SPOTIFY_ICON = "https://raw.githubusercontent.com/selfhst/icons/main/png/spotify.png";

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
    // No public application ID, so like Netflix it uses the shared application and shows its own picture
    claude: ["Claude", 0, "", "claude.ai"],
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
    // A PlayStation 5 game, as Discord shows one: Discord's own Grand Theft Auto VI application (from its list of detectable games), with the PlayStation 5 device
    gta6: ["Grand Theft Auto VI", 0, "1445160676522856458", "rockstargames.com", "ps5"],
};
// The picture a preset uses instead of its site's icon. Presets never add buttons of their own; only the ones you write are sent
const EXTRA: Record<string, { image?: string; asset?: string; small?: string; smallText?: string; }> = {
    xbox: {},
    ps5: {},
    ps4: {},
    // The game's icon as Discord itself has it (the icon hash of its detectable application). No small picture
    gta6: { image: "https://cdn.discordapp.com/app-icons/1445160676522856458/251322eb2a778edc62ecce8d791e3701.png?size=512" },
    youtube: { image: "https://www.youtube.com/s/desktop/6e3eeab2/img/favicon_144x144.png" },
    twitch: { image: "https://static-cdn.jtvnw.net/ttv-boxart/Twitch-285x380.png" },
    netflix: { image: "https://assets.nflxext.com/ffe/siteui/common/icons/nficon2016.png" },
    roblox: {},
    minecraft: {},
    fortnite: {},
    valorant: {},
    league: {},
    // A real picture: the "crunchyroll" asset name rpc.py uses showed as an empty space on a phone
    crunchyroll: { image: "https://raw.githubusercontent.com/selfhst/icons/main/png/crunchyroll.png" },
    quest: { image: "https://static.xx.fbcdn.net/rsrc.php/v3/y2/r/y69PlA_drVE.png" },
    vscode: {},
    // Claude's mark, 512 by 512 with a clear background, so it stays sharp at every size Discord draws it
    claude: { image: "https://raw.githubusercontent.com/selfhst/icons/main/png/claude.png" },
};
const TYPES = [["auto", "From the preset"], ["0", "Playing"], ["1", "Streaming"], ["2", "Listening to"], ["3", "Watching"], ["5", "Competing in"]];
const FIELDS = [
    ["name", "Name (blank uses the preset's)"], ["details", "Details"], ["state", "State"], ["streamUrl", "Stream link (for Streaming)"],
    ["start", "Start: how far in it already is (00:01:30, 1:30, 90s, 1h30m), or a date like 2026-12-15 20:00"],
    ["end", "End: the full length, so the bar ends there (00:03:45, 3:45, 45m), or a date like 2026-12-15 22:00"],
    ["largeImage", "Large image link"], ["largeText", "Large image text"], ["smallImage", "Small image link"], ["smallText", "Small image text"],
    ["button1Text", "First button text"], ["button1Url", "First button link"], ["button2Text", "Second button text"], ["button2Url", "Second button link"],
    ["appId", "Application ID (blank uses the preset's)"],
];
// The Spotify preset has its own fields: Discord draws that card itself
const SPOTIFY_FIELDS = [
    ["name", "Name (blank is Spotify)"],
    ["start", "Start: how far into the song you are (00:01:30 or 1:30), or a date like 2026-12-15 20:00"],
    ["end", "End: the song's full length (00:03:45 or 3:45), or a date like 2026-12-15 22:00"],
    ["track", "Spotify track link (fills in the title and cover)"], ["details", "Song title (blank uses the track's)"], ["state", "Artist"],
    ["largeText", "Album"], ["length", "Track length, like 3:25 or 00:03:25"], ["largeImage", "Cover image link (blank uses the track's)"],
    ["button1Text", "Button 1 text"], ["button1Url", "Button 1 link"], ["button2Text", "Button 2 text"], ["button2Url", "Button 2 link"],
];
const DEFAULTS: Record<string, unknown> = { episode: "", rawEpisode: false, joinEpisode: false, realCard: false, on: true, preset: "none", type: "auto", showElapsed: true, ...Object.fromEntries([...FIELDS, ...SPOTIFY_FIELDS].map(([key]) => [key, ""])) };

// Settings from before there were slots become the first one
if (!store.slots) store.slots = Array.from({ length: SLOTS }, (_, i) =>
    Object.fromEntries(Object.entries(DEFAULTS).map(([key, value]) => [key, (i === 0 ? store[key] : undefined) ?? value])));
for (let i = 0; i < SLOTS; i++) {
    store.slots[i] ??= {};
    for (const key in DEFAULTS) store.slots[i][key] ??= DEFAULTS[key];
    if (!PRESETS[store.slots[i].preset]) store.slots[i].preset = "none";
}

// Your own presets: a whole RPC kept under a name, to load into any slot later
// The list is kept as text: a string can't be broken by how the app's storage wraps arrays and objects
const savedPresets = (): Array<{ label: string; data: Record<string, unknown>; }> => {
    try {
        const list = JSON.parse(String(store.savedJson ?? "[]"));
        return Array.isArray(list) ? list.filter(p => p && typeof p.label === "string" && p.data && typeof p.data === "object") : [];
    } catch { return []; }
};
const writeSaved = (list: unknown[]) => { store.savedJson = JSON.stringify(list); };
const cache = new Map<string, string>();
const failed = new Map<string, number>();
const tracks = new Map<string, { title?: string; cover?: string; }>();
const live = new Set<number>();
const problems: string[] = [];
const sent: Record<number, object | null> = {};
const starts: number[] = [];
let running = false;
let generation = 0;
let timer: any;
let loop: any;

/** A request that never answers would leave the status unsent, so each one is given up on after a while */
const REQUEST_LIMIT = 8000;
function inTime<T>(request: Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        const giveUp = setTimeout(() => reject(new Error("no answer in time")), REQUEST_LIMIT);
        Promise.resolve(request).then(
            value => { clearTimeout(giveUp); resolve(value); },
            error => { clearTimeout(giveUp); reject(error); });
    });
}
/** How often each picture or track has failed, so it is retried a few times and then left alone */
const tries = new Map<string, number>();
const RETRIES = 5;
const failure = (key: string) => {
    tries.set(key, (tries.get(key) ?? 0) + 1);
    failed.set(key, Date.now() + 60000);
};

async function image(appId: string, link: string) {
    if (!/^https?:\/\//.test(link)) return link || undefined;
    // A picture's own page on imgur isn't the picture
    const imgur = /^https?:\/\/(?:www\.)?imgur\.com\/([A-Za-z0-9]+)(\.[a-z0-9]+)?\/?$/i.exec(link);
    const url = imgur ? `https://i.imgur.com/${imgur[1]}${imgur[2] ?? ".png"}` : link;
    // Discord's own attachments are used as they are, with nothing to upload
    const attachment = /^https?:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\/attachments\/(\d+)\/(\d+)\/([^?\s]+)/.exec(url);
    if (attachment) return `mp:attachments/${attachment[1]}/${attachment[2]}/${attachment[3]}`;
    if (!cache.has(url) && !((failed.get(url) ?? 0) > Date.now())) {
        try {
            const http = bunny.metro.findByProps("getAPIBaseURL", "get");
            // A preset's own application sometimes refuses the upload, so the shared one is the second try
            for (const app of appId === ASSET_APP ? [appId] : [appId, ASSET_APP]) {
                try {
                    const res: any = await inTime(http.post({ url: `/applications/${app}/external-assets`, body: { urls: [url] } }));
                    const body = res?.body ?? res;
                    const item = Array.isArray(body) ? body[0] : (body?.assets ?? body?.external_assets ?? [body])[0];
                    const path = item?.external_asset_path ?? item?.externalAssetPath ?? item?.path;
                    if (typeof path === "string" && path) { cache.set(url, path.startsWith("mp:") ? path : `mp:${path}`); break; }
                } catch (e: any) {
                    problems.push(`Image ${url.slice(0, 60)} with app ${app}: ${e?.body?.message ?? e?.message ?? e}`);
                }
            }
        } catch (e) {
            vendetta.logger.warn("CustomRPC couldn't load an image", e);
        }
        if (!cache.has(url)) failure(url);
        else failed.delete(url);
        problems.splice(0, problems.length - 6);
    }
    return cache.get(url);
}

// A Spotify cover is named by the last part of its address
const spotifyCover = (url: string) => url.match(/^(?:spotify:|https:\/\/(?:i\.scdn\.co|[\w-]+\.spotifycdn\.com)\/image\/)([0-9a-f]+)/)?.[1];

/** The title and cover of a track, from Spotify's public embed information; nothing is signed in */
async function trackInfo(id: string) {
    const key = `track:${id}`;
    if (!tracks.has(id) && !((failed.get(key) ?? 0) > Date.now())) {
        try {
            const res: any = await inTime(fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${id}`));
            if (res.ok === false) throw new Error(`Spotify answered ${res.status}`);
            const data: any = await inTime(res.json());
            tracks.set(id, { title: data.title, cover: spotifyCover(String(data.thumbnail_url ?? "")) });
            failed.delete(key);
        } catch (e: any) {
            failure(key);
            problems.push(`Track lookup: ${e?.message ?? e}`);
            problems.splice(0, problems.length - 6);
            vendetta.logger.warn("CustomRPC couldn't look up the track", e);
        }
    }
    return tracks.get(id) ?? {};
}

function seconds(value: string) {
    // Written like 3:25, 03:25, 00:03:25, 205 or 3m25s; anything else falls back to a typical song length
    const m = moment(value);
    return m && "seconds" in m && m.seconds >= 1 && m.seconds < 86400 ? Math.round(m.seconds) : 210;
}

/** No limit on how long a length can be typed; only a number too big for a computer to hold (past 10^308) is refused */
const MAX_SECONDS = Infinity;

/**
 * A moment typed by hand: how long (1:30, 1:02:03, 90s, 5m, 2h, 1d) or a date and time (2026-12-15 20:00, in this phone's time).
 * Returns seconds for a length, or a time in milliseconds for a date; nothing when it isn't either.
 */
function moment(value: string): { seconds: number; } | { at: number; } | undefined {
    // Tolerates full-width digits and colons, a comma as the decimal point, stray spaces, and a leading + (1 : 30, 00:00:00)
    const text = value.normalize("NFKC").trim().toLowerCase().replace(/\s*:\s*/g, ":").replace(/^\+/, "").replace(/(\d),(\d)/g, "$1.$2");
    if (!text || ["clear", "none", "off", "-", "reset"].includes(text)) return undefined;
    if (["start", "now", "up"].includes(text)) return { seconds: 0 };
    const date = /^(\d{4})-(\d{2})-(\d{2})(?:[ t](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(text);
    if (date) {
        const [, y, mo, d, h = "0", mi = "0", se = "0"] = date;
        const when = new Date(+y, +mo - 1, +d, +h, +mi, +se);
        // 2026-02-31 or month 13 would otherwise roll over into some other day
        const real = when.getMonth() === +mo - 1 && when.getDate() === +d && +h < 24 && +mi < 60 && +se < 60;
        return real ? { at: when.getTime() } : undefined;
    }
    let seconds: number;
    if (text.includes(":")) {
        // 1:30, 01:02:03, 1:00:00:00 (days); a part past 59 carries over, so 99:99 still works
        const parts = text.split(":");
        if (parts.length > 4 || !parts.every(p => /^\d+(\.\d+)?$/.test(p))) return undefined;
        const nums = parts.map(Number);
        seconds = nums.length === 4 ? nums[0] * 86400 + (nums[1] * 60 + nums[2]) * 60 + nums[3] : nums.reduce((total, n) => total * 60 + n, 0);
    } else {
        // 1h30m, 90m, 45s, 1d
        const units = /^(?:(\d+(?:\.\d+)?)d)?(?:(\d+(?:\.\d+)?)h)?(?:(\d+(?:\.\d+)?)m)?(?:(\d+(?:\.\d+)?)s)?$/.exec(text);
        if (units && (units[1] || units[2] || units[3] || units[4])) {
            seconds = Number(units[1] ?? 0) * 86400 + Number(units[2] ?? 0) * 3600 + Number(units[3] ?? 0) * 60 + Number(units[4] ?? 0);
        } else if (/^\d+(\.\d+)?$/.test(text)) {
            // A plain number is seconds; a huge one is milliseconds
            seconds = Number(text) >= 1e11 ? Number(text) / 1000 : Number(text);
        } else return undefined;
    }
    return Number.isFinite(seconds) && seconds >= 0 && seconds <= MAX_SECONDS ? { seconds } : undefined;
}

/** The start and end of a status you set by hand. Both count from when you set them, so nothing drifts when it's sent again */
function times(slot: any, index: number) {
    const anchor = starts[index];
    const from = moment(String(slot.start ?? ""));
    const to = moment(String(slot.end ?? ""));
    let start = from ? "at" in from ? from.at : anchor - from.seconds * 1000 : undefined;
    let end: number | undefined;
    if (to) {
        if ("at" in to) end = to.at;
        else {
            // The end is the bar's full length, counted from its start (rpc.py's "elapsed total"); shorter than what's elapsed means the bar is full
            const elapsed = from && "seconds" in from ? from.seconds : 0;
            end = (start ?? anchor) + Math.max(to.seconds, elapsed) * 1000;
        }
        start ??= anchor;
    }
    // An end that has passed, or comes before the start, isn't sent; the status keeps counting up instead
    // The latest moment a date can hold, so an end of any size stays a valid time
    if (end !== undefined) end = Math.min(end, 8.64e15);
    if (end !== undefined && (end <= Date.now() || start === undefined || end <= start)) end = undefined;
    if (start !== undefined && start > Date.now() + 366 * 86400000) start = undefined;
    // A start that is further back than 1970 can't be drawn, so it stops at the earliest moment there is
    if (start !== undefined && start < 1000) start = 1000;
    if (start === undefined && !slot.showElapsed) return undefined;
    return { start: start ?? anchor, end };
}

async function spotify(slot: any, index: number) {
    const text = (key: string) => cut(String(slot[key] ?? "").trim(), key.endsWith("Url") || key === "track" || key === "largeImage" ? 512 : key.endsWith("Text") && key.startsWith("button") ? 32 : 128);
    const track = text("track").match(/track[/:]([A-Za-z0-9]{22})/)?.[1];
    const info: { title?: string; cover?: string; } = track ? await trackInfo(track) : {};
    const own = text("largeImage");
    const ownCover = spotifyCover(own);
    const coverHash = ownCover ?? (own ? undefined : info.cover ?? DEFAULT_COVER);
    // Where the song starts and ends: by what's typed, counted from when it was set, and repeated when it ends
    const anchor = starts[index];
    const from = moment(text("start"));
    const to = moment(text("end"));
    const songStart = from ? "at" in from ? from.at : anchor - from.seconds * 1000 : anchor;
    let length = seconds(text("length")) * 1000;
    if (to) {
        // The end is the song's full length, as in rpc.py
        const total = "at" in to ? to.at - songStart : Math.max(to.seconds, from && "seconds" in from ? from.seconds : 0) * 1000;
        if (total >= 1000 && total < 86_400_000) length = total;
    }
    const position = Math.max(0, Date.now() - songStart) % length;
    const start = Date.now() - position;
    const timestamps = { start, end: start + length };
    const userId = bunny.metro.findByStoreName("UserStore")?.getCurrentUser()?.id;
    const title = pad(text("details") || info.title || "Spotify");

    // The real card is always titled Spotify, so a name of your own uses the picture style
    if (slot.realCard && !renamed(slot)) {
        // Discord's own Spotify card, in the shape rpc.py sends it: the name Spotify, Listening, no application, flags 48, a
        // party of spotify:<your id> and a spotify: cover. It carries no id of its own, so Discord treats it as Spotify
        if (!userId) return null;
        const cover = ownCover ? `spotify:${ownCover}` : own ? await image(ASSET_APP, own) : `spotify:${coverHash}`;
        return {
            name: "Spotify",
            type: 2,
            party: { id: `spotify:${userId}` },
            session_id: bunny.metro.findByStoreName("AuthenticationStore")?.getSessionId?.(),
            sync_id: track,
            metadata: track ? { type: "track" } : undefined,
            flags: 48,
            details: title,
            state: pad(text("state")),
            timestamps,
            assets: { large_image: cover || undefined, large_text: text("largeText") || undefined },
        };
    }
    // The way rpc.py does it, which shows on every Discord: an application's own status with the Spotify logo and the
    // cover as pictures, because a picture link needs an application to be shown
    const [logo, cover] = await Promise.all([
        image(ASSET_APP, SPOTIFY_ICON),
        coverHash ? image(ASSET_APP, `https://i.scdn.co/image/${coverHash}`) : own ? image(ASSET_APP, own) : undefined,
    ]);
    // Only the buttons you write are sent; the card brings none of its own
    const buttons = [1, 2].map(n => [text(`button${n}Text`).slice(0, 32), text(`button${n}Url`)]).filter(([t, url]) => t && /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(url));
    return {
        name: text("name") || "Spotify",
        application_id: ASSET_APP,
        type: 2,
        flags: 1,
        details: title,
        state: pad(text("state")),
        timestamps,
        // The cover is the large picture with the Spotify logo in its corner; with no cover, the logo takes its place
        assets: { large_image: cover || logo, large_text: text("largeText") || "Spotify", small_image: cover ? logo : undefined, small_text: cover ? "Spotify" : undefined },
        buttons: buttons.length ? buttons.map(([t]) => t) : undefined,
        metadata: buttons.length ? { button_urls: buttons.map(([, url]) => url) } : undefined,
    };
}

/** Cuts to a length without leaving half an emoji at the end, which Discord can't draw */
const cut = (value: string, length: number) => {
    const out = value.slice(0, length);
    return /[\uD800-\uDBFF]$/.test(out) ? out.slice(0, -1) : out;
};

// Discord needs at least two characters in details and state, or it drops the status for everyone else
const pad = (v: string) => v ? v.length < 2 ? `${v}\u200a` : v : undefined;

/**
 * Writes an episode the way Crunchyroll shows it, as rpc.py does. "S2E5 - Title", "S02-E05", "S39182982E928203829", "2x5", "ep 5" and
 * "S3" become "Season 2, Episode 5 — Title", "Episode 5" or "Season 3", with numbers of any length. Anything else
 * ("hi", "Finale", "Part 2") is shown exactly as it was typed.
 */
function crEpisode(raw: string) {
    const v = raw.trim();
    if (!v) return "";
    if (/season/i.test(v) && /episode/i.test(v)) return cut(v, 128);
    // Numbers are kept as digits, so a very long one is never turned into 1e+21, and 007 reads as 7
    const num = (d: string) => d.replace(/^0+(?=\d)/, "");
    const named = (base: string, title?: string) => cut(title?.trim() ? `${base} — ${title.trim()}` : base, 128);
    const tail = "(?:\\s*[-–—:]\\s*(.*))?$";
    const sep = "[\\s._-]*";
    let m = new RegExp(`^s(\\d+)${sep}e(?:p|pisode)?${sep}(\\d+)${tail}`, "i").exec(v) ?? new RegExp(`^(\\d+)\\s*x\\s*(\\d+)${tail}`, "i").exec(v);
    if (m) return named(`Season ${num(m[1])}, Episode ${num(m[2])}`, m[3]);
    m = new RegExp(`^e(?:p|pisode)?\\s*(\\d+)${tail}`, "i").exec(v);
    if (m) return named(`Episode ${num(m[1])}`, m[2]);
    m = new RegExp(`^s(?:eason)?\\s*(\\d+)${tail}`, "i").exec(v);
    // "S2-5" could mean anything, so a season followed by only a number is left as typed
    return m && !/^\d+$/.test(m[2]?.trim() ?? "") ? named(`Season ${num(m[1])}`, m[2]) : cut(v, 128);
}

/** The line the Episode field gives: written out as Crunchyroll does, or exactly as typed when that switch is on */
function episodeLine(slot: any) {
    if (slot.preset !== "crunchyroll") return "";
    const typed = cut(String(slot.episode ?? "").trim(), 128);
    return slot.rawEpisode ? typed : crEpisode(typed);
}

/**
 * The status line and the picture's text when the Episode and State fields are both in use: State takes the status line and
 * the episode moves to the picture's text. They are joined on the status line when asked, or when the episode would
 * otherwise be lost (no picture, or Large image text is filled in too).
 */
function episodeLines(state: string, largeText: string, episode: string, join: boolean, hasPicture: boolean) {
    const joined = !!state && !!episode && (join || !hasPicture || !!largeText);
    return { state: joined ? cut(`${episode} · ${state}`, 128) : state || episode, largeText: largeText || episode };
}

/** What the card will show for this episode, said under the box. It assumes the preset's picture loads */
function episodePreview(slot: any) {
    const episode = episodeLine(slot);
    if (!episode) return undefined;
    const field = (key: string) => cut(String(slot[key] ?? "").trim(), 128);
    const lines = episodeLines(field("state"), field("largeText"), episode, !!slot.joinEpisode, true);
    return lines.largeText === lines.state ? `Shows as: ${lines.state}` : `Status line: ${lines.state}\nPicture text: ${lines.largeText}`;
}

const typedAppId = (value: string) => /^\d{5,24}$/.test(value) ? value : "";

/** Whether the Name field holds something other than the preset's own name */
function renamed(slot: any) {
    const name = String(slot.name ?? "").trim();
    return !!name && name.toLowerCase() !== (PRESETS[slot.preset]?.[0] ?? "").toLowerCase();
}

/** Said under the Name box, so it's clear what a name of your own changes */
function nameInfo(slot: any) {
    if (!renamed(slot)) return undefined;
    if (slot.preset === "spotify") return !slot.realCard ? undefined : "Discord's own Spotify card always says Spotify, so with your name it is sent as a plain status with the logo and cover as pictures";
    const [label, , presetApp] = PRESETS[slot.preset] ?? PRESETS.none;
    if (typedAppId(String(slot.appId ?? "").trim())) return "Discord may show your Application ID's own name instead. Clear it if your name doesn't appear";
    return presetApp ? `Sent without ${label}'s application so your name shows. The picture stays` : undefined;
}

async function build(slot: any, index: number) {
    if (!slot.on) return null;
    if (slot.preset === "spotify") return spotify(slot, index);
    // Discord drops an activity with fields past its limits, so cut them to fit
    const LIMITS: Record<string, number> = { button1Text: 32, button2Text: 32, button1Url: 512, button2Url: 512, streamUrl: 512, appId: 24 };
    const text = (key: string) => cut(String(slot[key] ?? "").trim(), LIMITS[key] ?? 128);
    const web = (url: string) => /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(url) ? url : "";
    const [label, presetType, presetApp, site, presetDevice] = PRESETS[slot.preset] ?? PRESETS.none;
    const name = text("name") || (slot.preset !== "none" ? label : "");
    // Nothing is shown until there's something to show
    if (!name) return null;
    // A recognised application (Crunchyroll, a game) can make Discord show its own name instead of yours, so a name you
    // write yourself is sent under the shared application, unless you typed an application ID of your own
    const appId = typedAppId(text("appId")) || (presetApp && renamed(slot) ? ASSET_APP : presetApp) || "0";
    const assetApp = appId !== "0" ? appId : ASSET_APP;
    const extra = EXTRA[slot.preset];
    const icon = extra?.image ?? (site ? `https://www.google.com/s2/favicons?domain=${site}&sz=256` : "");
    const own = text("largeImage");
    const [large, small] = await Promise.all([
        own || !extra?.asset ? image(assetApp, own || icon) : extra.asset,
        image(assetApp, text("smallImage") || extra?.small || ""),
    ]);
    const type = slot.type === "auto" ? presetType : Number(slot.type);
    const episode = episodeLine(slot);
    const lines = episodeLines(text("state"), text("largeText"), episode, !!slot.joinEpisode, !!large);
    // Only the console and headset presets set a device
    const platform = presetDevice || undefined;
    const mine = [1, 2].map(n => [text(`button${n}Text`), text(`button${n}Url`)]).filter(([t, url]) => t && web(url));
    const buttons = mine;
    return {
        name,
        // A device status with no application (VRChat, Meta Quest) is just the name and the device, with no ID at all
        application_id: appId !== "0" ? appId : buttons.length || [large, small].some(v => typeof v === "string" && v.startsWith("mp:")) ? ASSET_APP : platform ? undefined : appId,
        type,
        // A Streaming status with no link is drawn as plain "Playing", so one is filled in, as rpc.py does
        url: type === 1 ? web(text("streamUrl")) || (slot.preset === "youtube" ? "https://www.youtube.com/watch?v=dQw4w9WgXcQ" : "https://twitch.tv/directory") : undefined,
        // "Instance" means a match that will end, which a console or headset status isn't
        flags: platform ? undefined : 1,
        platform,
        details: pad(text("details")),
        state: pad(lines.state),
        timestamps: times(slot, index),
        assets: { large_image: large, large_text: large ? lines.largeText || (slot.preset === "gta6" ? "Grand Theft Auto VI" : undefined) : undefined, small_image: small, small_text: small ? text("smallText") || extra?.smallText || undefined : undefined },
        buttons: buttons.length ? buttons.map(([t]) => t) : undefined,
        metadata: buttons.length ? { button_urls: buttons.map(([, url]) => url) } : undefined,
    };
}

/** Discord's own Spotify card is sent as it is, with no id added, like rpc.py sends it */
const isSpotifyCard = (a: any) => a?.name === "Spotify" && a?.type === 2 && String(a?.party?.id ?? "").startsWith("spotify:");

// Each slot is its own "connection", which is how Discord holds several activities at once
const send = (index: number, activity: object) => FluxDispatcher.dispatch({ type: "LOCAL_ACTIVITY_UPDATE", activity: Object.keys(activity).length && !isSpotifyCard(activity) ? { id: `customrpc-${index}`, ...activity } : activity, pid: 90000 + index, socketId: `${SOCKET}:${index}` });

async function update() {
    const current = ++generation;
    clearTimeout(loop);
    // Each status goes out as soon as it is ready, so a slow picture in one doesn't hold back the others
    const activities = await Promise.all(Array.from({ length: SLOTS }, (_, i) => build(store.slots[i], i).catch(e => {
        vendetta.logger.error(`CustomRPC: RPC ${i + 1} failed`, e);
        return null;
    }).then((activity: any) => {
        if (!running || current !== generation) return activity;
        sent[i] = activity;
        if (activity) {
            live.add(i);
            send(i, activity);
        } else if (live.delete(i)) send(i, {});
        return activity;
    })));
    if (!running || current !== generation) return;
    const ends = activities.map((a: any) => a?.timestamps?.end).filter(Boolean);
    // A timer can't be set further out than about 24 days (past that it would fire at once, over and over), so a far-off end is checked again in six hours
    // A picture or track that failed is tried again once its minute is over
    for (const [key, at] of failed) if (at > Date.now() && (tries.get(key) ?? 0) < RETRIES) ends.push(at);
    if (ends.length) loop = setTimeout(update, Math.min(6 * 3600_000, Math.max(1000, Math.min(...ends) - Date.now() + 500)));
}

// Leftovers from an earlier preset (its name, picture, ID, links) would override the new one, so a new preset starts clean
const PRESET_RESET = ["episode", "rawEpisode", "joinEpisode", "start", "end", "name", "type", "appId", "largeImage", "largeText", "smallImage", "smallText", "streamUrl", "button1Text", "button1Url", "button2Text", "button2Url", "track", "length"];

function applyNow() {
    clearTimeout(timer);
    if (running) update().catch(e => vendetta.logger.error("CustomRPC failed", e));
}

function change(index: number, key: string, value: unknown) {
    if (key === "preset" && store.slots[index].preset !== value) PRESET_RESET.forEach(k => store.slots[index][k] = DEFAULTS[k]);
    // The app's storage throws on a null, so a missing value becomes the default
    store.slots[index][key] = value ?? DEFAULTS[key];
    if (key === "preset" || key === "track" || key === "on" || key === "start" || key === "end") starts[index] = Date.now();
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

/** Says why a field would be ignored, so a silent skip isn't a surprise */
function hint(key: string, value: string) {
    if (!value) return "";
    if (key === "track") return /track[/:][A-Za-z0-9]{22}/.test(value) ? "" : "Not used: paste the full track link, like https://open.spotify.com/track/… (short spotify.link addresses don't work)";
    if (key === "appId") return /^\d{5,24}$/.test(value) ? "" : "Not used: an application ID is only digits";
    if (/Url$|^streamUrl$/.test(key)) return /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(value) ? "" : "Not used: the link must start with https://";
    if (/Image$/.test(key)) return /^(https?:\/\/|mp:|spotify:|[\w-]+$)/.test(value) ? "" : "Not used: use a link that starts with https://";
    if (key === "start" || key === "end") {
        const m = moment(value);
        if (!m) return /^(clear|none|off|-|reset)$/i.test(value) ? "" : "Not used: write it like 00:03:25, 1:30, 5m, 2h or 2026-12-15 20:00";
        return key === "end" && "seconds" in m && m.seconds === 0 ? "Not used: an end of 0 is already over" : "";
    }
    // Past Discord's limits a field is cut, so say so rather than let it look like a bug
    const limit = /^button\dText$/.test(key) ? 32 : /Url$|^track$|Image$/.test(key) ? 512 : key === "appId" ? 24 : 128;
    if (value.length > limit && !/^(start|end)$/.test(key)) return `Only the first ${limit} characters are sent`;
    if (key === "length") { const m = moment(value); return m && "seconds" in m && m.seconds >= 1 && m.seconds < 86400 ? "" : "Not used: write it like 3:25 or 00:03:25"; }
    return "";
}

function savePreset(index: number) {
    const slot = store.slots[index];
    const label = String(slot.name || PRESETS[slot.preset]?.[0] || "").trim().slice(0, 40) || `RPC ${index + 1}`;
    const data: Record<string, unknown> = {};
    for (const key in DEFAULTS) if (key !== "on") data[key] = slot[key];
    const list = savedPresets();
    const at = list.findIndex(p => p.label === label);
    if (at >= 0) list[at] = { label, data };
    else if (list.length < 20) list.push({ label, data });
    else return ReactNative.Alert.alert("Too many", "Remove a saved preset before saving another.");
    writeSaved(list);
    ReactNative.Alert.alert("Saved", `"${label}" is in your saved presets.`);
}

function loadPreset(index: number, saved: { data: Record<string, unknown>; }) {
    // The preset goes first, since choosing one clears what the last one left behind
    const { preset, ...rest } = saved.data;
    change(index, "preset", PRESETS[preset as string] ? preset : "none");
    for (const key in DEFAULTS) if (key !== "on" && key !== "preset") change(index, key, key in rest ? rest[key] : DEFAULTS[key]);
    change(index, "on", true);
}

function summary(slot: any) {
    const name = String(slot.name ?? "").trim();
    const what = slot.preset === "spotify" ? name || "Spotify" : name || (slot.preset !== "none" ? PRESETS[slot.preset]?.[0] : "");
    return !what ? "Empty" : slot.on ? what : `${what} (off)`;
}

/**
 * A text box that keeps what is typed in its own state. A box fed straight from the saved settings can hand the old text
 * back while the save is still going through, which erased each letter as it was typed. It follows the saved value only
 * when that changed from somewhere else (Clear, a preset, a saved preset).
 */
function Field({ index, name, label, value, note, info }: { index: number; name: string; label: string; value: unknown; note?: string; info?: string; }) {
    const saved = value == null ? "" : String(value);
    const [text, setText] = React.useState(saved);
    const mine = React.useRef(saved);
    React.useEffect(() => {
        if (saved !== mine.current) {
            mine.current = saved;
            setText(saved);
        }
    }, [saved]);
    return <Stack spacing={4}>
        <Text variant="text-sm/semibold">{label}</Text>
        <TextInput value={text} onChange={(v: string) => {
            const next = typeof v === "string" ? v : String(v ?? "");
            mine.current = next;
            setText(next);
            change(index, name, next);
        }} />
        {note ? <Text variant="text-sm/medium" color="text-danger">{note}</Text> : null}
        {info ? <Text variant="text-sm/medium" color="text-muted">{info}</Text> : null}
        <RN.Pressable accessibilityRole="button" accessibilityLabel={`Clear ${label}`} disabled={!text} onPress={() => {
            mine.current = "";
            setText("");
            change(index, name, "");
        }} hitSlop={8} style={{ alignSelf: "flex-start", paddingVertical: 4, paddingHorizontal: 12, borderRadius: 6, backgroundColor: "#4e5058", opacity: text ? 1 : 0.4 }}>
            <RN.Text style={{ color: "#f2f3f5", fontSize: 13, fontWeight: "600" }}>Clear</RN.Text>
        </RN.Pressable>
    </Stack>;
}

function copyDetails(index: number) {
    const slot = store.slots[index];
    const text = [`CustomRpc+ RPC ${index + 1}, preset ${slot.preset}`, sent[index] ? JSON.stringify(sent[index], null, 1) : "Nothing is being sent", ...problems].join("\n");
    try {
        bunny.metro.common.clipboard.setString(text);
        bunny.ui?.toasts?.showToast?.("Copied");
    } catch {
        ReactNative.Alert.alert("Details", text);
    }
}

function Settings() {
    vendetta.storage.useProxy(store);
    const [index, setIndex] = React.useState(0);
    const slot = store.slots[index] ?? (store.slots[index] = { ...DEFAULTS });
    const isSpotify = slot.preset === "spotify";
    return <ReactNative.ScrollView contentContainerStyle={{ padding: 16 }}>
        <Stack spacing={16}>
            <TableRowGroup title="Your RPCs (tap one to edit it) · build 2026-12-22 f">
                {Array.from({ length: SLOTS }, (_, i) => <TableRow key={i} label={`RPC ${i + 1}`} subLabel={summary(store.slots[i])}
                    trailing={i === index ? <RN.Text style={{ color: "#23a55a", fontSize: 18, fontWeight: "700" }}>✓</RN.Text> : undefined} onPress={() => setIndex(i)} />)}
            </TableRowGroup>
            <TableRowGroup title={`RPC ${index + 1}`}>
                <TableSwitchRow label="Show this RPC" value={slot.on} onValueChange={(v: boolean) => change(index, "on", v)} />
                <TableRow label="Show what is being sent" subLabel="For finding out why a preset looks wrong" onPress={() => ReactNative.Alert.alert(`RPC ${index + 1}`,
                    (sent[index] ? JSON.stringify(sent[index], null, 1) : "Nothing is being sent (it is off or empty)") + (problems.length ? `\n\nProblems:\n${problems.join("\n")}` : ""))} />
                <TableRow label="Copy what is being sent" subLabel={problems.length ? `Last problem: ${problems[problems.length - 1].slice(0, 90)}` : "Handy to send along if a preset doesn't show"} onPress={() => copyDetails(index)} />
                <TableRow label="Apply now" subLabel="Changes apply by themselves after a moment" onPress={applyNow} />
                <TableRow label="Clear this RPC" onPress={() => Object.entries(DEFAULTS).forEach(([key, value]) => change(index, key, value))} />
            </TableRowGroup>
            <Choice key={`preset${index}`} title="Preset" value={slot.preset} options={Object.entries(PRESETS).map(([v, [label]]) => [v, label])} onPick={v => change(index, "preset", v)} />
            {slot.preset === "crunchyroll" ? <>
                <Field key={`episode${index}`} index={index} name="episode" label="Episode or season (S2E5 - Title, 2x5, Ep 5, S3, or any text)" value={slot.episode}
                    info={episodePreview(slot)}
                    note={String(slot.episode ?? "").trim().length > 128 ? "Only the first 128 characters are sent" : undefined} />
                <TableRowGroup title="Episode style">
                    <TableSwitchRow label="Show the episode exactly as typed" subLabel="Off writes S2E5 as Season 2, Episode 5" value={!!slot.rawEpisode} onValueChange={(v: boolean) => change(index, "rawEpisode", v)} />
                    <TableSwitchRow label="Episode and State on one line" subLabel="On: Episode · State. Off: State on the status line, the episode in the picture's text" value={!!slot.joinEpisode} onValueChange={(v: boolean) => change(index, "joinEpisode", v)} />
                </TableRowGroup>
            </> : null}
            <TableRowGroup title="Saved presets">
                <TableRow label="Save this RPC as a preset" subLabel="Named after its name; saving again replaces it" onPress={() => savePreset(index)} />
                {savedPresets().map((p, i) => <TableRow key={`${i}${p.label}`} label={p.label} subLabel={`Tap to use in RPC ${index + 1}`}
                    onPress={() => ReactNative.Alert.alert(p.label, undefined, [
                        { text: "Cancel", style: "cancel" },
                        { text: "Delete", style: "destructive", onPress: () => writeSaved(savedPresets().filter((_, at) => at !== i)) },
                        { text: `Use in RPC ${index + 1}`, onPress: () => loadPreset(index, p) },
                    ])} />)}
            </TableRowGroup>
            {isSpotify && <TableRowGroup title="Spotify card">
                <TableRow label="Want the genuine Spotify card?" subLabel="Connect Spotify in Discord's settings under Connections, then play music. Discord shows it itself; turn this RPC off so there aren't two." />
                <TableSwitchRow label="Use Discord's own Spotify card (experimental)" subLabel="Off (recommended): a Listening status with the song, artist, cover, Spotify logo, progress bar and your own buttons. On: the shape of Discord's real card, which may not show from this plugin." value={!!slot.realCard} onValueChange={(v: boolean) => change(index, "realCard", v)} />
            </TableRowGroup>}
            {!isSpotify && <>
                <Choice key={`type${index}`} title="Activity type" value={slot.type} options={TYPES} onPick={v => change(index, "type", v)} />
                <TableRowGroup title="Time">
                    <TableSwitchRow label="Show elapsed time" value={slot.showElapsed} onValueChange={(v: boolean) => change(index, "showElapsed", v)} />
                </TableRowGroup>
            </>}
            {(isSpotify ? SPOTIFY_FIELDS : FIELDS).map(([key, label]) => <Field key={`${index}${isSpotify}${key}`} index={index} name={key} label={label} value={slot[key]} info={key === "name" ? nameInfo(slot) : undefined} note={hint(key, String(slot[key] ?? "").trim()) || (isSpotify && key.startsWith("button") && slot.realCard && !renamed(slot) && String(slot[key] ?? "").trim() ? "Not used on Discord's own Spotify card, which brings its own Play button. Turn off \"Use Discord's own Spotify card\" to use your buttons" : undefined)} />)}
        </Stack>
    </ReactNative.ScrollView>;
}

/** If the settings screen ever fails, it says what and where (a screenshot of this is enough to find it), and offers a reset */
const ReactComponent: any = React.Component;
class Guard extends ReactComponent {
    state = { error: null as any };
    static getDerivedStateFromError(error: any) { return { error }; }
    render() {
        const { error } = (this as any).state;
        if (!error) return (this as any).props.children;
        const text = `${error?.name ?? "Error"}: ${error?.message ?? error}\n\n${String(error?.stack ?? "").split("\n").slice(0, 12).join("\n")}`;
        return <ReactNative.ScrollView contentContainerStyle={{ padding: 16 }}>
            <Stack spacing={12}>
                <Text variant="heading-lg/bold">CustomRpc+'s settings hit a problem</Text>
                <Text variant="text-sm/medium" selectable={true}>{text}</Text>
                <TableRowGroup title="Try this">
                    <TableRow label="Open the settings again" onPress={() => (this as any).setState({ error: null })} />
                    <TableRow label="Reset everything and start clean" subLabel="Clears all 5 RPCs and the saved presets" onPress={() => {
                        store.slots = Array.from({ length: SLOTS }, () => ({ ...DEFAULTS }));
                        store.savedJson = "[]";
                        (this as any).setState({ error: null });
                    }} />
                </TableRowGroup>
            </Stack>
        </ReactNative.ScrollView>;
    }
}

// Discord forgets local statuses when it reconnects (after the phone sleeps or the network drops), so they're sent again
let reconnect: ReturnType<typeof setTimeout> | undefined;
const onConnect = () => {
    clearTimeout(reconnect);
    reconnect = setTimeout(() => { live.clear(); if (running) update().catch(e => vendetta.logger.error("CustomRPC failed", e)); }, 3000);
};

export default {
    onLoad() {
        running = true;
        FluxDispatcher.subscribe?.("CONNECTION_OPEN", onConnect);
        for (let i = 0; i < SLOTS; i++) starts[i] = Date.now();
        update().catch(e => vendetta.logger.error("CustomRPC failed", e));
    },
    onUnload() {
        running = false;
        FluxDispatcher.unsubscribe?.("CONNECTION_OPEN", onConnect);
        clearTimeout(reconnect);
        clearTimeout(timer);
        clearTimeout(loop);
        live.forEach(i => send(i, {}));
        live.clear();
    },
    settings: () => { const View: any = Guard; return <View><Settings /></View>; },
};
