try {
    ! function() {
        var a = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
            t = (new a.Error).stack;
        t && (a._sentryDebugIds = a._sentryDebugIds || {}, a._sentryDebugIds[t] = "f6c942da-aae0-4e4a-9e31-0a143129120b", a._sentryDebugIdIdentifier = "sentry-dbid-f6c942da-aae0-4e4a-9e31-0a143129120b")
    }()
} catch (e) {}! function() {
    try {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}).SENTRY_RELEASE = {
            id: "e8b923361aca1878b3e5ef41355ac8431469c4b9"
        }
    } catch (e) {}
}(), (self.webpackChunk = self.webpackChunk || []).push([
    [308], {
        83308: (a, t, i) => {
            "use strict";
            i.r(t), i.d(t, {
                SettingsTabsRouter: () => la,
                SettingsVerifyTabOnBoardingService: () => G,
                default: () => da,
                settingsRoutes: () => sa,
                useAnxStaticSettings: () => y
            });
            var n = i(99024),
                r = i(76338),
                o = i(65505),
                s = i(93099),
                l = i(83611),
                c = i(95637),
                d = i(77875),
                u = i(45215),
                m = i(72281),
                p = i(7552),
                g = i(10435),
                b = i(96612),
                h = i(9524),
                x = i(45281),
                A = i(53731);

            function y({
                fiatList: a
            }) {
                const {
                    parsedConfig: t
                } = (0, h.Qp)(), i = (0, u.jL)(), {
                    i18n: {
                        resolvedLanguage: r
                    }
                } = (0, n.Bd)(), o = (0, p.useCallback)((t => {
                    var n, o, s;
                    const {
                        auth: l,
                        features: c
                    } = t, d = null == t || null == (n = t.external_link) || null == (n = n[r]) ? void 0 : n.find((a => a.is_kyc)), u = {
                        isCompanyEnabled: c.verify.companyEnabled,
                        isPersonalEnabled: c.verify.personalEnabled,
                        isTabDisplayed: {
                            [x.br.GENERAL]: !0,
                            [x.br.VERIFY]: (null == c || null == (o = c.verify) ? void 0 : o.enabled) && c.settings.verify.enabled,
                            [x.br.PASSWORD]: !0,
                            [x.br.TWO_FACTOR]: c.twoFactor && (c.settings.security.otp.enabled || c.settings.security.yubikey.enabled),
                            [x.br.NOTIFICATIONS]: c.notification && c.settings.notifications.enabled,
                            [x.br.API]: c.api.enabled,
                            [x.br.TRANSFER_OUT]: c.withdraw.cryptoExpress || c.settings.expressWithdrawal && a.length > 0
                        },
                        isTradeEnabled: null == c ? void 0 : c.trade.enabled,
                        isTwoFactorMethodEnabled: {
                            [A.xR.OTP]: c.settings.security.otp.enabled,
                            [A.xR.EMAIL]: !1,
                            [A.xR.YUBI]: c.settings.security.yubikey.enabled
                        },
                        isVendorBusiness: c.verify.vendor.business,
                        isVendorPersonal: c.verify.vendor.personal,
                        verifyLink: d && {
                            withToken: d.need_auth_token,
                            url: d.url
                        },
                        isPairedDevicesDisplayed: !(null == l || null == (s = l.pairing) || !s.strategy) && "AUTO" !== l.pairing.strategy,
                        isBaseCcySelectDisplayed: c.portfolio.showAsset && !c.settings.noBaseCurrencySelection && !!a.length
                    };
                    i((0, b.T0)(c.security.twoFactor.mandatory)), i((0, g.UU)(u))
                }), [i, a.length, r]), {
                    loadingStatus: s,
                    themeConfig: l
                } = (0, h.bP)({
                    loadComponentConfig: o,
                    loadComponentInfo: () => Promise.resolve(),
                    parsedConfig: t
                });
                return {
                    loadingStatus: s,
                    themeConfig: l
                }
            }
            var w = i(62383),
                f = i(48231),
                v = i(84478),
                S = i(39748),
                k = i(53e3),
                C = i(63591),
                T = i(80824),
                j = i(30611),
                _ = i(15909),
                M = i(12295),
                I = i(11030);
            const E = [...["Africa/Abidjan +00:00", "Africa/Accra +00:00", "Africa/Addis_Ababa +03:00", "Africa/Algiers +01:00", "Africa/Asmara +03:00", "Africa/Asmera +03:00", "Africa/Bamako +00:00", "Africa/Bangui +01:00", "Africa/Banjul +00:00", "Africa/Bissau +00:00", "Africa/Blantyre +02:00", "Africa/Brazzaville +01:00", "Africa/Bujumbura +02:00", "Africa/Cairo +02:00", "Africa/Casablanca +00:00", "Africa/Ceuta +01:00", "Africa/Conakry +00:00", "Africa/Dakar +00:00", "Africa/Dar_es_Salaam +03:00", "Africa/Djibouti +03:00", "Africa/Douala +01:00", "Africa/El_Aaiun +00:00", "Africa/Freetown +00:00", "Africa/Gaborone +02:00", "Africa/Harare +02:00", "Africa/Johannesburg +02:00", "Africa/Kampala +03:00", "Africa/Khartoum +03:00", "Africa/Kigali +02:00", "Africa/Kinshasa +01:00", "Africa/Lagos +01:00", "Africa/Libreville +01:00", "Africa/Lome +00:00", "Africa/Luanda +01:00", "Africa/Lubumbashi +02:00", "Africa/Lusaka +02:00", "Africa/Malabo +01:00", "Africa/Maputo +02:00", "Africa/Maseru +02:00", "Africa/Mbabane +02:00", "Africa/Mogadishu +03:00", "Africa/Monrovia +00:00", "Africa/Nairobi +03:00", "Africa/Ndjamena +01:00", "Africa/Niamey +01:00", "Africa/Nouakchott +00:00", "Africa/Ouagadougou +00:00", "Africa/Porto-Novo +01:00", "Africa/Sao_Tome +00:00", "Africa/Timbuktu +00:00", "Africa/Tripoli +02:00", "Africa/Tunis +01:00", "Africa/Windhoek +02:00", "America/Adak -09:00", "America/Anchorage -08:00", "America/Anguilla -04:00", "America/Antigua -04:00", "America/Araguaina -03:00", "America/Argentina/Buenos_Aires -03:00", "America/Argentina/Catamarca -03:00", "America/Argentina/ComodRivadavia -03:00", "America/Argentina/Cordoba -03:00", "America/Argentina/Jujuy -03:00", "America/Argentina/La_Rioja -03:00", "America/Argentina/Mendoza -03:00", "America/Argentina/Rio_Gallegos -03:00", "America/Argentina/Salta -03:00", "America/Argentina/San_Juan -03:00", "America/Argentina/San_Luis -03:00", "America/Argentina/Tucuman -03:00", "America/Argentina/Ushuaia -03:00", "America/Aruba -04:00", "America/Asuncion -03:00", "America/Atikokan -05:00", "America/Atka -09:00", "America/Bahia -03:00", "America/Bahia_Banderas -06:00", "America/Barbados -04:00", "America/Belem -03:00", "America/Belize -06:00", "America/Blanc-Sablon -04:00", "America/Boa_Vista -04:00", "America/Bogota -05:00", "America/Boise -06:00", "America/Buenos_Aires -03:00", "America/Cambridge_Bay -06:00", "America/Campo_Grande -04:00", "America/Cancun -06:00", "America/Caracas -04:30", "America/Catamarca -03:00", "America/Cayenne -03:00", "America/Cayman -05:00", "America/Chicago -05:00", "America/Chihuahua -07:00", "America/Coral_Harbour -05:00", "America/Cordoba -03:00", "America/Costa_Rica -06:00", "America/Cuiaba -04:00", "America/Curacao -04:00", "America/Danmarkshavn +00:00", "America/Dawson -07:00", "America/Dawson_Creek -07:00", "America/Denver -06:00", "America/Detroit -04:00", "America/Dominica -04:00", "America/Edmonton -06:00", "America/Eirunepe -04:00", "America/El_Salvador -06:00", "America/Ensenada -07:00", "America/Fort_Wayne -04:00", "America/Fortaleza -03:00", "America/Glace_Bay -03:00", "America/Godthab -03:00", "America/Goose_Bay -03:00", "America/Grand_Turk -04:00", "America/Grenada -04:00", "America/Guadeloupe -04:00", "America/Guatemala -06:00", "America/Guayaquil -05:00", "America/Guyana -04:00", "America/Halifax -03:00", "America/Havana -04:00", "America/Hermosillo -07:00", "America/Indiana/Indianapolis -04:00", "America/Indiana/Knox -05:00", "America/Indiana/Marengo -04:00", "America/Indiana/Petersburg -04:00", "America/Indiana/Tell_City -05:00", "America/Indiana/Vevay -04:00", "America/Indiana/Vincennes -04:00", "America/Indiana/Winamac -04:00", "America/Indianapolis -04:00", "America/Inuvik -06:00", "America/Iqaluit -04:00", "America/Jamaica -05:00", "America/Jujuy -03:00", "America/Juneau -08:00", "America/Kentucky/Louisville -04:00", "America/Kentucky/Monticello -04:00", "America/Knox_IN -05:00", "America/Kralendijk -04:00", "America/La_Paz -04:00", "America/Lima -05:00", "America/Los_Angeles -07:00", "America/Louisville -04:00", "America/Lower_Princes -04:00", "America/Maceio -03:00", "America/Managua -06:00", "America/Manaus -04:00", "America/Marigot -04:00", "America/Martinique -04:00", "America/Matamoros -05:00", "America/Mazatlan -07:00", "America/Mendoza -03:00", "America/Menominee -05:00", "America/Merida -06:00", "America/Metlakatla -07:00", "America/Mexico_City -06:00", "America/Miquelon -02:00", "America/Moncton -03:00", "America/Monterrey -06:00", "America/Montevideo -03:00", "America/Montreal -04:00", "America/Montserrat -04:00", "America/Nassau -04:00", "America/New_York -04:00", "America/Nipigon -04:00", "America/Nome -08:00", "America/Noronha -02:00", "America/North_Dakota/Beulah -05:00", "America/North_Dakota/Center -05:00", "America/North_Dakota/New_Salem -05:00", "America/Ojinaga -06:00", "America/Panama -05:00", "America/Pangnirtung -04:00", "America/Paramaribo -03:00", "America/Phoenix -07:00", "America/Port-au-Prince -05:00", "America/Port_of_Spain -04:00", "America/Porto_Acre -04:00", "America/Porto_Velho -04:00", "America/Puerto_Rico -04:00", "America/Rainy_River -05:00", "America/Rankin_Inlet -05:00", "America/Recife -03:00", "America/Regina -06:00", "America/Resolute -05:00", "America/Rio_Branco -04:00", "America/Rosario -03:00", "America/Santa_Isabel -08:00", "America/Santarem -03:00", "America/Santiago -04:00", "America/Santo_Domingo -04:00", "America/Sao_Paulo -03:00", "America/Scoresbysund -01:00", "America/Shiprock -06:00", "America/Sitka -08:00", "America/St_Barthelemy -04:00", "America/St_Johns -02:30", "America/St_Kitts -04:00", "America/St_Lucia -04:00", "America/St_Thomas -04:00", "America/St_Vincent -04:00", "America/Swift_Current -06:00", "America/Tegucigalpa -06:00", "America/Thule -03:00", "America/Thunder_Bay -04:00", "America/Tijuana -07:00", "America/Toronto -04:00", "America/Tortola -04:00", "America/Vancouver -07:00", "America/Virgin -04:00", "America/Whitehorse -07:00", "America/Winnipeg -05:00", "America/Yakutat -08:00", "America/Yellowknife -06:00", "Antarctica/Casey +08:00", "Antarctica/Davis +07:00", "Antarctica/DumontDUrville +10:00", "Antarctica/Macquarie +11:00", "Antarctica/Mawson +05:00", "Antarctica/McMurdo +13:00", "Antarctica/Palmer -04:00", "Antarctica/Rothera -03:00", "Antarctica/South_Pole +13:00", "Antarctica/Syowa +03:00", "Antarctica/Vostok +06:00", "Arctic/Longyearbyen +01:00", "Asia/Aden +03:00", "Asia/Almaty +06:00", "Asia/Amman +02:00", "Asia/Anadyr +12:00", "Asia/Aqtau +05:00", "Asia/Aqtobe +05:00", "Asia/Ashgabat +05:00", "Asia/Ashkhabad +05:00", "Asia/Baghdad +03:00", "Asia/Bahrain +03:00", "Asia/Baku +04:00", "Asia/Bangkok +07:00", "Asia/Beirut +02:00", "Asia/Bishkek +06:00", "Asia/Brunei +08:00", "Asia/Calcutta +05:30", "Asia/Choibalsan +08:00", "Asia/Chongqing +08:00", "Asia/Chungking +08:00", "Asia/Colombo +05:30", "Asia/Dacca +06:00", "Asia/Damascus +02:00", "Asia/Dhaka +06:00", "Asia/Dili +09:00", "Asia/Dubai +04:00", "Asia/Dushanbe +05:00", "Asia/Gaza +02:00", "Asia/Harbin +08:00", "Asia/Ho_Chi_Minh +07:00", "Asia/Hong_Kong +08:00", "Asia/Hovd +07:00", "Asia/Irkutsk +09:00", "Asia/Istanbul +02:00", "Asia/Jakarta +07:00", "Asia/Jayapura +09:00", "Asia/Jerusalem +02:00", "Asia/Kabul +04:30", "Asia/Kamchatka +12:00", "Asia/Karachi +05:00", "Asia/Kashgar +08:00", "Asia/Kathmandu +05:45", "Asia/Katmandu +05:45", "Asia/Kolkata +05:30", "Asia/Krasnoyarsk +08:00", "Asia/Kuala_Lumpur +08:00", "Asia/Kuching +08:00", "Asia/Kuwait +03:00", "Asia/Macao +08:00", "Asia/Macau +08:00", "Asia/Magadan +12:00", "Asia/Makassar +08:00", "Asia/Manila +08:00", "Asia/Muscat +04:00", "Asia/Nicosia +02:00", "Asia/Novokuznetsk +07:00", "Asia/Novosibirsk +07:00", "Asia/Omsk +07:00", "Asia/Oral +05:00", "Asia/Phnom_Penh +07:00", "Asia/Pontianak +07:00", "Asia/Pyongyang +09:00", "Asia/Qatar +03:00", "Asia/Qyzylorda +06:00", "Asia/Rangoon +06:30", "Asia/Riyadh +03:00", "Asia/Saigon +07:00", "Asia/Sakhalin +11:00", "Asia/Samarkand +05:00", "Asia/Seoul +09:00", "Asia/Shanghai +08:00", "Asia/Singapore +08:00", "Asia/Taipei +08:00", "Asia/Tashkent +05:00", "Asia/Tbilisi +04:00", "Asia/Tehran +03:30", "Asia/Tel_Aviv +02:00", "Asia/Thimbu +06:00", "Asia/Thimphu +06:00", "Asia/Tokyo +09:00", "Asia/Ujung_Pandang +08:00", "Asia/Ulaanbaatar +08:00", "Asia/Ulan_Bator +08:00", "Asia/Urumqi +08:00", "Asia/Vientiane +07:00", "Asia/Vladivostok +11:00", "Asia/Yakutsk +10:00", "Asia/Yekaterinburg +06:00", "Asia/Yerevan +04:00", "Atlantic/Azores -01:00", "Atlantic/Bermuda -03:00", "Atlantic/Canary +00:00", "Atlantic/Cape_Verde -01:00", "Atlantic/Faeroe +00:00", "Atlantic/Faroe +00:00", "Atlantic/Jan_Mayen +01:00", "Atlantic/Madeira +00:00", "Atlantic/Reykjavik +00:00", "Atlantic/South_Georgia -02:00", "Atlantic/St_Helena +00:00", "Atlantic/Stanley -03:00", "Australia/ACT +11:00", "Australia/Adelaide +10:30", "Australia/Brisbane +10:00", "Australia/Broken_Hill +10:30", "Australia/Canberra +11:00", "Australia/Currie +11:00", "Australia/Darwin +09:30", "Australia/Eucla +08:45", "Australia/Hobart +11:00", "Australia/LHI +11:00", "Australia/Lindeman +10:00", "Australia/Lord_Howe +11:00", "Australia/Melbourne +11:00", "Australia/NSW +11:00", "Australia/North +09:30", "Australia/Perth +08:00", "Australia/Queensland +10:00", "Australia/South +10:30", "Australia/Sydney +11:00", "Australia/Tasmania +11:00", "Australia/Victoria +11:00", "Australia/West +08:00", "Australia/Yancowinna +10:30", "Brazil/Acre -04:00", "Brazil/DeNoronha -02:00", "Brazil/East -03:00", "Brazil/West -04:00", "CET +01:00", "CST6CDT -05:00", "Canada/Atlantic -03:00", "Canada/Central -05:00", "Canada/East-Saskatchewan -06:00", "Canada/Eastern -04:00", "Canada/Mountain -06:00", "Canada/Newfoundland -02:30", "Canada/Pacific -07:00", "Canada/Saskatchewan -06:00", "Canada/Yukon -07:00", "Chile/Continental -04:00", "Chile/EasterIsland -06:00", "Cuba -04:00", "EET +02:00", "EST -05:00", "EST5EDT -04:00", "Egypt +02:00", "Eire +00:00", "Etc/GMT +00:00", "Etc/GMT+0 +00:00", "Etc/GMT+1 -01:00", "Etc/GMT+10 -10:00", "Etc/GMT+11 -11:00", "Etc/GMT+12 -12:00", "Etc/GMT+2 -02:00", "Etc/GMT+3 -03:00", "Etc/GMT+4 -04:00", "Etc/GMT+5 -05:00", "Etc/GMT+6 -06:00", "Etc/GMT+7 -07:00", "Etc/GMT+8 -08:00", "Etc/GMT+9 -09:00", "Etc/GMT-0 +00:00", "Etc/GMT-1 +01:00", "Etc/GMT-10 +10:00", "Etc/GMT-11 +11:00", "Etc/GMT-12 +12:00", "Etc/GMT-13 +13:00", "Etc/GMT-14 +14:00", "Etc/GMT-2 +02:00", "Etc/GMT-3 +03:00", "Etc/GMT-4 +04:00", "Etc/GMT-5 +05:00", "Etc/GMT-6 +06:00", "Etc/GMT-7 +07:00", "Etc/GMT-8 +08:00", "Etc/GMT-9 +09:00", "Etc/GMT0 +00:00", "Etc/Greenwich +00:00", "Etc/UCT +00:00", "Etc/UTC +00:00", "Etc/Universal +00:00", "Etc/Zulu +00:00", "Europe/Amsterdam +01:00", "Europe/Andorra +01:00", "Europe/Athens +02:00", "Europe/Belfast +00:00", "Europe/Belgrade +01:00", "Europe/Berlin +01:00", "Europe/Bratislava +01:00", "Europe/Brussels +01:00", "Europe/Bucharest +02:00", "Europe/Budapest +01:00", "Europe/Chisinau +02:00", "Europe/Copenhagen +01:00", "Europe/Dublin +00:00", "Europe/Gibraltar +01:00", "Europe/Guernsey +00:00", "Europe/Helsinki +02:00", "Europe/Isle_of_Man +00:00", "Europe/Istanbul +02:00", "Europe/Jersey +00:00", "Europe/Kaliningrad +03:00", "Europe/Kiev +02:00", "Europe/Lisbon +00:00", "Europe/Ljubljana +01:00", "Europe/London +00:00", "Europe/Luxembourg +01:00", "Europe/Madrid +01:00", "Europe/Malta +01:00", "Europe/Mariehamn +02:00", "Europe/Minsk +02:00", "Europe/Monaco +01:00", "Europe/Moscow +04:00", "Europe/Nicosia +02:00", "Europe/Oslo +01:00", "Europe/Paris +01:00", "Europe/Podgorica +01:00", "Europe/Prague +01:00", "Europe/Riga +02:00", "Europe/Rome +01:00", "Europe/Samara +04:00", "Europe/San_Marino +01:00", "Europe/Sarajevo +01:00", "Europe/Simferopol +02:00", "Europe/Skopje +01:00", "Europe/Sofia +02:00", "Europe/Stockholm +01:00", "Europe/Tallinn +02:00", "Europe/Tirane +01:00", "Europe/Tiraspol +02:00", "Europe/Uzhgorod +02:00", "Europe/Vaduz +01:00", "Europe/Vatican +01:00", "Europe/Vienna +01:00", "Europe/Vilnius +02:00", "Europe/Volgograd +04:00", "Europe/Warsaw +01:00", "Europe/Zagreb +01:00", "Europe/Zaporozhye +02:00", "Europe/Zurich +01:00", "GB +00:00", "GB-Eire +00:00", "GMT +00:00", "GMT+0 +00:00", "GMT-0 +00:00", "GMT0 +00:00", "Greenwich +00:00", "HST -10:00", "Hongkong +08:00", "Iceland +00:00", "Indian/Antananarivo +03:00", "Indian/Chagos +06:00", "Indian/Christmas +07:00", "Indian/Cocos +06:30", "Indian/Comoro +03:00", "Indian/Kerguelen +05:00", "Indian/Mahe +04:00", "Indian/Maldives +05:00", "Indian/Mauritius +04:00", "Indian/Mayotte +03:00", "Indian/Reunion +04:00", "Iran +03:30", "Israel +02:00", "Jamaica -05:00", "Japan +09:00", "Kwajalein +12:00", "Libya +02:00", "MET +01:00", "MST -07:00", "MST7MDT -06:00", "Mexico/BajaNorte -07:00", "Mexico/BajaSur -07:00", "Mexico/General -06:00", "NZ +13:00", "NZ-CHAT +13:45", "Navajo -06:00", "PRC +08:00", "PST8PDT -07:00", "Pacific/Apia -11:00", "Pacific/Auckland +13:00", "Pacific/Chatham +13:45", "Pacific/Chuuk +10:00", "Pacific/Easter -06:00", "Pacific/Efate +11:00", "Pacific/Enderbury +13:00", "Pacific/Fakaofo -10:00", "Pacific/Fiji +12:00", "Pacific/Funafuti +12:00", "Pacific/Galapagos -06:00", "Pacific/Gambier -09:00", "Pacific/Guadalcanal +11:00", "Pacific/Guam +10:00", "Pacific/Honolulu -10:00", "Pacific/Johnston -10:00", "Pacific/Kiritimati +14:00", "Pacific/Kosrae +11:00", "Pacific/Kwajalein +12:00", "Pacific/Majuro +12:00", "Pacific/Marquesas -09:30", "Pacific/Midway -11:00", "Pacific/Nauru +12:00", "Pacific/Niue -11:00", "Pacific/Norfolk +11:30", "Pacific/Noumea +11:00", "Pacific/Pago_Pago -11:00", "Pacific/Palau +09:00", "Pacific/Pitcairn -08:00", "Pacific/Pohnpei +11:00", "Pacific/Ponape +11:00", "Pacific/Port_Moresby +10:00", "Pacific/Rarotonga -10:00", "Pacific/Saipan +10:00", "Pacific/Samoa -11:00", "Pacific/Tahiti -10:00", "Pacific/Tarawa +12:00", "Pacific/Tongatapu +13:00", "Pacific/Truk +10:00", "Pacific/Wake +12:00", "Pacific/Wallis +12:00", "Pacific/Yap +10:00", "Poland +01:00", "Portugal +00:00", "ROC +08:00", "ROK +09:00", "Singapore +08:00", "Turkey +02:00", "UCT +00:00", "US/Alaska -08:00", "US/Aleutian -09:00", "US/Arizona -07:00", "US/Central -05:00", "US/East-Indiana -04:00", "US/Eastern -04:00", "US/Hawaii -10:00", "US/Indiana-Starke -05:00", "US/Michigan -04:00", "US/Mountain -06:00", "US/Pacific -07:00", "US/Pacific-New -07:00", "US/Samoa -11:00", "UTC +00:00", "Universal +00:00", "W-SU +04:00", "WET +00:00"].map((a => ({
                textKey: "timezone." + a.toLowerCase().replace(/ [+-]\d+:\d+$/, "").replace(/\//g, ".").replace(/-/g, ".minus.").replace(/\+/g, ".plus."),
                value: a.replace(/\d+:\d+$/, "").replace(/ [-+]$/, ""),
                disabled: !1
            })))];
            const L = (a, t) => {
                    var i;
                    return [{
                        textKey: t,
                        value: t,
                        disabled: !0
                    }, ...null != (i = null == a ? void 0 : a.map((a => ({
                        textKey: a,
                        value: a,
                        disabled: !1
                    })))) ? i : []]
                },
                N = {
                    timeZone: "",
                    cashCcy: ""
                };
            var O = i(69500);

            function D({
                bodyWrapperStyles: a,
                children: t,
                titleI18n: i,
                loadingStatus: o
            }) {
                const u = (0, f.A)(),
                    {
                        t: m
                    } = (0, n.Bd)();
                return (0, O.jsxs)(r.qH, {
                    loadingStatus: o,
                    children: [i && (0, O.jsx)(l.A, {
                        sx: {
                            backgroundColor: "common.accent",
                            p: u.spacing(1, 2),
                            boxSizing: "border-box"
                        },
                        "data-test-id": "settings-tab-header",
                        children: (0, O.jsx)(s.A, {
                            variant: c.dL.BODY_20_MEDIUM_UP,
                            sx: {
                                color: "common.white",
                                letterSpacing: "1px"
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(m(i))
                            }
                        })
                    }), (0, O.jsx)(l.A, {
                        sx: Object.assign({
                            p: u.spacing(1, 2)
                        }, a),
                        children: t
                    })]
                })
            }

            function B() {
                const {
                    t: a
                } = (0, n.Bd)(), t = (0, f.A)(), {
                    loadingStatus: i,
                    items: o,
                    formMethods: b,
                    onSubmit: x,
                    isLoading: A
                } = function() {
                    const {
                        t: a
                    } = (0, n.Bd)(), t = (0, u.jL)(), i = (0, u.GV)(m.MF), o = (0, u.GV)(_.PV), s = (0, u.GV)(g.Vu), {
                        onOpenSnackbar: l
                    } = (0, h.JS)(r.$t), [c, d] = (0, p.useState)(!1), b = (0, T.mN)({
                        defaultValues: N
                    }), {
                        reset: x
                    } = b, A = (0, p.useCallback)((async () => {
                        await M.K.getGeneralSettings().then((a => {
                            if (null != a && a.data) {
                                const {
                                    cashCcy: t,
                                    timeZone: n
                                } = a.data;
                                x({
                                    timeZone: n,
                                    cashCcy: !i.includes(t) && o ? o : t
                                })
                            }
                        }))
                    }), [i, x, o]), y = (0, p.useMemo)((() => [...null != s && s.isBaseCcySelectDisplayed ? [{
                        id: "settings-cashCcy-select",
                        label: a("select.baseccy.label"),
                        name: "cashCcy",
                        selectItems: L(i, "ccy.label.fiatgroup")
                    }] : [], {
                        id: "settings-time-zone-select",
                        label: a("select.timezone.label"),
                        name: "timeZone",
                        selectItems: E
                    }]), [i, null == s ? void 0 : s.isBaseCcySelectDisplayed, a]), w = (0, p.useCallback)((a => {
                        d(!0), M.K.postGeneralSettings(a).then((a => {
                            if (null != a && a.data) {
                                const {
                                    cashCcy: i,
                                    timeZone: n
                                } = a.data;
                                x({
                                    timeZone: n,
                                    cashCcy: i
                                }), t((0, _.yt)(i)), l("updatenotifications.success.message")
                            }
                        })).finally((() => d(!1)))
                    }), [t, x, l]);
                    return {
                        loadingStatus: (0, I.N)(A),
                        items: y,
                        formMethods: b,
                        onSubmit: w,
                        isLoading: c
                    }
                }();
                return (0, O.jsx)(D, {
                    loadingStatus: i,
                    titleI18n: "site.generalsettings.heading",
                    children: (0, O.jsx)(T.Op, Object.assign({}, b, {
                        children: (0, O.jsxs)(j.lV, {
                            "data-test-id": "settings-general-form",
                            bodyWrapperStyles: {
                                p: 0
                            },
                            controls: (0, O.jsx)(j.LT, {
                                primaryButtonLoading: A,
                                primaryButtonStyles: {
                                    width: 150,
                                    height: 45,
                                    "&:hover": {
                                        backgroundColor: "grey.500"
                                    }
                                },
                                primaryButtonTextKey: "button.save.label",
                                primaryButtonDataTestId: "settings-general-form-save-button"
                            }),
                            formStyles: {
                                padding: 0
                            },
                            onSubmit: x,
                            children: [o.map((({
                                label: a,
                                name: i,
                                id: n,
                                selectItems: r
                            }) => (0, O.jsx)(l.A, {
                                "data-test-id": `settings-general-${i}-row`,
                                sx: {
                                    alignItems: "center",
                                    display: "flex",
                                    m: t.spacing(3, 0),
                                    width: "100%"
                                },
                                children: (0, O.jsx)(j.FX, {
                                    "data-test-id": n,
                                    label: a,
                                    labelStyles: {
                                        color: "common.settingsGeneralText",
                                        ml: 0,
                                        maxWidth: "40%",
                                        flex: "1 1 100%"
                                    },
                                    labelTypography: c.dL.BODY_14_MEDIUM,
                                    hiddenItemStyles: {
                                        display: "block"
                                    },
                                    id: n,
                                    items: r,
                                    name: i,
                                    selectStyle: {
                                        backgroundColor: "background.settingsGeneralSelect"
                                    },
                                    sxMenuStyles: {
                                        "& .MuiPopover-paper": {
                                            maxHeight: 250
                                        }
                                    }
                                })
                            }, i))), (0, O.jsxs)(l.A, {
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    m: t.spacing(3, 0)
                                },
                                children: [(0, O.jsx)(s.A, {
                                    sx: {
                                        color: "common.settingsGeneralText",
                                        width: "45%"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(a("settings.version.label"))
                                    }
                                }), (0, O.jsx)(s.A, {
                                    "data-test-id": "settings-version",
                                    sx: {
                                        color: "common.settingsGeneralText",
                                        width: "66.6%"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml("2.361.0 2026.4.1.2.35 e8b92336")
                                    }
                                })]
                            })]
                        })
                    }))
                })
            }
            var P = i(29589);
            var H = i(88440);

            function R({
                buttonClick: a,
                buttonLabel: t,
                image: i,
                text: r,
                title: o
            }) {
                const {
                    t: u
                } = (0, n.Bd)(), m = (0, f.A)();
                return (0, O.jsxs)(O.Fragment, {
                    children: [(0, O.jsx)(H.A, {
                        "data-test-id": "verify-tab-status-image",
                        component: "img",
                        image: i,
                        sx: {
                            m: m.spacing(0, 4, 0, 2),
                            objectFit: "contain",
                            width: 135
                        }
                    }), (0, O.jsxs)(l.A, {
                        sx: {
                            width: "40%"
                        },
                        children: [(0, O.jsx)(s.A, {
                            variant: c.dL.BODY_18_MEDIUM_UP,
                            sx: {
                                color: "common.accent"
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(u(o))
                            }
                        }), (0, O.jsx)(s.A, {
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(u(r))
                            },
                            sx: {
                                color: "common.settingsGeneralText"
                            }
                        }), a && t && (0, O.jsx)(v.A, {
                            "data-test-id": t,
                            onClick: a,
                            variant: "contained",
                            sx: {
                                mt: 2
                            },
                            children: (0, O.jsx)(s.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(u(t))
                                }
                            })
                        })]
                    })]
                })
            }

            function G({
                attributes: a
            }) {
                const [t, i] = (0, p.useState)(!1), n = (0, u.GV)(g.tk), r = "uio-onboard-bundle-js", o = "uio-onboard-bundle-css";
                return (0, p.useEffect)((() => {
                    const s = document.getElementById(o),
                        l = document.createElement("script"),
                        c = `?v=${Date.now()}`;
                    l.className = r, l.async = !0, l.type = "text/javascript", l.src = `/onboard/onboardingservice.js${c}`;
                    const d = document.createElement("link");
                    if (d.id = o, d.type = "text/css", d.rel = "stylesheet", d.href = `/onboard/onboardingservice.css${c}`, t || (document.body.appendChild(l), i(!0)), s || document.body.appendChild(d), a && a.length > 0) {
                        const t = document.getElementById("onboardingservice");
                        a.forEach((a => {
                            null == t || t.setAttribute(a.key, a.value)
                        })), n && (null == t || t.setAttribute("support-email", n))
                    }
                    return () => {
                        const a = document.getElementsByClassName(r);
                        a && a.length > 1 && a[0].remove()
                    }
                }), [a, n, t]), (0, O.jsx)(l.A, {
                    "data-test-id": "onboardingservice",
                    sx: {
                        width: "100%"
                    },
                    id: "onboardingservice"
                })
            }
            var K = i(13475),
                U = i(24387);

            function z() {
                const a = (0, f.A)(),
                    {
                        t
                    } = (0, n.Bd)(),
                    i = (0, K.A)(a.breakpoints.down("md")),
                    r = (0, u.GV)(g.er),
                    {
                        accountTypes: o,
                        verificationType: m
                    } = function({
                        isCompanyEnabled: a,
                        isPersonalEnabled: t
                    }) {
                        const [i, n] = (0, p.useState)(null), r = (0, p.useCallback)((a => {
                            M.K.verifyProcessType(a).then((() => {
                                n(a)
                            }))
                        }), []), o = (0, u.GV)(g.mj);
                        return {
                            accountTypes: (0, p.useMemo)((() => [{
                                buttonLabel: "verify.select.personal",
                                disabled: !t,
                                image: "images/setting/personal.svg",
                                isVisible: !0,
                                key: A.b.PERSONAL,
                                onClick: () => r(A.b.PERSONAL),
                                text: "verify.select.personal.description"
                            }, {
                                buttonLabel: "verify.select.company",
                                disabled: o === x.Ob._OSLAU_COM || !a,
                                image: "images/setting/company.svg",
                                isVisible: !0,
                                key: A.b.COMPANY,
                                onClick: () => r(A.b.COMPANY),
                                text: o === x.Ob._OSLAU_COM ? "verify.select.company.description_au" : "verify.select.company.description"
                            }]), [t, a, o, r]),
                            verificationType: i
                        }
                    }(Object.assign({}, r));
                return m ? (0, O.jsx)(G, {
                    attributes: [{
                        key: "application",
                        value: m
                    }]
                }) : (0, O.jsxs)(l.A, {
                    sx: {
                        alignItems: "center",
                        display: "flex",
                        flexDirection: "column",
                        width: "100%"
                    },
                    children: [(0, O.jsx)(s.A, {
                        sx: {
                            color: "common.settingsGeneralText"
                        },
                        variant: c.dL.H28_BOLD_UP,
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(t("verify.verify.heading"))
                        }
                    }), (0, O.jsx)(U.A, {
                        sx: {
                            width: "100%"
                        }
                    }), (0, O.jsx)(l.A, {
                        sx: {
                            display: "flex",
                            width: "100%",
                            flexDirection: i ? "column" : "row"
                        },
                        children: o.map((({
                            key: n,
                            disabled: r,
                            image: c,
                            text: u,
                            buttonLabel: m,
                            onClick: p
                        }, g) => (0, O.jsxs)(l.A, {
                            "data-test-id": n,
                            sx: {
                                alignItems: "center",
                                display: "flex",
                                flexDirection: "column",
                                m: a.spacing(4, 0, 2),
                                p: a.spacing(0, 2),
                                width: i ? "100%" : "50%",
                                "&:not(:last-child)": {
                                    borderRight: i ? "" : `1px solid ${a.palette.grey[300]}`,
                                    borderBottom: i ? `1px solid ${a.palette.grey[300]}` : ""
                                }
                            },
                            children: [(0, O.jsx)(H.A, {
                                component: "img",
                                image: c,
                                sx: {
                                    objectFit: "contain",
                                    width: 150
                                }
                            }), (0, O.jsx)(s.A, {
                                sx: {
                                    color: "common.settingsGeneralText",
                                    textAlign: "center"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(t(u))
                                }
                            }), !r && (0, O.jsx)(v.A, {
                                onClick: p,
                                sx: {
                                    m: 2
                                },
                                variant: "contained",
                                children: (0, O.jsx)(s.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(t(m))
                                    }
                                })
                            }), o.length - 1 !== g && (0, O.jsx)(U.A, {})]
                        }, `${n}_${g}`)))
                    })]
                })
            }

            function V() {
                const a = (0, u.GV)(g.pO),
                    {
                        accountType: t
                    } = function({
                        isVendorBusiness: a,
                        isVendorPersonal: t
                    }) {
                        const [i, n] = (0, p.useState)(null);
                        return (0, p.useEffect)((() => {
                            M.K.onBoardingCheck().then((() => M.K.verifyStart())).then((i => {
                                var r;
                                const o = null != (r = null == i ? void 0 : i.data.submittedRequest.accountType) ? r : null;
                                (o === A.b.PERSONAL && t || o === A.b.COMPANY && a) && n(o)
                            }))
                        }), [t, a]), {
                            accountType: i
                        }
                    }(a);
                return t ? (0, O.jsx)(G, {
                    attributes: [{
                        key: "application",
                        value: t
                    }]
                }) : null
            }

            function F({
                verificationState: a
            }) {
                const t = (0, u.GV)(g.$9),
                    i = (0, u.GV)(g.mj),
                    r = !(!i || !["_ALTEX_COM"].includes(i)),
                    {
                        t: o
                    } = (0, n.Bd)(),
                    {
                        showAccountTypes: l,
                        onVerifyNowClick: c
                    } = function(a, t) {
                        const [i, n] = (0, p.useState)(!1);
                        return {
                            onVerifyNowClick: (0, p.useCallback)((async () => {
                                if (a) {
                                    var i;
                                    let n = "";
                                    const r = null == (i = a.url) ? void 0 : i.includes("?");
                                    if (a.withToken) {
                                        const a = t ? await P.iR.getUsernameToken() : await P.iR.getUuidToken(),
                                            i = r ? `&token=${null==a?void 0:a.token}` : `/?token=${null==a?void 0:a.token}`;
                                        n = null != a && a.token ? i : ""
                                    }
                                    window.open("https://" + a.url + n, "_blank")
                                } else n(!0)
                            }), [a, t]),
                            showAccountTypes: i
                        }
                    }(t, r);
                let m, b;
                switch (a) {
                    case A.YC.UNVERIFIED:
                    case A.YC.REGISTERED:
                    case A.YC.INCOMPLETE_VERIFICATION:
                    case A.YC.PENDING_DOCS_RESUBMISSION:
                    case A.YC.EXPIRED:
                        m = "nav.label.verification", b = l ? (0, O.jsx)(z, {}) : (0, O.jsx)(R, {
                            title: "settings.unverified.heading",
                            text: "settings.unverified.text",
                            image: "/images/setting/unverified.png",
                            buttonLabel: "button.verifynow.label",
                            buttonClick: c
                        });
                        break;
                    case A.YC.VERIFIED:
                    case A.YC.CRYPTO_VERIFIED:
                        m = "nav.label.verification", b = (0, O.jsx)(R, {
                            title: "settings.verified.heading",
                            text: "settings.verified.text",
                            image: "/images/setting/verified.png"
                        });
                        break;
                    case A.YC.KYC_VERIFIED:
                    case A.YC.PENDING_VERIFICATION:
                    case A.YC.QUALIFIED:
                    case A.YC.UNDER_REVIEW:
                    case A.YC.NAME_SCREENING:
                    case A.YC.COMPLIANCE_REVIEW:
                    case A.YC.RISK_REVIEW:
                        m = "settings.pending_verified.heading", b = (0, O.jsx)(V, {});
                        break;
                    case A.YC.PENDING_DEPOSIT:
                        m = null, b = (0, O.jsx)(G, {});
                        break;
                    case A.YC.REJECTED:
                        m = "settings.rejected.heading", b = (0, O.jsx)(s.A, {
                            sx: {
                                color: "common.settingsGeneralText",
                                ml: 0,
                                "& > *": {
                                    m: 0
                                }
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(o("settings.rejected.text"))
                            }
                        });
                        break;
                    default:
                        m = "nav.label.verification", b = null
                }
                return (0, O.jsx)(D, {
                    loadingStatus: A.BS.FULFILLED,
                    bodyWrapperStyles: {
                        display: "flex",
                        p: 2
                    },
                    titleI18n: m,
                    children: b
                })
            }

            function Y() {
                const {
                    t: a
                } = (0, n.Bd)(), t = (0, u.GV)(_.$u), i = (0, u.GV)(g.tk);
                return null != t && t.jurisdictionSupported ? (0, O.jsx)(F, {
                    verificationState: null == t ? void 0 : t.verificationState
                }) : (0, O.jsx)(D, {
                    loadingStatus: A.BS.FULFILLED,
                    titleI18n: "settings.unsupported.jurisdiction.heading",
                    children: (0, O.jsx)(s.A, {
                        sx: {
                            color: "common.settingsGeneralText",
                            ml: 0
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(a("settings.unsupported.jurisdiction", {
                                supportEmail: i
                            }))
                        }
                    })
                })
            }
            const $ = {
                existing: null,
                password: null,
                password2: null
            };

            function W() {
                const {
                    t: a
                } = (0, n.Bd)(), {
                    tabTitle: t,
                    errors: i,
                    formMethods: o,
                    isLoading: m,
                    newPassword: b,
                    items: x,
                    onSave: y
                } = function() {
                    const {
                        t: a
                    } = (0, n.Bd)(), t = (0, u.GV)(g.mj), {
                        onOpenSnackbar: i
                    } = (0, h.JS)(r.$t), o = (0, u.GV)(_.$u), [s, l] = (0, p.useState)(!1), [c, d] = (0, p.useState)(null), [m, b] = (0, p.useState)(!0), x = (0, u.GV)(g.SH), A = (0, T.mN)({
                        defaultValues: $
                    }), {
                        existing: y,
                        password: w
                    } = A.watch(), f = (0, p.useMemo)((() => {
                        const t = [{
                            name: "existing",
                            titleKey: "resetPasswordCommand.existingpassword.label",
                            withError: !1,
                            withStrength: !1,
                            validation: {
                                required: a("register.error.password.blank")
                            }
                        }, {
                            name: "password",
                            titleKey: m ? "resetPasswordCommand.newpassword.label" : "resetPasswordCommand.password.label",
                            withError: !0,
                            withStrength: !0,
                            validation: {
                                required: a("register.error.password.blank"),
                                validate: {
                                    passwordsEqual: t => t !== y || a("register.error.password.command.password.error.password"),
                                    genericPattern: t => x ? r.HQ.lowerLettersRegex.test(t) && r.HQ.upperLettersRegex.test(t) && r.HQ.numbersRegex.test(t) && r.HQ.symbolRegex.test(t) && t.length >= 8 && t.length <= 64 || a("register.error.password.missing.HKgeneric") : r.HQ.lowerLettersRegex.test(t) && r.HQ.upperLettersRegex.test(t) && r.HQ.numbersRegex.test(t) && r.HQ.symbolRegex.test(t) && t.length >= 13 && t.length <= 64 || a("register.error.password.missing.generic")
                                }
                            }
                        }, {
                            name: "password2",
                            titleKey: "resetPasswordCommand.password2.label",
                            withError: !1,
                            withStrength: !1,
                            validation: {
                                required: a("register.error.password.blank"),
                                validate: t => t === w || a("register.error.password.password.mismatch")
                            }
                        }];
                        return m || t.shift(), t
                    }), [y, a, w, m, x]), v = (0, p.useMemo)((() => m ? "spring.security.ui.resetPassword.description" : "resetPasswordCommand.password.tabTitle"), [m]), S = (0, p.useCallback)((t => {
                        l(!0), M.K.updatePassword(t).then((a => {
                            var t;
                            i(null == a || null == (t = a.data) ? void 0 : t.i18nMessage), A.reset($), c && d(null)
                        })).catch((t => {
                            var i;
                            const n = null != (i = t.data.error.errors) ? i : [t.data.error],
                                r = Object.values(n);
                            d(r.map((({
                                i18n: t,
                                params: i
                            }) => a(t, i))))
                        })).finally((() => {
                            localStorage.setItem("requirePasswordChange", "false"), l(!1)
                        }))
                    }), [c, A, i, a]), k = (0, p.useCallback)((() => {
                        null != o && o.username && M.K.checkAccountPassword({
                            siteEnum: t,
                            userName: o.username
                        }).then((a => {
                            "00000" !== (null == a ? void 0 : a.code) && "200" !== (null == a ? void 0 : a.code) || null != a && a.data || b(!1)
                        }))
                    }), [o, t]);
                    return (0, p.useEffect)((() => {
                        k()
                    }), [k]), {
                        tabTitle: v,
                        errors: c,
                        formMethods: A,
                        isLoading: s,
                        items: f,
                        newPassword: w,
                        isPasswordSet: m,
                        onSave: S
                    }
                }(), w = (0, u.GV)(g.SH);
                return (0, O.jsx)(D, {
                    loadingStatus: A.BS.FULFILLED,
                    titleI18n: t,
                    children: (0, O.jsx)(T.Op, Object.assign({}, o, {
                        children: (0, O.jsxs)(j.lV, {
                            "data-test-id": "settings-password-form",
                            controls: (0, O.jsx)(j.LT, {
                                primaryButtonDataTestId: "settings-password-save-button",
                                primaryButtonLoading: m,
                                primaryButtonTextKey: "button.save.label"
                            }),
                            onSubmit: y,
                            children: [x.map((({
                                name: t,
                                titleKey: n,
                                withError: o,
                                withStrength: s,
                                validation: d
                            }) => (0, O.jsxs)(l.A, {
                                "data-test-id": `settings-password-${t}-row`,
                                children: [(0, O.jsx)(l.A, {
                                    sx: {
                                        alignItems: "center",
                                        boxSizing: "border-box",
                                        display: "flex",
                                        p: 1,
                                        width: "100%"
                                    },
                                    children: (0, O.jsx)(j.ZQ, {
                                        id: t,
                                        inputStyles: {
                                            maxWidth: "70%",
                                            flex: "1 1 100%"
                                        },
                                        label: a(n),
                                        labelStyle: {
                                            color: "common.settingsGeneralText",
                                            flex: "1 1 100%",
                                            maxWidth: "30%",
                                            ml: 0
                                        },
                                        type: "password",
                                        labelTypography: c.dL.BODY_14_MEDIUM,
                                        name: t,
                                        validate: d
                                    })
                                }), s && b && (0, O.jsx)(r.Xh, {
                                    "data-test-id": "settings-password-form-strength",
                                    password: b,
                                    wrapperStyles: {
                                        maxWidth: "70%",
                                        ml: "30%",
                                        p: .5,
                                        border: "none",
                                        background: "none",
                                        textAlign: "start"
                                    }
                                }), o && (0, O.jsx)(j.bg, {
                                    "data-test-id": "settings-password-form-errors",
                                    errorData: i,
                                    fieldName: "existing",
                                    wrapperStyles: {
                                        ml: "30%",
                                        maxWidth: "70%",
                                        alignItems: "flex-start",
                                        p: .5
                                    }
                                })]
                            }, t))), (0, O.jsx)(s.A, {
                                variant: c.dL.BODY_14_MEDIUM,
                                sx: {
                                    display: "flex",
                                    justifyContent: "center",
                                    color: "common.settingsTabDescription",
                                    mt: 1
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(a(w ? "register.error.password.missing.HKgeneric" : "register.error.password.missing.generic"))
                                }
                            })]
                        })
                    }))
                })
            }
            var q = i(8163);
            var J = i(41845);
            var X = i(40985),
                Z = i(49678),
                Q = i(81839),
                ee = i(26201),
                ae = i(7356),
                te = i(76784),
                ie = i(42704),
                ne = i(95938),
                re = i(24004),
                oe = i(2520),
                se = i(73441);
            let le = function(a) {
                return a.INSTALL = "INSTALL", a.OPEN = "OPEN", a
            }({});
            var ce = i(11347);

            function de() {
                const a = (0, f.A)(),
                    t = (0, K.A)(a.breakpoints.down("md")),
                    i = (0, K.A)(a.breakpoints.down("sm"));
                return (0, O.jsxs)(l.A, {
                    sx: {
                        width: "100%",
                        minHeight: t ? 1 : 240,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 2
                    },
                    children: [t ? (0, O.jsx)(ce.A, {
                        width: "100%",
                        height: 50,
                        variant: "rectangular",
                        sx: {
                            borderRadius: 3
                        }
                    }) : (0, O.jsx)(ce.A, {
                        width: 200,
                        height: 200,
                        variant: "rectangular"
                    }), (0, O.jsxs)(l.A, {
                        sx: {
                            width: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        },
                        children: [(0, O.jsx)(s.A, {
                            variant: c.dL.BODY_14_LIGHT_UP,
                            sx: {
                                width: i ? "100%" : "auto"
                            },
                            children: (0, O.jsx)(ce.A, {
                                width: i ? "100%" : 430,
                                variant: "text",
                                animation: "wave"
                            })
                        }), i && (0, O.jsx)(s.A, {
                            variant: c.dL.BODY_14_LIGHT_UP,
                            children: (0, O.jsx)(ce.A, {
                                width: 150,
                                variant: "text",
                                animation: "wave"
                            })
                        })]
                    })]
                })
            }

            function ue({
                formMethods: a,
                formLoading: t,
                onSubmit: i,
                onCancel: r,
                twoFactorMethod: o,
                methodAddInstructionI18n: u,
                inputStyles: m,
                inputBaseProps: g,
                inputValidation: b,
                inputLabelI18n: h,
                children: x
            }) {
                const {
                    t: A
                } = (0, n.Bd)(), y = (0, f.A)(), w = o.toLowerCase();
                return (0, p.useEffect)((() => {
                    a.setFocus("code")
                }), [a]), (0, O.jsx)(T.Op, Object.assign({}, a, {
                    children: (0, O.jsx)(j.lV, {
                        controls: (0, O.jsx)(j.LT, {
                            onSecondaryButtonClick: r,
                            primaryButtonLoading: t,
                            primaryButtonStyles: {
                                width: "fit-content",
                                color: "secondary.contrastText",
                                ml: 1
                            },
                            primaryButtonTextKey: "button.confirm.label",
                            primaryButtonVariant: "text",
                            secondaryButtonStyles: {
                                width: "fit-content",
                                color: "secondary.contrastText"
                            },
                            secondaryButtonTextKey: "button.cancel.label",
                            secondaryButtonVariant: "text",
                            wrapperStyles: {
                                justifyContent: "flex-end"
                            }
                        }),
                        formStyles: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        "data-test-id": "add-two-factor-form",
                        onSubmit: i,
                        children: (0, O.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                textAlign: "center"
                            },
                            children: [(0, O.jsx)(s.A, {
                                sx: {
                                    mb: 1.5
                                },
                                "data-test-id": "key-add-heading",
                                variant: c.dL.CAPTION_20_LIGHT_UP,
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(A(`twofactor.heading.add.${w}`))
                                }
                            }), (0, O.jsx)(s.A, {
                                sx: {
                                    mb: 2
                                },
                                variant: c.dL.H14,
                                "data-test-id": "key-add-instruction",
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(A(u))
                                }
                            }), x, (0, O.jsx)(j.ZQ, {
                                label: h ? A(h) : "",
                                labelTypography: c.dL.H14,
                                labelStyle: {
                                    margin: y.spacing(2, 0),
                                    width: "auto"
                                },
                                inputStyles: Object.assign({}, m),
                                inputBaseProps: Object.assign({}, g),
                                validate: b,
                                id: "code",
                                name: "code"
                            }), (0, O.jsx)(j.bg, {
                                sx: {
                                    mt: 1
                                },
                                fieldName: "code",
                                "data-test-id": "code-validation-error"
                            })]
                        })
                    })
                }))
            }

            function me({
                onClose: a
            }) {
                const {
                    t
                } = (0, n.Bd)(), i = (0, f.A)(), o = (0, h.vi)(), l = (0, K.A)(i.breakpoints.down("md")), {
                    formMethods: u,
                    formLoading: m,
                    onSubmit: g,
                    loadingStatus: b,
                    newKeyInfo: x,
                    authenticatorMenuLinks: y
                } = function({
                    onClose: a,
                    platformInfo: t
                }) {
                    const {
                        t: i
                    } = (0, n.Bd)(), {
                        platform: r
                    } = t, [o, s] = (0, p.useState)(null), l = (0, p.useCallback)((async () => {
                        const a = await M.K.postNewTwoFactorKey({
                            method: A.xR.OTP
                        });
                        a && s(a.data)
                    }), []), c = (0, I.N)(l), {
                        formMethods: d,
                        formLoading: u,
                        onSubmit: m,
                        handleTwoFactorValidationError: g
                    } = (0, oe.pF)({
                        customSubmitRequest: a => b({
                            method: A.xR.OTP,
                            keyUUID: null == o ? void 0 : o.uuid,
                            key: a
                        })
                    }), {
                        requestWith2FA: b
                    } = (0, se.rA)(M.K.putNewTwoFactorKey, (() => {
                        a()
                    }), (a => {
                        const {
                            i18n: t,
                            params: i
                        } = a.data.error;
                        g({
                            twoFactorCodeErrorI18n: null != t ? t : "",
                            params: i
                        })
                    }), (() => {})), x = (0, p.useMemo)((() => [{
                        key: le.INSTALL,
                        header: "twofactor.button.setup.install",
                        url: r === h.Fh.IOS ? "itms-apps://itunes.apple.com/hk/app/google-authenticator/id388497605" : i("twofactor.google.authenticator.android"),
                        icon: (0, O.jsx)(ne.A, {})
                    }, {
                        key: le.OPEN,
                        header: "twofactor.button.setup.open",
                        url: null == o ? void 0 : o.qrCode,
                        icon: (0, O.jsx)(re.A, {})
                    }]), [null == o ? void 0 : o.qrCode, r, i]);
                    return {
                        formMethods: d,
                        formLoading: u,
                        onSubmit: m,
                        loadingStatus: c,
                        newKeyInfo: o,
                        authenticatorMenuLinks: x
                    }
                }({
                    onClose: a,
                    platformInfo: o
                });
                return (0, O.jsx)(ue, {
                    formMethods: u,
                    formLoading: m,
                    onSubmit: g,
                    onCancel: a,
                    twoFactorMethod: A.xR.OTP,
                    methodAddInstructionI18n: `twofactor.instruction.add.${A.xR.OTP.toLowerCase()}${l?".mobile":""}`,
                    inputStyles: {
                        ".MuiOutlinedInput-input": {
                            textAlign: "center"
                        }
                    },
                    inputBaseProps: {
                        maxLength: 6
                    },
                    inputValidation: {
                        required: t("twofactor.error.invalid.otp")
                    },
                    inputLabelI18n: "twofactor.label.enter.otp",
                    children: (0, O.jsx)(r.qH, {
                        isNotPage: !0,
                        loadingStatus: b,
                        errorHintSx: {
                            height: l ? "auto" : 240
                        },
                        customLoadingComponent: (0, O.jsx)(de, {}),
                        children: x && (0, O.jsxs)(O.Fragment, {
                            children: [l && o ? (0, O.jsxs)(Q.A, {
                                "data-test-id": "authenticator-menu",
                                sx: {
                                    m: i.spacing(0, 2),
                                    width: "100%",
                                    boxShadow: "none"
                                },
                                children: [(0, O.jsxs)(ee.A, {
                                    "data-test-id": "authenticator-menu-open-button",
                                    sx: {
                                        display: "flex",
                                        backgroundColor: "common.accent",
                                        color: "common.white",
                                        borderRadius: 3,
                                        height: 30,
                                        boxShadow: "none",
                                        ".MuiAccordionSummary-content": {
                                            justifyContent: "center",
                                            alignItems: "center",
                                            textAlign: "center"
                                        }
                                    },
                                    children: [(0, O.jsx)(ie.A, {
                                        sx: Object.assign({}, i.typography.H24BoldUp)
                                    }), (0, O.jsx)(s.A, {
                                        sx: {
                                            ml: 1
                                        },
                                        variant: c.dL.H20_BOLD_UP,
                                        dangerouslySetInnerHTML: {
                                            __html: d.NN.sanitizeHtml(t("twofactor.button.setup.connect"))
                                        }
                                    })]
                                }), (0, O.jsx)(ae.A, {
                                    "data-test-id": "authenticator-menu-items",
                                    sx: {
                                        backgroundColor: "background.paper",
                                        boxShadow: "none",
                                        borderRadius: 4,
                                        border: `1px solid ${i.palette.common.contrastLines}`,
                                        mt: 2,
                                        p: 2
                                    },
                                    children: y.map((a => (0, O.jsxs)(te.A, {
                                        "data-test-id": `links-menu-item-${a.key}`,
                                        sx: {
                                            color: "secondary.contrastText",
                                            textDecoration: "none",
                                            display: "flex",
                                            justifyContent: "center",
                                            textAlign: "center",
                                            p: 1,
                                            ".MuiSvgIcon-root": {
                                                alignSelf: "center"
                                            }
                                        },
                                        href: a.url,
                                        children: [a.icon, (0, O.jsx)(s.A, {
                                            sx: {
                                                ml: 1
                                            },
                                            variant: c.dL.H20_BOLD,
                                            dangerouslySetInnerHTML: {
                                                __html: d.NN.sanitizeHtml(t(a.header))
                                            }
                                        })]
                                    }, a.key)))
                                })]
                            }) : (0, O.jsx)(Z.Xe, {
                                "data-test-id": "add-new-otp-qr-code",
                                size: 200,
                                value: x.qrCode
                            }), (0, O.jsx)(s.A, {
                                "data-test-id": "add-new-otp-secret-key",
                                sx: {
                                    mt: 2,
                                    wordBreak: "break-word"
                                },
                                variant: c.dL.BODY_14_LIGHT_UP,
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(x.key)
                                }
                            })]
                        })
                    })
                })
            }
            const pe = 32,
                ge = 44;

            function be({
                onClose: a
            }) {
                const {
                    t
                } = (0, n.Bd)(), {
                    formMethods: i,
                    formLoading: r,
                    onSubmit: o
                } = function({
                    onClose: a
                }) {
                    const {
                        formMethods: t,
                        formLoading: i,
                        onSubmit: n,
                        handleTwoFactorValidationError: r
                    } = (0, oe.pF)({
                        customSubmitRequest: a => o({
                            method: A.xR.YUBI,
                            key: a
                        })
                    }), {
                        requestWith2FA: o
                    } = (0, se.rA)(M.K.postNewTwoFactorKey, (() => {
                        a()
                    }), (a => {
                        const {
                            i18n: t,
                            params: i
                        } = a.data.error;
                        r({
                            twoFactorCodeErrorI18n: null != t ? t : "",
                            params: i
                        })
                    }), (() => {}));
                    return {
                        formMethods: t,
                        formLoading: i,
                        onSubmit: n
                    }
                }({
                    onClose: a
                });
                return (0, O.jsx)(ue, {
                    formMethods: i,
                    formLoading: r,
                    onSubmit: o,
                    onCancel: a,
                    twoFactorMethod: A.xR.YUBI,
                    methodAddInstructionI18n: `twofactor.instruction.add.${A.xR.YUBI.toLowerCase()}`,
                    inputBaseProps: {
                        type: "password"
                    },
                    inputValidation: {
                        required: t("validation.error.default.invalid.min.size.message", {
                            param0: pe
                        }),
                        minLength: {
                            value: pe,
                            message: t("validation.error.default.invalid.min.size.message", {
                                param0: pe
                            })
                        },
                        maxLength: {
                            value: ge,
                            message: t("validation.error.default.invalid.max.size.message", {
                                param0: ge
                            })
                        }
                    }
                })
            }

            function he({
                isOpened: a,
                onClose: t,
                twoFactorMethod: i
            }) {
                const n = (0, f.A)();
                return (0, O.jsx)(X.A, {
                    "aria-labelledby": "new-two-factor-key-dialog",
                    "data-test-id": "new-two-factor-key-dialog",
                    open: a,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: i === A.xR.OTP ? 600 : 200,
                            padding: n.spacing(3, 3, 0),
                            backgroundColor: "common.paper",
                            fontFamily: n.typography.fontFamily
                        }
                    },
                    children: i === A.xR.OTP ? (0, O.jsx)(me, {
                        onClose: t
                    }) : (0, O.jsx)(be, {
                        onClose: t
                    })
                })
            }

            function xe({
                isOpened: a,
                onClose: t
            }) {
                const i = (0, f.A)(),
                    {
                        t: r
                    } = (0, n.Bd)(),
                    o = (0, u.GV)(g.tk);
                return (0, O.jsxs)(X.A, {
                    "aria-labelledby": "settings-tab-two-factor-mandatory-dialog",
                    "data-test-id": "settings-tab-two-factor-mandatory-dialog",
                    open: a,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: 500,
                            padding: 2,
                            backgroundColor: "common.paper",
                            fontFamily: i.typography.fontFamily
                        }
                    },
                    children: [(0, O.jsx)(s.A, {
                        "data-test-id": "two-factor-mandatory-explanation",
                        sx: {
                            pb: 2
                        },
                        variant: c.dL.BODY_20_MEDIUM_UP,
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(r("twofactor.error.mandatory.header"))
                        }
                    }), (0, O.jsx)(s.A, {
                        "data-test-id": "two-factor-mandatory-suggested-actions",
                        sx: Object.assign({
                            pb: 2
                        }, i.mixins.textWithLinks),
                        variant: c.dL.H14,
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(r("twofactor.error.mandatory", {
                                supportEmail: o
                            }))
                        }
                    }), (0, O.jsx)(l.A, {
                        "data-test-id": "two-factor-mandatory-ok-button-wrapper",
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end"
                        },
                        children: (0, O.jsx)(v.A, {
                            "data-test-id": "two-factor-mandatory-ok-button",
                            variant: "text",
                            sx: {
                                width: 80
                            },
                            onClick: t,
                            children: (0, O.jsx)(s.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(r("button.ok.label"))
                                }
                            })
                        })
                    })]
                })
            }
            var Ae = i(80736);

            function ye({
                isOpened: a,
                onClose: t,
                keyMethod: i,
                keyUUID: r
            }) {
                const o = (0, f.A)(),
                    {
                        t: u
                    } = (0, n.Bd)(),
                    m = i.toLowerCase(),
                    {
                        deleteKeyLoading: g,
                        deleteKeyError: b,
                        onSubmit: h
                    } = function({
                        onClose: a,
                        keyMethod: t,
                        keyUUID: i
                    }) {
                        const [n, r] = (0, p.useState)(!1), [o, s] = (0, p.useState)(null), {
                            requestWith2FA: l
                        } = (0, se.rA)(M.K.deleteTwoFactorKey, (() => {
                            a()
                        }), (a => {
                            var t;
                            s(null != (t = a.data.error.i18n) ? t : "")
                        }), (() => {
                            r(!1)
                        }));
                        return {
                            deleteKeyLoading: n,
                            deleteKeyError: o,
                            onSubmit: (0, p.useCallback)((() => {
                                s(null), r(!0), i && l({
                                    method: t,
                                    keyUUID: i
                                }).finally((() => {
                                    r(!1)
                                }))
                            }), [l, t, i])
                        }
                    }({
                        onClose: t,
                        keyMethod: i,
                        keyUUID: r
                    });
                return (0, O.jsxs)(X.A, {
                    "aria-labelledby": "delete-key-dialog",
                    "data-test-id": "delete-key-dialog",
                    open: a,
                    sx: {
                        "& .MuiDialog-paper": {
                            width: 550,
                            p: 2,
                            backgroundColor: "common.paper",
                            fontFamily: o.typography.fontFamily
                        }
                    },
                    children: [(0, O.jsx)(s.A, {
                        "data-test-id": "delete-key-confirmation-text",
                        sx: {
                            pb: 2
                        },
                        variant: c.dL.BODY_20_MEDIUM_UP,
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(u(`twofactor.confirmation.remove.${m}`))
                        }
                    }), (0, O.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            justifyContent: "flex-end"
                        },
                        children: [(0, O.jsx)(v.A, {
                            "data-test-id": "delete-key-cancel-button",
                            variant: "text",
                            sx: {
                                width: 80,
                                color: "common.pageText"
                            },
                            onClick: t,
                            children: (0, O.jsx)(s.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(u("button.cancel.label"))
                                }
                            })
                        }), (0, O.jsx)(Ae.A, {
                            "data-test-id": "delete-key-confirm-button",
                            loading: g,
                            variant: "text",
                            sx: {
                                width: 80,
                                ml: 2,
                                color: "common.contrastText"
                            },
                            onClick: h,
                            children: (0, O.jsx)(s.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(u("button.delete.label"))
                                }
                            })
                        })]
                    }), b && (0, O.jsx)(l.A, {
                        "data-test-id": "delete-key-error-wrapper",
                        sx: {
                            mt: 2
                        },
                        children: (0, O.jsx)(s.A, {
                            "data-test-id": "delete-key-error",
                            variant: c.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "error.main"
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(u(b))
                            }
                        })
                    })]
                })
            }

            function we({
                method: a,
                methodSettings: t,
                sx: i
            }) {
                var r;
                const o = (0, f.A)(),
                    {
                        t: m
                    } = (0, n.Bd)(),
                    g = (0, K.A)(o.breakpoints.down("md")),
                    h = (0, u.GV)(b.yq),
                    x = a.toLowerCase(),
                    {
                        addNewKeyDialogOpened: A,
                        deleteKeyDialogOpened: y,
                        deleteKeyUUID: w,
                        twoFactorMandatoryDialogOpened: S,
                        onSettingsNewKeyModalClose: k,
                        onSettingsTwoFactorMandatoryModalClose: C,
                        onSettingsDeleteKeyModalClose: T,
                        onDeleteTwoFactorKeyClick: j,
                        onAddNewKeyClick: _
                    } = function(a, t) {
                        const i = (0, u.jL)(),
                            [n, r] = (0, p.useState)(!1),
                            [o, s] = (0, p.useState)(!1),
                            [l, c] = (0, p.useState)(null),
                            [d, m] = (0, p.useState)(!1);
                        return {
                            addNewKeyDialogOpened: n,
                            deleteKeyDialogOpened: o,
                            deleteKeyUUID: l,
                            twoFactorMandatoryDialogOpened: d,
                            onSettingsNewKeyModalClose: (0, p.useCallback)((() => {
                                i((0, q.X4)(a)), r(!1)
                            }), [i, a]),
                            onSettingsTwoFactorMandatoryModalClose: (0, p.useCallback)((() => {
                                m(!1)
                            }), []),
                            onSettingsDeleteKeyModalClose: (0, p.useCallback)((() => {
                                c(null), i((0, q.X4)(a)), s(!1)
                            }), [i, a]),
                            onDeleteTwoFactorKeyClick: (0, p.useCallback)((a => {
                                t ? m(!0) : (c(a), s(!0))
                            }), [t]),
                            onAddNewKeyClick: (0, p.useCallback)((() => {
                                r(!0)
                            }), [])
                        }
                    }(a, h);
                return (0, O.jsxs)(l.A, {
                    "data-test-id": "two-factor-method-block",
                    sx: Object.assign({
                        color: "common.settingsGeneralText",
                        display: "flex",
                        flexDirection: "column"
                    }, i),
                    children: [(0, O.jsx)(s.A, {
                        "data-test-id": "method-block-heading-text",
                        variant: c.dL.CAPTION_20_LIGHT_UP,
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(m(`twofactor.settings.heading.${x}`))
                        }
                    }), (0, O.jsx)(U.A, {
                        "data-test-id": "method-block-heading-outline",
                        sx: {
                            width: "100%",
                            opacity: .5,
                            backgroundColor: "common.contrastLines",
                            m: o.spacing(2.5, 0)
                        }
                    }), (0, O.jsxs)(l.A, {
                        "data-test-id": "method-block-content",
                        sx: {
                            display: "flex",
                            flexDirection: g ? "column" : "row"
                        },
                        children: [(0, O.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "flex-start",
                                maxWidth: 720
                            },
                            children: [(0, O.jsx)(s.A, {
                                "data-test-id": "method-description-text",
                                sx: {
                                    mb: 2
                                },
                                variant: c.dL.BODY_14_MEDIUM,
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(m(`twofactor.settings.description.${x}`))
                                }
                            }), (0, O.jsx)(v.A, {
                                "data-test-id": "add-new-method-button",
                                variant: "contained",
                                disabled: !(null != t && t.isAdditionAllowed),
                                sx: {
                                    width: 200,
                                    height: 50,
                                    p: 2
                                },
                                onClick: _,
                                children: (0, O.jsx)(s.A, {
                                    sx: {
                                        font: "inherit"
                                    },
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(m(`twofactor.button.add.${x}`))
                                    }
                                })
                            })]
                        }), (0, O.jsx)(l.A, {
                            "data-test-id": "existing-method-keys",
                            sx: {
                                p: g ? 0 : o.spacing(0, 1, 1),
                                mt: g ? 2 : 0
                            },
                            children: null == t || null == (r = t.existingKeys) ? void 0 : r.map((a => (0, O.jsxs)(J.A, {
                                "data-test-id": `method-key-${a.uuid}`,
                                sx: {
                                    borderRadius: 0,
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    width: g ? "auto" : 520,
                                    height: 50,
                                    p: 1,
                                    m: g ? o.spacing(0, 0, 1) : o.spacing(0, 1, 1)
                                },
                                children: [(0, O.jsx)(s.A, {
                                    "data-test-id": "method-key-alias",
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(a.alias)
                                    }
                                }), (0, O.jsx)(v.A, {
                                    "data-test-id": "method-key-delete-button",
                                    variant: "text",
                                    onClick: () => {
                                        j(a.uuid)
                                    },
                                    children: (0, O.jsx)(s.A, {
                                        sx: {
                                            font: "inherit"
                                        },
                                        dangerouslySetInnerHTML: {
                                            __html: d.NN.sanitizeHtml(m("button.delete.label"))
                                        }
                                    })
                                })]
                            }, a.uuid)))
                        })]
                    }), (0, O.jsx)(he, {
                        isOpened: A,
                        onClose: k,
                        twoFactorMethod: a
                    }), (0, O.jsx)(xe, {
                        isOpened: S,
                        onClose: C
                    }), (0, O.jsx)(ye, {
                        isOpened: y,
                        onClose: T,
                        keyMethod: a,
                        keyUUID: w
                    })]
                })
            }
            var fe = i(47165),
                ve = i(64359),
                Se = i(49237),
                ke = i(18031),
                Ce = i(93321),
                Te = i(78261),
                je = i(35053),
                _e = i(85397),
                Me = i(74469),
                Ie = i(41872),
                Ee = i(55591),
                Le = i(80257);
            const Ne = {
                    [A.W.MacOS]: Me.A,
                    [A.W.Windows]: Ie.A,
                    [A.W.iOS]: Ee.A,
                    [A.W.Android]: Le.A,
                    [A.W.Other]: fe.A
                },
                Oe = (0, p.memo)((({
                    device: a,
                    onUnpair: t,
                    sx: i
                }) => {
                    const [r, o] = (0, p.useState)(!1), [d, u] = (0, p.useState)(!1), m = (0, p.useRef)(null), {
                        t: g
                    } = (0, n.Bd)(), b = (0, p.useCallback)((() => {
                        o(!0)
                    }), []), h = (0, p.useCallback)((() => {
                        o(!1)
                    }), []), x = (0, p.useCallback)((() => {
                        u(!0)
                    }), []), y = (0, p.useCallback)((() => {
                        u(!1)
                    }), []), w = (0, p.useCallback)((() => {
                        y(), h(), t(a.fingerprint, `${a.osName} ${void 0===a.browserName?"":a.browserName} ${void 0===a.browserVersion?"":a.browserVersion}`)
                    }), [a.browserName, a.browserVersion, a.fingerprint, a.osName, y, h, t]);
                    return (0, O.jsxs)(l.A, {
                        "data-test-id": "paired-item",
                        sx: Object.assign({
                            alignItems: "center",
                            backgroundColor: "atomicBase.grey.100",
                            borderRadius: 1,
                            display: "flex",
                            flexDirection: "column",
                            flexShrink: 0,
                            height: 144,
                            justifyContent: "center",
                            position: "relative",
                            width: 144
                        }, i),
                        onMouseEnter: b,
                        onMouseLeave: h,
                        children: [r && (0, O.jsx)(Se.A, {
                            sx: {
                                position: "absolute",
                                right: 4,
                                top: 4
                            },
                            "aria-label": "delete",
                            onClick: x,
                            ref: m,
                            children: (0, O.jsx)(ve.A, {})
                        }), (0, O.jsx)(ke.A, {
                            id: "fade-menu",
                            MenuListProps: {
                                "aria-labelledby": "fade-button"
                            },
                            anchorEl: m.current,
                            open: d,
                            onClose: y,
                            TransitionComponent: Ce.A,
                            children: (0, O.jsx)(Te.A, {
                                onClick: w,
                                children: g("twofactor.settings.paired.unpair")
                            })
                        }), (0, O.jsx)(je.A, {
                            sx: {
                                fontSize: c.Ev.XXL,
                                mb: 1,
                                color: "atomicBase.grey.900"
                            },
                            component: Ne[a.osName] || fe.A
                        }), (0, O.jsxs)(l.A, {
                            children: [(0, O.jsx)(s.A, {
                                variant: c.G0.BODY_BOLD,
                                children: a.osName
                            }), (0, O.jsx)(s.A, {
                                sx: {
                                    ml: .5
                                },
                                variant: c.G0.BODY_BOLD,
                                children: (a.osName === A.W.Android || a.osName === A.W.iOS) && a.osVersion
                            })]
                        }), (0, O.jsxs)(s.A, {
                            sx: {
                                mb: .5
                            },
                            variant: c.G0.BODY_BOLD,
                            children: [a.browserName, " ", a.browserVersion]
                        }), a.lastLogin && (0, O.jsxs)(O.Fragment, {
                            children: [(0, O.jsx)(s.A, {
                                variant: c.G0.BODY_SECONDARY,
                                sx: {
                                    textAlign: "center"
                                },
                                children: `${g("twofactor.settings.paired.login")} ${(0,_e.A)(new Date(a.lastLogin),A.i$)}`
                            }), (0, O.jsx)(s.A, {
                                variant: c.G0.BODY_SECONDARY,
                                children: "" === g("twofactor.settings.paired.at") ? `${(0,_e.A)(new Date(a.lastLogin),A.DC)}` : `${g("twofactor.settings.paired.at")}  ${(0,_e.A)(new Date(a.lastLogin),A.DC)}`
                            })]
                        })]
                    })
                }));
            var De = i(43163),
                Be = i(8404),
                Pe = i(76543);
            const He = (0, p.memo)((({
                onClose: a,
                onUnpair: t,
                fingerprint: i,
                deviceName: r
            }) => {
                const {
                    t: o
                } = (0, n.Bd)();
                return (0, O.jsxs)(X.A, {
                    onClose: a,
                    open: !0,
                    children: [(0, O.jsx)(De.A, {
                        sx: {
                            margin: 0,
                            marginBottom: 2
                        },
                        children: o("twofactor.settings.paired.title")
                    }), (0, O.jsxs)(Be.A, {
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            padding: 0
                        },
                        children: [(0, O.jsx)(Pe.A, {
                            sx: {
                                alignSelf: "center"
                            },
                            children: o("twofactor.settings.paired.description")
                        }), r && (0, O.jsx)(Pe.A, {
                            sx: {
                                alignSelf: "center",
                                fontWeight: "bold"
                            },
                            children: r
                        }), (0, O.jsx)(v.A, {
                            sx: {
                                marginTop: 2
                            },
                            onClick: () => t(i),
                            autoFocus: !0,
                            variant: "contained",
                            children: o("twofactor.settings.paired.unpair")
                        }), (0, O.jsx)(v.A, {
                            sx: {
                                marginTop: 1
                            },
                            onClick: a,
                            children: o("button.cancel.label")
                        })]
                    })]
                })
            }));
            var Re = i(79316);

            function Ge({
                sx: a
            }) {
                const t = (0, f.A)(),
                    {
                        t: i
                    } = (0, n.Bd)(),
                    {
                        pairedDevices: o,
                        deviceData: d,
                        devices: m,
                        dialogOpen: g,
                        handleDialogClose: b,
                        handleUnpair: h,
                        handleUnpairDialog: x,
                        loadingStatus: y
                    } = function() {
                        const a = (0, u.jL)(),
                            [t, i] = (0, p.useState)(!1),
                            [n, r] = (0, p.useState)(),
                            o = (0, u.GV)(q.mN),
                            s = (0, p.useCallback)((async () => {
                                await Promise.all([a((0, q.nS)())])
                            }), [a]),
                            l = (0, I.N)(s),
                            c = (0, p.useMemo)((() => null == o ? void 0 : o.devices.map((a => {
                                const t = new Re.UAParser;
                                return t.setUA(a.userAgent), {
                                    osName: t.getOS().name,
                                    osVersion: t.getOS().version,
                                    browserName: t.getBrowser().name,
                                    browserVersion: t.getBrowser().major,
                                    deviceModel: t.getDevice().model,
                                    deviceVendor: t.getDevice().vendor,
                                    lastLogin: a.lastUpdated,
                                    fingerprint: a.fingerprint
                                }
                            }))), [null == o ? void 0 : o.devices]),
                            d = (0, p.useCallback)(((a, t) => {
                                i(!0), r({
                                    fingerprint: a,
                                    deviceName: t
                                })
                            }), []),
                            m = (0, p.useCallback)((() => {
                                i(!1), r(void 0)
                            }), []),
                            {
                                requestWith2FA: g
                            } = (0, se.rA)((async (a, t) => M.K.deletePairDevice(a.fingerprint, t)), (t => {
                                var i;
                                const n = null == t || null == (i = t.data) ? void 0 : i.fingerprint;
                                if (console.log(`device deleted success : uuid ${n}`), o) {
                                    const t = o.devices.filter((a => a.fingerprint !== n));
                                    a((0, q.ah)(t)), console.log("device deleted")
                                }
                            }), (() => {
                                console.log("device deleted failed")
                            }), (() => {
                                console.log("device deleted cancel")
                            }), !1),
                            b = (0, p.useCallback)((a => {
                                m(), a && g({
                                    fingerprint: a
                                })
                            }), [g, m]);
                        return {
                            pairedDevices: o,
                            deviceData: n,
                            devices: c,
                            dialogOpen: t,
                            handleDialogClose: m,
                            handleUnpair: b,
                            handleUnpairDialog: d,
                            loadingStatus: l
                        }
                    }();
                return y === A.BS.REJECTED ? null : (0, O.jsxs)(l.A, {
                    "data-test-id": "paired-section",
                    sx: Object.assign({
                        color: "common.settingsGeneralText",
                        display: "flex",
                        flexDirection: "column"
                    }, a),
                    children: [(0, O.jsxs)(l.A, {
                        sx: {
                            display: "flex",
                            alignItems: "center"
                        },
                        "data-test-id": "paired-section-title",
                        children: [(0, O.jsx)(s.A, {
                            variant: c.dL.CAPTION_20_LIGHT_UP,
                            children: i("twofactor.settings.heading.devices")
                        }), m && (null == o ? void 0 : o.maxAllowedToPair) && (0, O.jsx)(s.A, {
                            sx: {
                                ml: 1,
                                color: m.length <= Math.floor(o.maxAllowedToPair / 5 * 4) ? "atomicBase.success.main" : m.length < o.maxAllowedToPair ? "atomicBase.warning.main" : "atomicBase.secondary.main"
                            },
                            variant: c.dL.H18_BOLD,
                            children: `${m.length} / ${o.maxAllowedToPair}`
                        })]
                    }), (0, O.jsx)(U.A, {
                        "data-test-id": "method-block-heading-outline",
                        sx: {
                            width: "100%",
                            opacity: .5,
                            backgroundColor: "common.contrastLines",
                            m: t.spacing(2.5, 0)
                        }
                    }), (0, O.jsx)(r.qH, {
                        loadingStatus: y,
                        loadingProgressType: r.cV.CIRCULAR,
                        children: (0, O.jsx)(l.A, {
                            sx: {
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 1
                            },
                            children: null == m ? void 0 : m.map((a => (0, O.jsx)(Oe, {
                                device: a,
                                onUnpair: x
                            }, a.lastLogin)))
                        })
                    }), g && (0, O.jsx)(He, {
                        onClose: b,
                        onUnpair: h,
                        deviceName: null == d ? void 0 : d.deviceName,
                        fingerprint: null == d ? void 0 : d.fingerprint
                    })]
                })
            }

            function Ke() {
                const {
                    t: a
                } = (0, n.Bd)(), t = (0, f.A)(), i = (0, u.GV)(q.go), r = (0, u.GV)(g.tZ), o = (0, u.GV)(g.dG), {
                    loadingStatus: m
                } = function(a) {
                    const t = (0, u.jL)(),
                        i = (0, p.useCallback)((async () => {
                            await Promise.all([t((0, q.X4)(A.xR.OTP)), t((0, q.X4)(A.xR.YUBI))])
                        }), [t]),
                        n = (0, I.N)(i);
                    return (0, p.useEffect)((() => {
                        t((0, b.Lf)(d.N1.isTwoFactorEnabled(Object.values(a))))
                    }), [t, a]), {
                        loadingStatus: n
                    }
                }(i);
                return (0, O.jsxs)(D, {
                    loadingStatus: m,
                    titleI18n: "site.twofactor.heading",
                    children: [(0, O.jsx)(l.A, {
                        "data-test-id": "two-factor-tab-wrapper",
                        sx: {
                            display: "flex",
                            flexDirection: "column"
                        },
                        children: (0, O.jsx)(s.A, {
                            "data-test-id": "two-factor-general-description",
                            variant: c.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "common.settingsGeneralText"
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(a("twofactor.settings.description.general"))
                            }
                        })
                    }), Object.entries(i).map((([a, i]) => {
                        const n = (0, A.uC)(a);
                        return n && (null == o ? void 0 : o[n]) && (0, O.jsx)(we, {
                            method: n,
                            methodSettings: i,
                            sx: {
                                m: t.spacing(8, 0, 4.5)
                            }
                        }, a)
                    })), r && (0, O.jsx)(Ge, {})]
                })
            }
            var Ue = i(17177);
            const ze = "settings.confirmTrades",
                Ve = {
                    authEvents: !1,
                    orderEvents: !1,
                    accountEvents: !1,
                    subscribed: !1,
                    promotions: !1
                };
            var Fe = i(30483),
                Ye = i(27514),
                $e = i(15368);
            const We = {
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    maxWidth: "500px",
                    bgcolor: "background.paper",
                    border: "2px solid #000",
                    boxShadow: 24,
                    p: 4
                },
                qe = {
                    position: "absolute",
                    top: "8px",
                    right: "16px"
                },
                Je = {
                    inputProps: {
                        "aria-label": "Checkbox demo"
                    }
                };

            function Xe(a) {
                const {
                    t
                } = (0, n.Bd)(), [i, r] = (0, p.useState)(!1), [o, u] = (0, p.useState)(!0);
                return (0, O.jsxs)(O.Fragment, {
                    children: [(0, O.jsxs)(l.A, {
                        children: [(0, O.jsx)($e.A, Object.assign({}, Je, {
                            onClick: () => {
                                r(!i), u(!!i)
                            },
                            defaultChecked: !1
                        })), (0, O.jsx)(s.A, {
                            "data-test-id": "settings-trade-label",
                            sx: {
                                color: "common.settingsGeneralText"
                            },
                            variant: c.dL.BODY_14_MEDIUM,
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(t("verify.reminder.diligence.check"))
                            }
                        })]
                    }), (0, O.jsx)(v.A, {
                        variant: "contained",
                        onClick: a.handleClose,
                        disabled: o,
                        children: "Continue"
                    })]
                })
            }

            function Ze(a) {
                const t = (0, f.A)(),
                    {
                        t: i
                    } = (0, n.Bd)(),
                    [r, o] = [a.open, a.setOpen],
                    u = (0, K.A)(t.breakpoints.down("md"));
                return (0, O.jsx)("div", {
                    children: (0, O.jsx)(Ye.A, {
                        "aria-labelledby": "transition-modal-title",
                        "aria-describedby": "transition-modal-description",
                        open: r,
                        onClose: (a, t) => {
                            "escapeKeyDown" !== t && "backdropClick" !== t && o(!1)
                        },
                        closeAfterTransition: !0,
                        BackdropComponent: Fe.A,
                        BackdropProps: {
                            timeout: 500
                        },
                        sx: {
                            overflow: u ? "scroll" : "unset"
                        },
                        children: (0, O.jsx)(Ce.A, {
                            in: r,
                            children: (0, O.jsxs)(l.A, {
                                sx: Object.assign({}, We, {
                                    width: u ? "80vw" : "100%",
                                    top: u ? "60%" : "50%",
                                    overflow: u ? "scroll" : "unset"
                                }),
                                children: [(0, O.jsx)(l.A, {
                                    sx: qe,
                                    onClick: () => {
                                        o(!1), a.turnOnAlert("orderEvents", !0)
                                    },
                                    children: "X"
                                }), (0, O.jsx)(l.A, {
                                    children: (0, O.jsx)(s.A, {
                                        align: "center",
                                        "text-align": "center",
                                        display: "block",
                                        "data-test-id": "settings-trade-label",
                                        sx: {
                                            color: "common.settingsGeneralText",
                                            wordBreak: "normal"
                                        },
                                        variant: c.dL.BODY_18_MEDIUM,
                                        dangerouslySetInnerHTML: {
                                            __html: d.NN.sanitizeHtml(i("verify.reminder.diligence.header"))
                                        }
                                    })
                                }), (0, O.jsx)(l.A, {
                                    children: (0, O.jsx)(s.A, {
                                        "data-test-id": "settings-trade-label",
                                        sx: {
                                            color: "common.settingsGeneralText",
                                            wordBreak: "normal"
                                        },
                                        variant: c.dL.BODY_16_MEDIUM,
                                        dangerouslySetInnerHTML: {
                                            __html: d.NN.sanitizeHtml(i("verify.reminder.diligence.message"))
                                        }
                                    })
                                }), (0, O.jsx)(l.A, {
                                    textAlign: "center",
                                    children: (0, O.jsx)(Xe, {
                                        handleClose: () => o(!1)
                                    })
                                })]
                            })
                        })
                    })
                })
            }
            let Qe = [{
                label: "events.auth.label",
                name: "authEvents"
            }, {
                label: "events.order.label",
                name: "orderEvents"
            }, {
                label: "events.account.label",
                name: "accountEvents"
            }, {
                label: "events.announcements.label",
                name: "subscribed"
            }, {
                label: "events.promotions.label",
                name: "promotions"
            }];

            function ea() {
                var a;
                const {
                    t
                } = (0, n.Bd)(), i = (0, f.A)(), o = (0, u.GV)(g.tt), {
                    parsedConfig: m
                } = (0, h.Qp)(), b = "true" === (null == m || null == (a = m.site) || null == (a = a.alert) || null == (a = a.preferences) ? void 0 : a.disabled), {
                    loadingStatus: x,
                    onUpdate: A,
                    isTradesConfirmed: y,
                    toggleTradesConfirmed: w,
                    formMethods: v,
                    isLoading: S,
                    open: k,
                    setOpenModal: C,
                    setAlerts: _
                } = function() {
                    const {
                        onOpenSnackbar: a
                    } = (0, h.JS)(r.$t), [t, i] = (0, p.useState)(!1), [n, o] = (0, p.useState)(!1), [s, l] = (0, p.useState)("true" === localStorage.getItem(ze)), c = (0, T.mN)({
                        defaultValues: Ve
                    }), {
                        reset: d,
                        watch: u,
                        setValue: m
                    } = c, {
                        orderEvents: g
                    } = u(), b = (0, p.useRef)(!1);
                    (0, p.useEffect)((() => {
                        b.current ? g || i(!0) : b.current = !0
                    }), [g]);
                    const x = (0, p.useCallback)((async () => {
                            await M.K.getNotificationsSettings().then((a => {
                                null != a && a.data && d(a.data)
                            }))
                        }), [d]),
                        {
                            requestWith2FA: A
                        } = (0, se.rA)(M.K.postNotificationsSettings, (t => {
                            var i;
                            o(!1), null != t && t.data && (d(t.data), a(null == (i = t.data) ? void 0 : i.i18n))
                        }), (() => {
                            o(!1)
                        }), (() => {
                            o(!1)
                        })),
                        y = (0, p.useCallback)((a => {
                            o(!0), A(a)
                        }), [A]),
                        w = (0, p.useCallback)((t => {
                            l(t.target.checked), localStorage.setItem(ze, t.target.checked), a("updatenotifications.success.message")
                        }), [a]);
                    return {
                        loadingStatus: (0, I.N)(x),
                        onUpdate: y,
                        isTradesConfirmed: s,
                        toggleTradesConfirmed: w,
                        formMethods: c,
                        isLoading: n,
                        open: t,
                        setOpenModal: i,
                        setAlerts: (a, t) => {
                            m(a, t)
                        }
                    }
                }();
                return b && (Qe = [{
                    label: "events.order.label",
                    name: "orderEvents"
                }, {
                    label: "events.account.label",
                    name: "accountEvents"
                }, {
                    label: "events.announcements.label",
                    name: "subscribed"
                }, {
                    label: "events.promotions.label",
                    name: "promotions"
                }]), (0, O.jsxs)(D, {
                    loadingStatus: x,
                    titleI18n: "site.updatenotifications.heading",
                    children: [!b && o && (0, O.jsxs)(l.A, {
                        "data-test-id": "settings-trade-container",
                        sx: {
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            boxSizing: "border-box",
                            wordBreak: "normal",
                            p: i.spacing(2, 1, 0, 1)
                        },
                        children: [(0, O.jsx)(s.A, {
                            "data-test-id": "settings-trade-label",
                            sx: {
                                color: "common.settingsGeneralText",
                                wordBreak: "normal"
                            },
                            variant: c.dL.BODY_14_MEDIUM,
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(t("trade.label.confirmTrades"))
                            }
                        }), (0, O.jsx)(Ue.A, {
                            "data-test-id": "settings-trade-switch",
                            name: "trade",
                            checked: y,
                            onChange: w,
                            sx: {
                                mr: 2,
                                "& .MuiSwitch-switchBase.Mui-checked": {
                                    color: "common.accent"
                                },
                                "& .MuiSwitch-switchBase + .MuiSwitch-track": {
                                    backgroundColor: "grey.500"
                                },
                                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                    backgroundColor: "common.accent"
                                }
                            }
                        })]
                    }), b && (0, O.jsx)(Ze, {
                        turnOnAlert: _,
                        open: k,
                        setOpen: C
                    }), (0, O.jsx)(T.Op, Object.assign({}, v, {
                        children: (0, O.jsx)(j.lV, {
                            "data-test-id": "settings-notifications-form",
                            controls: (0, O.jsx)(j.LT, {
                                primaryButtonLoading: S,
                                primaryButtonStyles: {
                                    "&:hover": {
                                        backgroundColor: "grey.500"
                                    }
                                },
                                primaryButtonTextKey: "waiveEmailConfirmationSettings.update.button",
                                primaryButtonDataTestId: "settings-notifications-form-update-button"
                            }),
                            onSubmit: A,
                            children: Qe.map((a => (0, O.jsxs)(l.A, {
                                "data-test-id": `settings-${a.name}-container`,
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    boxSizing: "border-box",
                                    p: 1
                                },
                                children: [(0, O.jsx)(s.A, {
                                    "data-test-id": `settings-${a.name}-label`,
                                    sx: {
                                        color: "common.settingsGeneralText"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(t(a.label))
                                    }
                                }), (0, O.jsx)(j.$, {
                                    "data-test-id": `settings-${a.name}-switch`,
                                    name: a.name,
                                    switchSx: {
                                        "& .MuiSwitch-switchBase.Mui-checked": {
                                            color: "common.accent"
                                        },
                                        "& .MuiSwitch-switchBase + .MuiSwitch-track": {
                                            backgroundColor: "grey.500"
                                        },
                                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                            backgroundColor: "common.accent"
                                        }
                                    }
                                })]
                            }, a.name)))
                        })
                    }))]
                })
            }
            const aa = {
                apiKeyList: [],
                webKeys: [],
                maxWebApiKey: -1,
                newSecretKey: ""
            };

            function ta({
                apiKey: a,
                index: t,
                newSecretKey: i,
                isLoading: r,
                updateApiKey: o,
                deleteApiKey: u,
                resetApiKey: m
            }) {
                const g = (0, f.A)(),
                    {
                        t: b
                    } = (0, n.Bd)(),
                    h = (0, T.mN)({
                        defaultValues: {
                            displayId: a.displayId,
                            displayAlias: a.displayAlias,
                            displayApiKey: a.displayApiKey,
                            moveFunds: a.moveFunds,
                            placeOrders: a.placeOrders,
                            secret: a.secret,
                            newSecretKey: i,
                            accountGroupUuid: ""
                        }
                    }),
                    x = (0, p.useCallback)((() => u(a.displayId)), [a.displayId, u]),
                    A = (0, p.useCallback)((() => m(h.getValues())), [h, m]);
                return (0, O.jsxs)(l.A, {
                    "data-test-id": `settings-api-card-${a.displayId}`,
                    children: [(0, O.jsx)(l.A, {
                        sx: {
                            display: "inline-block",
                            width: 24,
                            height: 24,
                            mr: 1,
                            maskImage: "url(/images/setting/api.svg)",
                            maskRepeat: "no-repeat",
                            maskPosition: "center",
                            backgroundColor: "common.accent"
                        }
                    }), (0, O.jsx)(s.A, {
                        variant: c.dL.CAPTION_20_LIGHT_UP,
                        sx: {
                            color: "common.accent"
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(`${b("apikey.key.label")} ${t+1}`)
                        }
                    }), (0, O.jsx)(U.A, {
                        sx: {
                            width: "100%",
                            m: g.spacing(2.5, 0),
                            backgroundColor: "grey.300"
                        }
                    }), a.secret && (0, O.jsxs)(l.A, {
                        sx: {
                            p: 2,
                            m: g.spacing(2.5, 0),
                            backgroundColor: "background.settingsSecretWrapper"
                        },
                        children: [(0, O.jsx)(s.A, {
                            variant: c.dL.CAPTION_20_LIGHT_UP,
                            sx: {
                                color: "common.accent"
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(b("apikey.secret.label"))
                            }
                        }), (0, O.jsx)(s.A, {
                            "data-test-id": `settings-api-key-${a.secret}`,
                            component: "div",
                            variant: c.dL.BODY_14_MEDIUM,
                            sx: {
                                backgroundColor: "background.settingsSecret",
                                border: "1px solid",
                                borderColor: "warning.main",
                                color: "common.black",
                                mt: 1,
                                p: 1.5,
                                textAlign: "center",
                                wordBreak: "break-all"
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(a.secret)
                            }
                        })]
                    }), (0, O.jsx)(T.Op, Object.assign({}, h, {
                        children: (0, O.jsxs)(j.lV, {
                            bodyWrapperStyles: {
                                width: {
                                    xs: "100%",
                                    md: "80%"
                                }
                            },
                            "data-test-id": `settings-api-key-${a.displayId}-form`,
                            controls: (0, O.jsx)(l.A, {
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 1.5
                                },
                                children: (0, O.jsx)(j.LT, {
                                    wrapperStyles: {
                                        flexDirection: "row-reverse",
                                        gap: 1.5
                                    },
                                    primaryButtonDataTestId: "settings-api-key-form-update-button",
                                    primaryButtonTextKey: "button.save.label",
                                    primaryButtonLoading: r,
                                    primaryButtonStyles: Object.assign({}, g.mixins.apiKeyPrimaryButton, {
                                        p: {
                                            xs: g.spacing(0, 1),
                                            sm: g.spacing(1, 2)
                                        },
                                        width: {
                                            xs: "content-width",
                                            sm: 128
                                        }
                                    }),
                                    secondaryButtonDataTestId: "settings-api-key-form-reset-button",
                                    secondaryButtonDisabled: r,
                                    secondaryButtonTextKey: "button.newsecretkey.label",
                                    onSecondaryButtonClick: A,
                                    secondaryButtonStyles: g.mixins.apiKeySecondaryButton,
                                    children: (0, O.jsx)(v.A, {
                                        disabled: r,
                                        "data-test-id": "settings-api-key-form-delete-button",
                                        onClick: x,
                                        sx: g.mixins.apiKeySecondaryButton,
                                        children: (0, O.jsx)(s.A, {
                                            sx: {
                                                font: "inherit"
                                            },
                                            dangerouslySetInnerHTML: {
                                                __html: d.NN.sanitizeHtml(b("button.delete.label"))
                                            }
                                        })
                                    })
                                })
                            }),
                            onSubmit: o,
                            children: [(0, O.jsxs)(l.A, {
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    flexDirection: {
                                        xs: "column",
                                        sm: "row"
                                    },
                                    alignItems: {
                                        xs: "flex-start",
                                        sm: "center"
                                    },
                                    gap: {
                                        xs: 1,
                                        sm: 0
                                    },
                                    boxSizing: "border-box",
                                    p: 1
                                },
                                children: [(0, O.jsx)(s.A, {
                                    component: "div",
                                    sx: {
                                        color: "common.settingsGeneralText",
                                        width: "40%"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(b("apikey.alias.label"))
                                    }
                                }), (0, O.jsx)(j.ZQ, {
                                    "data-test-id": `settings-api-key-displayAlias-${a.displayId}-input`,
                                    id: "settings-api-key-displayAlias-input",
                                    name: "displayAlias",
                                    inputStyles: {
                                        width: "60%"
                                    },
                                    disabled: !0
                                })]
                            }), (0, O.jsx)(U.A, {
                                sx: {
                                    width: {
                                        xs: "100%",
                                        sm: ""
                                    },
                                    m: g.spacing(1, 0),
                                    backgroundColor: "grey.300"
                                }
                            }), (0, O.jsxs)(l.A, {
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    flexDirection: {
                                        xs: "column",
                                        sm: "row"
                                    },
                                    alignItems: {
                                        xs: "flex-start",
                                        sm: "center"
                                    },
                                    gap: {
                                        xs: 1,
                                        sm: 0
                                    },
                                    boxSizing: "border-box",
                                    p: 1
                                },
                                children: [(0, O.jsx)(s.A, {
                                    component: "div",
                                    sx: {
                                        color: "common.settingsGeneralText",
                                        width: "40%"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(b("apikey.key.label"))
                                    }
                                }), (0, O.jsx)(s.A, {
                                    "data-test-id": `settings-api-key-displayApiKey-${a.displayId}-value`,
                                    sx: {
                                        color: "common.settingsGeneralText"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(b(a.displayApiKey))
                                    }
                                })]
                            }), (0, O.jsx)(U.A, {
                                sx: {
                                    width: {
                                        xs: "100%",
                                        sm: ""
                                    },
                                    m: g.spacing(1, 0),
                                    backgroundColor: "grey.300"
                                }
                            }), (0, O.jsxs)(l.A, {
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: {
                                        xs: "space-between",
                                        sm: "flex-start"
                                    },
                                    boxSizing: "border-box",
                                    p: 1
                                },
                                children: [(0, O.jsx)(s.A, {
                                    component: "div",
                                    sx: {
                                        color: "common.settingsGeneralText",
                                        width: "40%"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(b("apikey.moveFunds.label"))
                                    }
                                }), (0, O.jsx)(j.$, {
                                    "data-test-id": `settings-api-key-moveFunds-${a.displayId}-switch`,
                                    name: "moveFunds",
                                    switchSx: {
                                        "& .MuiSwitch-switchBase.Mui-checked": {
                                            color: "common.accent"
                                        },
                                        "& .MuiSwitch-switchBase + .MuiSwitch-track": {
                                            backgroundColor: "grey.500"
                                        },
                                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                            backgroundColor: "common.accent"
                                        }
                                    }
                                })]
                            }), (0, O.jsx)(U.A, {
                                sx: {
                                    width: {
                                        xs: "100%",
                                        sm: ""
                                    },
                                    m: g.spacing(1, 0),
                                    backgroundColor: "grey.300"
                                }
                            }), (0, O.jsxs)(l.A, {
                                sx: {
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: {
                                        xs: "space-between",
                                        sm: "flex-start"
                                    },
                                    boxSizing: "border-box",
                                    p: 1
                                },
                                children: [(0, O.jsx)(s.A, {
                                    component: "div",
                                    sx: {
                                        color: "common.settingsGeneralText",
                                        width: "40%"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(b("apikey.placeOrders.label"))
                                    }
                                }), (0, O.jsx)(j.$, {
                                    "data-test-id": `settings-api-key-placeOrders-${a.displayId}-switch`,
                                    name: "placeOrders",
                                    switchSx: {
                                        "& .MuiSwitch-switchBase.Mui-checked": {
                                            color: "common.accent"
                                        },
                                        "& .MuiSwitch-switchBase + .MuiSwitch-track": {
                                            backgroundColor: "grey.500"
                                        },
                                        "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                            backgroundColor: "common.accent"
                                        }
                                    }
                                })]
                            })]
                        })
                    }))]
                })
            }

            function ia() {
                var a;
                const {
                    t
                } = (0, n.Bd)(), i = (0, f.A)(), o = (0, u.GV)(g.tk), m = (0, u.GV)(g.tt), {
                    loadingStatus: b,
                    createApiKey: x,
                    updateApiKey: A,
                    deleteApiKey: y,
                    resetApiKey: w,
                    isLoading: v,
                    apiKeySettings: S
                } = function() {
                    const {
                        t: a
                    } = (0, n.Bd)(), t = (0, u.GV)(_.U$), {
                        onOpenSnackbar: i
                    } = (0, h.JS)(r.$t), [o, s] = (0, p.useState)(!1), [l, c] = (0, p.useState)(aa), d = (0, p.useMemo)((() => {
                        var i;
                        return [{
                            textKey: "",
                            value: "",
                            disabled: !1
                        }, ...null != (i = null == t ? void 0 : t.map((t => ({
                            textKey: a(t.name),
                            value: t.uuid,
                            disabled: !1,
                            additionalTextKey: t.ownerName
                        })))) ? i : []]
                    }), [t, a]), m = (0, p.useCallback)((a => {
                        a && c((t => {
                            var i;
                            return {
                                apiKeyList: a.apiKeyList,
                                webKeys: a.webKeys,
                                maxWebApiKey: a.maxWebApiKey,
                                newSecretKey: null != (i = a.newSecretKey) ? i : t.newSecretKey
                            }
                        }))
                    }), []), g = (0, p.useCallback)((async () => {
                        l === aa && await M.K.getApiKeySettings().then((a => {
                            m(null == a ? void 0 : a.data)
                        }))
                    }), [l, m]), {
                        requestWith2FA: b
                    } = (0, se.am)(M.K.createApiKey, (a => {
                        s(!1), null != a && a.data && (i("createapikey.success.message"), m(a.data))
                    }), (() => {
                        s(!1)
                    }), (() => {
                        s(!1)
                    })), x = (0, p.useCallback)((() => {
                        s(!0), b()
                    }), [b]), {
                        requestWith2FA: A
                    } = (0, se.rA)(M.K.updateApiKey, (a => {
                        var t;
                        s(!1), null != a && a.data && (m(a.data), i(null == a || null == (t = a.data) ? void 0 : t.i18nMessage))
                    }), (a => {
                        var t;
                        s(!1), i(null == a || null == (t = a.data) || null == (t = t.error) ? void 0 : t.i18n, r.i2.ERROR)
                    }), (() => {
                        s(!1)
                    })), y = (0, p.useCallback)((a => {
                        s(!0), A(a)
                    }), [A]), {
                        requestWith2FA: w
                    } = (0, se.rA)(M.K.resetApiKey, (a => {
                        s(!1), null != a && a.data && m(a.data)
                    }), (a => {
                        var t;
                        s(!1), i(null == a || null == (t = a.data) || null == (t = t.error) ? void 0 : t.i18n, r.i2.ERROR)
                    }), (() => {
                        s(!1)
                    })), f = (0, p.useCallback)((a => {
                        s(!0), w(a)
                    }), [w]), v = (0, p.useCallback)((a => {
                        s(!0), M.K.deleteApiKey(a).then((a => {
                            var t;
                            null != a && a.data && (m(null == a ? void 0 : a.data), i(null == a || null == (t = a.data) ? void 0 : t.i18n))
                        })).catch((a => {
                            var t;
                            i(null == a || null == (t = a.data) || null == (t = t.error) ? void 0 : t.i18n, r.i2.ERROR)
                        })).finally((() => s(!1)))
                    }), [i, m]);
                    return {
                        loadingStatus: (0, I.N)(g),
                        createApiKey: x,
                        updateApiKey: y,
                        resetApiKey: f,
                        deleteApiKey: v,
                        isLoading: o,
                        apiKeySettings: l,
                        accountGroupsItems: d
                    }
                }();
                return (0, O.jsxs)(D, {
                    loadingStatus: b,
                    titleI18n: "site.apikeys.heading",
                    children: [(0, O.jsx)(s.A, {
                        variant: c.dL.BODY_14_MEDIUM,
                        sx: {
                            color: "common.settingsGeneralText",
                            "& a": {
                                textDecoration: "none",
                                color: "common.accent",
                                "&:hover": {
                                    textDecoration: "underline"
                                }
                            }
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(t("site.apikeys.text1"))
                        }
                    }), (0, O.jsx)(s.A, {
                        variant: c.dL.BODY_14_MEDIUM,
                        sx: {
                            color: "common.settingsGeneralText",
                            "& a": {
                                textDecoration: "none",
                                color: "common.accent",
                                "&:hover": {
                                    textDecoration: "underline"
                                }
                            }
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(t("site.apikeysnone.text"))
                        }
                    }), m && S.webKeys.length > 0 && (0, O.jsx)(s.A, {
                        variant: c.dL.BODY_14_MEDIUM,
                        sx: {
                            color: "common.settingsGeneralText"
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(t("site.apikeys.text2", {
                                supportEmail: o
                            }))
                        }
                    }), (null == (a = S.webKeys) ? void 0 : a.length) < S.maxWebApiKey && (0, O.jsx)(Ae.A, {
                        "data-test-id": "settings-api-key-create-button",
                        sx: Object.assign({}, i.mixins.apiKeyPrimaryButton, {
                            p: i.spacing(1, 2),
                            mt: 2,
                            display: "block"
                        }),
                        onClick: x,
                        loading: v,
                        children: (0, O.jsx)(s.A, {
                            sx: {
                                font: "inherit"
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(t("button.create.label"))
                            }
                        })
                    }), !!S.apiKeyList.length && (0, O.jsx)(l.A, {
                        "data-test-id": "settings-api-key-container",
                        sx: {
                            width: "100%",
                            mt: 6
                        },
                        children: S.apiKeyList.map(((a, t) => (0, O.jsx)(ta, {
                            apiKey: a,
                            index: t,
                            newSecretKey: S.newSecretKey,
                            isLoading: v,
                            updateApiKey: A,
                            deleteApiKey: y,
                            resetApiKey: w
                        }, a.displayId)))
                    })]
                })
            }
            var na = i(83219);
            const ra = {
                ccy: "",
                dailyThresholdInCcy: "0"
            };

            function oa() {
                const {
                    t: a
                } = (0, n.Bd)(), t = (0, f.A)(), {
                    loadingStatus: i,
                    openForm: o,
                    ccyItems: m,
                    createExpressTransfer: g,
                    updateExpressTransfer: b,
                    deleteExpressTransfer: x,
                    formMethods: A,
                    isFormOpen: y,
                    errorText: w,
                    isLoading: S,
                    userCcy: k
                } = function() {
                    var a;
                    const {
                        t
                    } = (0, n.Bd)(), i = (0, u.jL)(), o = null == (a = (0, u.GV)(na.EM)) ? void 0 : a.fiats, s = (0, u.GV)(_.T0), {
                        onOpenSnackbar: l
                    } = (0, h.JS)(r.$t), [c, d] = (0, p.useState)(!1), [m, g] = (0, p.useState)(!1), [b, x] = (0, p.useState)(""), [A, y] = (0, p.useState)(ra), w = (0, T.mN)({
                        defaultValues: ra
                    }), {
                        reset: f
                    } = w, v = (0, p.useCallback)((() => {
                        g(!1)
                    }), []), S = (0, p.useCallback)(((a = ra.ccy, t = ra.dailyThresholdInCcy) => {
                        f({
                            ccy: a,
                            dailyThresholdInCcy: t
                        }), y({
                            ccy: a,
                            dailyThresholdInCcy: t
                        })
                    }), [f]), k = (0, p.useMemo)((() => {
                        if (!o) return [];
                        const a = Object.keys(o).map((a => ({
                            textKey: t(`ccy.label.${a}`),
                            value: a,
                            disabled: !1
                        })));
                        return f({
                            ccy: A.ccy || a[0].value,
                            dailyThresholdInCcy: A.dailyThresholdInCcy || ra.dailyThresholdInCcy
                        }), a
                    }), [o, f, A.ccy, A.dailyThresholdInCcy, t]), C = (0, p.useCallback)((async () => M.K.getTransferOutSettings().then((a => {
                        var t, i;
                        S(null == a || null == (t = a.data) ? void 0 : t.ccy, null == a || null == (i = a.data) ? void 0 : i.dailyThresholdInCcy)
                    }))), [S]), j = (0, p.useCallback)((async () => {
                        var a;
                        await Promise.all([C(), i((0, na.p7)(null != (a = null == s ? void 0 : s.uuid) ? a : ""))])
                    }), [i, C, null == s ? void 0 : s.uuid]), {
                        requestWith2FA: E
                    } = (0, se.rA)(M.K.postTransferOutSettings, (a => {
                        var t, i, n;
                        d(!1), null != a && a.data && (l(null == (t = a.data) ? void 0 : t.i18nMessage), S(null == (i = a.data) ? void 0 : i.ccy, null == (n = a.data) ? void 0 : n.dailyThresholdInCcy))
                    }), (a => {
                        var i, n;
                        if (d(!1), null != (i = a.data) && null != (i = i.error) && null != (i = i.errors) && i.dailyThresholdInCcy) {
                            const {
                                i18n: i,
                                params: {
                                    param0: n
                                }
                            } = a.data.error.errors.dailyThresholdInCcy;
                            x(t(i, {
                                param0: n
                            }))
                        } else if (null != (n = a.data) && null != (n = n.error) && n.i18n) {
                            var r;
                            x(t(null == (r = a.data) || null == (r = r.error) ? void 0 : r.i18n))
                        }
                    }), (() => {
                        d(!1)
                    })), L = (0, p.useCallback)((a => {
                        d(!0), x(""), E(a)
                    }), [E]), {
                        requestWith2FA: N
                    } = (0, se.rA)(M.K.putTransferOutSettings, (a => {
                        var t, i, n;
                        d(!1), null != a && a.data && (l(null == (t = a.data) ? void 0 : t.i18nMessage), S(null == (i = a.data) ? void 0 : i.ccy, null == (n = a.data) ? void 0 : n.dailyThresholdInCcy))
                    }), (a => {
                        var i, n;
                        if (d(!1), null != (i = a.data) && null != (i = i.error) && null != (i = i.errors) && i.dailyThresholdInCcy) {
                            const {
                                i18n: i,
                                params: {
                                    param0: n
                                }
                            } = a.data.error.errors.dailyThresholdInCcy;
                            x(t(i, {
                                param0: n
                            }))
                        } else if (null != (n = a.data) && null != (n = n.error) && n.i18n) {
                            var r;
                            x(t(null == (r = a.data) || null == (r = r.error) ? void 0 : r.i18n))
                        }
                    }), (() => {
                        d(!1)
                    })), O = (0, p.useCallback)((a => {
                        d(!0), x(""), N(a)
                    }), [N]), {
                        requestWith2FA: D
                    } = (0, se.am)(M.K.deleteTransferOutSettings, (a => {
                        var t;
                        d(!1), l(null == a || null == (t = a.data) ? void 0 : t.i18n), v(), S()
                    }), (a => {
                        var t;
                        d(!1), l(null == a || null == (t = a.data) || null == (t = t.error) ? void 0 : t.i18n, r.i2.ERROR)
                    }), (() => {
                        d(!1)
                    })), B = (0, p.useCallback)((() => {
                        d(!0), x(""), D()
                    }), [D]);
                    return {
                        loadingStatus: (0, I.N)(j),
                        openForm: () => g(!0),
                        ccyItems: k,
                        createExpressTransfer: L,
                        updateExpressTransfer: O,
                        deleteExpressTransfer: B,
                        formMethods: w,
                        isFormOpen: m,
                        errorText: b,
                        isLoading: c,
                        userCcy: A.ccy
                    }
                }();
                return (0, O.jsxs)(D, {
                    loadingStatus: i,
                    titleI18n: y && !k ? "waiveEmailConfirmationSettings.create.heading" : "waiveEmailConfirmationSettings.general.heading",
                    children: [(0, O.jsx)(s.A, {
                        variant: c.dL.CAPTION_20_LIGHT_UP,
                        sx: {
                            color: "common.settingsGeneralText"
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(a("waiveEmailConfirmationSettings.fiat.withdrawal"))
                        }
                    }), (0, O.jsx)(U.A, {
                        sx: {
                            width: "100%",
                            m: t.spacing(2.5, 0)
                        }
                    }), (0, O.jsx)(s.A, {
                        variant: c.dL.BODY_14_MEDIUM,
                        sx: {
                            color: "common.settingsGeneralText"
                        },
                        dangerouslySetInnerHTML: {
                            __html: d.NN.sanitizeHtml(a("waiveEmailConfirmationSettings.general.instruction.text"))
                        }
                    }), y || k ? (0, O.jsx)(T.Op, Object.assign({}, A, {
                        children: (0, O.jsxs)(j.lV, {
                            "data-test-id": "settings-transfer-out-form",
                            formStyles: {
                                alignItems: "center"
                            },
                            bodyWrapperStyles: {
                                width: {
                                    xs: "95%",
                                    sm: "70%"
                                },
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center"
                            },
                            controls: (0, O.jsx)(j.LT, {
                                wrapperStyles: {
                                    flexDirection: "row-reverse",
                                    justifyContent: "center",
                                    gap: 1.5
                                },
                                primaryButtonLoading: S,
                                primaryButtonStyles: {
                                    "&:hover": {
                                        backgroundColor: "grey.500"
                                    }
                                },
                                primaryButtonTextKey: a(k ? "waiveEmailConfirmationSettings.update.button" : "waiveEmailConfirmationSettings.create.button"),
                                primaryButtonDataTestId: "settings-transfer-out-form-primary-button",
                                secondaryButtonDisabled: S,
                                secondaryButtonTextKey: "waiveEmailConfirmationSettings.delete.button",
                                onSecondaryButtonClick: x,
                                secondaryButtonDataTestId: "settings-transfer-out-form-delete-button",
                                secondaryButtonStyles: {
                                    display: k ? "block" : "none",
                                    "&:hover": {
                                        backgroundColor: "grey.400"
                                    }
                                }
                            }),
                            onSubmit: k ? b : g,
                            children: [(0, O.jsx)(U.A, {
                                sx: {
                                    width: "100%"
                                }
                            }), (0, O.jsxs)(l.A, {
                                sx: {
                                    width: "95%",
                                    display: "flex",
                                    alignItems: "center",
                                    m: t.spacing(3, 0)
                                },
                                children: [(0, O.jsx)(s.A, {
                                    "data-test-id": "settings-transfer-out-ccy-select-label",
                                    sx: {
                                        color: "common.settingsGeneralText",
                                        width: "45%"
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(a(k ? "waiveEmailConfirmationSettings.existing.ccy.label" : "waiveEmailConfirmationSettings.create.ccy.label"))
                                    }
                                }), (0, O.jsx)(j.FX, {
                                    "data-test-id": "settings-transfer-out-ccy-select",
                                    id: "settings-transfer-out-ccy-select",
                                    items: m,
                                    name: "ccy",
                                    selectStyle: {
                                        backgroundColor: "background.settingsGeneralSelect"
                                    },
                                    hiddenItemStyles: {
                                        display: "block"
                                    },
                                    sxMenuStyles: {
                                        "& .MuiPopover-paper": {
                                            height: 250
                                        }
                                    }
                                })]
                            }), (0, O.jsx)(U.A, {
                                sx: {
                                    width: "100%"
                                }
                            }), (0, O.jsxs)(l.A, {
                                sx: {
                                    width: "95%",
                                    display: "flex",
                                    alignItems: "center",
                                    m: t.spacing(3, 0)
                                },
                                children: [(0, O.jsx)(s.A, {
                                    "data-test-id": "settings-transfer-out-dailyThresholdInCcy-input-label",
                                    sx: {
                                        color: w ? "error.main" : "common.settingsGeneralText",
                                        width: "45%",
                                        mb: 3
                                    },
                                    variant: c.dL.BODY_14_MEDIUM,
                                    dangerouslySetInnerHTML: {
                                        __html: d.NN.sanitizeHtml(a(k ? "waiveEmailConfirmationSettings.existing.dailyThresholdInCcy.label" : "waiveEmailConfirmationSettings.create.dailyThresholdInCcy.label"))
                                    }
                                }), (0, O.jsxs)(l.A, {
                                    sx: {
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        width: "66.6%"
                                    },
                                    children: [(0, O.jsx)(j.ZQ, {
                                        type: "number",
                                        "data-test-id": "settings-transfer-out-dailyThresholdInCcy-input",
                                        id: "settings-transfer-out-dailyThresholdInCcy-input",
                                        name: "dailyThresholdInCcy",
                                        inputStyles: {
                                            width: "100%",
                                            mb: 1,
                                            "& .MuiOutlinedInput-notchedOutline": {
                                                borderColor: w ? "error.main" : ""
                                            }
                                        }
                                    }), (0, O.jsx)(j.bg, {
                                        "data-test-id": "settings-transfer-out-dailyThresholdInCcy-input-fieldError",
                                        errorData: w,
                                        fieldName: "dailyThresholdInCcy"
                                    })]
                                })]
                            })]
                        })
                    })) : (0, O.jsxs)(O.Fragment, {
                        children: [(0, O.jsx)(s.A, {
                            variant: c.dL.BODY_14_MEDIUM,
                            sx: {
                                color: "common.settingsGeneralText",
                                display: "block",
                                mb: 2
                            },
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(a("waiveEmailConfirmationSettings.create.text"))
                            }
                        }), (0, O.jsx)(v.A, {
                            "data-test-id": "settings-transfer-out-create-button",
                            color: "primary",
                            variant: "contained",
                            sx: {
                                mb: 2
                            },
                            onClick: o,
                            children: (0, O.jsx)(s.A, {
                                sx: {
                                    font: "inherit"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(a("waiveEmailConfirmationSettings.create.button"))
                                }
                            })
                        })]
                    })]
                })
            }
            const sa = {
                [x.br.GENERAL]: "general",
                [x.br.VERIFY]: "verify",
                [x.br.PASSWORD]: "password",
                [x.br.TWO_FACTOR]: "twoFactor",
                [x.br.NOTIFICATIONS]: "notifications",
                [x.br.API]: "apiKeys",
                [x.br.TRANSFER_OUT]: "waiveEmailConfirmation"
            };

            function la() {
                const a = (0, u.GV)(g.Vu),
                    t = null == a ? void 0 : a.isTabDisplayed,
                    i = (0, u.GV)(g.mj) === x.Ob._OSLLC_COM;
                return (0, O.jsx)(p.Suspense, {
                    fallback: (0, O.jsx)(r.y$, {}),
                    children: (0, O.jsxs)(S.BV, {
                        children: [(null == t ? void 0 : t[x.br.GENERAL]) && (0, O.jsx)(S.qh, {
                            path: sa[x.br.GENERAL],
                            element: (0, O.jsx)(B, {})
                        }), (null == t ? void 0 : t[x.br.VERIFY]) && (0, O.jsx)(S.qh, {
                            path: sa[x.br.VERIFY],
                            element: i ? (0, O.jsx)(S.C5, {
                                to: k.GJ[k.pS.PREFERENCES].path + "/" + C.Z$[C.Qu.MY_ACCOUNT]
                            }) : (0, O.jsx)(Y, {})
                        }), (null == t ? void 0 : t[x.br.PASSWORD]) && (0, O.jsx)(S.qh, {
                            path: sa[x.br.PASSWORD],
                            element: (0, O.jsx)(W, {})
                        }), (null == t ? void 0 : t[x.br.TWO_FACTOR]) && (0, O.jsx)(S.qh, {
                            path: sa[x.br.TWO_FACTOR],
                            element: (0, O.jsx)(Ke, {})
                        }), (null == t ? void 0 : t[x.br.NOTIFICATIONS]) && (0, O.jsx)(S.qh, {
                            path: sa[x.br.NOTIFICATIONS],
                            element: (0, O.jsx)(ea, {})
                        }), (null == t ? void 0 : t[x.br.API]) && (0, O.jsx)(S.qh, {
                            path: sa[x.br.API],
                            element: (0, O.jsx)(ia, {})
                        }), (null == t ? void 0 : t[x.br.TRANSFER_OUT]) && (0, O.jsx)(S.qh, {
                            path: sa[x.br.TRANSFER_OUT],
                            element: (0, O.jsx)(oa, {})
                        }), (0, O.jsx)(S.qh, {
                            path: "*",
                            element: (0, O.jsx)(B, {})
                        })]
                    })
                })
            }

            function ca() {
                const a = (0, f.A)(),
                    {
                        t
                    } = (0, n.Bd)(),
                    i = (0, u.GV)(g.Vu),
                    r = (0, u.GV)(g.mj),
                    {
                        useRetailDesign: o
                    } = (0, h.h4)(),
                    {
                        menuButtonsConfig: m,
                        activeTab: b
                    } = function(a) {
                        var t;
                        const i = null == a ? void 0 : a.isTabDisplayed,
                            n = (0, u.GV)(g.mj) === x.Ob._OSLLC_COM,
                            r = null != (t = (0, S.zy)().pathname.split("/")[2]) ? t : x.br.GENERAL;
                        return {
                            menuButtonsConfig: (0, p.useMemo)((() => [{
                                isDisplayed: null == i ? void 0 : i[x.br.GENERAL],
                                iconSrc: "/images/setting/general.svg",
                                textI18n: "nav.label.general",
                                navigateTo: sa[x.br.GENERAL]
                            }, {
                                isDisplayed: (null == i ? void 0 : i[x.br.VERIFY]) && !n,
                                iconSrc: "/images/setting/verify.svg",
                                textI18n: "nav.label.verification",
                                navigateTo: sa[x.br.VERIFY]
                            }, {
                                isDisplayed: null == i ? void 0 : i[x.br.PASSWORD],
                                iconSrc: "/images/setting/password.svg",
                                textI18n: "nav.label.password",
                                navigateTo: sa[x.br.PASSWORD]
                            }, {
                                isDisplayed: null == i ? void 0 : i[x.br.TWO_FACTOR],
                                iconSrc: "/images/setting/security.svg",
                                textI18n: "nav.label.twofactor",
                                navigateTo: sa[x.br.TWO_FACTOR]
                            }, {
                                isDisplayed: null == i ? void 0 : i[x.br.NOTIFICATIONS],
                                iconSrc: "/images/setting/notifications.svg",
                                textI18n: "nav.label.notifies",
                                navigateTo: sa[x.br.NOTIFICATIONS]
                            }, {
                                isDisplayed: null == i ? void 0 : i[x.br.API],
                                iconSrc: "/images/setting/api.svg",
                                textI18n: "nav.label.apikeys",
                                navigateTo: sa[x.br.API]
                            }, {
                                isDisplayed: null == i ? void 0 : i[x.br.TRANSFER_OUT],
                                iconSrc: "/images/setting/withdrawal.svg",
                                textI18n: "nav.label.waiveEmailConfirmation",
                                navigateTo: sa[x.br.TRANSFER_OUT]
                            }]), [i, n]),
                            activeTab: r
                        }
                    }(i);
                return (0, O.jsx)(l.A, {
                    "data-test-id": "settings-tabs",
                    sx: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexWrap: "wrap",
                        mb: 1.5,
                        p: 1,
                        backgroundColor: "background.box",
                        width: "100%",
                        boxSizing: "border-box"
                    },
                    children: m.map((i => i.isDisplayed && !(o && i.navigateTo === sa[x.br.API] && r === x.Ob._OSLLC_COM) && (0, O.jsxs)(v.A, {
                        "data-test-id": `settings-${i.navigateTo}-button`,
                        to: i.navigateTo,
                        component: w.k2,
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            width: {
                                xs: "fit-content",
                                md: 130
                            },
                            maxWidth: 130,
                            minWidth: {
                                xs: 90,
                                sm: 130
                            },
                            m: {
                                xs: 1,
                                md: a.spacing(1, 0)
                            },
                            color: i.navigateTo === b ? "common.settingsTabColor" : "grey.500",
                            "&:hover": {
                                color: i.navigateTo === b ? "common.accent" : "grey.500"
                            }
                        },
                        children: [(0, O.jsx)(l.A, {
                            sx: {
                                width: 48,
                                height: 48,
                                mb: 1,
                                maskImage: `url(${i.iconSrc})`,
                                maskRepeat: "no-repeat",
                                maskPosition: "center",
                                backgroundColor: i.navigateTo === b ? "common.accent" : "grey.500"
                            }
                        }), (0, O.jsx)(s.A, {
                            variant: c.dL.BODY_14_MEDIUM,
                            dangerouslySetInnerHTML: {
                                __html: d.NN.sanitizeHtml(t(i.textI18n))
                            }
                        })]
                    }, i.navigateTo)))
                })
            }

            function da() {
                return (0, O.jsx)(r.UK, {
                    children: (0, O.jsx)(ua, {})
                })
            }

            function ua() {
                const {
                    t: a
                } = (0, n.Bd)(), t = (0, u.GV)(m.MF), {
                    message: i,
                    onCloseSnackbar: p,
                    onOpenSnackbar: g,
                    isSnackbarOpened: b
                } = (0, r.dh)(), {
                    themeConfig: h,
                    loadingStatus: x
                } = y({
                    fiatList: t
                });
                return (0, O.jsx)(r.$t.Provider, {
                    value: {
                        onOpenSnackbar: g
                    },
                    children: (0, O.jsxs)(r.mf, {
                        loadingStatus: x,
                        maxWidth: "xl",
                        sx: Object.assign({}, h.mixins.responsiveWidth, {
                            maxWidth: {
                                xs: 740,
                                md: 990,
                                lg: 1300
                            },
                            "&.MuiContainer-root": {
                                px: .5,
                                [h.breakpoints.down("md")]: {
                                    p: 0
                                }
                            },
                            minHeight: "calc(100vh - 260px)"
                        }),
                        theme: h,
                        children: [(0, O.jsx)(o.A, {
                            sx: {
                                display: {
                                    xs: "none",
                                    md: "flex"
                                },
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                                height: 125,
                                boxShadow: "none"
                            },
                            position: "static",
                            color: "transparent",
                            "data-test-id": "settings-header",
                            children: (0, O.jsx)(s.A, {
                                variant: c.dL.CAPTION_39_LIGHT_UP,
                                sx: {
                                    color: "text.primary"
                                },
                                dangerouslySetInnerHTML: {
                                    __html: d.NN.sanitizeHtml(a("tab.header.profile"))
                                }
                            })
                        }), (0, O.jsxs)(l.A, {
                            sx: {
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center"
                            },
                            children: [(0, O.jsx)(ca, {}), (0, O.jsx)(l.A, {
                                sx: {
                                    display: "flex",
                                    flexDirection: "column",
                                    width: "100%",
                                    backgroundColor: "background.box"
                                },
                                "data-test-id": "settings-active-tab",
                                children: (0, O.jsx)(la, {})
                            })]
                        }), (0, O.jsx)(r.qb, {
                            isSnackbarOpened: b,
                            onCloseSnackbar: p,
                            message: i
                        })]
                    })
                })
            }
        },
        47165: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M4 7c0-.55.45-1 1-1h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-1.1 0-2 .9-2 2v11h-.5c-.83 0-1.5.67-1.5 1.5S.67 20 1.5 20H14v-3H4V7zm19 1h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z"
                }), "DevicesRounded");
            t.A = s
        },
        95938: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)([(0, o.jsx)("path", {
                    d: "M17 18H7V6h7V4H7V3h7V1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-5h-2v2zm0 3H7v-1h10v1z"
                }, "0"), (0, o.jsx)("path", {
                    d: "m18 14 5-5-1.41-1.41L19 10.17V3h-2v7.17l-2.59-2.58L13 9z"
                }, "1")], "InstallMobileOutlined");
            t.A = s
        },
        74469: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2h-4zM5 5h14c.55 0 1 .45 1 1v9c0 .55-.45 1-1 1H5c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1zm7 14c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"
                }), "LaptopMacRounded");
            t.A = s
        },
        41872: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H1c-.55 0-1 .45-1 1s.45 1 1 1h22c.55 0 1-.45 1-1s-.45-1-1-1h-3zM5 6h14c.55 0 1 .45 1 1v8c0 .55-.45 1-1 1H5c-.55 0-1-.45-1-1V7c0-.55.45-1 1-1z"
                }), "LaptopRounded");
            t.A = s
        },
        42704: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"
                }), "LockOutlined");
            t.A = s
        },
        64359: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
                }), "MoreVert");
            t.A = s
        },
        24004: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"
                }), "OpenInNewOutlined");
            t.A = s
        },
        80257: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M16 1H8C6.34 1 5 2.34 5 4v16c0 1.66 1.34 3 3 3h8c1.66 0 3-1.34 3-3V4c0-1.66-1.34-3-3-3zm-2.5 20h-3c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h3c.28 0 .5.22.5.5s-.22.5-.5.5zm3.5-3H7V4h10v14z"
                }), "PhoneAndroidRounded");
            t.A = s
        },
        55591: (a, t, i) => {
            "use strict";
            var n = i(94105);
            t.A = void 0;
            var r = n(i(33380)),
                o = i(69500),
                s = (0, r.default)((0, o.jsx)("path", {
                    d: "M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z"
                }), "PhoneIphoneRounded");
            t.A = s
        },
        76784: (a, t, i) => {
            "use strict";
            i.d(t, {
                A: () => k
            });
            var n = i(90024),
                r = i(89209),
                o = i(7552),
                s = i(45080),
                l = i(70799),
                c = i(20605),
                d = i(18283),
                u = i(15622),
                m = i(51148),
                p = i(31049),
                g = i(21271),
                b = i(51584),
                h = i(93099),
                x = i(85693);

            function A(a) {
                return (0, x.Ay)("MuiLink", a)
            }
            const y = (0, i(33761).A)("MuiLink", ["root", "underlineNone", "underlineHover", "underlineAlways", "button", "focusVisible"]);
            var w = i(69500);
            const f = ["className", "color", "component", "onBlur", "onFocus", "TypographyClasses", "underline", "variant", "sx"],
                v = {
                    primary: "primary.main",
                    textPrimary: "text.primary",
                    secondary: "secondary.main",
                    textSecondary: "text.secondary",
                    error: "error.main"
                },
                S = (0, m.Ay)(h.A, {
                    name: "MuiLink",
                    slot: "Root",
                    overridesResolver: (a, t) => {
                        const {
                            ownerState: i
                        } = a;
                        return [t.root, t[`underline${(0,u.A)(i.underline)}`], "button" === i.component && t.button]
                    }
                })((({
                    theme: a,
                    ownerState: t
                }) => {
                    const i = (0, c.Y)(a, `palette.${(a=>v[a]||a)(t.color)}`) || t.color;
                    return (0, r.A)({}, "none" === t.underline && {
                        textDecoration: "none"
                    }, "hover" === t.underline && {
                        textDecoration: "none",
                        "&:hover": {
                            textDecoration: "underline"
                        }
                    }, "always" === t.underline && {
                        textDecoration: "underline",
                        textDecorationColor: "inherit" !== i ? (0, d.X4)(i, .4) : void 0,
                        "&:hover": {
                            textDecorationColor: "inherit"
                        }
                    }, "button" === t.component && {
                        position: "relative",
                        WebkitTapHighlightColor: "transparent",
                        backgroundColor: "transparent",
                        outline: 0,
                        border: 0,
                        margin: 0,
                        borderRadius: 0,
                        padding: 0,
                        cursor: "pointer",
                        userSelect: "none",
                        verticalAlign: "middle",
                        MozAppearance: "none",
                        WebkitAppearance: "none",
                        "&::-moz-focus-inner": {
                            borderStyle: "none"
                        },
                        [`&.${y.focusVisible}`]: {
                            outline: "auto"
                        }
                    })
                })),
                k = o.forwardRef((function(a, t) {
                    const i = (0, p.A)({
                            props: a,
                            name: "MuiLink"
                        }),
                        {
                            className: c,
                            color: d = "primary",
                            component: m = "a",
                            onBlur: h,
                            onFocus: x,
                            TypographyClasses: y,
                            underline: k = "always",
                            variant: C = "inherit",
                            sx: T
                        } = i,
                        j = (0, n.A)(i, f),
                        {
                            isFocusVisibleRef: _,
                            onBlur: M,
                            onFocus: I,
                            ref: E
                        } = (0, g.A)(),
                        [L, N] = o.useState(!1),
                        O = (0, b.A)(t, E),
                        D = (0, r.A)({}, i, {
                            color: d,
                            component: m,
                            focusVisible: L,
                            underline: k,
                            variant: C
                        }),
                        B = (a => {
                            const {
                                classes: t,
                                component: i,
                                focusVisible: n,
                                underline: r
                            } = a, o = {
                                root: ["root", `underline${(0,u.A)(r)}`, "button" === i && "button", n && "focusVisible"]
                            };
                            return (0, l.A)(o, A, t)
                        })(D);
                    return (0, w.jsx)(S, (0, r.A)({
                        color: d,
                        className: (0, s.A)(B.root, c),
                        classes: y,
                        component: m,
                        onBlur: a => {
                            M(a), !1 === _.current && N(!1), h && h(a)
                        },
                        onFocus: a => {
                            I(a), !0 === _.current && N(!0), x && x(a)
                        },
                        ref: O,
                        ownerState: D,
                        variant: C,
                        sx: [...Object.keys(v).includes(d) ? [] : [{
                            color: d
                        }], ...Array.isArray(T) ? T : [T]]
                    }, j))
                }))
        },
        11347: (a, t, i) => {
            "use strict";
            i.d(t, {
                A: () => j
            });
            var n = i(90024),
                r = i(89209),
                o = i(7552),
                s = i(45080),
                l = i(64761),
                c = i(70799);

            function d(a) {
                return String(a).match(/[\d.\-+]*\s*(.*)/)[1] || ""
            }

            function u(a) {
                return parseFloat(a)
            }
            var m = i(18283),
                p = i(51148),
                g = i(31049),
                b = i(85693);

            function h(a) {
                return (0, b.Ay)("MuiSkeleton", a)
            }(0, i(33761).A)("MuiSkeleton", ["root", "text", "rectangular", "circular", "pulse", "wave", "withChildren", "fitContent", "heightAuto"]);
            var x = i(69500);
            const A = ["animation", "className", "component", "height", "style", "variant", "width"];
            let y, w, f, v, S = a => a;
            const k = (0, l.i7)(y || (y = S`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`)),
                C = (0, l.i7)(w || (w = S`
  0% {
    transform: translateX(-100%);
  }

  50% {
    /* +0.5s of delay between each loop */
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`)),
                T = (0, p.Ay)("span", {
                    name: "MuiSkeleton",
                    slot: "Root",
                    overridesResolver: (a, t) => {
                        const {
                            ownerState: i
                        } = a;
                        return [t.root, t[i.variant], !1 !== i.animation && t[i.animation], i.hasChildren && t.withChildren, i.hasChildren && !i.width && t.fitContent, i.hasChildren && !i.height && t.heightAuto]
                    }
                })((({
                    theme: a,
                    ownerState: t
                }) => {
                    const i = d(a.shape.borderRadius) || "px",
                        n = u(a.shape.borderRadius);
                    return (0, r.A)({
                        display: "block",
                        backgroundColor: (0, m.X4)(a.palette.text.primary, "light" === a.palette.mode ? .11 : .13),
                        height: "1.2em"
                    }, "text" === t.variant && {
                        marginTop: 0,
                        marginBottom: 0,
                        height: "auto",
                        transformOrigin: "0 55%",
                        transform: "scale(1, 0.60)",
                        borderRadius: `${n}${i}/${Math.round(n/.6*10)/10}${i}`,
                        "&:empty:before": {
                            content: '"\\00a0"'
                        }
                    }, "circular" === t.variant && {
                        borderRadius: "50%"
                    }, t.hasChildren && {
                        "& > *": {
                            visibility: "hidden"
                        }
                    }, t.hasChildren && !t.width && {
                        maxWidth: "fit-content"
                    }, t.hasChildren && !t.height && {
                        height: "auto"
                    })
                }), (({
                    ownerState: a
                }) => "pulse" === a.animation && (0, l.AH)(f || (f = S`
      animation: ${0} 1.5s ease-in-out 0.5s infinite;
    `), k)), (({
                    ownerState: a,
                    theme: t
                }) => "wave" === a.animation && (0, l.AH)(v || (v = S`
      position: relative;
      overflow: hidden;

      /* Fix bug in Safari https://bugs.webkit.org/show_bug.cgi?id=68196 */
      -webkit-mask-image: -webkit-radial-gradient(white, black);

      &::after {
        animation: ${0} 1.6s linear 0.5s infinite;
        background: linear-gradient(90deg, transparent, ${0}, transparent);
        content: '';
        position: absolute;
        transform: translateX(-100%); /* Avoid flash during server-side hydration */
        bottom: 0;
        left: 0;
        right: 0;
        top: 0;
      }
    `), C, t.palette.action.hover))),
                j = o.forwardRef((function(a, t) {
                    const i = (0, g.A)({
                            props: a,
                            name: "MuiSkeleton"
                        }),
                        {
                            animation: o = "pulse",
                            className: l,
                            component: d = "span",
                            height: u,
                            style: m,
                            variant: p = "text",
                            width: b
                        } = i,
                        y = (0, n.A)(i, A),
                        w = (0, r.A)({}, i, {
                            animation: o,
                            component: d,
                            variant: p,
                            hasChildren: Boolean(y.children)
                        }),
                        f = (a => {
                            const {
                                classes: t,
                                variant: i,
                                animation: n,
                                hasChildren: r,
                                width: o,
                                height: s
                            } = a, l = {
                                root: ["root", i, n, r && "withChildren", r && !o && "fitContent", r && !s && "heightAuto"]
                            };
                            return (0, c.A)(l, h, t)
                        })(w);
                    return (0, x.jsx)(T, (0, r.A)({
                        as: d,
                        ref: t,
                        className: (0, s.A)(f.root, l),
                        ownerState: w
                    }, y, {
                        style: (0, r.A)({
                            width: b,
                            height: u
                        }, m)
                    }))
                }))
        },
        79316: function(a, t, i) {
            var n;
            ! function(r, o) {
                "use strict";
                var s = "function",
                    l = "undefined",
                    c = "object",
                    d = "string",
                    u = "major",
                    m = "model",
                    p = "name",
                    g = "type",
                    b = "vendor",
                    h = "version",
                    x = "architecture",
                    A = "console",
                    y = "mobile",
                    w = "tablet",
                    f = "smarttv",
                    v = "wearable",
                    S = "embedded",
                    k = "Amazon",
                    C = "Apple",
                    T = "ASUS",
                    j = "BlackBerry",
                    _ = "Browser",
                    M = "Chrome",
                    I = "Firefox",
                    E = "Google",
                    L = "Huawei",
                    N = "LG",
                    O = "Microsoft",
                    D = "Motorola",
                    B = "Opera",
                    P = "Samsung",
                    H = "Sharp",
                    R = "Sony",
                    G = "Xiaomi",
                    K = "Zebra",
                    U = "Facebook",
                    z = "Chromium OS",
                    V = "Mac OS",
                    F = " Browser",
                    Y = function(a) {
                        for (var t = {}, i = 0; i < a.length; i++) t[a[i].toUpperCase()] = a[i];
                        return t
                    },
                    $ = function(a, t) {
                        return typeof a === d && -1 !== W(t).indexOf(W(a))
                    },
                    W = function(a) {
                        return a.toLowerCase()
                    },
                    q = function(a, t) {
                        if (typeof a === d) return a = a.replace(/^\s\s*/, ""), typeof t === l ? a : a.substring(0, 500)
                    },
                    J = function(a, t) {
                        for (var i, n, r, l, d, u, m = 0; m < t.length && !d;) {
                            var p = t[m],
                                g = t[m + 1];
                            for (i = n = 0; i < p.length && !d && p[i];)
                                if (d = p[i++].exec(a))
                                    for (r = 0; r < g.length; r++) u = d[++n], typeof(l = g[r]) === c && l.length > 0 ? 2 === l.length ? typeof l[1] == s ? this[l[0]] = l[1].call(this, u) : this[l[0]] = l[1] : 3 === l.length ? typeof l[1] !== s || l[1].exec && l[1].test ? this[l[0]] = u ? u.replace(l[1], l[2]) : o : this[l[0]] = u ? l[1].call(this, u, l[2]) : o : 4 === l.length && (this[l[0]] = u ? l[3].call(this, u.replace(l[1], l[2])) : o) : this[l] = u || o;
                            m += 2
                        }
                    },
                    X = function(a, t) {
                        for (var i in t)
                            if (typeof t[i] === c && t[i].length > 0) {
                                for (var n = 0; n < t[i].length; n++)
                                    if ($(t[i][n], a)) return "?" === i ? o : i
                            } else if ($(t[i], a)) return "?" === i ? o : i;
                        return t.hasOwnProperty("*") ? t["*"] : a
                    },
                    Z = {
                        ME: "4.90",
                        "NT 3.11": "NT3.51",
                        "NT 4.0": "NT4.0",
                        2e3: "NT 5.0",
                        XP: ["NT 5.1", "NT 5.2"],
                        Vista: "NT 6.0",
                        7: "NT 6.1",
                        8: "NT 6.2",
                        8.1: "NT 6.3",
                        10: ["NT 6.4", "NT 10.0"],
                        RT: "ARM"
                    },
                    Q = {
                        browser: [
                            [/\b(?:crmo|crios)\/([\w\.]+)/i],
                            [h, [p, "Chrome"]],
                            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
                            [h, [p, "Edge"]],
                            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
                            [p, h],
                            [/opios[\/ ]+([\w\.]+)/i],
                            [h, [p, B + " Mini"]],
                            [/\bop(?:rg)?x\/([\w\.]+)/i],
                            [h, [p, B + " GX"]],
                            [/\bopr\/([\w\.]+)/i],
                            [h, [p, B]],
                            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
                            [h, [p, "Baidu"]],
                            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
                            [h, [p, "Maxthon"]],
                            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
                            [p, h],
                            [/quark(?:pc)?\/([-\w\.]+)/i],
                            [h, [p, "Quark"]],
                            [/\bddg\/([\w\.]+)/i],
                            [h, [p, "DuckDuckGo"]],
                            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
                            [h, [p, "UC" + _]],
                            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
                            [h, [p, "WeChat"]],
                            [/konqueror\/([\w\.]+)/i],
                            [h, [p, "Konqueror"]],
                            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
                            [h, [p, "IE"]],
                            [/ya(?:search)?browser\/([\w\.]+)/i],
                            [h, [p, "Yandex"]],
                            [/slbrowser\/([\w\.]+)/i],
                            [h, [p, "Smart Lenovo " + _]],
                            [/(avast|avg)\/([\w\.]+)/i],
                            [
                                [p, /(.+)/, "$1 Secure " + _], h
                            ],
                            [/\bfocus\/([\w\.]+)/i],
                            [h, [p, I + " Focus"]],
                            [/\bopt\/([\w\.]+)/i],
                            [h, [p, B + " Touch"]],
                            [/coc_coc\w+\/([\w\.]+)/i],
                            [h, [p, "Coc Coc"]],
                            [/dolfin\/([\w\.]+)/i],
                            [h, [p, "Dolphin"]],
                            [/coast\/([\w\.]+)/i],
                            [h, [p, B + " Coast"]],
                            [/miuibrowser\/([\w\.]+)/i],
                            [h, [p, "MIUI" + F]],
                            [/fxios\/([\w\.-]+)/i],
                            [h, [p, I]],
                            [/\bqihoobrowser\/?([\w\.]*)/i],
                            [h, [p, "360"]],
                            [/\b(qq)\/([\w\.]+)/i],
                            [
                                [p, /(.+)/, "$1Browser"], h
                            ],
                            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
                            [
                                [p, /(.+)/, "$1" + F], h
                            ],
                            [/samsungbrowser\/([\w\.]+)/i],
                            [h, [p, P + " Internet"]],
                            [/metasr[\/ ]?([\d\.]+)/i],
                            [h, [p, "Sogou Explorer"]],
                            [/(sogou)mo\w+\/([\d\.]+)/i],
                            [
                                [p, "Sogou Mobile"], h
                            ],
                            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
                            [p, h],
                            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
                            [p],
                            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
                            [h, p],
                            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
                            [
                                [p, U], h
                            ],
                            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
                            [p, h],
                            [/\bgsa\/([\w\.]+) .*safari\//i],
                            [h, [p, "GSA"]],
                            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
                            [h, [p, "TikTok"]],
                            [/headlesschrome(?:\/([\w\.]+)| )/i],
                            [h, [p, M + " Headless"]],
                            [/ wv\).+(chrome)\/([\w\.]+)/i],
                            [
                                [p, M + " WebView"], h
                            ],
                            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
                            [h, [p, "Android " + _]],
                            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
                            [p, h],
                            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
                            [h, [p, "Mobile Safari"]],
                            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
                            [h, p],
                            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
                            [p, [h, X, {
                                "1.0": "/8",
                                1.2: "/1",
                                1.3: "/3",
                                "2.0": "/412",
                                "2.0.2": "/416",
                                "2.0.3": "/417",
                                "2.0.4": "/419",
                                "?": "/"
                            }]],
                            [/(webkit|khtml)\/([\w\.]+)/i],
                            [p, h],
                            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
                            [
                                [p, "Netscape"], h
                            ],
                            [/(wolvic|librewolf)\/([\w\.]+)/i],
                            [p, h],
                            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
                            [h, [p, I + " Reality"]],
                            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i],
                            [p, [h, /_/g, "."]],
                            [/(cobalt)\/([\w\.]+)/i],
                            [p, [h, /master.|lts./, ""]]
                        ],
                        cpu: [
                            [/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i],
                            [
                                [x, "amd64"]
                            ],
                            [/(ia32(?=;))/i],
                            [
                                [x, W]
                            ],
                            [/((?:i[346]|x)86)[;\)]/i],
                            [
                                [x, "ia32"]
                            ],
                            [/\b(aarch64|arm(v?8e?l?|_?64))\b/i],
                            [
                                [x, "arm64"]
                            ],
                            [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i],
                            [
                                [x, "armhf"]
                            ],
                            [/windows (ce|mobile); ppc;/i],
                            [
                                [x, "arm"]
                            ],
                            [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i],
                            [
                                [x, /ower/, "", W]
                            ],
                            [/(sun4\w)[;\)]/i],
                            [
                                [x, "sparc"]
                            ],
                            [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i],
                            [
                                [x, W]
                            ]
                        ],
                        device: [
                            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
                            [m, [b, P],
                                [g, w]
                            ],
                            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
                            [m, [b, P],
                                [g, y]
                            ],
                            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
                            [m, [b, C],
                                [g, y]
                            ],
                            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
                            [m, [b, C],
                                [g, w]
                            ],
                            [/(macintosh);/i],
                            [m, [b, C]],
                            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
                            [m, [b, H],
                                [g, y]
                            ],
                            [/(?:honor)([-\w ]+)[;\)]/i],
                            [m, [b, "Honor"],
                                [g, y]
                            ],
                            [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i],
                            [m, [b, L],
                                [g, w]
                            ],
                            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
                            [m, [b, L],
                                [g, y]
                            ],
                            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i],
                            [
                                [m, /_/g, " "],
                                [b, G],
                                [g, y]
                            ],
                            [/oid[^\)]+; (2\d{4}(283|rpbf)[cgl])( bui|\))/i, /\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i],
                            [
                                [m, /_/g, " "],
                                [b, G],
                                [g, w]
                            ],
                            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
                            [m, [b, "OPPO"],
                                [g, y]
                            ],
                            [/\b(opd2\d{3}a?) bui/i],
                            [m, [b, "OPPO"],
                                [g, w]
                            ],
                            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
                            [m, [b, "Vivo"],
                                [g, y]
                            ],
                            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
                            [m, [b, "Realme"],
                                [g, y]
                            ],
                            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
                            [m, [b, D],
                                [g, y]
                            ],
                            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
                            [m, [b, D],
                                [g, w]
                            ],
                            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
                            [m, [b, N],
                                [g, w]
                            ],
                            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i],
                            [m, [b, N],
                                [g, y]
                            ],
                            [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i],
                            [m, [b, "Lenovo"],
                                [g, w]
                            ],
                            [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i],
                            [
                                [m, /_/g, " "],
                                [b, "Nokia"],
                                [g, y]
                            ],
                            [/(pixel c)\b/i],
                            [m, [b, E],
                                [g, w]
                            ],
                            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
                            [m, [b, E],
                                [g, y]
                            ],
                            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
                            [m, [b, R],
                                [g, y]
                            ],
                            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
                            [
                                [m, "Xperia Tablet"],
                                [b, R],
                                [g, w]
                            ],
                            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
                            [m, [b, "OnePlus"],
                                [g, y]
                            ],
                            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
                            [m, [b, k],
                                [g, w]
                            ],
                            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
                            [
                                [m, /(.+)/g, "Fire Phone $1"],
                                [b, k],
                                [g, y]
                            ],
                            [/(playbook);[-\w\),; ]+(rim)/i],
                            [m, b, [g, w]],
                            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
                            [m, [b, j],
                                [g, y]
                            ],
                            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
                            [m, [b, T],
                                [g, w]
                            ],
                            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
                            [m, [b, T],
                                [g, y]
                            ],
                            [/(nexus 9)/i],
                            [m, [b, "HTC"],
                                [g, w]
                            ],
                            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
                            [b, [m, /_/g, " "],
                                [g, y]
                            ],
                            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
                            [m, [b, "TCL"],
                                [g, w]
                            ],
                            [/(itel) ((\w+))/i],
                            [
                                [b, W], m, [g, X, {
                                    tablet: ["p10001l", "w7001"],
                                    "*": "mobile"
                                }]
                            ],
                            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
                            [m, [b, "Acer"],
                                [g, w]
                            ],
                            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
                            [m, [b, "Meizu"],
                                [g, y]
                            ],
                            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
                            [m, [b, "Ulefone"],
                                [g, y]
                            ],
                            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
                            [m, [b, "Energizer"],
                                [g, y]
                            ],
                            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
                            [m, [b, "Cat"],
                                [g, y]
                            ],
                            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
                            [m, [b, "Smartfren"],
                                [g, y]
                            ],
                            [/droid.+; (a(?:015|06[35]|142p?))/i],
                            [m, [b, "Nothing"],
                                [g, y]
                            ],
                            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (imo) ((?!tab)[\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i],
                            [b, m, [g, y]],
                            [/(imo) (tab \w+)/i, /(kobo)\s(ereader|touch)/i, /(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
                            [b, m, [g, w]],
                            [/(surface duo)/i],
                            [m, [b, O],
                                [g, w]
                            ],
                            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
                            [m, [b, "Fairphone"],
                                [g, y]
                            ],
                            [/(u304aa)/i],
                            [m, [b, "AT&T"],
                                [g, y]
                            ],
                            [/\bsie-(\w*)/i],
                            [m, [b, "Siemens"],
                                [g, y]
                            ],
                            [/\b(rct\w+) b/i],
                            [m, [b, "RCA"],
                                [g, w]
                            ],
                            [/\b(venue[\d ]{2,7}) b/i],
                            [m, [b, "Dell"],
                                [g, w]
                            ],
                            [/\b(q(?:mv|ta)\w+) b/i],
                            [m, [b, "Verizon"],
                                [g, w]
                            ],
                            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
                            [m, [b, "Barnes & Noble"],
                                [g, w]
                            ],
                            [/\b(tm\d{3}\w+) b/i],
                            [m, [b, "NuVision"],
                                [g, w]
                            ],
                            [/\b(k88) b/i],
                            [m, [b, "ZTE"],
                                [g, w]
                            ],
                            [/\b(nx\d{3}j) b/i],
                            [m, [b, "ZTE"],
                                [g, y]
                            ],
                            [/\b(gen\d{3}) b.+49h/i],
                            [m, [b, "Swiss"],
                                [g, y]
                            ],
                            [/\b(zur\d{3}) b/i],
                            [m, [b, "Swiss"],
                                [g, w]
                            ],
                            [/\b((zeki)?tb.*\b) b/i],
                            [m, [b, "Zeki"],
                                [g, w]
                            ],
                            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
                            [
                                [b, "Dragon Touch"], m, [g, w]
                            ],
                            [/\b(ns-?\w{0,9}) b/i],
                            [m, [b, "Insignia"],
                                [g, w]
                            ],
                            [/\b((nxa|next)-?\w{0,9}) b/i],
                            [m, [b, "NextBook"],
                                [g, w]
                            ],
                            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
                            [
                                [b, "Voice"], m, [g, y]
                            ],
                            [/\b(lvtel\-)?(v1[12]) b/i],
                            [
                                [b, "LvTel"], m, [g, y]
                            ],
                            [/\b(ph-1) /i],
                            [m, [b, "Essential"],
                                [g, y]
                            ],
                            [/\b(v(100md|700na|7011|917g).*\b) b/i],
                            [m, [b, "Envizen"],
                                [g, w]
                            ],
                            [/\b(trio[-\w\. ]+) b/i],
                            [m, [b, "MachSpeed"],
                                [g, w]
                            ],
                            [/\btu_(1491) b/i],
                            [m, [b, "Rotor"],
                                [g, w]
                            ],
                            [/(shield[\w ]+) b/i],
                            [m, [b, "Nvidia"],
                                [g, w]
                            ],
                            [/(sprint) (\w+)/i],
                            [b, m, [g, y]],
                            [/(kin\.[onetw]{3})/i],
                            [
                                [m, /\./g, " "],
                                [b, O],
                                [g, y]
                            ],
                            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
                            [m, [b, K],
                                [g, w]
                            ],
                            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
                            [m, [b, K],
                                [g, y]
                            ],
                            [/smart-tv.+(samsung)/i],
                            [b, [g, f]],
                            [/hbbtv.+maple;(\d+)/i],
                            [
                                [m, /^/, "SmartTV"],
                                [b, P],
                                [g, f]
                            ],
                            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
                            [
                                [b, N],
                                [g, f]
                            ],
                            [/(apple) ?tv/i],
                            [b, [m, C + " TV"],
                                [g, f]
                            ],
                            [/crkey/i],
                            [
                                [m, M + "cast"],
                                [b, E],
                                [g, f]
                            ],
                            [/droid.+aft(\w+)( bui|\))/i],
                            [m, [b, k],
                                [g, f]
                            ],
                            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
                            [m, [b, H],
                                [g, f]
                            ],
                            [/(bravia[\w ]+)( bui|\))/i],
                            [m, [b, R],
                                [g, f]
                            ],
                            [/(mitv-\w{5}) bui/i],
                            [m, [b, G],
                                [g, f]
                            ],
                            [/Hbbtv.*(technisat) (.*);/i],
                            [b, m, [g, f]],
                            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
                            [
                                [b, q],
                                [m, q],
                                [g, f]
                            ],
                            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
                            [
                                [g, f]
                            ],
                            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
                            [b, m, [g, A]],
                            [/droid.+; (shield) bui/i],
                            [m, [b, "Nvidia"],
                                [g, A]
                            ],
                            [/(playstation [345portablevi]+)/i],
                            [m, [b, R],
                                [g, A]
                            ],
                            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
                            [m, [b, O],
                                [g, A]
                            ],
                            [/\b(sm-[lr]\d\d[05][fnuw]?s?)\b/i],
                            [m, [b, P],
                                [g, v]
                            ],
                            [/((pebble))app/i],
                            [b, m, [g, v]],
                            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
                            [m, [b, C],
                                [g, v]
                            ],
                            [/droid.+; (glass) \d/i],
                            [m, [b, E],
                                [g, v]
                            ],
                            [/droid.+; (wt63?0{2,3})\)/i],
                            [m, [b, K],
                                [g, v]
                            ],
                            [/droid.+; (glass) \d/i],
                            [m, [b, E],
                                [g, v]
                            ],
                            [/(pico) (4|neo3(?: link|pro)?)/i],
                            [b, m, [g, v]],
                            [/; (quest( \d| pro)?)/i],
                            [m, [b, U],
                                [g, v]
                            ],
                            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
                            [b, [g, S]],
                            [/(aeobc)\b/i],
                            [m, [b, k],
                                [g, S]
                            ],
                            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
                            [m, [g, y]],
                            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
                            [m, [g, w]],
                            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
                            [
                                [g, w]
                            ],
                            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
                            [
                                [g, y]
                            ],
                            [/(android[-\w\. ]{0,9});.+buil/i],
                            [m, [b, "Generic"]]
                        ],
                        engine: [
                            [/windows.+ edge\/([\w\.]+)/i],
                            [h, [p, "EdgeHTML"]],
                            [/(arkweb)\/([\w\.]+)/i],
                            [p, h],
                            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
                            [h, [p, "Blink"]],
                            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
                            [p, h],
                            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
                            [h, p]
                        ],
                        os: [
                            [/microsoft (windows) (vista|xp)/i],
                            [p, h],
                            [/(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i],
                            [p, [h, X, Z]],
                            [/windows nt 6\.2; (arm)/i, /windows[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
                            [
                                [h, X, Z],
                                [p, "Windows"]
                            ],
                            [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
                            [
                                [h, /_/g, "."],
                                [p, "iOS"]
                            ],
                            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
                            [
                                [p, V],
                                [h, /_/g, "."]
                            ],
                            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
                            [h, p],
                            [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish|openharmony)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i],
                            [p, h],
                            [/\(bb(10);/i],
                            [h, [p, j]],
                            [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i],
                            [h, [p, "Symbian"]],
                            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
                            [h, [p, I + " OS"]],
                            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
                            [h, [p, "webOS"]],
                            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
                            [h, [p, "watchOS"]],
                            [/crkey\/([\d\.]+)/i],
                            [h, [p, M + "cast"]],
                            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
                            [
                                [p, z], h
                            ],
                            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
                            [p, h],
                            [/(sunos) ?([\w\.\d]*)/i],
                            [
                                [p, "Solaris"], h
                            ],
                            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
                            [p, h]
                        ]
                    },
                    ee = function(a, t) {
                        if (typeof a === c && (t = a, a = o), !(this instanceof ee)) return new ee(a, t).getResult();
                        var i = typeof r !== l && r.navigator ? r.navigator : o,
                            n = a || (i && i.userAgent ? i.userAgent : ""),
                            A = i && i.userAgentData ? i.userAgentData : o,
                            f = t ? function(a, t) {
                                var i = {};
                                for (var n in a) t[n] && t[n].length % 2 == 0 ? i[n] = t[n].concat(a[n]) : i[n] = a[n];
                                return i
                            }(Q, t) : Q,
                            v = i && i.userAgent == n;
                        return this.getBrowser = function() {
                            var a, t = {};
                            return t[p] = o, t[h] = o, J.call(t, n, f.browser), t[u] = typeof(a = t[h]) === d ? a.replace(/[^\d\.]/g, "").split(".")[0] : o, v && i && i.brave && typeof i.brave.isBrave == s && (t[p] = "Brave"), t
                        }, this.getCPU = function() {
                            var a = {};
                            return a[x] = o, J.call(a, n, f.cpu), a
                        }, this.getDevice = function() {
                            var a = {};
                            return a[b] = o, a[m] = o, a[g] = o, J.call(a, n, f.device), v && !a[g] && A && A.mobile && (a[g] = y), v && "Macintosh" == a[m] && i && typeof i.standalone !== l && i.maxTouchPoints && i.maxTouchPoints > 2 && (a[m] = "iPad", a[g] = w), a
                        }, this.getEngine = function() {
                            var a = {};
                            return a[p] = o, a[h] = o, J.call(a, n, f.engine), a
                        }, this.getOS = function() {
                            var a = {};
                            return a[p] = o, a[h] = o, J.call(a, n, f.os), v && !a[p] && A && A.platform && "Unknown" != A.platform && (a[p] = A.platform.replace(/chrome os/i, z).replace(/macos/i, V)), a
                        }, this.getResult = function() {
                            return {
                                ua: this.getUA(),
                                browser: this.getBrowser(),
                                engine: this.getEngine(),
                                os: this.getOS(),
                                device: this.getDevice(),
                                cpu: this.getCPU()
                            }
                        }, this.getUA = function() {
                            return n
                        }, this.setUA = function(a) {
                            return n = typeof a === d && a.length > 500 ? q(a, 500) : a, this
                        }, this.setUA(n), this
                    };
                ee.VERSION = "1.0.40", ee.BROWSER = Y([p, h, u]), ee.CPU = Y([x]), ee.DEVICE = Y([m, b, g, A, y, f, w, v, S]), ee.ENGINE = ee.OS = Y([p, h]), typeof t !== l ? (a.exports && (t = a.exports = ee), t.UAParser = ee) : i.amdO ? (n = (function() {
                    return ee
                }).call(t, i, t, a)) === o || (a.exports = n) : typeof r !== l && (r.UAParser = ee);
                var ae = typeof r !== l && (r.jQuery || r.Zepto);
                if (ae && !ae.ua) {
                    var te = new ee;
                    ae.ua = te.getResult(), ae.ua.get = function() {
                        return te.getUA()
                    }, ae.ua.set = function(a) {
                        te.setUA(a);
                        var t = te.getResult();
                        for (var i in t) ae.ua[i] = t[i]
                    }
                }
            }("object" == typeof window ? window : this)
        }
    }
]);
//# sourceMappingURL=308.59766b7977c62801.js.map