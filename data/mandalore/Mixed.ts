import { type data as dataType } from "~/models/data";
import { difficulty, successRate, interactionType } from "~/models/data";

export const mandaloreFleets: dataType[] = [
    {
        lead: 'Chimera', gameId: 'CAPITALCHIMAERA',
        others: 'Scythe, Tie Adv start, Tie interceptor, Tie Defender, Tie Fighter, Emp Shuttle',
        notes: 'not auto for the first moves',
        videos: [{ url: 'https://youtu.be/5dZTKfblLvM' }],
        icon: '/icons/ships/tex.charui_chimaera.png',
        difficulty: difficulty.NO_AUTO,
        successRate: successRate.UNRELIABLE,
        interactionType: [interactionType.MANUAL]
    },
    {
        lead: 'Profundity', gameId: 'CAPITALPROFUNDITY',
        others: 'MF, Outrider start, Phantom, Biggs, Wedge Reinf',
        notes: 'cant auto but easy win',
        videos: [{ url: 'https://youtu.be/VcXsUBHgbUs' }],
        icon: '/icons/ships/tex.charui_profundity.png',
        difficulty: difficulty.NO_AUTO,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.MANUAL]
    },
    {
        lead: 'Leviathan (full auto)', gameId: 'CAPITALLEVIATHAN',
        others: 'Gauntlet (mandatory), Bomber, FCI, Dorito, Assassin, MK6 Interceptor, Scimitar',
        notes: 'easy after Levi buffs',
        videos: [{ url: 'https://youtu.be/kyCQ6JXDJvM' }],
        icon: '/icons/ships/tex.charui_leviathan.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Executrix', gameId: 'CAPITALSTARDESTROYER',
        others: 'Scythe, Tie Adv start, Tie interceptor, Tie Defender, Tie Fighter/Bomber, Emp Shuttle',
        notes: 'no auto until Anakin and Marauder are down, go after Anakin first and bring out Defender first then go after Marauder',
        videos: [{ url: 'https://youtu.be/RKTzZS5tjR8' }],
        icon: '/icons/ships/tex.charui_stardestroyer.png',
        difficulty: difficulty.NO_AUTO,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.MANUAL]
    },
    {
        lead: "Executor",
        others: "Gauntlet (required), Hound's Tooth, Punishing One. Reinforce Xanadu then Slave One.",
        notes: "Manual. I focus btl-b out then Anakin then Marauder, from there it's auto. I do basic on Punishing's first turn and the heal on gauntlet if it isn't ability blocked, otherwise play as you normally would for Executor fleet. ",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "CAPITALEXECUTOR",
        creator: "Anonymous"
    }
]

