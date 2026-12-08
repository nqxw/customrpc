// SPDX-License-Identifier: GPL-3.0-or-later
// CustomRPC from Endcord Mobile, © 2026 rootpoi and contributors. Modified December 2026: standalone, with presets.

const bunny = (window as any).bunny;
const { React, ReactNative, FluxDispatcher } = bunny.metro.common;
const { TableRow, TableRowGroup, TableSwitchRow, TextInput, Stack, Text } = bunny.metro.common.components;
const store = vendetta.plugin.storage as any;

const SOCKET = "customrpc:standalone";
// Used only to turn image links into Discord image paths when no application is chosen
const ASSET_APP = "1108588077900898414";

// key: [label, activity type, application ID, website for the icon, device]
// IDs: games and consoles from fade's rpc.py; video, music and social apps from PreMiD
const PRESETS: Record<string, [string, number, string, string, string?]> = {
    none: ["None", 0, "", ""],
    youtube: ["YouTube", 3, "463097721130188830", "youtube.com"],
    youtubeMusic: ["YouTube Music", 2, "463151177836658699", "music.youtube.com"],
    twitch: ["Twitch", 3, "802958789555781663", "twitch.tv"],
    kick: ["Kick", 3, "1125405319594512404", "kick.com"],
    netflix: ["Netflix", 3, "926541425682829352", "netflix.com"],
    disney: ["Disney+", 3, "630236276829716483", "disneyplus.com"],
    prime: ["Prime Video", 3, "705139844883677224", "primevideo.com"],
    hulu: ["Hulu", 3, "607719679011848220", "hulu.com"],
    crunchyroll: ["Crunchyroll", 3, "981509069309354054", "crunchyroll.com"],
    plex: ["Plex", 3, "645028677033132033", "plex.tv"],
    tiktok: ["TikTok", 3, "809093093600133165", "tiktok.com"],
    spotify: ["Spotify", 2, "1458014647193047042", "spotify.com"],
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
    vrchat: ["VRChat", 0, "1498387526501535835", "vrchat.com", "meta_quest"],
    xbox: ["Xbox", 0, "622174530214821906", "xbox.com", "xbox"],
    ps5: ["PlayStation 5", 0, "1470539864909943067", "playstation.com", "ps5"],
};
const TYPES = [["auto", "From the preset"], ["0", "Playing"], ["1", "Streaming"], ["2", "Listening to"], ["3", "Watching"], ["5", "Competing in"]];
const DEVICES = [["auto", "From the preset"], ["", "Default"], ["meta_quest", "Meta Quest"], ["ps5", "PlayStation 5"], ["ps4", "PlayStation 4"], ["xbox", "Xbox"], ["samsung", "Samsung"], ["android", "Android"], ["ios", "iOS"], ["desktop", "Desktop"], ["embedded", "Embedded activity"]];
const FIELDS = [
    ["name", "Name (blank uses the preset's)"], ["details", "Details"], ["state", "State"], ["streamUrl", "Stream link (for Streaming)"],
    ["largeImage", "Large image link"], ["largeText", "Large image text"], ["smallImage", "Small image link"], ["smallText", "Small image text"],
    ["button1Text", "First button text"], ["button1Url", "First button link"], ["button2Text", "Second button text"], ["button2Url", "Second button link"],
    ["appId", "Application ID (blank uses the preset's)"],
];
const DEFAULTS: Record<string, unknown> = { preset: "none", type: "auto", device: "auto", showElapsed: true, ...Object.fromEntries(FIELDS.map(([key]) => [key, ""])) };
for (const key in DEFAULTS) store[key] ??= DEFAULTS[key];

const text = (key: string) => String(store[key] ?? "").trim();
const cache = new Map<string, string>();
let running = false;
let generation = 0;
let started = 0;
let timer: any;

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

const send = (activity: object) => FluxDispatcher.dispatch({ type: "LOCAL_ACTIVITY_UPDATE", activity, socketId: SOCKET });

async function update() {
    const current = ++generation;
    const [label, presetType, presetApp, site, presetDevice] = PRESETS[store.preset] ?? PRESETS.none;
    const appId = text("appId") || presetApp || "0";
    const assetApp = appId !== "0" ? appId : ASSET_APP;
    const icon = site ? `https://www.google.com/s2/favicons?domain=${site}&sz=256` : "";
    const [large, small] = await Promise.all([image(assetApp, text("largeImage") || icon), image(assetApp, text("smallImage"))]);
    if (!running || current !== generation) return;
    const name = text("name") || (store.preset !== "none" ? label : "");
    // Nothing is shown until there's something to show
    if (!name) return void send({});
    const type = store.type === "auto" ? presetType : Number(store.type);
    const buttons = [1, 2].map(n => [text(`button${n}Text`), text(`button${n}Url`)]).filter(([t, url]) => t && /^https?:\/\//.test(url));
    send({
        name,
        application_id: appId,
        type,
        url: type === 1 ? text("streamUrl") || undefined : undefined,
        flags: 1,
        platform: (store.device === "auto" ? presetDevice : store.device) || undefined,
        details: text("details") || undefined,
        state: text("state") || undefined,
        timestamps: store.showElapsed ? { start: started } : undefined,
        assets: { large_image: large, large_text: large ? text("largeText") || undefined : undefined, small_image: small, small_text: small ? text("smallText") || undefined : undefined },
        buttons: buttons.length ? buttons.map(([t]) => t) : undefined,
        metadata: buttons.length ? { button_urls: buttons.map(([, url]) => url) } : undefined,
    });
}

function change(key: string, value: unknown) {
    store[key] = value;
    if (!running) return;
    clearTimeout(timer);
    timer = setTimeout(update, 1500);
}

function Choice({ title, id, options }: { title: string; id: string; options: string[][]; }) {
    const [open, setOpen] = React.useState(false);
    const chosen = options.find(([value]) => value === store[id])?.[1];
    return <TableRowGroup title={title}>
        <TableRow label={chosen ?? title} subLabel={open ? "Tap to close" : "Tap to change"} onPress={() => setOpen(!open)} />
        {open && options.map(([value, label]) => <TableRow key={value} label={label} onPress={() => { change(id, value); setOpen(false); }} />)}
    </TableRowGroup>;
}

function Settings() {
    vendetta.storage.useProxy(store);
    return <ReactNative.ScrollView contentContainerStyle={{ padding: 16 }}>
        <Stack spacing={16}>
            <Choice title="Preset" id="preset" options={Object.entries(PRESETS).map(([value, [label]]) => [value, label])} />
            <Choice title="Activity type" id="type" options={TYPES} />
            <Choice title="Device" id="device" options={DEVICES} />
            <TableRowGroup title="Time">
                <TableSwitchRow label="Show elapsed time" value={store.showElapsed} onValueChange={(v: boolean) => change("showElapsed", v)} />
            </TableRowGroup>
            {FIELDS.map(([key, label]) => <Stack key={key} spacing={4}>
                <Text variant="text-sm/semibold">{label}</Text>
                <TextInput value={store[key]} onChange={(v: string) => change(key, v)} />
            </Stack>)}
        </Stack>
    </ReactNative.ScrollView>;
}

export default {
    onLoad() {
        running = true;
        started = Date.now();
        update().catch(e => vendetta.logger.error("CustomRPC failed", e));
    },
    onUnload() {
        running = false;
        clearTimeout(timer);
        send({});
    },
    settings: Settings,
};
