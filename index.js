(()=>{function _assert_this_initialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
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
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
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
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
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
function _object_without_properties(source, excluded) {
    if (source == null) return {};
    var target = _object_without_properties_loose(source, excluded);
    var key, i;
    if (Object.getOwnPropertySymbols) {
        var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
        for(i = 0; i < sourceSymbolKeys.length; i++){
            key = sourceSymbolKeys[i];
            if (excluded.indexOf(key) >= 0) continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
            target[key] = source[key];
        }
    }
    return target;
}
function _object_without_properties_loose(source, excluded) {
    if (source == null) return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i;
    for(i = 0; i < sourceKeys.length; i++){
        key = sourceKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        target[key] = source[key];
    }
    return target;
}
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}
var customRpc = (()=>{
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __defNormalProp = (obj, key, value)=>key in obj ? __defProp(obj, key, {
            enumerable: true,
            configurable: true,
            writable: true,
            value
        }) : obj[key] = value;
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
    var __publicField = (obj, key, value)=>__defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    // src/index.tsx
    var index_exports = {};
    __export(index_exports, {
        default: ()=>index_default
    });
    var bunny = window.bunny;
    var { React, ReactNative, FluxDispatcher } = bunny.metro.common;
    var RN = ReactNative;
    var parts = bunny.metro.common.components;
    var unwrap = function(c) {
        var depth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        if (!c || depth > 4) return null;
        if (typeof c === "string") return c;
        var tag = c.$$typeof;
        if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
        var _tag_description;
        var name = String((_tag_description = tag === null || tag === void 0 ? void 0 : tag.description) !== null && _tag_description !== void 0 ? _tag_description : tag);
        if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
        if (name.includes("memo")) {
            var inner = unwrap(c.type, depth + 1);
            return inner ? React.memo(inner, c.compare) : null;
        }
        return null;
    };
    var resolved = {};
    function part(name, fallback) {
        if (name in resolved) return resolved[name];
        var real = null;
        try {
            real = unwrap(parts === null || parts === void 0 ? void 0 : parts[name]);
        } catch (e) {
            var _vendetta_logger_warn, _vendetta_logger;
            (_vendetta_logger_warn = (_vendetta_logger = vendetta.logger).warn) === null || _vendetta_logger_warn === void 0 ? void 0 : _vendetta_logger_warn.call(_vendetta_logger, "CustomRPC: ".concat(name, " unavailable"), e);
        }
        return resolved[name] = real !== null && real !== void 0 ? real : fallback;
    }
    var fbText = (p)=>{
        var _p_variant_startsWith, _p_variant, _p_variant_includes, _p_variant1, _p_variant_includes1, _p_variant2;
        return /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#dbdee1",
                fontSize: ((_p_variant = p.variant) === null || _p_variant === void 0 ? void 0 : (_p_variant_startsWith = _p_variant.startsWith) === null || _p_variant_startsWith === void 0 ? void 0 : _p_variant_startsWith.call(_p_variant, "heading")) ? 20 : 14,
                fontWeight: ((_p_variant1 = p.variant) === null || _p_variant1 === void 0 ? void 0 : (_p_variant_includes = _p_variant1.includes) === null || _p_variant_includes === void 0 ? void 0 : _p_variant_includes.call(_p_variant1, "bold")) || ((_p_variant2 = p.variant) === null || _p_variant2 === void 0 ? void 0 : (_p_variant_includes1 = _p_variant2.includes) === null || _p_variant_includes1 === void 0 ? void 0 : _p_variant_includes1.call(_p_variant2, "semibold")) ? "600" : "400"
            },
            selectable: p.selectable
        }, p.children);
    };
    var fbStack = (p)=>{
        var _p_spacing;
        return /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                gap: (_p_spacing = p.spacing) !== null && _p_spacing !== void 0 ? _p_spacing : 8
            }
        }, p.children);
    };
    var fbGroup = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                marginVertical: 8
            }
        }, p.title ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12,
                marginBottom: 4,
                marginHorizontal: 16
            }
        }, p.title) : null, p.children);
    var fbRow = (p)=>/* @__PURE__ */ React.createElement(RN.Pressable, {
            onPress: p.onPress,
            style: {
                padding: 14
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null);
    var fbSwitch = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }
        }, /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                flex: 1,
                paddingRight: 8
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null), /* @__PURE__ */ React.createElement(RN.Switch, {
            value: !!p.value,
            onValueChange: p.onValueChange
        }));
    var fbInput = (p)=>/* @__PURE__ */ React.createElement(RN.TextInput, {
            value: p.value,
            onChangeText: p.onChange,
            style: {
                color: "#f2f3f5",
                backgroundColor: "#1e1f22",
                borderRadius: 8,
                padding: 10
            },
            placeholderTextColor: "#949ba4",
            autoCapitalize: "none",
            autoCorrect: false
        });
    function wrap(name, fallback) {
        var Wrapped = (props)=>{
            var C = part(name, fallback);
            return /* @__PURE__ */ React.createElement(C, _object_spread({}, props));
        };
        Wrapped.displayName = "CustomRpc".concat(name);
        return Wrapped;
    }
    var Text = wrap("Text", fbText);
    var Stack = wrap("Stack", fbStack);
    var TableRowGroup = wrap("TableRowGroup", fbGroup);
    var TableRow = wrap("TableRow", fbRow);
    var TableSwitchRow = wrap("TableSwitchRow", fbSwitch);
    var TextInput = wrap("TextInput", fbInput);
    var store = vendetta.plugin.storage;
    var DEFAULT_COVER = "ab67616d0000b273f7f74100d5cc850e01172cbf";
    var SOCKET = "customrpc:standalone";
    var SLOTS = 5;
    var ASSET_APP = "1108588077900898414";
    var SPOTIFY_ICON = "https://raw.githubusercontent.com/selfhst/icons/main/png/spotify.png";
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
        // No public application ID, so like Netflix it uses the shared application and shows its own picture
        claude: [
            "Claude",
            0,
            "",
            "claude.ai"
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
        ],
        // A PlayStation 5 game, as Discord shows one: Discord's own Grand Theft Auto VI application (from its list of detectable games), with the PlayStation 5 device
        gta6: [
            "Grand Theft Auto VI",
            0,
            "1445160676522856458",
            "rockstargames.com",
            "ps5"
        ]
    };
    var EXTRA = {
        // The game's icon as Discord itself has it (the icon hash of its detectable application). No small picture
        gta6: {
            image: "https://cdn.discordapp.com/app-icons/1445160676522856458/251322eb2a778edc62ecce8d791e3701.png?size=512"
        },
        // The pictures rpc.py uses for these
        youtube: {
            image: "https://www.youtube.com/s/desktop/6e3eeab2/img/favicon_144x144.png"
        },
        twitch: {
            image: "https://static-cdn.jtvnw.net/ttv-boxart/Twitch-285x380.png"
        },
        netflix: {
            image: "https://assets.nflxext.com/ffe/siteui/common/icons/nficon2016.png"
        },
        quest: {
            image: "https://static.xx.fbcdn.net/rsrc.php/v3/y2/r/y69PlA_drVE.png"
        }
    };
    var ICONS = "https://raw.githubusercontent.com/selfhst/icons/main/png/";
    var LOGOS = {
        youtube: "youtube",
        twitch: "twitch",
        netflix: "netflix",
        disney: "disney-plus",
        prime: "amazon-prime-video",
        hulu: "hulu",
        crunchyroll: "crunchyroll",
        plex: "plex",
        tiktok: "tiktok",
        appleMusic: "apple-music",
        soundcloud: "soundcloud",
        instagram: "instagram",
        reddit: "reddit",
        github: "github",
        vscode: "visual-studio-code",
        claude: "claude",
        roblox: "roblox",
        minecraft: "minecraft",
        quest: "meta",
        xbox: "xbox",
        ps5: "playstation",
        ps4: "playstation"
    };
    function presetPicture(app, preset) {
        return _async_to_generator(function*() {
            var _PRESETS_preset, _EXTRA_preset;
            var site = (_PRESETS_preset = PRESETS[preset]) === null || _PRESETS_preset === void 0 ? void 0 : _PRESETS_preset[3];
            var sources = [
                (_EXTRA_preset = EXTRA[preset]) === null || _EXTRA_preset === void 0 ? void 0 : _EXTRA_preset.image,
                LOGOS[preset] && "".concat(ICONS).concat(LOGOS[preset], ".png"),
                site && "https://www.google.com/s2/favicons?domain=".concat(site, "&sz=256")
            ];
            for (var url of new Set(sources.filter(Boolean))){
                var path = yield image(app, url);
                if (path) return path;
            }
            return void 0;
        })();
    }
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
            "start",
            "Start: how far in it already is (00:01:30, 1:30, 90s, 1h30m), or a date like 2026-12-15 20:00"
        ],
        [
            "end",
            "End: the full length, so the bar ends there (00:03:45, 3:45, 45m), or a date like 2026-12-15 22:00"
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
            "name",
            "Name (blank is Spotify)"
        ],
        [
            "start",
            "Start: how far into the song you are (00:01:30 or 1:30), or a date like 2026-12-15 20:00"
        ],
        [
            "end",
            "End: the song's full length (00:03:45 or 3:45), or a date like 2026-12-15 22:00"
        ],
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
            "Track length, like 3:25 or 00:03:25"
        ],
        [
            "largeImage",
            "Cover image link (blank uses the track's)"
        ],
        [
            "button1Text",
            "Button 1 text"
        ],
        [
            "button1Url",
            "Button 1 link"
        ],
        [
            "button2Text",
            "Button 2 text"
        ],
        [
            "button2Url",
            "Button 2 link"
        ]
    ];
    var DEFAULTS = _object_spread({
        episode: "",
        rawEpisode: false,
        joinEpisode: false,
        pictureStyle: false,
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
        if (!PRESETS[store.slots[i].preset]) store.slots[i].preset = "none";
    }
    var savedPresets = ()=>{
        try {
            var _store_savedJson;
            var list = JSON.parse(String((_store_savedJson = store.savedJson) !== null && _store_savedJson !== void 0 ? _store_savedJson : "[]"));
            return Array.isArray(list) ? list.filter((p)=>p && typeof p.label === "string" && p.data && typeof p.data === "object") : [];
        } catch (e) {
            return [];
        }
    };
    var writeSaved = (list)=>{
        store.savedJson = JSON.stringify(list);
    };
    var cache = /* @__PURE__ */ new Map();
    var failed = /* @__PURE__ */ new Map();
    var tracks = /* @__PURE__ */ new Map();
    var live = /* @__PURE__ */ new Set();
    var problems = [];
    var sent = {};
    var starts = [];
    var running = false;
    var generation = 0;
    var timer;
    var loop;
    var REQUEST_LIMIT = 8e3;
    function inTime(request) {
        return new Promise((resolve, reject)=>{
            var giveUp = setTimeout(()=>reject(new Error("no answer in time")), REQUEST_LIMIT);
            Promise.resolve(request).then((value)=>{
                clearTimeout(giveUp);
                resolve(value);
            }, (error)=>{
                clearTimeout(giveUp);
                reject(error);
            });
        });
    }
    var tries = /* @__PURE__ */ new Map();
    var RETRIES = 5;
    var failure = (key)=>{
        var _tries_get;
        tries.set(key, ((_tries_get = tries.get(key)) !== null && _tries_get !== void 0 ? _tries_get : 0) + 1);
        failed.set(key, Date.now() + 6e4);
    };
    function fixUrl(value) {
        var link = String(value !== null && value !== void 0 ? value : "").trim().replace(/^[<"'“‘]+|[>"'”’]+$/g, "").trim().replace(/^(https?)\s*:\s*\/\/\s*/i, (_, scheme)=>"".concat(scheme.toLowerCase(), "://"));
        if (!link || /^(https?:\/\/|mp:|spotify:)/.test(link)) return link;
        return /^(?:[a-z0-9-]+\.)+[a-z]{2,}(?::\d+)?\/\S*$/i.test(link) ? "https://".concat(link) : link;
    }
    function fixImage(value) {
        var link = fixUrl(value);
        var m;
        if (m = /^https?:\/\/(?:media|images-ext-\d+)\.discordapp\.net\/(external\/[^?\s]+)/.exec(link)) return "mp:".concat(m[1]);
        if (m = /^https?:\/\/(?:www\.|m\.|i\.)?imgur\.com\/([A-Za-z0-9]+)(\.[a-z0-9]+)?\/?(?:\?.*)?$/i.exec(link)) return "https://i.imgur.com/".concat(m[1]).concat(!m[2] ? ".png" : m[2].toLowerCase() === ".gifv" ? ".gif" : m[2]);
        if (m = /^https?:\/\/(?:www\.)?giphy\.com\/gifs\/(?:[^/?#]*-)?([A-Za-z0-9]+)\/?(?:[?#].*)?$/i.exec(link)) return "https://media.giphy.com/media/".concat(m[1], "/giphy.gif");
        if (m = /^https?:\/\/(?:(?:www\.|m\.|music\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/i.exec(link)) return "https://i.ytimg.com/vi/".concat(m[1], "/hqdefault.jpg");
        if (m = /^https?:\/\/github\.com\/([^/]+\/[^/]+)\/(?:blob|raw)\/([^?#]+)/i.exec(link)) return "https://raw.githubusercontent.com/".concat(m[1], "/").concat(m[2]);
        if (/^https?:\/\/(?:www\.)?dropbox\.com\//i.test(link)) return link.replace(/([?&])dl=0\b/, "$1raw=1");
        return link;
    }
    var isPage = (link)=>/^https?:\/\/(?:www\.)?(?:imgur\.com\/(?:a|gallery|t)\/|tenor\.com\/(?:[a-z-]+\/)?view\/|pinterest\.[a-z.]+\/pin\/|pin\.it\/|google\.[a-z.]+\/(?:search|url|imgres)|drive\.google\.com\/|instagram\.com\/(?:p|reel)\/|photos\.app\.goo\.gl\/)/i.test(link);
    function image(appId, link) {
        return _async_to_generator(function*() {
            if (!/^https?:\/\//.test(link)) return link || void 0;
            var url = link;
            var attachment = /^https?:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\/attachments\/(\d+)\/(\d+)\/([^?\s]+)/.exec(url);
            if (attachment) return "mp:attachments/".concat(attachment[1], "/").concat(attachment[2], "/").concat(attachment[3]);
            var _failed_get;
            if (!cache.has(url) && !(((_failed_get = failed.get(url)) !== null && _failed_get !== void 0 ? _failed_get : 0) > Date.now())) {
                try {
                    var http = bunny.metro.findByProps("getAPIBaseURL", "get");
                    for (var app of appId === ASSET_APP ? [
                        appId
                    ] : [
                        appId,
                        ASSET_APP
                    ]){
                        try {
                            var res = yield inTime(http.post({
                                url: "/applications/".concat(app, "/external-assets"),
                                body: {
                                    urls: [
                                        url
                                    ]
                                }
                            }));
                            var _res_body;
                            var body = (_res_body = res === null || res === void 0 ? void 0 : res.body) !== null && _res_body !== void 0 ? _res_body : res;
                            var _body_assets, _ref;
                            var item = Array.isArray(body) ? body[0] : ((_ref = (_body_assets = body === null || body === void 0 ? void 0 : body.assets) !== null && _body_assets !== void 0 ? _body_assets : body === null || body === void 0 ? void 0 : body.external_assets) !== null && _ref !== void 0 ? _ref : [
                                body
                            ])[0];
                            var _item_external_asset_path, _ref1;
                            var path = (_ref1 = (_item_external_asset_path = item === null || item === void 0 ? void 0 : item.external_asset_path) !== null && _item_external_asset_path !== void 0 ? _item_external_asset_path : item === null || item === void 0 ? void 0 : item.externalAssetPath) !== null && _ref1 !== void 0 ? _ref1 : item === null || item === void 0 ? void 0 : item.path;
                            if (typeof path === "string" && path) {
                                cache.set(url, path.startsWith("mp:") ? path : "mp:".concat(path));
                                break;
                            }
                        } catch (e) {
                            var _e_body;
                            var _e_body_message, _ref2;
                            problems.push("Image ".concat(url.slice(0, 60), " with app ").concat(app, ": ").concat((_ref2 = (_e_body_message = e === null || e === void 0 ? void 0 : (_e_body = e.body) === null || _e_body === void 0 ? void 0 : _e_body.message) !== null && _e_body_message !== void 0 ? _e_body_message : e === null || e === void 0 ? void 0 : e.message) !== null && _ref2 !== void 0 ? _ref2 : e));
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
        })();
    }
    var spotifyCover = (url)=>{
        var _url_match;
        return (_url_match = url.match(/^(?:spotify:|https:\/\/(?:i\.scdn\.co|[\w-]+\.spotifycdn\.com)\/image\/)([0-9a-f]+)/)) === null || _url_match === void 0 ? void 0 : _url_match[1];
    };
    function trackInfo(id) {
        return _async_to_generator(function*() {
            var key = "track:".concat(id);
            var _failed_get;
            if (!tracks.has(id) && !(((_failed_get = failed.get(key)) !== null && _failed_get !== void 0 ? _failed_get : 0) > Date.now())) {
                try {
                    var res = yield inTime(fetch("https://open.spotify.com/oembed?url=https://open.spotify.com/track/".concat(id)));
                    if (res.ok === false) throw new Error("Spotify answered ".concat(res.status));
                    var data = yield inTime(res.json());
                    var _data_thumbnail_url;
                    tracks.set(id, {
                        title: data.title,
                        cover: spotifyCover(String((_data_thumbnail_url = data.thumbnail_url) !== null && _data_thumbnail_url !== void 0 ? _data_thumbnail_url : ""))
                    });
                    failed.delete(key);
                } catch (e) {
                    failure(key);
                    var _e_message;
                    problems.push("Track lookup: ".concat((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
                    problems.splice(0, problems.length - 6);
                    vendetta.logger.warn("CustomRPC couldn't look up the track", e);
                }
            }
            var _tracks_get;
            return (_tracks_get = tracks.get(id)) !== null && _tracks_get !== void 0 ? _tracks_get : {};
        })();
    }
    function seconds(value) {
        var m = moment(value);
        return m && "seconds" in m && m.seconds >= 1 && m.seconds < 86400 ? Math.round(m.seconds) : 210;
    }
    var MAX_SECONDS = Infinity;
    function moment(value) {
        var text = value.normalize("NFKC").trim().toLowerCase().replace(/\s*:\s*/g, ":").replace(/^\+/, "").replace(/(\d),(\d)/g, "$1.$2");
        if (!text || [
            "clear",
            "none",
            "off",
            "-",
            "reset"
        ].includes(text)) return void 0;
        if ([
            "start",
            "now",
            "up"
        ].includes(text)) return {
            seconds: 0
        };
        var date = /^(\d{4})-(\d{2})-(\d{2})(?:[ t](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(text);
        if (date) {
            var [, y, mo, d, h = "0", mi = "0", se = "0"] = date;
            var when = new Date(+y, +mo - 1, +d, +h, +mi, +se);
            var real = when.getMonth() === +mo - 1 && when.getDate() === +d && +h < 24 && +mi < 60 && +se < 60;
            return real ? {
                at: when.getTime()
            } : void 0;
        }
        var seconds2;
        if (text.includes(":")) {
            var parts2 = text.split(":");
            if (parts2.length > 4 || !parts2.every((p)=>/^\d+(\.\d+)?$/.test(p))) return void 0;
            var nums = parts2.map(Number);
            seconds2 = nums.length === 4 ? nums[0] * 86400 + (nums[1] * 60 + nums[2]) * 60 + nums[3] : nums.reduce((total, n)=>total * 60 + n, 0);
        } else {
            var units = /^(?:(\d+(?:\.\d+)?)d)?(?:(\d+(?:\.\d+)?)h)?(?:(\d+(?:\.\d+)?)m)?(?:(\d+(?:\.\d+)?)s)?$/.exec(text);
            if (units && (units[1] || units[2] || units[3] || units[4])) {
                var _units_, _units_1, _units_2, _units_3;
                seconds2 = Number((_units_ = units[1]) !== null && _units_ !== void 0 ? _units_ : 0) * 86400 + Number((_units_1 = units[2]) !== null && _units_1 !== void 0 ? _units_1 : 0) * 3600 + Number((_units_2 = units[3]) !== null && _units_2 !== void 0 ? _units_2 : 0) * 60 + Number((_units_3 = units[4]) !== null && _units_3 !== void 0 ? _units_3 : 0);
            } else if (/^\d+(\.\d+)?$/.test(text)) {
                seconds2 = Number(text) >= 1e11 ? Number(text) / 1e3 : Number(text);
            } else return void 0;
        }
        return Number.isFinite(seconds2) && seconds2 >= 0 && seconds2 <= MAX_SECONDS ? {
            seconds: seconds2
        } : void 0;
    }
    function times(slot, index) {
        var anchor = starts[index];
        var _slot_start;
        var from = moment(String((_slot_start = slot.start) !== null && _slot_start !== void 0 ? _slot_start : ""));
        var _slot_end;
        var to = moment(String((_slot_end = slot.end) !== null && _slot_end !== void 0 ? _slot_end : ""));
        var start = from ? "at" in from ? from.at : anchor - from.seconds * 1e3 : void 0;
        var end;
        if (to) {
            if ("at" in to) end = to.at;
            else {
                var elapsed = from && "seconds" in from ? from.seconds : 0;
                end = (start !== null && start !== void 0 ? start : anchor) + Math.max(to.seconds, elapsed) * 1e3;
            }
            start !== null && start !== void 0 ? start : start = anchor;
        }
        if (end !== void 0) end = Math.min(end, 864e13);
        if (end !== void 0 && (end <= Date.now() || start === void 0 || end <= start)) end = void 0;
        if (start !== void 0 && start > Date.now() + 366 * 864e5) start = void 0;
        if (start !== void 0 && start < 1e3) start = 1e3;
        if (start === void 0 && !slot.showElapsed) return void 0;
        return {
            start: start !== null && start !== void 0 ? start : anchor,
            end
        };
    }
    var IMAGE_LIMIT = 2048;
    var web = (url)=>/^https?:\/\/[^\s/]+\.[^\s/]+/.test(url) ? url : "";
    var ownButtons = (slot)=>[
            1,
            2
        ].map((n)=>{
            var _slot_;
            return [
                cut(String((_slot_ = slot["button".concat(n, "Text")]) !== null && _slot_ !== void 0 ? _slot_ : "").trim(), 32),
                cut(fixUrl(slot["button".concat(n, "Url")]), 512)
            ];
        }).filter((param)=>{
            var [t, url] = param;
            return t && web(url);
        });
    function spotify(slot, index) {
        return _async_to_generator(function*() {
            var _text_match, _bunny_metro_findByStoreName_getCurrentUser, _bunny_metro_findByStoreName;
            var text = (key)=>{
                var _slot_key;
                return cut(String((_slot_key = slot[key]) !== null && _slot_key !== void 0 ? _slot_key : "").trim(), key === "track" ? 512 : 128);
            };
            var track = (_text_match = text("track").match(/track[/:]([A-Za-z0-9]{22})/)) === null || _text_match === void 0 ? void 0 : _text_match[1];
            var info = track ? yield trackInfo(track) : {};
            var _slot_largeImage;
            var own = fixImage(cut(String((_slot_largeImage = slot.largeImage) !== null && _slot_largeImage !== void 0 ? _slot_largeImage : "").trim(), IMAGE_LIMIT));
            var ownCover = spotifyCover(own);
            var _info_cover;
            var coverHash = ownCover !== null && ownCover !== void 0 ? ownCover : own ? void 0 : (_info_cover = info.cover) !== null && _info_cover !== void 0 ? _info_cover : DEFAULT_COVER;
            var anchor = starts[index];
            var from = moment(text("start"));
            var to = moment(text("end"));
            var songStart = from ? "at" in from ? from.at : anchor - from.seconds * 1e3 : anchor;
            var length = seconds(text("length")) * 1e3;
            if (to) {
                var total = "at" in to ? to.at - songStart : Math.max(to.seconds, from && "seconds" in from ? from.seconds : 0) * 1e3;
                if (total >= 1e3 && total < 864e5) length = total;
            }
            var position = Math.max(0, Date.now() - songStart) % length;
            var start = Date.now() - position;
            var timestamps = {
                start,
                end: start + length
            };
            var userId = (_bunny_metro_findByStoreName = bunny.metro.findByStoreName("UserStore")) === null || _bunny_metro_findByStoreName === void 0 ? void 0 : (_bunny_metro_findByStoreName_getCurrentUser = _bunny_metro_findByStoreName.getCurrentUser()) === null || _bunny_metro_findByStoreName_getCurrentUser === void 0 ? void 0 : _bunny_metro_findByStoreName_getCurrentUser.id;
            var title = pad(text("details") || info.title || "Spotify");
            var buttons = ownButtons(slot);
            var links = buttons.length ? {
                buttons: buttons.map((param)=>{
                    var [t] = param;
                    return t;
                }),
                metadata: {
                    button_urls: buttons.map((param)=>{
                        var [, url] = param;
                        return url;
                    })
                }
            } : {};
            if (!slot.pictureStyle && !renamed(slot)) {
                var _bunny_metro_findByStoreName_getSessionId, _bunny_metro_findByStoreName1;
                if (!userId) return null;
                var cover2 = ownCover ? "spotify:".concat(ownCover) : own ? yield image(ASSET_APP, own) : "spotify:".concat(coverHash);
                var _pad;
                return _object_spread({
                    name: "Spotify",
                    type: 2,
                    // No id and no application, so Discord treats it as Spotify
                    flags: 48,
                    party: {
                        id: "spotify:".concat(userId)
                    },
                    session_id: (_bunny_metro_findByStoreName1 = bunny.metro.findByStoreName("AuthenticationStore")) === null || _bunny_metro_findByStoreName1 === void 0 ? void 0 : (_bunny_metro_findByStoreName_getSessionId = _bunny_metro_findByStoreName1.getSessionId) === null || _bunny_metro_findByStoreName_getSessionId === void 0 ? void 0 : _bunny_metro_findByStoreName_getSessionId.call(_bunny_metro_findByStoreName1),
                    sync_id: track,
                    created_at: anchor,
                    details: title,
                    state: (_pad = pad(text("state"))) !== null && _pad !== void 0 ? _pad : "Listening",
                    timestamps,
                    assets: {
                        large_image: cover2 || "spotify:".concat(DEFAULT_COVER),
                        large_text: text("largeText") || void 0
                    }
                }, links);
            }
            var [logo, cover] = yield Promise.all([
                image(ASSET_APP, SPOTIFY_ICON),
                coverHash ? image(ASSET_APP, "https://i.scdn.co/image/".concat(coverHash)) : own ? image(ASSET_APP, own) : void 0
            ]);
            return _object_spread({
                name: text("name") || "Spotify",
                application_id: ASSET_APP,
                type: 2,
                flags: 1,
                details: title,
                state: pad(text("state")),
                timestamps,
                // The cover is the large picture with the Spotify logo in its corner; with no cover, the logo takes its place
                assets: {
                    large_image: cover || logo,
                    large_text: text("largeText") || "Spotify",
                    small_image: cover ? logo : void 0,
                    small_text: cover ? "Spotify" : void 0
                }
            }, links);
        })();
    }
    var cut = (value, length)=>{
        var out = value.slice(0, length);
        return /[\uD800-\uDBFF]$/.test(out) ? out.slice(0, -1) : out;
    };
    var pad = (v)=>v ? v.length < 2 ? "".concat(v, " ") : v : void 0;
    function crEpisode(raw) {
        var _m_;
        var v = raw.trim();
        if (!v) return "";
        if (/season/i.test(v) && /episode/i.test(v)) return v;
        var num = (d)=>d.replace(/^0+(?=\d)/, "");
        var named = (base, title)=>(title === null || title === void 0 ? void 0 : title.trim()) ? "".concat(base, " — ").concat(title.trim()) : base;
        var tail = "(?:\\s*[-\u2013\u2014:]\\s*(.*))?$";
        var sep = "[\\s._-]*";
        var _exec;
        var m = (_exec = new RegExp("^s(\\d+)".concat(sep, "e(?:p|pisode)?").concat(sep, "(\\d+)").concat(tail), "i").exec(v)) !== null && _exec !== void 0 ? _exec : new RegExp("^(\\d+)\\s*x\\s*(\\d+)".concat(tail), "i").exec(v);
        if (m) return named("Season ".concat(num(m[1]), ", Episode ").concat(num(m[2])), m[3]);
        m = new RegExp("^e(?:p|pisode)?\\s*(\\d+)".concat(tail), "i").exec(v);
        if (m) return named("Episode ".concat(num(m[1])), m[2]);
        m = new RegExp("^s(?:eason)?\\s*(\\d+)".concat(tail), "i").exec(v);
        var _m__trim;
        return m && !/^\d+$/.test((_m__trim = (_m_ = m[2]) === null || _m_ === void 0 ? void 0 : _m_.trim()) !== null && _m__trim !== void 0 ? _m__trim : "") ? named("Season ".concat(num(m[1])), m[2]) : v;
    }
    var PART = 128;
    var PART_TIME = 15e3;
    var turns = [];
    var paging = /* @__PURE__ */ new Set();
    function splitLine(line) {
        var out = [];
        var rest = line;
        while(rest.length > PART){
            var space = rest.lastIndexOf(" ", PART);
            var head = cut(rest, space >= PART / 2 ? space : PART);
            out.push(head.trimEnd());
            rest = rest.slice(head.length).trimStart();
        }
        if (rest) out.push(rest);
        return out;
    }
    function turn(line, index) {
        if (line.length <= PART) return line;
        var list = splitLine(line);
        paging.add(index);
        var _turns_index;
        return list[Math.floor(Math.max(0, Date.now() - ((_turns_index = turns[index]) !== null && _turns_index !== void 0 ? _turns_index : starts[index])) / PART_TIME) % list.length];
    }
    function episodeLine(slot) {
        if (slot.preset !== "crunchyroll") return "";
        var _slot_episode;
        var typed = String((_slot_episode = slot.episode) !== null && _slot_episode !== void 0 ? _slot_episode : "").trim();
        return slot.rawEpisode ? typed : crEpisode(typed);
    }
    function episodeLines(state, largeText, episode, join, hasPicture) {
        var joined = !!state && !!episode && (join || !hasPicture || !!largeText);
        return {
            state: joined ? "".concat(episode, " \xb7 ").concat(state) : state || episode,
            largeText: largeText || episode
        };
    }
    function episodePreview(slot) {
        var episode = episodeLine(slot);
        if (!episode) return void 0;
        var field = (key)=>{
            var _slot_key;
            return cut(String((_slot_key = slot[key]) !== null && _slot_key !== void 0 ? _slot_key : "").trim(), 128);
        };
        var lines = episodeLines(field("state"), field("largeText"), episode, !!slot.joinEpisode, true);
        var count = Math.max(splitLine(lines.state).length, splitLine(lines.largeText).length);
        var short = (line)=>line.length > 300 ? "".concat(cut(line, 300), "…") : line;
        var shown = lines.largeText === lines.state ? "Shows as: ".concat(short(lines.state)) : "Status line: ".concat(short(lines.state), "\nPicture text: ").concat(short(lines.largeText));
        return count > 1 ? "".concat(shown, "\nShown in ").concat(count, " parts, changing every ").concat(PART_TIME / 1e3, " seconds") : shown;
    }
    var typedAppId = (value)=>/^\d{5,24}$/.test(value) ? value : "";
    function renamed(slot) {
        var _PRESETS_slot_preset;
        var _slot_name;
        var name = String((_slot_name = slot.name) !== null && _slot_name !== void 0 ? _slot_name : "").trim();
        var _PRESETS_slot_preset_;
        return !!name && name.toLowerCase() !== ((_PRESETS_slot_preset_ = (_PRESETS_slot_preset = PRESETS[slot.preset]) === null || _PRESETS_slot_preset === void 0 ? void 0 : _PRESETS_slot_preset[0]) !== null && _PRESETS_slot_preset_ !== void 0 ? _PRESETS_slot_preset_ : "").toLowerCase();
    }
    function nameInfo(slot) {
        if (!renamed(slot)) return void 0;
        if (slot.preset === "spotify") return slot.pictureStyle ? void 0 : "Discord's Spotify card always says Spotify, so with your name it is sent in the picture style (no Spotify icon at the top)";
        var _PRESETS_slot_preset;
        var [label, , presetApp] = (_PRESETS_slot_preset = PRESETS[slot.preset]) !== null && _PRESETS_slot_preset !== void 0 ? _PRESETS_slot_preset : PRESETS.none;
        var _slot_appId;
        if (typedAppId(String((_slot_appId = slot.appId) !== null && _slot_appId !== void 0 ? _slot_appId : "").trim())) return "Discord may show your Application ID's own name instead. Clear it if your name doesn't appear";
        return presetApp ? "Sent without ".concat(label, "'s application so your name shows. The picture stays") : void 0;
    }
    function build(slot, index) {
        return _async_to_generator(function*() {
            paging.delete(index);
            if (!slot.on) return null;
            if (slot.preset === "spotify") return spotify(slot, index);
            var LIMITS = {
                button1Text: 32,
                button2Text: 32,
                button1Url: 512,
                button2Url: 512,
                streamUrl: 512,
                appId: 24
            };
            var text = (key)=>{
                var _slot_key, _LIMITS_key;
                return cut(String((_slot_key = slot[key]) !== null && _slot_key !== void 0 ? _slot_key : "").trim(), (_LIMITS_key = LIMITS[key]) !== null && _LIMITS_key !== void 0 ? _LIMITS_key : 128);
            };
            var _PRESETS_slot_preset;
            var [label, presetType, presetApp, , presetDevice] = (_PRESETS_slot_preset = PRESETS[slot.preset]) !== null && _PRESETS_slot_preset !== void 0 ? _PRESETS_slot_preset : PRESETS.none;
            var name = text("name") || (slot.preset !== "none" ? label : "");
            if (!name) return null;
            var appId = typedAppId(text("appId")) || (presetApp && renamed(slot) ? ASSET_APP : presetApp) || "0";
            var assetApp = appId !== "0" ? appId : ASSET_APP;
            var _slot_largeImage;
            var own = fixImage(cut(String((_slot_largeImage = slot.largeImage) !== null && _slot_largeImage !== void 0 ? _slot_largeImage : "").trim(), IMAGE_LIMIT));
            var _slot_smallImage;
            var [large, small] = yield Promise.all([
                own ? image(assetApp, own) : presetPicture(assetApp, slot.preset),
                image(assetApp, fixImage(cut(String((_slot_smallImage = slot.smallImage) !== null && _slot_smallImage !== void 0 ? _slot_smallImage : "").trim(), IMAGE_LIMIT)))
            ]);
            var type = slot.type === "auto" ? presetType : Number(slot.type);
            var episode = episodeLine(slot);
            var lines = episodeLines(text("state"), text("largeText"), episode, !!slot.joinEpisode, !!large);
            var platform = presetDevice || void 0;
            var buttons = ownButtons(slot);
            return {
                name,
                // A device status with no application (VRChat, Meta Quest) is just the name and the device, with no ID at all
                application_id: appId !== "0" ? appId : buttons.length || [
                    large,
                    small
                ].some((v)=>typeof v === "string" && v.startsWith("mp:")) ? ASSET_APP : platform ? void 0 : appId,
                type,
                // A Streaming status with no link is drawn as plain "Playing", so one is filled in, as rpc.py does
                url: type === 1 ? web(fixUrl(text("streamUrl"))) || (slot.preset === "youtube" ? "https://www.youtube.com/watch?v=dQw4w9WgXcQ" : "https://twitch.tv/directory") : void 0,
                // "Instance" means a match that will end, which a console or headset status isn't
                flags: platform ? void 0 : 1,
                platform,
                details: pad(text("details")),
                state: pad(turn(lines.state, index)),
                timestamps: times(slot, index),
                assets: {
                    large_image: large,
                    large_text: large ? turn(lines.largeText, index) || (slot.preset === "gta6" ? "Grand Theft Auto VI" : void 0) : void 0,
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
    var isSpotifyCard = (a)=>{
        var _a_party;
        var _a_party_id;
        return (a === null || a === void 0 ? void 0 : a.name) === "Spotify" && (a === null || a === void 0 ? void 0 : a.type) === 2 && String((_a_party_id = a === null || a === void 0 ? void 0 : (_a_party = a.party) === null || _a_party === void 0 ? void 0 : _a_party.id) !== null && _a_party_id !== void 0 ? _a_party_id : "").startsWith("spotify:");
    };
    var send = (index, activity)=>FluxDispatcher.dispatch({
            type: "LOCAL_ACTIVITY_UPDATE",
            activity: Object.keys(activity).length && !isSpotifyCard(activity) ? _object_spread({
                id: "customrpc-".concat(index)
            }, activity) : activity,
            pid: 9e4 + index,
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
                }).then((activity)=>{
                    if (!running || current !== generation) return activity;
                    sent[i] = activity;
                    if (activity) {
                        live.add(i);
                        send(i, activity);
                    } else if (live.delete(i)) send(i, {});
                    watchers.forEach((tell)=>tell());
                    return activity;
                })));
            if (!running || current !== generation) return;
            var ends = activities.map((a)=>{
                var _a_timestamps;
                return a === null || a === void 0 ? void 0 : (_a_timestamps = a.timestamps) === null || _a_timestamps === void 0 ? void 0 : _a_timestamps.end;
            }).filter(Boolean);
            var _tries_get;
            for (var [key, at] of failed)if (at > Date.now() && ((_tries_get = tries.get(key)) !== null && _tries_get !== void 0 ? _tries_get : 0) < RETRIES) ends.push(at);
            for (var i of paging){
                var _turns_i;
                var from = (_turns_i = turns[i]) !== null && _turns_i !== void 0 ? _turns_i : starts[i];
                ends.push(from + (Math.floor((Date.now() - from) / PART_TIME) + 1) * PART_TIME);
            }
            if (ends.length) loop = setTimeout(update, Math.min(6 * 36e5, Math.max(1e3, Math.min(...ends) - Date.now() + 500)));
        })();
    }
    var PRESET_OWN = [
        "episode",
        "rawEpisode",
        "joinEpisode",
        "track",
        "length"
    ];
    var PRESET_LEFTOVERS = [
        ...PRESET_OWN,
        "name",
        "type",
        "appId",
        "start",
        "end"
    ];
    var watchers = /* @__PURE__ */ new Set();
    var forgetFailures = ()=>{
        failed.clear();
        tries.clear();
    };
    function applyNow() {
        forgetFailures();
        clearTimeout(timer);
        if (running) update().catch((e)=>vendetta.logger.error("CustomRPC failed", e));
    }
    function change(index, key, value) {
        var before = store.slots[index].preset;
        if (key === "preset" && before !== value) (before === "none" ? PRESET_OWN : PRESET_LEFTOVERS).forEach((k)=>store.slots[index][k] = DEFAULTS[k]);
        if (/Image$|^track$/.test(key)) forgetFailures();
        store.slots[index][key] = value !== null && value !== void 0 ? value : DEFAULTS[key];
        if (key === "preset" || key === "track" || key === "on" || key === "start" || key === "end") starts[index] = Date.now();
        if (key === "episode" || key === "state" || key === "preset") turns[index] = Date.now();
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
    function hint(key, value) {
        if (!value) return "";
        if (key === "track") return /track[/:][A-Za-z0-9]{22}/.test(value) ? "" : "Not used: paste the full track link, like https://open.spotify.com/track/\u2026 (short spotify.link addresses don't work)";
        if (key === "appId") return /^\d{5,24}$/.test(value) ? "" : "Not used: an application ID is only digits";
        if (/Url$/.test(key)) {
            var url = web(fixUrl(value));
            if (!url) return "Not used: that isn't a link. Write it like https://example.com";
            if (key === "streamUrl" && !/^https?:\/\/(?:www\.|m\.)?(?:twitch\.tv|youtube\.com|youtu\.be)\//i.test(url)) return "Discord only shows Streaming for a Twitch or YouTube link";
            return value.length > 512 ? "Only the first 512 characters are sent" : "";
        }
        if (/Image$/.test(key)) {
            var link = fixImage(value);
            if (!/^(https?:\/\/|mp:|spotify:|[\w-]+$)/.test(link)) return "Not used: paste the picture's link, starting with https://";
            if (value.length > IMAGE_LIMIT) return "Only the first ".concat(IMAGE_LIMIT, " characters are sent");
            if (isPage(link)) return "This is a web page, not a picture, so it may not show. Open the picture and copy the link to the image itself";
            return tries.has(link) && !cache.has(link) ? "Discord couldn't load this picture, so it may draw the preset's own icon. Use a direct link to a .png, .jpg or .gif, then tap Apply now" : "";
        }
        if (key === "start" || key === "end") {
            var m = moment(value);
            if (!m) return /^(clear|none|off|-|reset)$/i.test(value) ? "" : "Not used: write it like 00:03:25, 1:30, 5m, 2h or 2026-12-15 20:00";
            return key === "end" && "seconds" in m && m.seconds === 0 ? "Not used: an end of 0 is already over" : "";
        }
        var limit = /^button\dText$/.test(key) ? 32 : key === "track" ? 512 : 128;
        if (value.length > limit && !/^(start|end)$/.test(key)) return "Only the first ".concat(limit, " characters are sent");
        if (key === "length") {
            var m1 = moment(value);
            return m1 && "seconds" in m1 && m1.seconds >= 1 && m1.seconds < 86400 ? "" : "Not used: write it like 3:25 or 00:03:25";
        }
        return "";
    }
    function savePreset(index) {
        var _PRESETS_slot_preset;
        var slot = store.slots[index];
        var label = String(slot.name || ((_PRESETS_slot_preset = PRESETS[slot.preset]) === null || _PRESETS_slot_preset === void 0 ? void 0 : _PRESETS_slot_preset[0]) || "").trim().slice(0, 40) || "RPC ".concat(index + 1);
        var data = {};
        for(var key in DEFAULTS)if (key !== "on") data[key] = slot[key];
        var list = savedPresets();
        var at = list.findIndex((p)=>p.label === label);
        if (at >= 0) list[at] = {
            label,
            data
        };
        else if (list.length < 20) list.push({
            label,
            data
        });
        else return ReactNative.Alert.alert("Too many", "Remove a saved preset before saving another.");
        writeSaved(list);
        ReactNative.Alert.alert("Saved", '"'.concat(label, '" is in your saved presets.'));
    }
    function loadPreset(index, saved) {
        var _saved_data = saved.data, { preset } = _saved_data, rest = _object_without_properties(_saved_data, [
            "preset"
        ]);
        change(index, "preset", PRESETS[preset] ? preset : "none");
        for(var key in DEFAULTS)if (key !== "on" && key !== "preset") change(index, key, key in rest ? rest[key] : DEFAULTS[key]);
        change(index, "on", true);
    }
    var LINES = [
        [
            [
                "youtube"
            ],
            "Video title",
            "Channel"
        ],
        [
            [
                "youtubeMusic",
                "appleMusic",
                "soundcloud"
            ],
            "Song title",
            "Artist"
        ],
        [
            [
                "twitch",
                "kick"
            ],
            "Stream title",
            "Game or category"
        ],
        [
            [
                "netflix",
                "disney",
                "prime",
                "hulu",
                "plex"
            ],
            "Show or movie",
            "Episode or scene"
        ],
        [
            [
                "crunchyroll"
            ],
            "Anime title",
            "Episode name or note"
        ],
        [
            [
                "tiktok",
                "instagram",
                "reddit"
            ],
            "What you're viewing",
            "Account or community"
        ],
        [
            [
                "github",
                "vscode",
                "claude"
            ],
            "What you're working on",
            "Project or file"
        ],
        [
            [
                "roblox",
                "minecraft",
                "fortnite",
                "valorant",
                "league",
                "vrchat",
                "quest",
                "xbox",
                "ps5",
                "ps4",
                "gta6"
            ],
            "What you're doing (game, mode or map)",
            "Party or status"
        ]
    ];
    function fieldLabel(slot, key, label) {
        var lines = LINES.find((param)=>{
            var [presets] = param;
            return presets.includes(slot.preset);
        });
        return lines && slot.preset !== "spotify" && key === "details" ? "Details: ".concat(lines[1].toLowerCase()) : lines && slot.preset !== "spotify" && key === "state" ? "State: ".concat(lines[2].toLowerCase()) : label;
    }
    function needs(slot, key) {
        var _PRESETS_slot_preset;
        var has = (k)=>{
            var _slot_k;
            return !!String((_slot_k = slot[k]) !== null && _slot_k !== void 0 ? _slot_k : "").trim();
        };
        if (key === "name" && slot.preset === "none" && !has("name") && FIELDS.some((param)=>{
            var [k] = param;
            return has(k);
        })) return "Fill in a name (or choose a preset), or nothing is shown";
        var button = /^button(\d)(Text|Url)$/.exec(key);
        if (button) {
            var other = "button".concat(button[1]).concat(button[2] === "Text" ? "Url" : "Text");
            if (has(key) && !has(other)) return "A button needs both: fill in the ".concat(button[2] === "Text" ? "link" : "text", " too");
        }
        if (key === "smallText" && has(key) && !has("smallImage") && slot.preset !== "spotify") return "Only shows together with a small image";
        if (key === "streamUrl" && has(key) && slot.type !== "1" && !(slot.type === "auto" && ((_PRESETS_slot_preset = PRESETS[slot.preset]) === null || _PRESETS_slot_preset === void 0 ? void 0 : _PRESETS_slot_preset[1]) === 1)) return "Only used when the activity type is Streaming";
        return "";
    }
    function summary(slot) {
        var _PRESETS_slot_preset;
        var _slot_name;
        var name = String((_slot_name = slot.name) !== null && _slot_name !== void 0 ? _slot_name : "").trim();
        var what = slot.preset === "spotify" ? name || "Spotify" : name || (slot.preset !== "none" ? (_PRESETS_slot_preset = PRESETS[slot.preset]) === null || _PRESETS_slot_preset === void 0 ? void 0 : _PRESETS_slot_preset[0] : "");
        return !what ? "Empty" : slot.on ? what : "".concat(what, " (off)");
    }
    function Field(param) {
        var { index, name, label, value, note, info } = param;
        var saved = value == null ? "" : String(value);
        var [text, setText] = React.useState(saved);
        var mine = React.useRef(saved);
        React.useEffect(()=>{
            if (saved !== mine.current) {
                mine.current = saved;
                setText(saved);
            }
        }, [
            saved
        ]);
        return /* @__PURE__ */ React.createElement(Stack, {
            spacing: 4
        }, /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/semibold"
        }, label), /* @__PURE__ */ React.createElement(TextInput, {
            value: text,
            onChange: (v)=>{
                var next = typeof v === "string" ? v : String(v !== null && v !== void 0 ? v : "");
                mine.current = next;
                setText(next);
                change(index, name, next);
            }
        }), note ? /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium",
            color: "text-danger"
        }, note) : null, info ? /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium",
            color: "text-muted"
        }, info) : null, /* @__PURE__ */ React.createElement(RN.Pressable, {
            accessibilityRole: "button",
            accessibilityLabel: "Clear ".concat(label),
            disabled: !text,
            onPress: ()=>{
                mine.current = "";
                setText("");
                change(index, name, "");
            },
            hitSlop: 8,
            style: {
                alignSelf: "flex-start",
                paddingVertical: 4,
                paddingHorizontal: 12,
                borderRadius: 6,
                backgroundColor: "#4e5058",
                opacity: text ? 1 : 0.4
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 13,
                fontWeight: "600"
            }
        }, "Clear")));
    }
    function copyDetails(index) {
        var slot = store.slots[index];
        var text = [
            "CustomRpc+ RPC ".concat(index + 1, ", preset ").concat(slot.preset),
            sent[index] ? JSON.stringify(sent[index], null, 1) : "Nothing is being sent",
            ...problems
        ].join("\n");
        try {
            var _bunny_ui_toasts_showToast, _bunny_ui_toasts, _bunny_ui;
            bunny.metro.common.clipboard.setString(text);
            (_bunny_ui = bunny.ui) === null || _bunny_ui === void 0 ? void 0 : (_bunny_ui_toasts = _bunny_ui.toasts) === null || _bunny_ui_toasts === void 0 ? void 0 : (_bunny_ui_toasts_showToast = _bunny_ui_toasts.showToast) === null || _bunny_ui_toasts_showToast === void 0 ? void 0 : _bunny_ui_toasts_showToast.call(_bunny_ui_toasts, "Copied");
        } catch (e) {
            ReactNative.Alert.alert("Details", text);
        }
    }
    function Settings() {
        vendetta.storage.useProxy(store);
        var [index, setIndex] = React.useState(0);
        var [, setAnswered] = React.useState(0);
        React.useEffect(()=>{
            var tell = ()=>setAnswered((n)=>n + 1);
            watchers.add(tell);
            return ()=>{
                watchers.delete(tell);
            };
        }, []);
        var _store_slots_index;
        var slot = (_store_slots_index = store.slots[index]) !== null && _store_slots_index !== void 0 ? _store_slots_index : store.slots[index] = _object_spread({}, DEFAULTS);
        var isSpotify = slot.preset === "spotify";
        return /* @__PURE__ */ React.createElement(ReactNative.ScrollView, {
            contentContainerStyle: {
                padding: 16
            }
        }, /* @__PURE__ */ React.createElement(Stack, {
            spacing: 16
        }, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Your RPCs (tap one to edit it) \xB7 build 2026-12-23 b"
        }, Array.from({
            length: SLOTS
        }, (_, i)=>/* @__PURE__ */ React.createElement(TableRow, {
                key: i,
                label: "RPC ".concat(i + 1),
                subLabel: summary(store.slots[i]),
                trailing: i === index ? /* @__PURE__ */ React.createElement(RN.Text, {
                    style: {
                        color: "#23a55a",
                        fontSize: 18,
                        fontWeight: "700"
                    }
                }, "\u2713") : void 0,
                onPress: ()=>setIndex(i)
            }))), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "RPC ".concat(index + 1)
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Show this RPC",
            value: slot.on,
            onValueChange: (v)=>change(index, "on", v)
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Show what is being sent",
            subLabel: "For finding out why a preset looks wrong",
            onPress: ()=>ReactNative.Alert.alert("RPC ".concat(index + 1), (sent[index] ? JSON.stringify(sent[index], null, 1) : "Nothing is being sent (it is off or empty)") + (problems.length ? "\n\nProblems:\n".concat(problems.join("\n")) : ""))
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Copy what is being sent",
            subLabel: problems.length ? "Last problem: ".concat(problems[problems.length - 1].slice(0, 90)) : "Handy to send along if a preset doesn't show",
            onPress: ()=>copyDetails(index)
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Apply now",
            subLabel: "Changes apply by themselves after a moment",
            onPress: applyNow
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
        }), slot.preset === "crunchyroll" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Field, {
            key: "episode".concat(index),
            index,
            name: "episode",
            label: "Episode or season (S2E5 - Title, 2x5, Ep 5, S3, or any text)",
            value: slot.episode,
            info: episodePreview(slot)
        }), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Episode style"
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Show the episode exactly as typed",
            subLabel: "Off writes S2E5 as Season 2, Episode 5",
            value: !!slot.rawEpisode,
            onValueChange: (v)=>change(index, "rawEpisode", v)
        }), /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Episode and State on one line",
            subLabel: "On: Episode \xB7 State. Off: State on the status line, the episode in the picture's text",
            value: !!slot.joinEpisode,
            onValueChange: (v)=>change(index, "joinEpisode", v)
        }))) : null, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Saved presets"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Save this RPC as a preset",
            subLabel: "Named after its name; saving again replaces it",
            onPress: ()=>savePreset(index)
        }), savedPresets().map((p, i)=>/* @__PURE__ */ React.createElement(TableRow, {
                key: "".concat(i).concat(p.label),
                label: p.label,
                subLabel: "Tap to use in RPC ".concat(index + 1),
                onPress: ()=>ReactNative.Alert.alert(p.label, void 0, [
                        {
                            text: "Cancel",
                            style: "cancel"
                        },
                        {
                            text: "Delete",
                            style: "destructive",
                            onPress: ()=>writeSaved(savedPresets().filter((_, at)=>at !== i))
                        },
                        {
                            text: "Use in RPC ".concat(index + 1),
                            onPress: ()=>loadPreset(index, p)
                        }
                    ])
            }))), isSpotify && /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Spotify card"
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Picture style instead",
            subLabel: "Off: the full Spotify shape, which Discord draws with its own Spotify icon. Turn on only if nothing shows: a plain Listening status with the cover and a small logo.",
            value: !!slot.pictureStyle,
            onValueChange: (v)=>change(index, "pictureStyle", v)
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Playing real music?",
            subLabel: "Connect Spotify in Discord's settings under Connections and turn this RPC off; Discord then shows your song itself."
        })), !isSpotify && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Choice, {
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
            var _slot_key;
            return /* @__PURE__ */ React.createElement(Field, {
                key: "".concat(index).concat(isSpotify).concat(key),
                index,
                name: key,
                label: fieldLabel(slot, key, label),
                value: slot[key],
                info: key === "name" ? nameInfo(slot) : void 0,
                note: hint(key, String((_slot_key = slot[key]) !== null && _slot_key !== void 0 ? _slot_key : "").trim()) || needs(slot, key)
            });
        })));
    }
    var ReactComponent = React.Component;
    var Guard = /*#__PURE__*/ function(ReactComponent) {
        "use strict";
        _inherits(Guard, ReactComponent);
        function Guard() {
            _class_call_check(this, Guard);
            var _this;
            _this = _call_super(this, Guard, arguments);
            __publicField(_this, "state", {
                error: null
            });
            return _this;
        }
        _create_class(Guard, [
            {
                key: "render",
                value: function render() {
                    var { error } = this.state;
                    if (!error) return this.props.children;
                    var _error_name, _error_message, _error_stack;
                    var text = "".concat((_error_name = error === null || error === void 0 ? void 0 : error.name) !== null && _error_name !== void 0 ? _error_name : "Error", ": ").concat((_error_message = error === null || error === void 0 ? void 0 : error.message) !== null && _error_message !== void 0 ? _error_message : error, "\n\n").concat(String((_error_stack = error === null || error === void 0 ? void 0 : error.stack) !== null && _error_stack !== void 0 ? _error_stack : "").split("\n").slice(0, 12).join("\n"));
                    return /* @__PURE__ */ React.createElement(ReactNative.ScrollView, {
                        contentContainerStyle: {
                            padding: 16
                        }
                    }, /* @__PURE__ */ React.createElement(Stack, {
                        spacing: 12
                    }, /* @__PURE__ */ React.createElement(Text, {
                        variant: "heading-lg/bold"
                    }, "CustomRpc+'s settings hit a problem"), /* @__PURE__ */ React.createElement(Text, {
                        variant: "text-sm/medium",
                        selectable: true
                    }, text), /* @__PURE__ */ React.createElement(TableRowGroup, {
                        title: "Try this"
                    }, /* @__PURE__ */ React.createElement(TableRow, {
                        label: "Open the settings again",
                        onPress: ()=>this.setState({
                                error: null
                            })
                    }), /* @__PURE__ */ React.createElement(TableRow, {
                        label: "Reset everything and start clean",
                        subLabel: "Clears all 5 RPCs and the saved presets",
                        onPress: ()=>{
                            store.slots = Array.from({
                                length: SLOTS
                            }, ()=>_object_spread({}, DEFAULTS));
                            store.savedJson = "[]";
                            this.setState({
                                error: null
                            });
                        }
                    }))));
                }
            }
        ], [
            {
                key: "getDerivedStateFromError",
                value: function getDerivedStateFromError(error) {
                    return {
                        error
                    };
                }
            }
        ]);
        return Guard;
    }(ReactComponent);
    var reconnect;
    var onConnect = ()=>{
        clearTimeout(reconnect);
        reconnect = setTimeout(()=>{
            live.clear();
            if (running) update().catch((e)=>vendetta.logger.error("CustomRPC failed", e));
        }, 3e3);
    };
    var index_default = {
        onLoad () {
            var _FluxDispatcher_subscribe;
            running = true;
            (_FluxDispatcher_subscribe = FluxDispatcher.subscribe) === null || _FluxDispatcher_subscribe === void 0 ? void 0 : _FluxDispatcher_subscribe.call(FluxDispatcher, "CONNECTION_OPEN", onConnect);
            for(var i = 0; i < SLOTS; i++)starts[i] = Date.now();
            update().catch((e)=>vendetta.logger.error("CustomRPC failed", e));
        },
        onUnload () {
            var _FluxDispatcher_unsubscribe;
            running = false;
            (_FluxDispatcher_unsubscribe = FluxDispatcher.unsubscribe) === null || _FluxDispatcher_unsubscribe === void 0 ? void 0 : _FluxDispatcher_unsubscribe.call(FluxDispatcher, "CONNECTION_OPEN", onConnect);
            clearTimeout(reconnect);
            clearTimeout(timer);
            clearTimeout(loop);
            live.forEach((i)=>send(i, {}));
            live.clear();
        },
        settings: ()=>{
            var View = Guard;
            return /* @__PURE__ */ React.createElement(View, null, /* @__PURE__ */ React.createElement(Settings, null));
        }
    };
    return __toCommonJS(index_exports);
})();

return customRpc;})()