export const mandaloreGeneric: dataType[] = [
    {
        lead: 'Boss Nass', gameId: 'BOSSNASS',
        others: 'The other gungans',
        notes: 'usually 1/2 without platoons, 2/2 with',
        videos: [{ url: 'https://youtu.be/fLPilo3n-gw' }],
        icon: '/icons/characters/tex.charui_bossnass.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'Lord Vader', gameId: 'LORDVADER',
        others: 'Appo, CX2, Scorch, DCT',
        notes: 'Omi on appo helps. full auto, target Gideon phase 2 to be sure. suggested by aFERALPLATYPUS',
        videos: [],
        icon: '/icons/characters/tex.charui_lordvader.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.PAUSE_WAVE2],
    },
    {
        lead: 'Reva', gameId: 'THIRDSISTER',
        others: 'GI, 7S, 5B, Marrok',
        notes: 'Marrok Omi, easy auto',
        videos: [{ url: 'https://youtu.be/ke-l_Xxu0p4' }],
        icon: '/icons/characters/tex.charui_thirdsister.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'Baylan', gameId: 'BAYLANSKOLL',
        others: 'Marrok (o), Shin, L3, Qira',
        notes: 'L3s pretaunt is good here. Pause auto to target Moff Gideon in wave 2.',
        videos: [{ url: 'https://youtu.be/rF6NV7kLMpA' }],
        icon: '/icons/characters/tex.charui_baylanskoll.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.PAUSE_WAVE2],
        omi: true,
        targeted: true
    },
    {
        lead: 'Leia', gameId: 'GLLEIA',
        others: 'R2, Drogan, +2 Rebels',
        notes: '1/2 on auto',
        videos: [{ url: 'https://youtu.be/5VAQS5EqLGE' }],
        icon: '/icons/characters/tex.charui_leiaendor.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'QA', gameId: 'QUEENAMIDALA',
        leadFull: 'Queen Amidala',
        others: 'MQJ, POW, Padme, GMY',
        notes: '1/2 on auto',
        videos: [{ url: 'https://youtu.be/inP-FwCeOn0' }],
        icon: '/icons/characters/tex.charui_queenamidala.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JMK', gameId: 'JEDIMASTERKENOBI',
        leadFull: 'Jedi Master Kenobi',
        others: 'CAT, Snips, GK, Padme',
        notes: '1/2 on auto. Better if you pause to kill Gideon Wave 2.',
        videos: [{ url: 'https://youtu.be/oMmbs2FA16Y' }],
        icon: '/icons/characters/tex.charui_globiwan.png',
        difficulty: difficulty.HARD,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.PAUSE_WAVE2]
    },
    {
        lead: 'Ahsoka Tano', gameId: 'GLAHSOKATANO',
        others: 'Ezra Exile, +3',
        notes: 'auto, use spectre if possible, ezra required',
        videos: [{ url: 'https://youtu.be/G8X9wesq-xg' }],
        icon: '/icons/characters/tex.charui_ahsokatanogray.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Finn (omi)', gameId: 'FINN',
        others: 'RH Finn, Rose, Zorii, Poe',
        notes: 'auto',
        videos: [{ url: 'https://www.youtube.com/watch?v=3OXMLd1e7PI', creator: 'pico' }],
        icon: '/icons/characters/tex.charui_finn.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
        omi: true,
    },
    {
        lead: 'Omega', gameId: 'OMEGAS3',
        others: 'Bad Batch Mercenaries',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/oXkwJiE_EGg' }],
        icon: '/icons/characters/tex.charui_omegas3.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.PAUSE_WAVE2],
        omi: true,
    },
    // {
    //     lead: 'JMK (Ezra)', gameId: 'JEDIMASTERKENOBI',
    //     leadFull: 'Jedi Master Kenobi with Ezra Exile',
    //     others: 'Padme, CAT, Ezra Exile, GK',
    //     notes: 'auto',
    //     videos: [{ url: 'https://youtu.be/UaOt-HO-smQ' }],
    //     icon: '/icons/characters/tex.charui_globiwan.png',
    //     difficulty: difficulty.EASY,
    //     successRate: successRate.USUALLY,
    //     interactionType: [interactionType.AUTO]
    // },
    {
        lead: 'Pirate King Hondo', gameId: 'GLHONDO',
        leadFull: 'Pirate King Hondo Onaka',
        others: 'Vane, SM-33, Silvo, Brutus',
        notes: 'auto, target Moff Gideon wave 2 to make things a bit faster',
        videos: [{ url: 'https://youtu.be/iXiC7WhOI8U' }],
        icon: '/icons/characters/tex.charui_glhondo.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.PAUSE_WAVE2],
        targeted: true
    },
    {
        lead: 'SEE', gameId: 'SITHPALPATINE',
        leadFull: 'Sith Eternal Emperor',
        others: 'Malgus, Dooku, Bane, +1',
        notes: 'auto, Only 1/2',
        videos: [{ url: 'https://youtu.be/4ptGfbJBAvw' }],
        icon: '/icons/characters/tex.charui_espalpatine_pre.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JMMW', gameId: 'JEDIMASTERMACEWINDU, DEPABILLABA',
        leadFull: 'Jedi Master Mace Windu',
        others: 'Jocasta Nu, Kelleran Beq, Depa Billaba (omicron), Temple Guard',
        notes: 'auto with all platoons',
        videos: [{ url: 'https://youtu.be/X8s6QTd1LMY' }],
        icon: '/icons/characters/tex.charui_jedimastermacewindu.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        "lead": "Maz Kanata", "gameId": "MAZKANATA",
        "leadFull": "Maz Kanata",
        "others": "Quiggold (Omicron), SM33, Ithano, Kix",
        "notes": "Auto",
        "videos": [],
        "icon": "/icons/characters/tex.charui_mazkanata.png",
        "difficulty": difficulty.EASY,
        "omi": true,
        "successRate": successRate.USUALLY,
        "interactionType": [interactionType.AUTO],
        "creator": "anonymous"
    },
    {
        "lead": "Stranger", "gameId": "STRANGER",
        "leadFull": "Stranger",
        "others": "Hate Fuelled Maul, Starkiller, GK, Cal Kestis",
        "notes": "Testing but pretty sure it’s full auto",
        "videos": [],
        "icon": "/icons/characters/tex.charui_stranger.png",
        "difficulty": difficulty.EASY,
        "successRate": successRate.USUALLY,
        "interactionType": [interactionType.AUTO],
        "creator": "anonymous"
    }
    ,
    {
        lead: 'Satele Shan', gameId: 'SATELESHAN',
        others: 'Jedi Knight Revan, Bastila Shan, Jolee Bindo, Juhani',
        notes: 'Dependind on mods, full auto',
        videos: [],
        icon: '/icons/characters/tex.charui_sateleshan.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'Andriu'
    },
    {
        lead: 'Emp Palpatine (DVDE)', gameId: 'EMPERORPALPATINE, VADERDUELSEND',
        leadFull: 'Emperor Palpatine',
        others: 'Emperor Palpatine, Darth Vader Duel\'s End, Admiral Piett, Gar Saxon, Imperial Super Commando',
        notes: 'auto, platoons required, may be some luck involved',
        videos: [{ url: 'https://youtu.be/hV0tpUjM1uE' }],
        icon: '/icons/characters/tex.charui_palpatineemperor.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Ahsoka Tano (full spectre)', gameId: 'GLAHSOKATANO',
        others: 'Full spectre',
        notes: 'Easy',
        videos: [],
        icon: '/icons/characters/tex.charui_ahsokatanogray.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
        lead: 'Bo-Katan (Mand\'alor)',
        others: 'Paz Vizsla, Mandalorian (Beskar Armor), IG-12 & Grogu, Bo-Katan',
        notes: 'This mission is missed on the webpage so far',
        videos: [],
        icon: '/icons/characters/tex.charui_mandalorbokatan.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
        lead: 'Satele Shan', gameId: 'SATELESHAN',
        leadFull: 'Satele Shan',
        others: 'Jedi Knight Revan, Bastila Shan, Jolee Bindo, Canderous',
        notes: 'Can\'t auto, focus down Veers wave 1 and Gideon wave 2',
        videos: [{ url: 'https://youtu.be/cvxMB7pW36A' }],
        icon: '/icons/characters/tex.charui_sateleshan.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.MANUAL],
    },
    {
        lead: 'JML',
        leadFull: 'Jedi Master Luke',
        gameId: 'GRANDMASTERLUKE',
        others: 'JKLS, JKCK, JKR, GAS',
        notes: 'I have only done it on manual.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Anonymous',
    },
    {
        lead: "Jedi Master Luke Skywalker",
        others: "JK Luke, JK Cal K, Hermit Yoda, Yoda",
        notes: "Manual, First down Dark/Death Troopers",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "GRANDMASTERLUKE, JEDIKNIGHTCAL",
        creator: "anonymous"
    },
    {
        lead: 'Cobb Vanth',
        gameId: 'COBBVANTH, JAWASCAVENGER',
        icon: '/icons/characters/tex.charui_cobbvanth.png',
        others: 'Lobot, CUP, Nebit, Scav',
        notes: 'omi on Cobb, 1/2 without platoons, they all blow up eventually',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'acidf',
        omi: true
    },{
        lead: 'ROLO',
        gameId: 'HOTHLEIA, GLLEIA',
        icon: '/icons/characters/tex.charui_leiahoth.png',
        others: 'Omi on ROLO, Han Solo, GL Leia, R2-D2, AdRad',
        notes: 'Autoplay, no platoons needed.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Justpure CR',
        omi: true
    },
    {
        lead: "Carson Teva (omi)",
        gameId: "CARSONTEVA",
        others: "Colonel Ward, R5-D, Geogu & Anzelans, Zeb Orrelios (New republic pilot)\n",
        notes: "Auto",
        videos: [{ url: 'https://youtu.be/fa3yMKjca6s?t=343', creator: 'BitDynasty' }],
        difficulty: difficulty.EASY,
        omi: true,
    },
    {
        lead: 'The Mandalorian and Grogu',
        gameId: 'GLMANDOGROGU',
        others: 'Zeb (Pilot), Cara Dune, Colonel Ward, Grogu and Anzellans',
        notes: 'Auto',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'anonymous',
    }
]

