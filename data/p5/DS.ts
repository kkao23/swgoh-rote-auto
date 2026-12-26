import { type data as dataType } from "~/models/data";
import { difficulty, successRate, interactionType } from "~/models/data";

export const dsBottomRightP5: dataType[] = [
    {
        lead: 'Tarkin', gameId: 'GRANDMOFFTARKIN, APPO, SCORCH, DISGUISEDCLONETROOPER',
        leadFull: 'Grand Moff Tarkin',
        others: 'Appo (omicron), CX, Disguised Clone Trooper, Scorch',
        notes: '1/2 on auto',
        videos: [{ url: 'https://youtu.be/Ul8xHc4x-eY', }],
        icon: '/icons/characters/tex.charui_tarkinadmiral.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'Pirate King Hondo', gameId: 'GLHONDO',
        leadFull: 'Pirate King Hondo Onaka',
        others: 'SM-33, Vane, Hondo +1',
        notes: '1/2 on auto',
        videos: [{ url: 'https://youtu.be/yALIZ_CCXhc' }],
        icon: '/icons/characters/tex.charui_glhondo.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO],
    },
    {
        lead: 'Pirate King Hondo', gameId: 'GLHONDO',
        leadFull: 'Pirate King Hondo Onaka',
        others: 'SM-33, Vane, Hondo +1',
        notes: '2/2 on manual, don\'t use event special',
        videos: [{ url: 'https://youtu.be/GXdv-5I_JNY' }],
        icon: '/icons/characters/tex.charui_glhondo.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.MANUAL],
    },
    {
        lead: 'LV', gameId: 'LORDVADER',
        leadFull: 'Lord Vader',
        others: 'Appo (omicron), DCT, CX-2, Scorch',
        notes: 'auto, was a bit dicey',
        videos: [{ url: 'https://youtu.be/5fLK_r54mX8' }],
        icon: '/icons/characters/tex.charui_lordvader.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
        omi: true,
    },
    {
        lead: 'SLKR', gameId: 'SUPREMELEADERKYLOREN',
        others: 'use FO if you can but I had DS Rey, KRU, Darth Revan, Malgus. Tank probably required',
        notes: 'Manual unfortunately required',
        videos: [{ url: 'https://youtu.be/GfHfeBibbVs' }],
        icon: '/icons/characters/tex.charui_kyloren_tros.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.MANUAL]
    },

    {
        lead: 'Dark Trooper Moff Gideon', gameId: 'MOFFGIDEONS3',
        others: 'Night Trooper, Death Trooper (Peridia), Captain Enoch (Omi), Scout Trooper',
        notes: 'Manual suggested for wave 1; Auto Wave 2',
        videos: [],
        icon: '/icons/characters/tex.charui_moffgideons3.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
        lead: "PK Hondo (Vane Omi)",
        others: "oVane, SM, Brutus, ogHondo",
        notes: "Auto",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "GLHONDO, VANE",
        omi: true,
        creator: "anonymous"
    },
    {
        lead: 'Darth Jar Jar',
        others: 'Ronin, SODA, Malak, SEE',
        notes: 'DJJ R10, SODA-Ronin-Malak R9, SEE R8. easy full auto - I deselected the reticule but you can leave it on',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Rezzy',
        gameId: 'DARTHJARJAR'
    },
    {
        lead: 'Captain Enoch (Omicron)',
        gameId: 'CAPTAINENOCH',
        others: 'Night trooper, scout trooper, death trooper, Death trooper (Peridea)',
        notes: 'All characters were relic 9, I did not Auto. Phase 1 was easy, phase 2 go slow and take your time.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'anonymous',
        omi: true
    },
    {
        lead: 'Embo & Keibu (omi)',
        others: 'B1, Fennec, Aura, Jango',
        notes: 'Easy Autoplay, Platoons are beneficial.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Justpure CR',
        omi: true
    }
]

export const dsTopMidP5: dataType[] = [
    {
        lead: 'Tarkin', gameId: 'GRANDMOFFTARKIN, APPO, SCORCH, DISGUISEDCLONETROOPER',
        leadFull: 'Grand Moff Tarkin',
        others: 'Appo (omicron), CX, Disguised Clone Trooper, Scorch',
        notes: 'auto, may want to target Sabine wave 2',
        videos: [{ url: 'https://youtu.be/w23Nh5aFKJs', }],
        icon: '/icons/characters/tex.charui_tarkinadmiral.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.PAUSE_WAVE2],
        targeted: true,
        omi: true
    },
    {
        lead: 'Pirate King Hondo', gameId: 'GLHONDO',
        leadFull: 'Pirate King Hondo Onaka',
        others: 'SM-33, Vane, Hondo +1',
        notes: 'auto, but take out fulcrum and zeb in wave 2 once they\'re down to 1 HP',
        videos: [{ url: 'https://youtu.be/LbL5zyS8uno' }],
        icon: '/icons/characters/tex.charui_glhondo.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.PAUSE_WAVE2],
    },
    {
        lead: 'SEE', gameId: 'SITHPALPATINE',
        leadFull: 'Sith Eternal Emperor',
        others: 'Malak, The Stranger, Darth Revan, Bane',
        notes: 'easy 1/2, 2/2 not totally consistent',
        videos: [{ url: 'https://youtu.be/j_cKE4G_PZ0' }],
        icon: '/icons/characters/tex.charui_espalpatine_pre.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
    },
    {
        lead: 'LV', gameId: 'LORDVADER',
        leadFull: 'Lord Vader',
        others: 'Appo (omicron), DCT, CX-2, Scorch',
        notes: 'Easy full auto',
        videos: [{ url: 'https://youtu.be/vc-tz5t4ync' }],
        icon: '/icons/characters/tex.charui_lordvader.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true,
    },
    {
        lead: 'SLKR', gameId: 'SUPREMELEADERKYLOREN',
        others: 'use FO if you can but I had Malgus, Stranger, Darth Revan, Bane',
        notes: 'Had to play Wave 1 manually, poke then auto wave 2',
        videos: [{ url: 'https://youtu.be/zfqcSPadob0' }],
        icon: '/icons/characters/tex.charui_kyloren_tros.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.MANUAL]
    },

    {
        lead: 'Great Mothers', gameId: 'GREATMOTHERS',
        others: 'Morgan, Spirit, NT, DTP',
        notes: 'Auto',
        videos: [],
        icon: '/icons/characters/tex.charui_greatmothers.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
        lead: 'Zuckuss',
        others: '4Lom, AVDD, Bossk, +1 BH',
        notes: 'At the start of each wave, put AVDDs "Disciple," from her middle ability on 4Lom, then auto',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'ZUCKUSS, ASAJJDARKDISCIPLE, 4LOM, BOSSK',
        creator: 'anonymous'
    },
    {
        lead: 'LV Clones',
        others: 'DS Clones (omi NOT required)',
        notes: 'AOEs made clearing quick and easy. Try to save single target specials for P2 to focus down Sabine asap then auto. Quick 2/2.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'anonymous',
        gameId: 'LORDVADER',
    },
    {
        lead: 'Embo & Keibu (omi)',
        others: 'B1, Fennec, Aura, Jango',
        notes: 'Easy Autoplay, Platoons are beneficial.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Justpure CR',
        omi: true
    }
]

