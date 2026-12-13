import { type data as dataType } from "~/models/data";
import { difficulty, successRate, interactionType } from "~/models/data";

export const clonesSM: dataType[] = [
    {
        lead: 'Rex', gameId: 'CT7567',
        others: 'Capt Rex, Echo, Arc Trooper, Fives',
        notes: 'Auto, unselect reticule, Reticule on Consular in P2 to make it a bit safer, the woman\'s counterattacks hurt',
        videos: [{ url: 'https://youtu.be/SvUzVopG8a4' }],
        icon: '/icons/characters/tex.charui_trooperclone_rex.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.TARGET_START],
    },
    {
        lead: 'Hunter', gameId: 'BADBATCHHUNTER',
        creator: 'MacReady138',
        others: 'Echo, Tech, Wrecker, Omega',
        notes: 'Full auto, no omi needed',
        videos: [{ url: 'https://youtu.be/fIeJMLJuR3A', creator: 'Drice' }],
        icon: '/icons/characters/tex.charui_bb_hunter.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Cody', gameId: 'CC2224',
        others: 'CRex, Rex, Echo, Fives',
        notes: 'Full auto',
        videos: [{ url: 'https://youtu.be/T-vZqiD9j38?si=_wgI6FHo29r4xNOH', creator: 'MacReady138' }],
        icon: '/icons/characters/tex.charui_trooperclone_cody.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'MacReady138',
    },
]

export const zeffoFleets: dataType[] = [
    {
        lead: 'Negotiator', gameId: 'CAPITALNEGOTIATOR',
        others: 'JKA, Marauder, Y wing, Ahsoka, Fives, Rex',
        notes: 'Auto',
        videos: [{ url: 'https://youtu.be/h4nS7Flp4Zk' }],
        icon: '/icons/ships/tex.charui_negotiator.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO]
    },
]

export const zeffoJedi: dataType[] = [
    {
        lead: 'JKCK (JMK)', gameId: 'JEDIKNIGHTCAL, JEDIMASTERKENOBI',
        others: 'JMK, Jedi Knight Luke, Kyle',
        notes: 'Omi Kyle, auto',
        videos: [{ url: 'https://youtu.be/bBgHB0q5hmo' }],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'JKCK (GLAT)', gameId: 'JEDIKNIGHTCAL, GLAHSOKATANO',
        others: 'GLAT, Sabine, Hera, Huyang',
        notes: 'Use ezra if possible, auto',
        videos: [{ url: 'https://youtu.be/V_u2XK-W8mA' }],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JKCK (JML)', gameId: 'JEDIKNIGHTCAL, GRANDMASTERLUKE',
        others: 'JML, JKL, Shaak',
        notes: 'auto, target purge trooper wave 1 then 2S wave 2',
        videos: [{ url: 'https://youtu.be/LqJsWBb5S88' }],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.TARGET_START, interactionType.PAUSE_WAVE2],
        targeted: true
    },
    {
        lead: 'JKCK (Rey)', gameId: 'JEDIKNIGHTCAL, GLREY',
        others: 'Rey, JKL, Kyle (omi)',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/ixnkyhqL5G0' }],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'JKCK (Rebels)', gameId: 'JEDIKNIGHTCAL',
        others: 'Han Solo, Chewie, C3PO, Chewpio',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/ATrk0zrpPLw' }],
        icon: '/icons/characters/tex.charui_chewbacca_c3po.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'JKCK (Lead Omi, JML and Ezra)', gameId: 'JEDIKNIGHTCAL, GRANDMASTERLUKE',
        leadFull: 'Jedi Knight Cal Kestis with Jedi Master Luke',
        others: 'JML, Ezra Exile, +2',
        notes: 'auto, lead omi mandatory, probably want whirlwind slam as well',
        videos: [{ url: 'https://youtu.be/at8p8E9ApT4' }],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'JKCK (Lead Omi, JML)', gameId: 'JEDIKNIGHTCAL, GRANDMASTERLUKE',
        leadFull: 'Jedi Knight Cal Kestis with Jedi Master Luke',
        others: 'JML, GMY, JKL, Shaak ti',
        notes: 'auto, lead omi mandatory, probably want whirlwind slam as well',
        videos: [{ url: 'https://youtu.be/KSSA0U7ecsc' }],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'JKCK (Lead omi)', gameId: 'JEDIKNIGHTCAL',
        others: 'Bastilla Shan, JKA, JKLS, Ezra Exile',
        notes: 'Auto, Kyle kKatarn (omi) is possible instead of JKLS',
        videos: [],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'BailWritte'
    },
    {
    lead: 'JKCK (JML no Omi)',
    gameId: 'JEDIKNIGHTCAL, GRANDMASTERLUKE',
    icon: '/icons/characters/tex.charui_calkestis.png',
    others: 'JML,SHAKK,JKL,JKR',
    notes: 'Manual,no omis req.And no platoons filled,when they are,then all toons survive.',
    videos: [
        { url: 'https://youtu.be/penn1gPYbtQ' },
    ],
    difficulty: difficulty.EASY,
    creator: 'Anonymous'
    },
    {
    lead: 'JKCK (All Omi)',
        gameId: 'JEDIKNIGHTCAL, GRANDMASTERLUKE',
        icon: '/icons/characters/tex.charui_calkestis.png',
    others: 'JML, JKL, Bastila Shan, JKA',
    notes: 'JKCK all omi. Auto, no targeting necessary',
    videos: [],
    difficulty: difficulty.EASY,
    omi: true,
    creator: 'Anonymous',
    },
    {
        lead: "JKCK (JML JTL)",
        others: "JML, Leia (Jedi Training), JKL, GMY (All Relic 9).",
        notes: "Always call Leia to assist unless you need to dispel a taunt (then call JKL). Focus down 2nd Sister first in Phase 2 then hit auto. ",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "JEDIKNIGHTCAL, GRANDMASTERLUKE, JEDITRAININGLEIA, JEDIKNIGHTLUKE",
        creator: "Rhaegar Targaryen"
    },
    {
        lead: 'JKCK (Leia)',
        others: 'Leia, r2d2, drogan, han solo',
        notes: 'easy manual, try to stan everyone',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'JEDIKNIGHTCAL, GLLEIA',
        creator: 'anonymous',
    }
]