export const mandaloreDTMG: dataType[] = [
    {
        lead: 'DTMG', gameId: 'MOFFGIDEONS3',
        leadFull: 'Dark Trooper Moff Gideon',
        others: 'Scout Trooper, Night Trooper, Death Trooper Peridea, Captain Enoch (omi)',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/SLiK2dv_sSw' }],
        icon: '/icons/characters/tex.charui_moffgideons3.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true,
    }
,
{
    lead: 'DTMG (Lord Vader)', gameId: 'MOFFGIDEONS3',
    others: 'LV, Baylan, Reva, Marrok (omi)',
    notes: 'Very expensive. Can 2/2, sometimes only 1/2',
    videos: [],
    icon: '/icons/characters/tex.charui_lordvader.png',
    difficulty: difficulty.EASY,
    successRate: successRate.UNRELIABLE,
    interactionType: [interactionType.AUTO],
    creator: 'anonymous'
},
    {
        lead: 'DTMG (SEE)',
        others: 'SEE,Wat,Snowtrooper Commander,Bane',
        notes: 'Med tech on DTMG,Blastech on SEE. Bane died quickly in wave 1 but rest of the battle went smoothly and easy from the moment SEE hit ult.I\'m guessing it could work with another remnant than Snowtrooper commander.',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'MOFFGIDEONS3',
        creator: 'anonymous',
    }
]

export const mandaloreBoKatan: dataType[] = [
    {
        lead: 'BKM', gameId: 'MANDALORBOKATAN',
        leadFull: 'Bo-Katan Mandalore',
        others: 'Paz Vizsla, Mandalorian (Beskar Armor), IG-12 & Grogu, Bo-Katan',
        notes: 'Not an easy mission, can\'t auto',
        videos: [{ url: 'https://youtu.be/PtJTcb0_uNs?si=UpQUnQRDbkN9KvhJ', creator: 'Elnur Rustam' }],
        icon: '/icons/characters/tex.charui_mandalorbokatan.png',
        difficulty: difficulty.HARD,
        successRate: successRate.UNRELIABLE,
        interactionType: [interactionType.MANUAL],
    },
    {
        lead: 'GL Mando',
        gameId: 'GLMANDOGROGU, MANDALORBOKATAN',
        others: 'Grogu and Anzellans, BAM, IG 12 and Grogu',
        notes: 'Easy full auto. I had full platoons',
        videos: [{ url: 'https://youtu.be/OYUTLPUwCwQ'}],
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
    }
]
