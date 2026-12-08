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
    var SOCKET = "customrpc:standalone";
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
            "463097721130188830",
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
            3,
            "802958789555781663",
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
            "926541425682829352",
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
            "1458014647193047042",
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
        vrchat: [
            "VRChat",
            0,
            "1498387526501535835",
            "vrchat.com",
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
        ]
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
    var DEVICES = [
        [
            "auto",
            "From the preset"
        ],
        [
            "",
            "Default"
        ],
        [
            "meta_quest",
            "Meta Quest"
        ],
        [
            "ps5",
            "PlayStation 5"
        ],
        [
            "ps4",
            "PlayStation 4"
        ],
        [
            "xbox",
            "Xbox"
        ],
        [
            "samsung",
            "Samsung"
        ],
        [
            "android",
            "Android"
        ],
        [
            "ios",
            "iOS"
        ],
        [
            "desktop",
            "Desktop"
        ],
        [
            "embedded",
            "Embedded activity"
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
    var DEFAULTS = _object_spread({
        preset: "none",
        type: "auto",
        device: "auto",
        showElapsed: true
    }, Object.fromEntries(FIELDS.map((param)=>{
        var [key] = param;
        return [
            key,
            ""
        ];
    })));
    var _store_key;
    for(var key in DEFAULTS)(_store_key = store[key]) !== null && _store_key !== void 0 ? _store_key : store[key] = DEFAULTS[key];
    var text = (key)=>{
        var _store_key;
        return String((_store_key = store[key]) !== null && _store_key !== void 0 ? _store_key : "").trim();
    };
    var cache = /* @__PURE__ */ new Map();
    var running = false;
    var generation = 0;
    var started = 0;
    var timer;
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
    var send = (activity)=>FluxDispatcher.dispatch({
            type: "LOCAL_ACTIVITY_UPDATE",
            activity,
            socketId: SOCKET
        });
    function update() {
        return _async_to_generator(function*() {
            var current = ++generation;
            var _PRESETS_store_preset;
            var [label, presetType, presetApp, site, presetDevice] = (_PRESETS_store_preset = PRESETS[store.preset]) !== null && _PRESETS_store_preset !== void 0 ? _PRESETS_store_preset : PRESETS.none;
            var appId = text("appId") || presetApp || "0";
            var assetApp = appId !== "0" ? appId : ASSET_APP;
            var icon = site ? "https://www.google.com/s2/favicons?domain=".concat(site, "&sz=256") : "";
            var [large, small] = yield Promise.all([
                image(assetApp, text("largeImage") || icon),
                image(assetApp, text("smallImage"))
            ]);
            if (!running || current !== generation) return;
            var name = text("name") || (store.preset !== "none" ? label : "");
            if (!name) return void send({});
            var type = store.type === "auto" ? presetType : Number(store.type);
            var buttons = [
                1,
                2
            ].map((n)=>[
                    text("button".concat(n, "Text")),
                    text("button".concat(n, "Url"))
                ]).filter((param)=>{
                var [t, url] = param;
                return t && /^https?:\/\//.test(url);
            });
            send({
                name,
                application_id: appId,
                type,
                url: type === 1 ? text("streamUrl") || void 0 : void 0,
                flags: 1,
                platform: (store.device === "auto" ? presetDevice : store.device) || void 0,
                details: text("details") || void 0,
                state: text("state") || void 0,
                timestamps: store.showElapsed ? {
                    start: started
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
            });
        })();
    }
    function change(key, value) {
        store[key] = value;
        if (!running) return;
        clearTimeout(timer);
        timer = setTimeout(update, 1500);
    }
    function Choice(param) {
        var { title, id, options } = param;
        var _options_find;
        var [open, setOpen] = React.useState(false);
        var chosen = (_options_find = options.find((param)=>{
            var [value] = param;
            return value === store[id];
        })) === null || _options_find === void 0 ? void 0 : _options_find[1];
        return /* @__PURE__ */ React.createElement(TableRowGroup, {
            title
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: chosen !== null && chosen !== void 0 ? chosen : title,
            subLabel: open ? "Tap to close" : "Tap to change",
            onPress: ()=>setOpen(!open)
        }), open && options.map((param)=>{
            var [value, label] = param;
            return /* @__PURE__ */ React.createElement(TableRow, {
                key: value,
                label,
                onPress: ()=>{
                    change(id, value);
                    setOpen(false);
                }
            });
        }));
    }
    function Settings() {
        vendetta.storage.useProxy(store);
        return /* @__PURE__ */ React.createElement(ReactNative.ScrollView, {
            contentContainerStyle: {
                padding: 16
            }
        }, /* @__PURE__ */ React.createElement(Stack, {
            spacing: 16
        }, /* @__PURE__ */ React.createElement(Choice, {
            title: "Preset",
            id: "preset",
            options: Object.entries(PRESETS).map((param)=>{
                var [value, [label]] = param;
                return [
                    value,
                    label
                ];
            })
        }), /* @__PURE__ */ React.createElement(Choice, {
            title: "Activity type",
            id: "type",
            options: TYPES
        }), /* @__PURE__ */ React.createElement(Choice, {
            title: "Device",
            id: "device",
            options: DEVICES
        }), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Time"
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Show elapsed time",
            value: store.showElapsed,
            onValueChange: (v)=>change("showElapsed", v)
        })), FIELDS.map((param)=>{
            var [key, label] = param;
            return /* @__PURE__ */ React.createElement(Stack, {
                key,
                spacing: 4
            }, /* @__PURE__ */ React.createElement(Text, {
                variant: "text-sm/semibold"
            }, label), /* @__PURE__ */ React.createElement(TextInput, {
                value: store[key],
                onChange: (v)=>change(key, v)
            }));
        })));
    }
    var index_default = {
        onLoad () {
            running = true;
            started = Date.now();
            update().catch((e)=>vendetta.logger.error("CustomRPC failed", e));
        },
        onUnload () {
            running = false;
            clearTimeout(timer);
            send({});
        },
        settings: Settings
    };
    return __toCommonJS(index_exports);
})();

return customRpc;})()