export const zeffoUFU: dataType[] = [
    {
        lead: 'Rey', gameId: 'GLREY',
        others: 'CAT, Ben, Cere, JTR',
        notes: 'auto, CAT mandatory, maybe like 70% success rate on full auto, higher if you target purge troopers',
        videos: [{ url: 'https://youtu.be/LQbMxA3Oqcs' },],
        icon: '/icons/characters/tex.charui_rey_tlj.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.TARGET_START]
    },
    {
        lead: 'Ahsoka Tano (No CAT)', gameId: 'GLAHSOKATANO, COMMANDERAHSOKA',
        others: 'Cere, Padawan Sabine, Fulcrum +1',
        notes: 'auto, only 1/2. Need CAT for 2/2',
        videos: [{ url: 'https://youtu.be/H4xzXPPNV8Y' }],
        icon: '/icons/characters/tex.charui_ahsokatanogray.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Ahsoka Tano (CAT)', gameId: 'GLAHSOKATANO',
        others: 'Cere, Padawan Sabine, Fulcrum, CAT',
        notes: 'auto, target purge trooper in wave 1',
        videos: [{ url: 'https://youtu.be/jTJg8brbeS4' }],
        icon: '/icons/characters/tex.charui_ahsokatanogray.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.TARGET_START],
        targeted: true
    },
    {
        lead: 'The Mandalorian and Grogu',
        gameId:'GLMANDOGROGU',
        others: 'Grogu & Anzellians, Ahsoka Tano (Fulcrum), Cere Junda, Cal Kestis (BabyCal)',
        notes: 'Full Auto; also attempted it on an ALT with CAT instead of BabyCal. She died instantly, but still won handily, and likely could hae auto\'d.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'mwdeav',
    }
]