export const dsLeftP5: dataType[] = [
    {
        lead: 'Pirate King Hondo', gameId: 'GLHONDO',
        leadFull: 'Pirate King Hondo Onaka',
        others: 'SM-33, Vane, Hondo +1',
        notes: 'auto, but take out fulcrum and zeb in wave 2 once they\'re down to 1 HP',
        videos: [{ url: 'https://youtu.be/LbL5zyS8uno' }],
        icon: '/icons/characters/tex.charui_glhondo.png',
        difficulty: difficulty.CAUTION,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.PAUSE_WAVE2],
    },
    {
        lead: 'Tarkin', gameId: 'GRANDMOFFTARKIN, APPO, SCORCH, DISGUISEDCLONETROOPER',
        leadFull: 'Grand Moff Tarkin',
        others: 'Appo, CX, Disguised Clone Trooper, Scorch',
        notes: '1/2 on auto',
        videos: [{ url: 'https://youtu.be/DgJ-xZk7ttA', }],
        icon: '/icons/characters/tex.charui_tarkinadmiral.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'LV', gameId: 'LORDVADER',
        leadFull: 'Lord Vader',
        others: 'Appo (omicron), DCT, CX-2, Scorch',
        notes: 'Easy full auto',
        videos: [{ url: 'https://youtu.be/14wxk2eV9j0' }],
        icon: '/icons/characters/tex.charui_lordvader.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true,
    },
    {
        lead: 'SEE', gameId: 'SITHPALPATINE',
        leadFull: 'Sith Eternal Emperor',
        others: 'Malak/Malgus, The Stranger, Darth Revan, Bane',
        notes: 'easy 1/2, 2/2 not totally consistent',
        videos: [{ url: 'https://youtu.be/F9aYFWdjCLo' }],
        icon: '/icons/characters/tex.charui_espalpatine_pre.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
    },
    {
        lead: 'SLKR', gameId: 'SUPREMELEADERKYLOREN',
        others: 'FO if you can, but I had DS Rey, KRU, Death Trooper, Night Trooper. Tank probably required',
        notes: 'Manual unfortunately required',
        videos: [{ url: 'https://youtu.be/mDwMZIjN7sk' }],
        icon: '/icons/characters/tex.charui_kyloren_tros.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.MANUAL]
    },
    {
        lead: "Aphra",
        others: "BT-1, 0-0-0, IG-90, another droid",
        notes: "2/2 Manual",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "DOCTORAPHRA",
        creator: "Anonymous"
    },
    {
        lead: 'Darth Jar Jar',
        others: 'Yoda (DSV), Ronin, Traya, Savage',
        notes: 'Auto',
        videos: [
            { url: 'https://youtu.be/k-E9W7VUzys' },
        ],
        difficulty: difficulty.EASY,
        creator: 'Mar Trepodi',
    },
    {
        lead: 'General Veers',
        gameId: 'VEERS',
        others: 'Grand Moff Gideon, Admiral Piett, Dark Trooper, Colonel Starck',
        notes: 'You always get the first turn, and just normal attacking to let the mass assists do their thing',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Artha Dragon',
    },
    {
        lead: 'Embo & Keibu (omi)',
        others: 'B1, Fennec, Aura, Jango',
        notes: 'Easy Autoplay, Platoons are beneficial.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Justpure CR',
        omi: true,
        gameId: 'emboandkeibu'
    }
]

export const dsInqsP5: dataType[] = [
    {
        lead: 'Fifth Brother', gameId: 'FIFTHBROTHER, EIGHTHBROTHER, SEVENTHSISTER',
        leadFull: 'Fifth Brother',
        others: '8th and 7th are mandatory, Third and GI or omi Marrok are the best others',
        notes: 'auto with Marrok omi, not sure without',
        videos: [{ url: 'https://youtu.be/vZ5koSc2xhU?si=hSQ2hrjGGRShDwzM', creator: 'General Skaar'}],
        icon: '/icons/characters/tex.charui_fifthbrother.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
]