import { type data as dataType } from "~/models/data";
import { difficulty, successRate, interactionType } from "~/models/data";

export const lsShipsP4: dataType[] = [
    {
        lead: 'Profundity', gameId: 'CAPITALPROFUNDITY',
        others: 'MF, Outrider, Y Wing, Wedge, Biggs, Phantom, Ghost',
        notes: 'auto, Dont use Ghost if required in Mixed',
        videos: [{ url: 'https://youtu.be/-AZjA6D9sK4' }],
        icon: '/icons/ships/tex.charui_profundity.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Negotiator', gameId: 'CAPITALNEGOTIATOR',
        others: 'JKA, Y Wing, Marauder, Plo, Ahsoka, Fives, Rex',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/D30RG8s3HDQ' }],
        icon: '/icons/ships/tex.charui_negotiator.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Raddus', gameId: 'CAPITALRADDUS',
        others: 'Rey MF, Poe XWing, Res Bomber, Comeuppance, Res X Wing',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/drEhB7NLcZU' }],
        icon: '/icons/ships/tex.charui_raddus.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Home One (MF)', gameId: 'CAPITALMONCALAMARICRUISER, MILLENNIUMFALCON',
        others: 'MF, Y Wing, Ravens Claw, Outrider, Phantom, Ghost, Cassian',
        notes: 'auto, Dont use Ghost if required in Mixed',
        videos: [{ url: 'https://youtu.be/67erqo3zyvA' }],
        icon: '/icons/ships/tex.charui_moncalamarilibertycruiser.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Home One (B wing)', gameId: 'CAPITALMONCALAMARICRUISER, BWINGREBEL',
        others: 'Biggs, Bistan and Ravens Claw starting, B wing, Cassian and Wedge in reinforcements',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/0PAH1s4Umfs' }],
        icon: '/icons/ships/tex.charui_moncalamarilibertycruiser.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO]
    },
]

