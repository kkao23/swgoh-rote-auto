import { type data as dataType } from "~/models/data";
import { difficulty, successRate, interactionType } from "~/models/data";

export const dsGenericP3: dataType[] = [
    {
    lead: 'Baylan', gameId: 'BAYLANSKOLL',
        others: 'Marrok, Shin, Jango, Zam',
        notes: 'omi Marrok, auto, last two are flexible. can get unlucky if they focus Marrok wave 1 at the start',
        videos: [{ url: 'https://youtu.be/WcYP7j8ooos' }],
        icon: '/icons/characters/tex.charui_baylanskoll.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'Emp Palpatine', gameId: 'EMPERORPALPATINE',
        leadFull: 'Emperor Palpatine',
        others: 'Wat, SEE, Malak, Bane',
        notes: 'Doable without Wat but slower, weapon tech on SEE, auto',
        videos: [{ url: 'https://youtu.be/eXq1LcioaFE' }],
        icon: '/icons/characters/tex.charui_palpatineemperor.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.TARGET_START]
    },
    {
        lead: 'SLKR', gameId: 'SUPREMELEADERKYLOREN',
        others: 'DRey, KRU, Kylo Ren, Sith Trooper',
        notes: 'Poke once in each round, auto, inconsistent without DRey',
        videos: [{ url: 'https://youtu.be/grmLuLr-XG0' }],
        icon: '/icons/characters/tex.charui_kyloren_tros.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.TARGET_START, interactionType.PAUSE_WAVE2]
    },
    {
        lead: 'General Grievous', gameId: 'GRIEVOUS',
        others: 'Wat, Dooku, Nute, Jango',
        notes: '2/2 is hard on auto',
        videos: [{ url: 'https://youtu.be/uILyRLFQv-o' }],
        icon: '/icons/characters/tex.charui_grievous.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Darth Revan', gameId: 'DARTHREVAN, SITHPALPATINE',
        others: 'SEE, Malak, Bane, Malgus',
        notes: 'auto, use tanky sith',
        videos: [{ url: 'https://youtu.be/E3O_nxMHj8A' }],
        icon: '/icons/characters/tex.charui_sithrevan.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Reva', gameId: 'THIRDSISTER',
        others: 'GI, 7S, 5B, 8B',
        notes: 'Torture, auto, I personally have not gotten this team to work under 10 minutes',
        videos: [{ url: 'https://www.youtube.com/watch?v=7wqarjgb6x8', creator: 'kahzgul' }],
        icon: '/icons/characters/tex.charui_thirdsister.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Trench', gameId: 'TRENCH',
        others: 'Dooku, Wat, Jango, Nute',
        notes: 'auto, dicey',
        videos: [{ url: 'https://youtu.be/9MoHoNzgNYw' }],
        icon: '/icons/characters/tex.charui_admiraltrench.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
    },
    {
        lead: 'Lord Vader', gameId: 'LORDVADER',
        others: 'Any Empire',
        notes: 'I had LV Thrawn scout trooper Iden Tarkin but I imagine any empire is fine. I would avoid piett. full auto',
        videos: [{ url: 'https://youtu.be/FAunjeobuzM' }],
        icon: '/icons/characters/tex.charui_lordvader.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'DTMG', gameId: 'MOFFGIDEONS3',
        leadFull: 'Dark Trooper Moff Gideon',
        others: 'Scout Trooper, Captain Enoch (omi), Death Trooper, Moff Gideon',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/gL9xzj4K6qE' }],
        icon: '/icons/characters/tex.charui_moffgideons3.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true,
    },
    {
        lead: 'Tarkin', gameId: 'GRANDMOFFTARKIN, APPO, SCORCH, DISGUISEDCLONETROOPER',
        leadFull: 'Grand Moff Tarkin',
        others: 'Appo (omicron), CX, Disguised Clone Trooper',
        notes: 'Scorch makes this easier but Thrawn works in his place',
        videos: [{ url: 'https://youtu.be/SHb_ZfMj6Bk', }],
        icon: '/icons/characters/tex.charui_tarkinadmiral.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        omi: true
    },
    {
        lead: 'Pirate King Hondo', gameId: 'GLHONDO',
        leadFull: 'Pirate King Hondo Onaka',
        others: 'SM-33, Brutus, Vane, Silvo',
        notes: 'easy full auto',
        videos: [{ url: 'https://youtu.be/40THp58CUfI' }],
        icon: '/icons/characters/tex.charui_glhondo.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
    },
    {
        "lead": "Emp Palpatine (Inqs)", "gameId": "EMPERORPALPATINE, THIRDSISTER",
        "leadFull": "Emp Palpatine",
        "others": "GI, 7th, Reva, 5th",
        "notes": "Inqusitors w/ Reva (or i think that with fat 9sis could work too). I think 5th is importante (timing 1st special and his basic. Dont go after one char to finish at once, just hit everyone after one another to 0protection and then to half of health",
        "videos": [],
        "icon": "/icons/characters/tex.charui_palpatineemperor.png",
        "difficulty": difficulty.EASY,
        "successRate": successRate.USUALLY,
        "interactionType": [interactionType.AUTO],
        "creator": "anonymous"
    },
    {
        "lead": "Emperor Palpatine (DV DE)", "gameId": "EMPERORPALPATINE, VADERDUELSEND",
        "leadFull": "Emperor Palpatine",
        "others": "Mara Jade, Royal Guard, Tarkin, Darth Vader (Duels End)",
        "notes": "7* and full R7 team, have not tried it auto yet but DV(DE) dominates once you start TM snowballing. Focus Zombie until he can't revive, Mara+Palp+RG stun and TM snowball and DV(DE) AoE special will kill them with ease. Tarkin can probably be swapped with Piett or Thrawn, but his AoE and debuffs are helpful.",
        "videos": [],
        "icon": "/icons/characters/tex.charui_palpatineemperor.png",
        "difficulty": difficulty.EASY,
        "successRate": successRate.USUALLY,
        "interactionType": [interactionType.AUTO],
        "creator": "Nolthaz"
    },
    {
        "lead": "Reva", "gameId": "THIRDSISTER",
        "leadFull": "Reva",
        "others": "GI, 7th, 5th, Marrok (omi)",
        "notes": "Auto",
        "videos": [],
        icon: '/icons/characters/tex.charui_thirdsister.png',
        "difficulty": difficulty.EASY,
        "omi": true,
        "successRate": successRate.USUALLY,
        "interactionType": [interactionType.AUTO],
        "creator": "BailWritte"
    },
    {
    lead: 'Kylo Ren Unmasked',
    gameId: 'KYLORENUNMASKED, DARKREY, SUPREMELEADERKYLOREN',
    icon: '/icons/characters/tex.charui_kylo_unmasked.png',
    others: 'Slkr, drey, sith trooper +1',
    notes: 'auto',
    videos: [],
    difficulty: difficulty.EASY,
    creator: 'Anonymous',
    },
    {
        lead: 'Maul', gameId: 'MAULS7',
        others: 'Jango, ISC, Gar Saxon, Canderous',
        notes: 'only 1/2 on auto',
        videos: [{ url: 'https://youtu.be/o0qNvzhcMCE' }],
        icon: '/icons/characters/tex.charui_maul.png',
        difficulty: difficulty.HARD,
        successRate: successRate.UNRELIABLE,
        interactionType: [interactionType.AUTO],
    },
    {
        lead: 'Enoch',
        others: 'Night Trooper, DTP, Scout Trooper, Stormtooper',
        notes: 'Full auto',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'CAPTAINENOCH',
        creator: 'MagNasty',
    },
    {
        lead: 'Major Partagaz',
        others: 'full ISB',
        notes: 'auto',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'espo',
        gameId: 'MAJORPARTAGAZ',
    },
    {
        lead: 'General Grievous',
        others: 'SEE, Wat, Jango, Nute',
        notes: 'Health tech on SEE, weapon tech on GG, then auto. Battle can take several minutes. Manual re-application of techs when characters die can make this more efficient, but should work on auto at a decently high rate.',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'GRIEVOUS',
        creator: 'anonymous',
    },
    {
        lead: "Embo and Keibu",
        others: "B1 Mercenary Droid, Zam, Fennec, Jango",
        notes: "Jango anti revive is helpful. Fast but not sure if totally consistent",
        videos: [{url: 'https://youtu.be/vK5AFTfuPMg'}],
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.NINETY_PERCENT,
        gameId: "emboandkeibu",
    },
    {
        lead: 'Veers', gameId: 'VEERS',
        others: 'Dark Trooper, Piett, Starck, Range Trooper',
        notes: 'Scary, not consistent. I played on manual. Only recommended if you really like the team',
        videos: [{ url: 'https://youtu.be/pCblfSuisew' }],
        difficulty: difficulty.HARD,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.MANUAL],
    },
]

