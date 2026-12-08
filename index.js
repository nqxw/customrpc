(()=>{function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
var customRpc = (()=>{
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all)=>{
        for(var name in all)__defProp(target, name, {
            get: all[name],
            enumerable: true
        });
    };
    var __copyProps = (to, from, except, desc)=>{
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop = function(key) {
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: ()=>from[key],
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for (var key of __getOwnPropNames(from))_loop(key);
        }
        return to;
    };
    var __toCommonJS = (mod)=>__copyProps(__defProp({}, "__esModule", {
            value: true
        }), mod);
    // src/index.tsx
    var index_exports = {};
    __export(index_exports, {
        default: ()=>index_default
    });
    var bunny = window.bunny;
    var { React, ReactNative, FluxDispatcher } = bunny.metro.common;
    var { TableRow, TableRowGroup, TableSwitchRow, TextInput, Stack, Text } = bunny.metro.common.components;
    var store = vendetta.plugin.storage;
    var DEFAULT_COVER = "ab67616d0000b273f7f74100d5cc850e01172cbf";
    var SOCKET = "customrpc:standalone";
    var SLOTS = 5;
    var ASSET_APP = "1108588077900898414";
    var PRESETS = {
        none: [
            "None",
            0,
            "",
            ""
        ],
        youtube: [
            "YouTube",
            3,
            "",
            "youtube.com"
        ],
        youtubeMusic: [
            "YouTube Music",
            2,
            "463151177836658699",
            "music.youtube.com"
        ],
        twitch: [
            "Twitch",
            1,
            "",
            "twitch.tv"
        ],
        kick: [
            "Kick",
            3,
            "1125405319594512404",
            "kick.com"
        ],
        netflix: [
            "Netflix",
            3,
            "",
            "netflix.com"
        ],
        disney: [
            "Disney+",
            3,
            "630236276829716483",
            "disneyplus.com"
        ],
        prime: [
            "Prime Video",
            3,
            "705139844883677224",
            "primevideo.com"
        ],
        hulu: [
            "Hulu",
            3,
            "607719679011848220",
            "hulu.com"
        ],
        crunchyroll: [
            "Crunchyroll",
            3,
            "981509069309354054",
            "crunchyroll.com"
        ],
        plex: [
            "Plex",
            3,
            "645028677033132033",
            "plex.tv"
        ],
        tiktok: [
            "TikTok",
            3,
            "809093093600133165",
            "tiktok.com"
        ],
        spotify: [
            "Spotify",
            2,
            "",
            "spotify.com"
        ],
        appleMusic: [
            "Apple Music",
            2,
            "842112189618978897",
            "music.apple.com"
        ],
        soundcloud: [
            "SoundCloud",
            2,
            "802958833214423081",
            "soundcloud.com"
        ],
        instagram: [
            "Instagram",
            3,
            "547436289960574977",
            "instagram.com"
        ],
        reddit: [
            "Reddit",
            3,
            "609183409440555018",
            "reddit.com"
        ],
        github: [
            "GitHub",
            0,
            "607587875122446359",
            "github.com"
        ],
        vscode: [
            "Visual Studio Code",
            0,
            "383226320970055681",
            "code.visualstudio.com"
        ],
        roblox: [
            "Roblox",
            0,
            "963434583335854120",
            "roblox.com"
        ],
        minecraft: [
            "Minecraft",
            0,
            "356875770142195712",
            "minecraft.net"
        ],
        fortnite: [
            "Fortnite",
            0,
            "432980957394370572",
            "fortnite.com"
        ],
        valorant: [
            "VALORANT",
            0,
            "700785226400399401",
            "playvalorant.com"
        ],
        league: [
            "League of Legends",
            0,
            "401518684763717642",
            "leagueoflegends.com"
        ],
        // No application ID: the one fade's rpc.py has for VRChat belongs to an unrelated app. The device shows the Quest label
        vrchat: [
            "VRChat",
            0,
            "",
            "vrchat.com",
            "meta_quest"
        ],
        quest: [
            "Meta Quest",
            0,
            "",
            "meta.com",
            "meta_quest"
        ],
        xbox: [
            "Xbox",
            0,
            "622174530214821906",
            "xbox.com",
            "xbox"
        ],
        ps5: [
            "PlayStation 5",
            0,
            "1470539864909943067",
            "playstation.com",
            "ps5"
        ],
        ps4: [
            "PlayStation 4",
            0,
            "1470539864909943067",
            "playstation.com",
            "ps4"
        ]
    };
    var EXTRA = {
        xbox: {
            buttons: [
                [
                    "Xbox",
                    "https://www.xbox.com"
                ],
                [
                    "Store",
                    "https://www.xbox.com/games/store"
                ]
            ]
        },
        ps5: {
            buttons: [
                [
                    "PlayStation",
                    "https://www.playstation.com"
                ],
                [
                    "Store",
                    "https://store.playstation.com"
                ]
            ]
        },
        ps4: {
            buttons: [
                [
                    "PlayStation",
                    "https://www.playstation.com"
                ],
                [
                    "Store",
                    "https://store.playstation.com"
                ]
            ]
        },
        youtube: {
            image: "https://www.youtube.com/s/desktop/6e3eeab2/img/favicon_144x144.png",
            buttons: [
                [
                    "YouTube",
                    "https://www.youtube.com"
                ],
                [
                    "Trending",
                    "https://www.youtube.com/feed/trending"
                ]
            ]
        },
        twitch: {
            image: "https://static-cdn.jtvnw.net/ttv-boxart/Twitch-285x380.png",
            buttons: [
                [
                    "Twitch",
                    "https://www.twitch.tv"
                ],
                [
                    "Browse",
                    "https://www.twitch.tv/directory"
                ]
            ]
        },
        netflix: {
            image: "https://assets.nflxext.com/ffe/siteui/common/icons/nficon2016.png",
            buttons: [
                [
                    "Netflix",
                    "https://www.netflix.com"
                ],
                [
                    "Browse",
                    "https://www.netflix.com/browse"
                ]
            ]
        },
        roblox: {
            buttons: [
                [
                    "Roblox",
                    "https://www.roblox.com"
                ],
                [
                    "Discover",
                    "https://www.roblox.com/discover"
                ]
            ]
        },
        minecraft: {
            buttons: [
                [
                    "Minecraft",
                    "https://www.minecraft.net"
                ],
                [
                    "Marketplace",
                    "https://www.minecraft.net/en-us/marketplace"
                ]
            ]
        },
        fortnite: {
            buttons: [
                [
                    "Fortnite",
                    "https://www.fortnite.com"
                ],
                [
                    "Status",
                    "https://status.epicgames.com"
                ]
            ]
        },
        valorant: {
            buttons: [
                [
                    "VALORANT",
                    "https://playvalorant.com"
                ],
                [
                    "Tracker",
                    "https://tracker.gg/valorant"
                ]
            ]
        },
        league: {
            buttons: [
                [
                    "League",
                    "https://www.leagueoflegends.com"
                ],
                [
                    "Universe",
                    "https://universe.leagueoflegends.com"
                ]
            ]
        },
        crunchyroll: {
            asset: "crunchyroll",
            buttons: [
                [
                    "Watch",
                    "https://www.crunchyroll.com"
                ],
                [
                    "Browse",
                    "https://www.crunchyroll.com/videos/popular"
                ]
            ]
        },
        quest: {
            image: "https://static.xx.fbcdn.net/rsrc.php/v3/y2/r/y69PlA_drVE.png",
            buttons: [
                [
                    "Meta Quest",
                    "https://www.meta.com/quest"
                ],
                [
                    "Store",
                    "https://www.meta.com/quest/experiences"
                ]
            ]
        },
        vscode: {
            buttons: [
                [
                    "VS Code",
                    "https://code.visualstudio.com"
                ],
                [
                    "Marketplace",
                    "https://marketplace.visualstudio.com"
                ]
            ]
        }
    };
    var TYPES = [
        [
            "auto",
            "From the preset"
        ],
        [
            "0",
            "Playing"
        ],
        [
            "1",
            "Streaming"
        ],
        [
            "2",
            "Listening to"
        ],
        [
            "3",
            "Watching"
        ],
        [
            "5",
            "Competing in"
        ]
    ];
    var FIELDS = [
        [
            "name",
            "Name (blank uses the preset's)"
        ],
        [
            "details",
            "Details"
        ],
        [
            "state",
            "State"
        ],
        [
            "streamUrl",
            "Stream link (for Streaming)"
        ],
        [
            "largeImage",
            "Large image link"
        ],
        [
            "largeText",
            "Large image text"
        ],
        [
            "smallImage",
            "Small image link"
        ],
        [
            "smallText",
            "Small image text"
        ],
        [
            "button1Text",
            "First button text"
        ],
        [
            "button1Url",
            "First button link"
        ],
        [
            "button2Text",
            "Second button text"
        ],
        [
            "button2Url",
            "Second button link"
        ],
        [
            "appId",
            "Application ID (blank uses the preset's)"
        ]
    ];
    var SPOTIFY_FIELDS = [
        [
            "track",
            "Spotify track link (fills in the title and cover)"
        ],
        [
            "details",
            "Song title (blank uses the track's)"
        ],
        [
            "state",
            "Artist"
        ],
        [
            "largeText",
            "Album"
        ],
        [
            "length",
            "Track length, like 3:25"
        ],
        [
            "largeImage",
            "Cover image link (blank uses the track's)"
        ]
    ];
    var DEFAULTS = _object_spread({
        on: true,
        preset: "none",
        type: "auto",
        showElapsed: true
    }, Object.fromEntries([
        ...FIELDS,
        ...SPOTIFY_FIELDS
    ].map((param)=>{
        var [key] = param;
        return [
            key,
            ""
        ];
    })));
    if (!store.slots) store.slots = Array.from({
        length: SLOTS
    }, (_, i)=>Object.fromEntries(Object.entries(DEFAULTS).map((param)=>{
            var [key, value] = param;
            var _ref;
            return [
                key,
                (_ref = i === 0 ? store[key] : void 0) !== null && _ref !== void 0 ? _ref : value
            ];
        })));
    var _a, _b;
    for(var i = 0; i < SLOTS; i++){
        var _i;
        (_i = (_a = store.slots)[i]) !== null && _i !== void 0 ? _i : _a[i] = {};
        var _key;
        for(var key in DEFAULTS)(_key = (_b = store.slots[i])[key]) !== null && _key !== void 0 ? _key : _b[key] = DEFAULTS[key];
    }
    var cache = /* @__PURE__ */ new Map();
    var tracks = /* @__PURE__ */ new Map();
    var live = /* @__PURE__ */ new Set();
    var starts = [];
    var running = false;
    var generation = 0;
    var timer;
    var loop;
    function image(appId, url) {
        return _async_to_generator(function*() {
            if (!/^https?:\/\//.test(url)) return url || void 0;
            if (!cache.has(url)) {
                try {
                    var _, _this;
                    var http = bunny.metro.findByProps("getAPIBaseURL", "get");
                    var res = yield http.post({
                        url: "/applications/".concat(appId, "/external-assets"),
                        body: {
                            urls: [
                                url
                            ]
                        }
                    });
                    var _res_body;
                    var path = (_this = (_res_body = res === null || res === void 0 ? void 0 : res.body) !== null && _res_body !== void 0 ? _res_body : res) === null || _this === void 0 ? void 0 : (_ = _this[0]) === null || _ === void 0 ? void 0 : _.external_asset_path;
                    if (path) cache.set(url, "mp:".concat(path));
                } catch (e) {
                    vendetta.logger.warn("CustomRPC couldn't load an image", e);
                }
            }
            return cache.get(url);
        })();
    }
    var spotifyCover = (url)=>{
        var _url_match;
        return (_url_match = url.match(/^(?:spotify:|https:\/\/(?:i\.scdn\.co|[\w-]+\.spotifycdn\.com)\/image\/)([0-9a-f]+)/)) === null || _url_match === void 0 ? void 0 : _url_match[1];
    };
    function trackInfo(id) {
        return _async_to_generator(function*() {
            if (!tracks.has(id)) {
                try {
                    var data = yield (yield fetch("https://open.spotify.com/oembed?url=https://open.spotify.com/track/".concat(id))).json();
                    var _data_thumbnail_url;
                    tracks.set(id, {
                        title: data.title,
                        cover: spotifyCover(String((_data_thumbnail_url = data.thumbnail_url) !== null && _data_thumbnail_url !== void 0 ? _data_thumbnail_url : ""))
                    });
                } catch (e) {
                    vendetta.logger.warn("CustomRPC couldn't look up the track", e);
                }
            }
            var _tracks_get;
            return (_tracks_get = tracks.get(id)) !== null && _tracks_get !== void 0 ? _tracks_get : {};
        })();
    }
    function seconds(value) {
        var parts = value.split(":").map(Number);
        var total = parts.reduce((sum, n)=>sum * 60 + n, 0);
        return total >= 1 && total < 86400 ? total : 210;
    }
    function spotify(slot, index) {
        return _async_to_generator(function*() {
            var _text_match, _bunny_metro_findByStoreName_getCurrentUser, _bunny_metro_findByStoreName, _bunny_metro_findByStoreName_getSessionId, _bunny_metro_findByStoreName1;
            var text = (key)=>{
                var _slot_key;
                return String((_slot_key = slot[key]) !== null && _slot_key !== void 0 ? _slot_key : "").trim();
            };
            var track = (_text_match = text("track").match(/track[/:]([A-Za-z0-9]{22})/)) === null || _text_match === void 0 ? void 0 : _text_match[1];
            var info = track ? yield trackInfo(track) : {};
            var own = text("largeImage");
            var ownCover = spotifyCover(own);
            var _info_cover;
            var cover = ownCover ? "spotify:".concat(ownCover) : own ? yield image(ASSET_APP, own) : "spotify:".concat((_info_cover = info.cover) !== null && _info_cover !== void 0 ? _info_cover : DEFAULT_COVER);
            var length = seconds(text("length")) * 1e3;
            var start = Date.now() - (Date.now() - starts[index]) % length;
            var userId = (_bunny_metro_findByStoreName = bunny.metro.findByStoreName("UserStore")) === null || _bunny_metro_findByStoreName === void 0 ? void 0 : (_bunny_metro_findByStoreName_getCurrentUser = _bunny_metro_findByStoreName.getCurrentUser()) === null || _bunny_metro_findByStoreName_getCurrentUser === void 0 ? void 0 : _bunny_metro_findByStoreName_getCurrentUser.id;
            if (!userId) return null;
            return {
                name: "Spotify",
                type: 2,
                party: {
                    id: "spotify:".concat(userId)
                },
                session_id: (_bunny_metro_findByStoreName1 = bunny.metro.findByStoreName("AuthenticationStore")) === null || _bunny_metro_findByStoreName1 === void 0 ? void 0 : (_bunny_metro_findByStoreName_getSessionId = _bunny_metro_findByStoreName1.getSessionId) === null || _bunny_metro_findByStoreName_getSessionId === void 0 ? void 0 : _bunny_metro_findByStoreName_getSessionId.call(_bunny_metro_findByStoreName1),
                sync_id: track,
                // "Play on Spotify" needs a real track to open
                flags: track ? 48 : void 0,
                details: text("details") || info.title || "Spotify",
                state: text("state") || void 0,
                timestamps: {
                    start,
                    end: start + length
                },
                assets: {
                    large_image: cover || void 0,
                    large_text: text("largeText") || void 0
                }
            };
        })();
    }
    function build(slot, index) {
        return _async_to_generator(function*() {
            if (!slot.on) return null;
            if (slot.preset === "spotify") return spotify(slot, index);
            var text = (key)=>{
                var _slot_key;
                return String((_slot_key = slot[key]) !== null && _slot_key !== void 0 ? _slot_key : "").trim();
            };
            var _PRESETS_slot_preset;
            var [label, presetType, presetApp, site, presetDevice] = (_PRESETS_slot_preset = PRESETS[slot.preset]) !== null && _PRESETS_slot_preset !== void 0 ? _PRESETS_slot_preset : PRESETS.none;
            var name = text("name") || (slot.preset !== "none" ? label : "");
            if (!name) return null;
            var appId = text("appId") || presetApp || "0";
            var assetApp = appId !== "0" ? appId : ASSET_APP;
            var extra = EXTRA[slot.preset];
            var _extra_image;
            var icon = (_extra_image = extra === null || extra === void 0 ? void 0 : extra.image) !== null && _extra_image !== void 0 ? _extra_image : site ? "https://www.google.com/s2/favicons?domain=".concat(site, "&sz=256") : "";
            var own = text("largeImage");
            var [large, small] = yield Promise.all([
                own || !(extra === null || extra === void 0 ? void 0 : extra.asset) ? image(assetApp, own || icon) : extra.asset,
                image(assetApp, text("smallImage"))
            ]);
            var type = slot.type === "auto" ? presetType : Number(slot.type);
            var platform = presetDevice || void 0;
            var mine = [
                1,
                2
            ].map((n)=>[
                    text("button".concat(n, "Text")),
                    text("button".concat(n, "Url"))
                ]).filter((param)=>{
                var [t, url] = param;
                return t && /^https?:\/\//.test(url);
            });
            var _extra_buttons;
            var buttons = mine.length ? mine : (_extra_buttons = extra === null || extra === void 0 ? void 0 : extra.buttons) !== null && _extra_buttons !== void 0 ? _extra_buttons : [];
            return {
                name,
                // A device status with no application (VRChat, Meta Quest) is just the name and the device, with no ID at all
                application_id: appId === "0" && platform ? void 0 : appId,
                type,
                url: type === 1 ? text("streamUrl") || void 0 : void 0,
                // "Instance" means a match that will end, which a console or headset status isn't
                flags: platform ? void 0 : 1,
                platform,
                details: text("details") || void 0,
                state: text("state") || void 0,
                timestamps: slot.showElapsed ? {
                    start: starts[index]
                } : void 0,
                assets: {
                    large_image: large,
                    large_text: large ? text("largeText") || void 0 : void 0,
                    small_image: small,
                    small_text: small ? text("smallText") || void 0 : void 0
                },
                buttons: buttons.length ? buttons.map((param)=>{
                    var [t] = param;
                    return t;
                }) : void 0,
                metadata: buttons.length ? {
                    button_urls: buttons.map((param)=>{
                        var [, url] = param;
                        return url;
                    })
                } : void 0
            };
        })();
    }
    var send = (index, activity)=>FluxDispatcher.dispatch({
            type: "LOCAL_ACTIVITY_UPDATE",
            activity,
            socketId: "".concat(SOCKET, ":").concat(index)
        });
    function update() {
        return _async_to_generator(function*() {
            var current = ++generation;
            clearTimeout(loop);
            var activities = yield Promise.all(Array.from({
                length: SLOTS
            }, (_, i)=>build(store.slots[i], i).catch((e)=>{
                    vendetta.logger.error("CustomRPC: RPC ".concat(i + 1, " failed"), e);
                    return null;
                })));
            if (!running || current !== generation) return;
            activities.forEach((activity, i)=>{
                if (activity) {
                    live.add(i);
                    send(i, activity);
                } else if (live.delete(i)) send(i, {});
            });
            var ends = activities.map((a)=>{
                var _a_timestamps;
                return a === null || a === void 0 ? void 0 : (_a_timestamps = a.timestamps) === null || _a_timestamps === void 0 ? void 0 : _a_timestamps.end;
            }).filter(Boolean);
            if (ends.length) loop = setTimeout(update, Math.max(1e3, Math.min(...ends) - Date.now() + 500));
        })();
    }
    function change(index, key, value) {
        store.slots[index][key] = value;
        if (key === "preset" || key === "track" || key === "on") starts[index] = Date.now();
        if (!running) return;
        clearTimeout(timer);
        timer = setTimeout(update, 1500);
    }
    function Choice(param) {
        var { title, value, options, onPick } = param;
        var _options_find;
        var [open, setOpen] = React.useState(false);
        var chosen = (_options_find = options.find((param)=>{
            var [v] = param;
            return v === value;
        })) === null || _options_find === void 0 ? void 0 : _options_find[1];
        return /* @__PURE__ */ React.createElement(TableRowGroup, {
            title
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: chosen !== null && chosen !== void 0 ? chosen : title,
            subLabel: open ? "Tap to close" : "Tap to change",
            onPress: ()=>setOpen(!open)
        }), open && options.map((param)=>{
            var [v, label] = param;
            return /* @__PURE__ */ React.createElement(TableRow, {
                key: v,
                label,
                onPress: ()=>{
                    onPick(v);
                    setOpen(false);
                }
            });
        }));
    }
    function summary(slot) {
        var _PRESETS_slot_preset;
        var _slot_name;
        var name = String((_slot_name = slot.name) !== null && _slot_name !== void 0 ? _slot_name : "").trim();
        var what = slot.preset === "spotify" ? "Spotify" : name || (slot.preset !== "none" ? (_PRESETS_slot_preset = PRESETS[slot.preset]) === null || _PRESETS_slot_preset === void 0 ? void 0 : _PRESETS_slot_preset[0] : "");
        return !what ? "Empty" : slot.on ? what : "".concat(what, " (off)");
    }
    function Settings() {
        vendetta.storage.useProxy(store);
        var [index, setIndex] = React.useState(0);
        var slot = store.slots[index];
        var isSpotify = slot.preset === "spotify";
        return /* @__PURE__ */ React.createElement(ReactNative.ScrollView, {
            contentContainerStyle: {
                padding: 16
            }
        }, /* @__PURE__ */ React.createElement(Stack, {
            spacing: 16
        }, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Your RPCs (tap one to edit it)"
        }, Array.from({
            length: SLOTS
        }, (_, i)=>/* @__PURE__ */ React.createElement(TableRow, {
                key: i,
                label: "RPC ".concat(i + 1),
                subLabel: summary(store.slots[i]),
                trailing: i === index ? /* @__PURE__ */ React.createElement(Text, {
                    variant: "text-md/bold"
                }, "\u2713") : void 0,
                onPress: ()=>setIndex(i)
            }))), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "RPC ".concat(index + 1)
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Show this RPC",
            value: slot.on,
            onValueChange: (v)=>change(index, "on", v)
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Clear this RPC",
            onPress: ()=>Object.entries(DEFAULTS).forEach((param)=>{
                    var [key, value] = param;
                    return change(index, key, value);
                })
        })), /* @__PURE__ */ React.createElement(Choice, {
            key: "preset".concat(index),
            title: "Preset",
            value: slot.preset,
            options: Object.entries(PRESETS).map((param)=>{
                var [v, [label]] = param;
                return [
                    v,
                    label
                ];
            }),
            onPick: (v)=>change(index, "preset", v)
        }), !isSpotify && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Choice, {
            key: "type".concat(index),
            title: "Activity type",
            value: slot.type,
            options: TYPES,
            onPick: (v)=>change(index, "type", v)
        }), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Time"
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Show elapsed time",
            value: slot.showElapsed,
            onValueChange: (v)=>change(index, "showElapsed", v)
        }))), (isSpotify ? SPOTIFY_FIELDS : FIELDS).map((param)=>{
            var [key, label] = param;
            return /* @__PURE__ */ React.createElement(Stack, {
                key: "".concat(index).concat(isSpotify).concat(key),
                spacing: 4
            }, /* @__PURE__ */ React.createElement(Text, {
                variant: "text-sm/semibold"
            }, label), /* @__PURE__ */ React.createElement(TextInput, {
                value: slot[key],
                onChange: (v)=>change(index, key, v)
            }));
        })));
    }
    var index_default = {
        onLoad () {
            running = true;
            for(var i = 0; i < SLOTS; i++)starts[i] = Date.now();
            update().catch((e)=>vendetta.logger.error("CustomRPC failed", e));
        },
        onUnload () {
            running = false;
            clearTimeout(timer);
            clearTimeout(loop);
            live.forEach((i)=>send(i, {}));
            live.clear();
        },
        settings: Settings
    };
    return __toCommonJS(index_exports);
})();

return customRpc;})()