export const lsGenericP4: dataType[] = [
    {
        lead: 'Leia', gameId: 'GLLEIA',
        others: 'Han, Cassian, Raddus, R2-D2',
        notes: 'auto, Drogan if you have him',
        videos: [{ url: 'https://youtu.be/C6F4fIWlP-I' }],
        icon: '/icons/characters/tex.charui_leiaendor.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'QA', gameId: 'QUEENAMIDALA',
        leadFull: 'Queen Amidala',
        others: 'POW, MQG, Yoda, Padme',
        notes: 'auto, other two can be any GR',
        videos: [{ url: 'https://youtu.be/6YzDrnBGFvw' }],
        icon: '/icons/characters/tex.charui_queenamidala.png',
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JMK', gameId: 'JEDIMASTERKENOBI',
        leadFull: 'Jedi Master Kenobi',
        others: 'Padme, Snips, GK, CAT',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/qPc-UJDjAt0' }],
        icon: '/icons/characters/tex.charui_globiwan.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Boss Nass', gameId: 'BOSSNASS',
        others: 'Gungans',
        notes: 'Tarpals omi, auto',
        videos: [{ url: 'https://youtu.be/xCacWaNrwto' }],
        icon: '/icons/characters/tex.charui_bossnass.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'Ahsoka Tano', gameId: 'GLAHSOKATANO',
        others: 'Any',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/nNTovvlMApI' }],
        icon: '/icons/characters/tex.charui_ahsokatanogray.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Omega', gameId: 'OMEGAS3',
        others: 'other Bad Batch Mercenaries',
        notes: 'easy auto with omi',
        videos: [{ url: 'https://youtu.be/kjYZ24h5fok' }],
        icon: '/icons/characters/tex.charui_omegas3.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true,
    },
    {
        lead: 'GAS with QA', gameId: 'GENERALSKYWALKER, QUEENAMIDALA',
        leadFull: 'General Anakin Skywalker with Queen Amidala',
        others: 'POW, MQG, Snips',
        notes: 'auto, faster than QA herself',
        videos: [{ url: 'https://youtu.be/B6E6XdAYfNQ' }],
        icon: '/icons/characters/tex.charui_generalanakin.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Kelleran Beq', gameId: 'KELLERANBEQ, DEPABILLABA',
        leadFull: 'Kelleran Beq',
        others: 'Jocasta Nu, Shaak Ti, Depa Billaba (omicron), Temple Guard',
        notes: 'auto, dont need platoons, very fast',
        videos: [{ url: 'https://youtu.be/wRYwjDu3F5Y' }],
        icon: '/icons/characters/tex.charui_kelleranbeq.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    }
    ,
    {
        lead: 'Jedi Master Mace Windu', gameId: 'JEDIMASTERMACEWINDU, DEPABILLABA',
        leadFull: 'Jedi Master Mace Windu',
        others: 'Jocasta Nu, Shaak Ti, Depa Billaba (omicron), Temple Guard',
        notes: 'auto, dont need platoons, very fast',
        videos: [{ url: 'https://youtu.be/wRYwjDu3F5Y' }],
        icon: '/icons/characters/tex.charui_jedimastermacewindu.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    }
    ,
    {
        lead: 'General Syndulla', gameId: 'GENERALSYNDULLA',
        others: 'Ezra (Exile), Huyang, Padawan Sabine Wren, Cassian Andor (But probably any toon will do)',
        notes: 'Full auto. For safety measure you can target leader first in second phase.',
        videos: [],
        icon: '/icons/characters/tex.charui_generalsyndulla.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.TARGET_START],
        creator: 'LQ'
    },
    {
        lead: 'Finn', gameId: 'FINN',
        others: 'RH Finn, RH Poe, Zorii, Rose',
        notes: 'Auto',
        videos: [],
        icon: '/icons/characters/tex.charui_finn.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'Rey (BAM)', gameId: 'GLREY',
        others: 'BAM, Yoda, Han Solo, GK',
        notes: 'No Auto,Kills with Rey and BAM(20 Whistling Birds)',
        videos: [],
        icon: '/icons/characters/tex.charui_rey_tros.png',
        difficulty: difficulty.NO_AUTO,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.MANUAL],
        creator: 'Found'
    }
    ,
    {
        lead: 'Padme Amidala', gameId: 'PADMEAMIDALA',
        others: 'CAT, Snips, R2, ARC-Trooper',
        notes: 'Good leftover team for smaller rosters. Other comps seem to work too (Pad Obi, MQG, GK, R2)',
        icon: '/icons/characters/tex.charui_padme_geonosis.png',
        videos: [],
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
        lead: 'Rey (501st)',
        gameId: 'GLREY',
        others: '501. ( Fives, Echo, Rex, Arc Soldier )',
        notes: 'Full Autoplay, no Platoons needed',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'Justpure CR',
    },
    {
        lead: "Cobb Vanth",
        others: "CUP, Lobot, Jawa Scavenger, Chief Nebit",
        notes: "Full auto",
        videos: [],
        difficulty: difficulty.EASY,
        gameId: "COBBVANTH, LOBOT, JAWASCAVENGER, CHIEFNEBIT, CORUSCANTUNDERWORLDPOLICE",
        creator: "Anonymous"
    },
    {
        lead: 'The Mandalorian & Grogu',
        gameId: 'GLMANDO',
        others: 'R5D4, Grogu & Anzellans, Mara Jade Skywalker, Zeb Orrelios (New Republic Pilot)',
        notes: 'I used high relic characters R9/R10 didn’t Auto but prob Could have. Battle was Super easy. Used system recommends Mods, nothing special. 100% Win at R9/10 tier. Can not guarantee results at lower Relics.',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'anonymous',
    },
    {
        lead: 'BAM',
        gameId: 'THEMANDALORIANBESKARARMOR',
        others: 'IG-11, IG-12, Paz, OG Mando',
        notes: 'Full Auto at Mando Req relics',
        videos: [],
        difficulty: difficulty.EASY,
        creator: 'anonymous',
    }
]

export const jediLSP4: dataType[] = [
    // {
    //     lead: 'JMK (Ezra)', gameId: 'JEDIMASTERKENOBI',
    //     leadFull: 'Jedi Master Kenobi with Ezra Exile',
    //     others: 'GAS, Ahsoka, Ezra Exile, GK',
    //     notes: 'auto',
    //     videos: [{ url: 'https://youtu.be/nVtmzJh4xlk0' }],
    //     icon: '/icons/characters/tex.charui_globiwan.png',
    //     difficulty: difficulty.VERY_EASY,
    //     successRate: successRate.CONSISTENT,
    //     interactionType: [interactionType.AUTO]
    // },
    // {
    //     lead: 'JML (Ezra)', gameId: 'GRANDMASTERLUKE',
    //     leadFull: 'Jedi Master Luke with Ezra Exile',
    //     others: 'Ezra Exile, GAS, GMY, Plo',
    //     notes: 'auto, replace Plo if possible',
    //     videos: [{ url: 'https://youtu.be/OcVbpC8FHmE' }],
    //     icon: '/icons/characters/tex.charui_luke_jml.png',
    //     difficulty: difficulty.VERY_EASY,
    //     successRate: successRate.CONSISTENT,
    //     interactionType: [interactionType.AUTO]
    // },
    {
        lead: 'JMK (no bros)', gameId: 'JEDIMASTERKENOBI',
        leadFull: 'Jedi Master Kenobi without POW/MQJ',
        others: 'GAS, Ahsoka, GK, Plo',
        notes: 'auto, only 1/2',
        videos: [{ url: 'https://youtu.be/nzJ8oUrygqc' }],
        icon: '/icons/characters/tex.charui_globiwan.png',
        difficulty: difficulty.HARD,
        successRate: successRate.FIFTY_FIFTY,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JML (bros)', gameId: 'GRANDMASTERLUKE, PADAWANOBIWAN, MASTERQUIGON',
        leadFull: 'Jedi Master Luke with POW/MQJ',
        others: 'GAS, GMY, POW, MQG',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/5tJavs7rly4' }],
        icon: '/icons/characters/tex.charui_luke_jml.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JMK (bros)', gameId: 'JEDIMASTERKENOBI, PADAWANOBIWAN, MASTERQUIGON',
        leadFull: 'Jedi Master Kenobi with Padawan Obi Wan and Master Qui Gon',
        others: 'GAS, GK, POW, MQG',
        notes: 'auto',
        videos: [{ url: 'https://youtu.be/9ZKHdxBljyc' }],
        icon: '/icons/characters/tex.charui_globiwan.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JML (KK Omi)', gameId: 'GRANDMASTERLUKE, KYLEKATARN',
        leadFull: 'Jedi Master Luke with Kyle Katarn Omi',
        others: 'Kyle Katarn (omi), GAS, GMY, GK',
        notes: 'auto, GMY and GK are likely replaceable',
        videos: [{ url: 'https://www.youtube.com/watch?v=7N2-JbEer7k', creator: 'avengerObs' }],
        icon: '/icons/characters/tex.charui_luke_jml.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'Kelleran Beq', gameId: 'KELLERANBEQ, DEPABILLABA',
        leadFull: 'Kelleran Beq',
        others: 'Jocasta Nu, Shaak Ti, Aayla, Temple Guard',
        notes: 'auto, all platoons required, Temple Guard required, 100% consistent with Mace lead',
        videos: [{ url: 'https://youtu.be/A5hzdGVrBlY' }],
        icon: '/icons/characters/tex.charui_kelleranbeq.png',
        difficulty: difficulty.EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO]
    },
    {
        lead: 'JMMW', gameId: 'JEDIMASTERMACEWINDU, DEPABILLABA',
        leadFull: 'Jedi Master Mace Windu',
        others: 'Jocasta Nu, Shaak Ti, Depa Billaba (omicron), Temple Guard',
        notes: 'auto, dont need platoons, very fast',
        videos: [{ url: 'https://youtu.be/vH6YIiUsXQ4' }],
        icon: '/icons/characters/tex.charui_jedimastermacewindu.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        omi: true
    },
    {
        lead: 'GAS', gameId: 'GENERALSKYWALKER',
        leadFull: 'General Anakin Skywalker',
        others: 'Snips, GMY, Shaak Ti, Kelleran Beq',
        notes: 'Auto - only have to defeat enemy toons once each because of GAS revive prevention. Can look a bit dicey at the beginning. KB and GMY recommended for foresight, or use POW and MQG',
        videos: [{ url: 'https://youtu.be/BYE49yblTTs'}],
        icon: '/icons/characters/tex.charui_generalanakin.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.NINETY_PERCENT,
        interactionType: [interactionType.AUTO],
    },
    {
        lead: 'Satele Shan', gameId: 'SATELESHAN',
        leadFull: 'Satele Shan',
        others: 'Jedi Knight Revan, Bastila Shan, Jolee Bindo, +1',
        notes: 'Easy auto',
        videos: [{ url: 'https://youtu.be/GZKn8ffULSw' }],
        icon: '/icons/characters/tex.charui_sateleshan.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
    }
    ,
    {
        lead: 'Jedi Master Mace Windu', gameId: 'JEDIMASTERMACEWINDU, DEPABILLABA',
        others: 'Depa (Omni), Temple Guardian, Plo Koon, any 5th',
        notes: 'Easy Auto',
        videos: [],
        icon: '/icons/characters/tex.charui_jedimastermacewindu.png',
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'Nathan Crawford'
    },
    {
        lead: 'JML (GAS)', gameId: 'GRANDMASTERLUKE',
        others: 'Satele, GAS +2, JKL ideally',
        notes: 'R10 JML and Satele help a lot here',
        icon: '/icons/characters/tex.charui_luke_jml.png',
        videos: [],
        difficulty: difficulty.EASY,
        successRate: successRate.CONSISTENT,
        interactionType: [interactionType.AUTO],
        creator: 'anonymous'
    },
    {
    lead: 'Jedi Knight Luke Skywalker',
    gameId: 'JEDIKNIGHTLUKE, GRANDMASTERLUKE',
    others: 'Jedi Master Luke Skywalker, 3 other jedi',
    notes: 'Mostly auto, be careful',
    videos: [],
    difficulty: difficulty.EASY,
    creator: 'Andriu',
    },
    {
    lead: "JMK (JKL)",
    others: "JKL, GK, Snips, GMY",
    notes: "Full auto worked like a charm.",
    videos: [],
    difficulty: difficulty.EASY,
    gameId: "JEDIMASTERKENOBI, JEDIKNIGHTLUKE",
    creator: "anonymous"
    },
    {
        lead: "General Kenobi",
        gameId: "GENERALKENOBI, PADAWANOBIWAN, MASTERQUIGON",
        others: "GMY, POW, MQG, Snips",
        notes: "Auto, may be inconsistent, need high relics",
        videos: [],
        difficulty: difficulty.EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
        creator: "Kino Apparition"
    },
    {
    lead: "JMK (JKCK)",
    others: "JKCK, GAS, GK, GMY",
    notes: "Full auto",
    videos: [],
    difficulty: difficulty.EASY,
    gameId: "JEDIMASTERKENOBI, JEDIKNIGHTCAL",
    creator: "Anonymous"
    },
    {
        lead: 'Jedi Knight Cal Kestis',
        others: 'GAS, JKLS, GMY, SNIPS',
        notes: 'Auto',
        videos: [],
        difficulty: difficulty.EASY,
        gameId: 'JEDIKNIGHTCAL',
        creator: 'anonymous',
    }
]

export const phoenixLSP4: dataType[] = [
    {
        lead: 'Hera Syndulla', gameId: 'HERASYNDULLAS3, CAPTAINREX, CHOPPERS3',
        leadFull: 'Phoenix',
        others: 'Have seen different combos. Chopper and Rex most likely mandatory',
        notes: 'Possibly autoable? not sure if that\'s consistent',
        videos: [{ url: 'https://youtu.be/5SD-09kDFPE?si=MDnbIjZMaJ0CxqhP', creator: 'pariah'}],
        icon: '/icons/characters/tex.charui_hera_s3.png',
        difficulty: difficulty.VERY_EASY,
        successRate: successRate.USUALLY,
        interactionType: [interactionType.AUTO],
    }
]