export const dsEmpireP3: dataType[] = [
    {
        lead: 'Lord Vader', gameId: 'LORDVADER',
        others: 'Any',
        notes: 'auto, Dont use Piett',
        videos: [{ url: 'https://youtu.be/Ap_rIhILZBM' }],
        icon: '/icons/characters/tex.charui_lordvader.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Grand Inquisitor', gameId: 'GRANDINQUISITOR',
        others: 'Reva, 5B, 8B, 7S',
        notes: 'auto, takes forever, can sometimes 1/2',
        videos: [{ url: 'https://youtu.be/_hwmbHfEj_M' }],
        icon: '/icons/characters/tex.charui_grandinquisitor.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Tarkin', gameId: 'GRANDMOFFTARKIN, APPO, SCORCH, DISGUISEDCLONETROOPER',
        leadFull: 'Grand Moff Tarkin',
        others: 'Appo (omicron), CX, Disguised Clone Trooper, +1',
        notes: 'I had Piett as 5th but Scorch is ideal',
        videos: [{ url: 'https://youtu.be/ydXVr7yHHyY', }],
        icon: '/icons/characters/tex.charui_tarkinadmiral.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        omi: true
    },
    {
        lead: 'Emp Palpatine (DVDE)', gameId: 'EMPERORPALPATINE, VADERDUELSEND',
        leadFull: 'Emperor Palpatine (DVDE)',
        others: 'Emperor Palpatine, Darth Vader, Darth Vader Duel\'s End, Admiral Piett and Ninth Sister',
        notes: 'If you have Mara and or Royal Guard R7 they should work here too',
        videos: [{ url: 'https://youtu.be/phNLE31Wsw8' }],
        icon: '/icons/characters/tex.charui_palpatineemperor.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Emp Palpatine (Inqs)', gameId: 'EMPERORPALPATINE, THIRDSISTER',
        others: 'GI, 7th, Reva, 5th',
        notes: 'Inqusitors w/ Reva (or i think that with fat 9sis could work too). I think 5th is importante (timing 1st special and his basic. Dont go after one char to finish at once, just hit everyone after one another to 0protection and then to half of health',
        videos: [],
        icon: '/icons/characters/tex.charui_palpatineemperor.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
        lead: "Reva (Manual)",
        others: "7 GQ 8 5",
        notes: "Kill zombie 3x.  Get all to yellow.  AOE ",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "THIRDSISTER",
        creator: "anonymous"
    },
    {
        lead: 'Palpatine',
        others: 'Tarkin, Scorch, Piett, Thrawn',
        notes: '(For those who have R7+ Tarkin & Scorch, but not the other clones yet.) I haven’t tried on auto. Focus zombie first, kill 3x. Scorch Entrenched (2nd special), then Piett Imperial Ambition (1st special) on Scorch. Wait with Tarkin’s specials until he has some stacks of triangles, then use his 2nd special, immediately followed by AOE (1st special). Thrawn’s 2nd special to help survive by recovering protection - mostly on Scorch if he needs it. Usually can finish at least 1 wave. My Tarkin & Scorch are R9, Piett is R8.',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'EMPERORPALPATINE',
        creator: 'DGrass639',
    },
    {
        lead: 'General Veers',
        gameId: 'VEERS',
        others: 'Piett, Moff Gideon, Range Trooper, any other imperial trooper except dark trooper',
        notes: 'These are from the relic 9 LSBs. TM Train is your friend. Leave someone to kill last second when an enemy is about to take their turn.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'LookScanShoot',
    }
]