export const zeffoCombat: dataType[] = [
    {
        lead: 'Boss Nass', gameId: 'BOSSNASS',
        others: 'other gungans (tarpals omi)',
        notes: 'auto, target humanoids first',
        videos: [{ url: 'https://youtu.be/zR1ZBzkfELU' }],
        icon: '/icons/characters/tex.charui_bossnass.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.TARGET_START],
        targeted: true,
        omi: true,
    },
    {
        lead: 'Finn', gameId: 'FINN',
        leadFull: 'Finn (Omi)',
        others: 'Res Hero Finn, Res Hero Poe, Rose, Zorii',
        notes: 'Auto: Move target off enemy leader til last. Needs Finn Omi',
        videos: [],
        icon: '/icons/characters/tex.charui_finn.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.TARGET_START],
        omi: true,
        creator: 'anonymous',
    },
    {
        lead: 'Ahsoka Tano', gameId: 'GLAHSOKATANO',
        others: 'other spectre',
        notes: 'auto, takes forever, can save Ezra for another mission. Need to take out others before big bot in wave 1',
        videos: [{ url: 'https://youtu.be/TTKvDyv3L1s' }],
        icon: '/icons/characters/tex.charui_ahsokatanogray.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.TARGET_START]
    },
    {
        lead: 'JKL (JML)', gameId: 'JEDIKNIGHTLUKE, GRANDMASTERLUKE',
        leadFull: 'Jedi Knight Luke with Jedi Master Luke',
        others: 'GMY, JKA, Shaak ti',
        notes: 'zero speed on JKL. full auto but target humanoids, then side bots round 1. round 2 full auto',
        videos: [{ url: 'https://youtu.be/g42DEv89flA' }],
        icon: '/icons/characters/tex.charui_luke_jediknight.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.TARGET_START]
    },
    {
        lead: 'Omega', gameId: 'OMEGAS3',
        others: 'Bad Batch Mercenaries',
        notes: 'auto but dont mark the big bot in wave 1',
        videos: [{ url: 'https://youtu.be/6kIPMiz3jKE' }],
        icon: '/icons/characters/tex.charui_omegas3.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.TARGET_START],
        omi: true,
    },
    {
        lead: 'Leia', gameId: 'GLLEIA',
        others: 'R2, Drogan, Han, Chewie',
        notes: 'cant auto, try to spread stuns around',
        videos: [{ url: 'https://youtu.be/kDauBN0BZ0Y' }],
        icon: '/icons/characters/tex.charui_leiaendor.png',
        difficulty: difficulty.NO_AUTO,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.MANUAL]
    },
    {
        lead: 'JMMW', gameId: 'JEDIMASTERMACEWINDU, DEPABILLABA',
        leadFull: 'Jedi Master Master Windu',
        others: 'Jocasta Nu, Kelleran Beq, Depa Billaba (omicron), Temple Guard',
        notes: 'auto, deselect reticule to speed things up',
        videos: [{ url: 'https://youtu.be/to1sL6BiHc8' }],
        icon: '/icons/characters/tex.charui_macewindu.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'JML', gameId: 'JEDIMASTERKENOBI',
        leadFull: 'Jedi Master Luke Skywalker',
        others: 'POW, MQG, GK, Mace',
        notes: 'Dam immunity on GK, go after droids first, second wave save Mace 1Special for guardian with tenacity down. Easy on manual, hit or miss on auto.',
        videos: [{ url: 'https://youtu.be/mgIBj0I-ZRM' }],
        icon: '/icons/characters/tex.charui_globiwan.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.TARGET_START],
        targeted: true,
        creator: 'Narorbisath',
    },
    {
        lead: 'oFinn', gameId: 'FINN',
        others: 'RH Finn, RH Poe, Zorii, Rose',
        notes: 'Auto',
        videos: [],
        icon: '/icons/characters/tex.charui_finn.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    }
    ,
    {
        lead: 'Boss Nass (no omi)', gameId: 'BOSSNASS',
        others: 'Gungans',
        notes: 'Omi not required, inconsistent, keep Phalanx taunting at all times',
        videos: [],
        icon: '/icons/characters/tex.charui_bossnass.png',
        difficulty: difficulty.EASY,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous',
    },
    {
        lead: 'Rey', gameId: 'GLREY',
        others: 'Ben Solo, Ezra Bridger (Exile) +2',
        notes: 'I used Satele and JKL. Ezra nerf does not affect this',
        videos: [],
        icon: '/icons/characters/tex.charui_rey_tros.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
        lead: 'JKCK (omi only on Lead)', gameId: 'JEDIKNIGHTCAL',
        others: 'Kyle (omi), Han Solo, C3PO, Chewbacca',
        notes: 'Full auto without platoons.',
        icon: '/icons/characters/tex.charui_calkestis.png',
        videos: [],
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'BailWritte'
    },
    {
        lead: 'Ashoka', gameId: 'GLAHSOKATANO',
        others: 'Fulcrum, PWS, Cere, Cal',
        notes: 'R10 Tano can beat 2/2 full auto. Rest was R7, maybe a 15% chance to lose?',
        videos: [],
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'DynoTrooper'
    },
    {
        lead: 'JKCK (no omis)', gameId: 'JEDIKNIGHTCAL',
        others: 'JML, GAS, Ezra Exile, Shaak Ti',
        notes: 'Focus Purge Trooper in Phase 1 and keep stunned and ability blocked. I played this manually today, but I\'m going to try to auto using this team next ROTE. JKL is in other recommendations, but I\'m usually assigning him to platoons, so I\'d like to share that this comp worked',
        videos: [],
        icon: '/icons/characters/tex.charui_calkestis.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
        creator: 'Brink'
    },
    {
    lead: 'Satele Shan',
    gameId: 'SATELESHAN',
    others: 'OR Jedi / 5ort',
    notes: 'Keep the droids\' cooldowns permanently increased, direct all assists to JKR and spam mark on them, and make sure to keep Satele taunting. Very easy on manual, but don\'t think it\'s autoable and likely requires good survivability modding on JKR and high relics',
    videos: [],
    difficulty: difficulty.EASY,
    creator: 'Anonymous',
    },
    {
        lead: 'JMK',
        others: 'Padme, Ahsoka (Snips), GK, GAS',
        notes: '1 wave - Damage Immunity on GK, auto, select human first. 2 wave - auto, target one droid first',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'JEDIMASTERKENOBI',
        creator: 'anonymous',
    }
]