export const drAphraP3: dataType[] = [
    {
        lead: 'Aphra (IG 90)', gameId: 'DOCTORAPHRA, IG90',
        others: 'BT1, GG, HK47, IG 90',
        notes: 'auto, Use 0-0-0 if you have him, IG 90 makes this super easy',
        videos: [{ url: 'https://youtu.be/GdcO0wE8zt8' }],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Aphra (Droids)', gameId: 'DOCTORAPHRA, BT1',
        others: 'BT1, GG, HK47, Darth Vader',
        notes: 'auto, Use 0-0-0 if you have him, can occasionally 1/2',
        videos: [{ url: 'https://youtu.be/_cLW8lg0kB4' }],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Aphra (Sith)', gameId: 'DOCTORAPHRA, DARTHMALAK',
        others: 'Darth Vader, Malak, Bane, Malgus',
        notes: 'if no droids, auto, can occasionally 1/2',
        videos: [{ url: 'https://youtu.be/IsnUq7nxcBU' }],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Aphra (IPD Omi)', gameId: 'DOCTORAPHRA, IMPERIALPROBEDROID',
        others: 'Darth Vader, BT1, IPD (omicron), 0-0-0',
        notes: 'auto, expensive',
        videos: [{ url: 'https://youtu.be/MTkMzJMayUA?si=FfDoECPNw7uALL_n', creator: 'anonymous' }],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'Aphra (SLKR)', gameId: 'DOCTORAPHRA, SUPREMELEADERKYLOREN',
        others: 'SLKR, KRU, ST, Dark Rey',
        notes: ' I manualed, but I\'m sure others could auto',
        videos: [],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true,
        creator: 'jkat70'
    }
    ,
    {
        lead: 'Aphra (Malak)', gameId: 'DOCTORAPHRA',
        others: 'BT-1, 0-0-0, DV, Malak',
        notes: 'Auto',
        videos: [],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'BailWritte'
    },
    {
        lead: 'Dr. Aphra (4LOM)', gameId: 'DOCTORAPHRA',
        others: 'GG, HK 47, IG 90, 4LOM',
        notes: 'Full Auto',
        videos: [],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'Gesho'
    },
    {
        lead: 'Dr Aphra (Marrok)', gameId: 'DOCTORAPHRA',
        others: 'Baylan, Shin, Marrok (omicron), and Quiggold (omicron)',
        notes: 'Quiggold (omicron) is not mandatory; this last unit can be swapped by Malak or another',
        videos: [],
        icon: '/icons/characters/tex.charui_doctoraphra.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'Artha Dragon',
        omi: true
    },
    {
        lead: "Aphra (SEE)",
        others: "SEE, Revan, Malak, Malgus",
        notes: "Full auto no targeting",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "DOCTORAPHRA, SITHPALPATINE",
        creator: "Anonymous"
    }
]

export const merrinP3: dataType[] = [
    {
        lead: 'Great Mothers', gameId: 'GREATMOTHERS, MERRIN',
        others: 'Morgan, Death Trooper, Night Trooper, Merrin',
        notes: 'auto but Bless Morgan, doom maul first in P2',
        videos: [{ url: 'https://youtu.be/ldzz1yHeeWY' }],
        icon: '/icons/characters/tex.charui_greatmothers.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.TARGET_START, interactionType.PAUSE_WAVE2],
    },
    {
        lead: 'Old Daka', gameId: 'DAKA, MERRIN',
        others: 'Asajj, Zombie, Mother Talzin, Merrin',
        notes: 'auto, R8+ Daka and great mods required',
        videos: [{ url: 'https://www.youtube.com/watch?v=EM3GCo_0XSQ', creator: 'kahzgul' }],
        icon: '/icons/characters/tex.charui_daka.png',
        difficulty: difficulty.EASY,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    }
]
