// Shared project data. Used by both index.html (carousel) and project.html (detail page).
// `title`   – shown large/bold on the project page
// `meta`    – small grey-ish lines under the title (place, year, collaborators…)
// `content` – what the side panel shows, in order, top to bottom. Each item is:
//             { text: 'a paragraph' }                        – a text paragraph
//             'img/x.jpg'                                    – an image
//             { src: 'img/x.jpg', caption: 'small caption' } – an image with a caption
//             Text at the very top sits next to the meta; the rest stacks below.
//             Links inside text: <a href="https://…">words</a> (the link button in project-editor.html).
// `hidden`  – true leaves the project out of the site (carousel pictures, panel,
//             related-work buttons) without deleting it.
// `body` and `images` are generated from `content` for pages that still read them.
//   Edit `content` (or use project-editor.html) — not these two.
window.PROJECT_PANELS = true;   // false: clicking a carousel picture opens no side panel (all panels off)

window.PROJECTS = {

  'dae-catalogue': {
    title: 'Design Academy Eindhoven Catalogue 2026',
    meta: ['Dutch Design Week 2026', 'In collaboration with Sonia Górecka', '2026'],
    content: [
      { text: 'As alumni of the Bachelor’s and Master’s programmes ourselves, we tried to capture a flavour of the weird totality of being a student. Each graduate creates their own story, assembling a small world of references and associations.\n\nThe design draws inspiration from the long tradition of turning stories into books and the centuries-old craft of bookmaking. We repeatedly returned to the book as an object and an artefact: passed from hand to hand, carried around, misplaced, found again.\n\nThe book features five ribbon bookmarks; brief 45-degree annotations in the corners of pages, referencing the habit of folding the corner of a page to mark something special; and a series of digitally designed ornaments that reference classical book ornaments.' },
      'img/dae-catalogue/dae_4_clean.jpg',
      'img/dae-catalogue/Instagram_post_Catalogie-07.jpg',
      'img/dae-catalogue/DSC05406light.jpg',
      'img/dae-catalogue/Instagram_post_Catalogie-08.jpg',
      'img/dae-catalogue/DSC05392light.jpg',
      'img/dae-catalogue/dae_7.jpg',
    ],
    // generated from content:
    body: 'As alumni of the Bachelor’s and Master’s programmes ourselves, we tried to capture a flavour of the weird totality of being a student. Each graduate creates their own story, assembling a small world of references and associations.\n\nThe design draws inspiration from the long tradition of turning stories into books and the centuries-old craft of bookmaking. We repeatedly returned to the book as an object and an artefact: passed from hand to hand, carried around, misplaced, found again.\n\nThe book features five ribbon bookmarks; brief 45-degree annotations in the corners of pages, referencing the habit of folding the corner of a page to mark something special; and a series of digitally designed ornaments that reference classical book ornaments.',
    images: [
      'img/dae-catalogue/dae_4_clean.jpg',
      'img/dae-catalogue/Instagram_post_Catalogie-07.jpg',
      'img/dae-catalogue/DSC05406light.jpg',
      'img/dae-catalogue/Instagram_post_Catalogie-08.jpg',
      'img/dae-catalogue/DSC05392light.jpg',
      'img/dae-catalogue/dae_7.jpg',
    ],
  },

  'viewing-conditions': {
    title: 'Viewing Conditions',
    meta: ['Nieuwe Instituut, Rotterdam', 'In collaboration with Sonia Górecka', '2026'],
    content: [
      { text: 'Quartz, Plagioclase, Orthoclase, Pyroxene, and Biotite. Granite is described as solid, resistant, and enduring, yet each crystal preserves a history of deformation through cooling, weathering, tectonic pressure, and time. The microscope does not return the stone, but artificially constructs one of its many possible images.' },
      { text: '"Viewing Conditions" is a video installation deconstructing the history of an erratic stone located in the north-western Italian Alps through one of its few surviving fragments. Once a natural landmark and spiritual site, the boulder was gradually dismantled over the last century for the extraction of its valuable pink granite. Today, only its name on maps, fragments from the cutting process, and traces within local memory remain.' },
      { text: 'Microscopic images examine the granite at a crystalline scale. The work reflects on the parallel between cutting stone for extraction and cutting it for observation, considering seeing and measuring as preconditions for different forms of value production. While one produces material value and the other scientific knowledge, both transform the stone through acts of division. Rather than recovering the lost landmark, "Viewing Conditions" proposes another image of it, treating the stone as an optical interface through which its hidden structures become visible.' },
      'img/viewing-conditions/viewingconditions_8.jpg',
      'img/viewing-conditions/viewingconditions_13.jpg',
      { src: 'img/viewing-conditions/viewingconditions_10.jpg', caption: 'Stills from "Viewing Conditions" video installation, (Matteo Bettini and Sonia Górecka, 2026).' },
      { text: '"Viewing Conditions" was developed during Nieuwe Instituut\'s -1 residency in spring 2026. It is part of "22.86 × 11.43 × 11.43", a larger initiative by the two practitioners investigating the relation between image production and earth extraction. You can read more about the project <a href="https://22x11x11.info">here</a>.' },
    ],
    related: ['22x11x11'],
    // generated from content:
    body: 'Quartz, Plagioclase, Orthoclase, Pyroxene, and Biotite. Granite is described as solid, resistant, and enduring, yet each crystal preserves a history of deformation through cooling, weathering, tectonic pressure, and time. The microscope does not return the stone, but artificially constructs one of its many possible images.\n\n"Viewing Conditions" is a video installation deconstructing the history of an erratic stone located in the north-western Italian Alps through one of its few surviving fragments. Once a natural landmark and spiritual site, the boulder was gradually dismantled over the last century for the extraction of its valuable pink granite. Today, only its name on maps, fragments from the cutting process, and traces within local memory remain.\n\nMicroscopic images examine the granite at a crystalline scale. The work reflects on the parallel between cutting stone for extraction and cutting it for observation, considering seeing and measuring as preconditions for different forms of value production. While one produces material value and the other scientific knowledge, both transform the stone through acts of division. Rather than recovering the lost landmark, "Viewing Conditions" proposes another image of it, treating the stone as an optical interface through which its hidden structures become visible.\n\n"Viewing Conditions" was developed during Nieuwe Instituut\'s -1 residency in spring 2026. It is part of "22.86 × 11.43 × 11.43", a larger initiative by the two practitioners investigating the relation between image production and earth extraction. You can read more about the project <a href="https://22x11x11.info">here</a>.',
    images: [
      'img/viewing-conditions/viewingconditions_8.jpg',
      'img/viewing-conditions/viewingconditions_13.jpg',
      { src: 'img/viewing-conditions/viewingconditions_10.jpg', caption: 'Stills from "Viewing Conditions" video installation, (Matteo Bettini and Sonia Górecka, 2026).' },
    ],
  },

  'shadow-circuits': {
    title: 'I was sure I would find it here',
    meta: ['Shadow Circuits, MaMA Rotterdam', '2026'],
    content: [
      { text: 'I was sure I would find it here, or at least there.\nInstead, it was only a drawing, visible in fragments and larger than the Earth itself.' },
      { text: '"Pipelines [...] made travel faster, cheaper, and completely unaffected by local interference: no slope, mud, or snow would stop the movement of matter. Its location would be neutralized and flattened into departure and arrival; the human body that once carried the matter would never grow tired again."' },
      { text: 'Aluminium pipes, survey markers, and improvised measuring tools: precise, directional, indifferent to terrain. They pin fragments of paper to the floor, each scrap pointing to its smallest coloured spot, and towards a place presumed to lie exactly beneath it. The installation repurposes research and knowledge gathered in 2023, when Matteo Bettini travelled for several weeks along a natural gas pipeline in Europe (<a href="https://matteo-bettini.com/#gas-route">The Gas Route</a>), following the poles that mark its buried route: cartographic remnants left behind so that mapmakers could relocate what had first been drawn on paper. The path stretched roughly the distance between his home country and the one where he now lives.' },
      { text: 'The work belongs to a longer inquiry into geographical accuracy, infrastructure, and invisibility. Pipelines transformed transport by moving matter underground, beyond weather, terrain, and human labour. Unlike trains, they carry only things, never people: a frictionless system built for speed and efficiency. Early resistance from transport workers even forced companies to bury the infrastructure, hiding the movement of matter from sight. Today these vast underground networks remain visible only through scattered stakes and coded markers, unreadable to most. Cutting across mountains, rivers, and cities in straight lines, pipelines follow the logic of the map rather than the ground itself. What they leave behind is purely cartographic: coordinates, symbols, traces. The poles become physical fragments of the map, ruins of the drawing that came before the landscape.' },
      'img/shadow-circuits/mam_2.jpg',
      { src: 'img/shadow-circuits/mam_3.jpg', caption: 'Exhbition view from "Shadow Circuits" at MaMA, Rotterdam (Matteo Bettini, 2026).' },
      { text: '"I was sure I would find it here" was shown at MaMA Rotterdam from March to May 2026, as part of the group exhibition "Shadow Circuits", curated by Ruby Reding.' },
    ],
    related: ['gas-route', 'ilsignore'],
    // generated from content:
    body: 'I was sure I would find it here, or at least there.\nInstead, it was only a drawing, visible in fragments and larger than the Earth itself.\n\n"Pipelines [...] made travel faster, cheaper, and completely unaffected by local interference: no slope, mud, or snow would stop the movement of matter. Its location would be neutralized and flattened into departure and arrival; the human body that once carried the matter would never grow tired again."\n\nAluminium pipes, survey markers, and improvised measuring tools: precise, directional, indifferent to terrain. They pin fragments of paper to the floor, each scrap pointing to its smallest coloured spot, and towards a place presumed to lie exactly beneath it. The installation repurposes research and knowledge gathered in 2023, when Matteo Bettini travelled for several weeks along a natural gas pipeline in Europe (<a href="https://matteo-bettini.com/#gas-route">The Gas Route</a>), following the poles that mark its buried route: cartographic remnants left behind so that mapmakers could relocate what had first been drawn on paper. The path stretched roughly the distance between his home country and the one where he now lives.\n\nThe work belongs to a longer inquiry into geographical accuracy, infrastructure, and invisibility. Pipelines transformed transport by moving matter underground, beyond weather, terrain, and human labour. Unlike trains, they carry only things, never people: a frictionless system built for speed and efficiency. Early resistance from transport workers even forced companies to bury the infrastructure, hiding the movement of matter from sight. Today these vast underground networks remain visible only through scattered stakes and coded markers, unreadable to most. Cutting across mountains, rivers, and cities in straight lines, pipelines follow the logic of the map rather than the ground itself. What they leave behind is purely cartographic: coordinates, symbols, traces. The poles become physical fragments of the map, ruins of the drawing that came before the landscape.\n\n"I was sure I would find it here" was shown at MaMA Rotterdam from March to May 2026, as part of the group exhibition "Shadow Circuits", curated by Ruby Reding.',
    images: [
      'img/shadow-circuits/mam_2.jpg',
      { src: 'img/shadow-circuits/mam_3.jpg', caption: 'Exhbition view from "Shadow Circuits" at MaMA, Rotterdam (Matteo Bettini, 2026).' },
    ],
  },

  'agreat': {
    hidden: true,   // left out of the site, with its carousel pictures
    title: 'A great place for a ride',
    meta: ['2023'],
    content: [
      { text: 'Miguel, a fictional local motorbike enthusiast, shares his personal knowledge of the forest of Leiria in Portugal while riding his quad bike among the trees. His knowledge is pieced together from Google Maps users\' comments and an offline interview.' },
      { text: 'Generally known for its beauty, its unspoilt nature, and as a place for leisure, the national forest of Leiria hides, between the lines of Miguel\'s personal story, traces of a lucrative and artificial past. His account is built around three recurring themes, which take shape in three chapters: [the sand-the greatness] the origin of the forest, planted by the king to defend the inland countryside and its people; [the fires-the beauty] the fires of today, for Miguel a dramatic but obvious consequence of corrupt politics; [the wood-the pride] the wood and its use throughout history in building caravels. Together, these narratives make the forest a national pride to defend, yet today, for Miguel, it is just a playground for his rides.\nWhat Miguel tells are simplified stories drawn from popular and oral narratives that sometimes clash with one another: the greatness of a past king, the golden age of the country\'s discoveries, and the pure nature of the forest. These themes show a familiar overlap between political propaganda, greatness, and natural beauty. In the end, Miguel\'s own gesture, riding his quad, unveils the present state of the forest and how it is ultimately perceived: just a great place for a ride.' },
      'img/agreat/Agreat_1.jpg',
      'img/agreat/Agreat_2.jpg',
      { src: 'img/agreat/Agreat_3.jpg', caption: 'Still from "A great place for a ride" (2023).' },
    ],
    // generated from content:
    body: 'Miguel, a fictional local motorbike enthusiast, shares his personal knowledge of the forest of Leiria in Portugal while riding his quad bike among the trees. His knowledge is pieced together from Google Maps users\' comments and an offline interview.\n\nGenerally known for its beauty, its unspoilt nature, and as a place for leisure, the national forest of Leiria hides, between the lines of Miguel\'s personal story, traces of a lucrative and artificial past. His account is built around three recurring themes, which take shape in three chapters: [the sand-the greatness] the origin of the forest, planted by the king to defend the inland countryside and its people; [the fires-the beauty] the fires of today, for Miguel a dramatic but obvious consequence of corrupt politics; [the wood-the pride] the wood and its use throughout history in building caravels. Together, these narratives make the forest a national pride to defend, yet today, for Miguel, it is just a playground for his rides.\nWhat Miguel tells are simplified stories drawn from popular and oral narratives that sometimes clash with one another: the greatness of a past king, the golden age of the country\'s discoveries, and the pure nature of the forest. These themes show a familiar overlap between political propaganda, greatness, and natural beauty. In the end, Miguel\'s own gesture, riding his quad, unveils the present state of the forest and how it is ultimately perceived: just a great place for a ride.',
    images: [
      'img/agreat/Agreat_1.jpg',
      'img/agreat/Agreat_2.jpg',
      { src: 'img/agreat/Agreat_3.jpg', caption: 'Still from "A great place for a ride" (2023).' },
    ],
  },

  'ppv': {
    title: 'Perfect-Perfect-View',
    meta: ['Oud House, Rotterdam', '2025'],
    content: [
      { text: '"Perfect-Perfect-View" is a site-specific installation on the street-facing window of the exhibition space Oud House in Rotterdam, made with a familiar yet overlooked material: masking tape. The work focuses on the gestures of covering, layering, measuring, and cutting. These actions result in a visual composition that suggests ambiguity: is the space under renovation? Decorated? Partially covered from view? Or used as an interface?' },
      { text: 'The work grew out of a personal fascination with the windows of Rotterdam West, which Matteo Bettini began photographing and collecting. There, tape often appears holding up a temporary cellophane curtain, binding a cracked pane, or simply left behind after renovation. In its humble material presence, tape speaks of urban transformation, conflict, and the temporariness of the housing system: a continuous process of holding space in place, provisionally.' },
      'img/ppv/ppv_1.jpg',
      'img/ppv/ppv_3.jpg',
      'img/ppv/ppv_5.jpg',
      'img/ppv/w2.jpeg',
      { src: 'img/ppv/w1.jpeg', caption: 'Exhbition view from "Always container, sometimes contained" at Oud House, Rotterdam (Matteo Bettini, 2025).' },
    ],
    // generated from content:
    body: '"Perfect-Perfect-View" is a site-specific installation on the street-facing window of the exhibition space Oud House in Rotterdam, made with a familiar yet overlooked material: masking tape. The work focuses on the gestures of covering, layering, measuring, and cutting. These actions result in a visual composition that suggests ambiguity: is the space under renovation? Decorated? Partially covered from view? Or used as an interface?\n\nThe work grew out of a personal fascination with the windows of Rotterdam West, which Matteo Bettini began photographing and collecting. There, tape often appears holding up a temporary cellophane curtain, binding a cracked pane, or simply left behind after renovation. In its humble material presence, tape speaks of urban transformation, conflict, and the temporariness of the housing system: a continuous process of holding space in place, provisionally.',
    images: [
      'img/ppv/ppv_1.jpg',
      'img/ppv/ppv_3.jpg',
      'img/ppv/ppv_5.jpg',
      'img/ppv/w2.jpeg',
      { src: 'img/ppv/w1.jpeg', caption: 'Exhbition view from "Always container, sometimes contained" at Oud House, Rotterdam (Matteo Bettini, 2025).' },
    ],
  },

  '22x11x11': {
    title: '22.86 × 11.43 × 11.43',
    meta: ['In collaboration with Sonia Górecka', '2023–ongoing'],
    content: [
      { text: '"22.86 × 11.43 × 11.43" is an artistic dialogue between Matteo Bettini and Sonia Górecka, ongoing since 2023, reconstructing and exploring the history of a vanished stone at the foot of Mottarone in the western Italian Alps.' },
      { text: 'Once a natural landmark and sacred place, the massive stone, measured around 1889 at 22.86 metres wide, 11.43 metres deep, and 11.43 metres high, was gradually dismantled over the course of the last century for the extraction of the precious pink granite from which it was made. Today, all that remains is its name on the map, fragments left from the cutting process, and a void in the collective memory.\nThe stone in question was not just any rock, but an erratic boulder, a "wandering" stone. These enormous formations differ from the terrain on which they rest, evidence of their displacement across vast distances over time. Before the development of modern geology, their origins remained unexplained, inspiring myths and stories among those who encountered them.\nLocated in the strip of land between Lake Orta and Lake Maggiore, the place where the boulder once stood lies only a few kilometres from Baveno and Montorfano, historic granite quarrying centres that experienced rapid tourism development from the late nineteenth century onwards. The story of this boulder exemplifies the changing meaning of landscape: from an unknown place of imagination to a measurable space with extractable value.\nBettini and Górecka\'s first encounter with the boulder was informal, almost accidental, born from a cartographic misunderstanding: when a name on a map does not correspond to what it promises to reveal. The project website acts as a trace of the research, opening possibilities for connection, shared reflection, and artistic exchange with others.' },
      'img/22x11x11/22_1.jpg',
      'img/22x11x11/22x11x11_6.jpg',
      'img/22x11x11/22x11x11_3.jpg',
      { src: 'img/22x11x11/22x11x11_4.jpg', caption: 'Exhbition view from "Emergence" at Palazzo Bronzo, Genova. (Matteo Bettini and Sonia Górecka, 2024)' },
      { text: 'You can read more about the project <a href="https://22x11x11.info">here</a>.' },
    ],
    related: ['viewing-conditions'],
    // generated from content:
    body: '"22.86 × 11.43 × 11.43" is an artistic dialogue between Matteo Bettini and Sonia Górecka, ongoing since 2023, reconstructing and exploring the history of a vanished stone at the foot of Mottarone in the western Italian Alps.\n\nOnce a natural landmark and sacred place, the massive stone, measured around 1889 at 22.86 metres wide, 11.43 metres deep, and 11.43 metres high, was gradually dismantled over the course of the last century for the extraction of the precious pink granite from which it was made. Today, all that remains is its name on the map, fragments left from the cutting process, and a void in the collective memory.\nThe stone in question was not just any rock, but an erratic boulder, a "wandering" stone. These enormous formations differ from the terrain on which they rest, evidence of their displacement across vast distances over time. Before the development of modern geology, their origins remained unexplained, inspiring myths and stories among those who encountered them.\nLocated in the strip of land between Lake Orta and Lake Maggiore, the place where the boulder once stood lies only a few kilometres from Baveno and Montorfano, historic granite quarrying centres that experienced rapid tourism development from the late nineteenth century onwards. The story of this boulder exemplifies the changing meaning of landscape: from an unknown place of imagination to a measurable space with extractable value.\nBettini and Górecka\'s first encounter with the boulder was informal, almost accidental, born from a cartographic misunderstanding: when a name on a map does not correspond to what it promises to reveal. The project website acts as a trace of the research, opening possibilities for connection, shared reflection, and artistic exchange with others.\n\nYou can read more about the project <a href="https://22x11x11.info">here</a>.',
    images: [
      'img/22x11x11/22_1.jpg',
      'img/22x11x11/22x11x11_6.jpg',
      'img/22x11x11/22x11x11_3.jpg',
      { src: 'img/22x11x11/22x11x11_4.jpg', caption: 'Exhbition view from "Emergence" at Palazzo Bronzo, Genova. (Matteo Bettini and Sonia Górecka, 2024)' },
    ],
  },

  'where-to': {
    title: 'Fragments of Democracy II',
    meta: ['Circolo del Design, Turin', 'In collaboration with Studio Folder', '2025'],
    content: [
      { text: 'A diagram is an outline, a structure that holds potential meaning.' },
      { text: '"Fragments of Democracy II" is a sunless sundial, built together with Studio Folder in June 2025: an architectural diagram on the walls of Circolo del Design. On this structure, not with the sun but with the projector\'s light, several datasets on press freedom in Italy emerge. The light falls on 3D-printed reliefs, while a video essay below animates the structure, tracing how visualisation turns something abstract and hard to hold, the state of information itself, into an image.' },
      { text: 'The data span the period before and after the 2022 general elections, when a run of pressures pushed press freedom back to the centre of attention (spoiler: afterwards, it only got worse). They include several indices: the number of government bills that actively limit press freedom; the Media Concentration Risk, which measures how few people own the country\'s TV, newspapers, and radio; documented violations, including verbal and physical attacks on journalists; and more. Sources include the European Centre for Press and Media Freedom (ECPMF), the Centre for Media Pluralism and Media Freedom (CMPF), Reporters Sans Frontières (RSF), and AGCOM.' },
      { text: 'Rather than the headlines, the work looks at the slower forces that decide what can be seen and said. On the wall, the data overlap and are left open for the audience to interpret. Reading a picture together, out loud, is the argument: it is one of the small ways a democracy keeps hold of itself.' },
      'img/where-to/dem2_5.jpg',
      'img/where-to/dem2_1.jpg',
      'img/where-to/dem2_2.jpg',
      'img/where-to/dem2_screen_4.jpg',
      'img/where-to/dem2_screen_5.jpg',
      'img/where-to/dem2_screen_6.jpg',
      'img/where-to/dem2_3.jpg',
      'img/where-to/DEM_10.jpg',
      { text: '"Fragments of Democracy II" was made at the invitation of Vera Sacchetti for the group exhibition "Where To From Here?" in Turin (IT). It is the second iteration of an ongoing line of research into democracies, information, and their image production, developed together with Studio Folder.' },
    ],
    related: ['fragments-democracy'],
    // generated from content:
    body: 'A diagram is an outline, a structure that holds potential meaning.\n\n"Fragments of Democracy II" is a sunless sundial, built together with Studio Folder in June 2025: an architectural diagram on the walls of Circolo del Design. On this structure, not with the sun but with the projector\'s light, several datasets on press freedom in Italy emerge. The light falls on 3D-printed reliefs, while a video essay below animates the structure, tracing how visualisation turns something abstract and hard to hold, the state of information itself, into an image.\n\nThe data span the period before and after the 2022 general elections, when a run of pressures pushed press freedom back to the centre of attention (spoiler: afterwards, it only got worse). They include several indices: the number of government bills that actively limit press freedom; the Media Concentration Risk, which measures how few people own the country\'s TV, newspapers, and radio; documented violations, including verbal and physical attacks on journalists; and more. Sources include the European Centre for Press and Media Freedom (ECPMF), the Centre for Media Pluralism and Media Freedom (CMPF), Reporters Sans Frontières (RSF), and AGCOM.\n\nRather than the headlines, the work looks at the slower forces that decide what can be seen and said. On the wall, the data overlap and are left open for the audience to interpret. Reading a picture together, out loud, is the argument: it is one of the small ways a democracy keeps hold of itself.\n\n"Fragments of Democracy II" was made at the invitation of Vera Sacchetti for the group exhibition "Where To From Here?" in Turin (IT). It is the second iteration of an ongoing line of research into democracies, information, and their image production, developed together with Studio Folder.',
    images: [
      'img/where-to/dem2_5.jpg',
      'img/where-to/dem2_1.jpg',
      'img/where-to/dem2_2.jpg',
      'img/where-to/dem2_screen_4.jpg',
      'img/where-to/dem2_screen_5.jpg',
      'img/where-to/dem2_screen_6.jpg',
      'img/where-to/dem2_3.jpg',
      'img/where-to/DEM_10.jpg',
    ],
  },

  'fragments-democracy': {
    title: 'Fragments of Democracy I',
    meta: ['Bundeskunsthalle, Bonn', 'In collaboration with Studio Folder', '2024'],
    content: [
      { text: 'For as long as we\'ve had politics, we\'ve reached for nature to picture it: growth, climate, erosion standing in for the virtues, the progress, and lately the fragility of democratic life. In "Fragments of Democracy I", thirteen data sculptures take that habit literally. Hundreds of open-source datasets – political, historical, climatic – are laid over raw materials and left to act on them: information that erodes, sediments, deposits, encrusts. The words are borrowed from geology, but they are the same ones we use for democracies in crisis, and that overlap is the point.\nThe pieces read at once as fragments dug up from a distant past and as artefacts of a near future. With their accompanying texts, they ask what information does inside a democracy, how institutions hold, or fail to hold, to transparency. They speak two languages at once, the abstract image and the exact data visualisation, and hold them together to make a quieter claim: that no statistic, census, or survey, the instruments by which public life is measured, means anything until it is placed in context and read.' },
      'img/fragments-democracy/FragmentsofDemocracy_2.jpg',
      'img/fragments-democracy/FragmentsofDemocracy_3.jpg',
      'img/fragments-democracy/FragmentsofDemocracy_4.jpg',
      { text: '"Fragments of Democracy I" was exhibited in "All in! Re-Designing Democracy" at the Bundeskunsthalle, Bonn (DE), in 2024, and in "Systems of Support" at the <a href="https://iabr.nl/en">International Architecture Biennale Rotterdam</a> (NL) in 2026. It is the first iteration of an ongoing line of research into democracies, information, and their image production, developed together with Studio Folder.' },
    ],
    related: ['where-to'],
    // generated from content:
    body: 'For as long as we\'ve had politics, we\'ve reached for nature to picture it: growth, climate, erosion standing in for the virtues, the progress, and lately the fragility of democratic life. In "Fragments of Democracy I", thirteen data sculptures take that habit literally. Hundreds of open-source datasets – political, historical, climatic – are laid over raw materials and left to act on them: information that erodes, sediments, deposits, encrusts. The words are borrowed from geology, but they are the same ones we use for democracies in crisis, and that overlap is the point.\nThe pieces read at once as fragments dug up from a distant past and as artefacts of a near future. With their accompanying texts, they ask what information does inside a democracy, how institutions hold, or fail to hold, to transparency. They speak two languages at once, the abstract image and the exact data visualisation, and hold them together to make a quieter claim: that no statistic, census, or survey, the instruments by which public life is measured, means anything until it is placed in context and read.\n\n"Fragments of Democracy I" was exhibited in "All in! Re-Designing Democracy" at the Bundeskunsthalle, Bonn (DE), in 2024, and in "Systems of Support" at the <a href="https://iabr.nl/en">International Architecture Biennale Rotterdam</a> (NL) in 2026. It is the first iteration of an ongoing line of research into democracies, information, and their image production, developed together with Studio Folder.',
    images: [
      'img/fragments-democracy/FragmentsofDemocracy_2.jpg',
      'img/fragments-democracy/FragmentsofDemocracy_3.jpg',
      'img/fragments-democracy/FragmentsofDemocracy_4.jpg',
    ],
  },

  'gas-route': {
    title: 'The Gas Route',
    subtitle: 'Buried pipes, inaccurate locations and temporary dreams',
    meta: ['2023–now'],
    content: [
      { text: 'A pipeline can move a country\'s energy for half a century and still go unseen. Eni\'s trans-European gas line is one such case: heavily publicised once, long since forgotten, yet never switched off. "The Gas Route" returns it to view by reading the story its own maps once told.' },
      { text: 'Across decades of publications, reports, and promotional material, the Italian oil and gas company mapped this line again and again, and when collected together these maps and diagrams tell a story drawn rather than written, one in which clean routes cross borders in a single stroke and the terrain thins into a background the line simply passes over. Like any story, it is shaped as much by what it leaves out as by what it shows, so that each map becomes a record of its moment: a way of picturing energy, and of deciding what a map should ignore. That same selective gesture is what lets infrastructure of this scale slip out of public sight, until the documents themselves grow hard to find, rarely archived and visually interchangeable, the drawing fading along with the thing it drew. Set side by side, the maps trace not a route but a plot, a shifting account of what deserves to be seen, and of how cartography quietly decides it.' },
      { src: 'img/gas-route/TheGasRoute_book.mp4', caption: 'Excerpt from The Gas Route, various pages (Matteo Bettini, 2023).' },
      { src: 'img/gas-route/TheGasRoute_5.jpg', caption: 'The Netherlands-Italy pipeline construction site around Mottarone (Verbania). 1973. Source: Archivio storico Eni. Author: Agenzia Giornalistica Italia.' },
      { src: 'img/gas-route/TheGasRoute_6_straight.png', caption: 'Excerpt from The Gas Route, p. 16-17 (Matteo Bettini, 2023).' },
      { src: 'img/gas-route/gasroute_text_straight.png', caption: 'Excerpt from The Gas Route, p. 6-7 (Matteo Bettini, 2023).' },
      'img/gas-route/TheGasRoute_1.jpg',
      { text: '"The Gas Route" was written, designed, and first printed in July 2023, then reprinted in March 2024.' },
    ],
    related: ['shadow-circuits', 'ilsignore'],
    // generated from content:
    body: 'A pipeline can move a country\'s energy for half a century and still go unseen. Eni\'s trans-European gas line is one such case: heavily publicised once, long since forgotten, yet never switched off. "The Gas Route" returns it to view by reading the story its own maps once told.\n\nAcross decades of publications, reports, and promotional material, the Italian oil and gas company mapped this line again and again, and when collected together these maps and diagrams tell a story drawn rather than written, one in which clean routes cross borders in a single stroke and the terrain thins into a background the line simply passes over. Like any story, it is shaped as much by what it leaves out as by what it shows, so that each map becomes a record of its moment: a way of picturing energy, and of deciding what a map should ignore. That same selective gesture is what lets infrastructure of this scale slip out of public sight, until the documents themselves grow hard to find, rarely archived and visually interchangeable, the drawing fading along with the thing it drew. Set side by side, the maps trace not a route but a plot, a shifting account of what deserves to be seen, and of how cartography quietly decides it.\n\n"The Gas Route" was written, designed, and first printed in July 2023, then reprinted in March 2024.',
    images: [
      { src: 'img/gas-route/TheGasRoute_book.mp4', caption: 'Excerpt from The Gas Route, various pages (Matteo Bettini, 2023).' },
      { src: 'img/gas-route/TheGasRoute_5.jpg', caption: 'The Netherlands-Italy pipeline construction site around Mottarone (Verbania). 1973. Source: Archivio storico Eni. Author: Agenzia Giornalistica Italia.' },
      { src: 'img/gas-route/TheGasRoute_6_straight.png', caption: 'Excerpt from The Gas Route, p. 16-17 (Matteo Bettini, 2023).' },
      { src: 'img/gas-route/gasroute_text_straight.png', caption: 'Excerpt from The Gas Route, p. 6-7 (Matteo Bettini, 2023).' },
      'img/gas-route/TheGasRoute_1.jpg',
    ],
  },

  'ilsignore': {
    title: 'Il signore che viene da lontano',
    subtitle: 'Moving through the immateriality of a continental infrastructure',
    meta: ['Dutch Design Week, Eindhoven', 'In collaboration with Simone Boninfante and Francesco Garavaglia', '2023'],
    content: [
      { text: 'Between Italy and the Netherlands lies an invisible path, traced by an underground pipeline buried in 1973 by the Italian energy company Eni to increase the import of natural gas into the national grid.\nStretching approximately nine hundred kilometres, this infrastructure was originally promoted and documented as a promise of clean and seemingly endless energy, intended to fuel Italian industry and everyday life, and to replace another fossil fuel: oil. More than fifty years after its construction, this immense object remains largely unnoticed, camouflaged by the landscape and marked only by yellow (and orange) ground poles and empty spaces. Its subtle presence and superhuman scale make it difficult to grasp, both physically and geographically.\n\nFollowing a year-long visual and cartographic research project, combining satellite imagery, archival photographs and corporate documents (see research of <a href="https://matteo-bettini.com/#gas-route">The Gas Route</a>), Matteo, with the precious support of the collective 4khd, traced the pipeline for thirteen days in April 2023, travelling by bikepacking and walk. An attempt to measure the out-of-scale dimensions of this infrastructure, follow the immateriality of its promises and retrace the long journey of gas.' },
      { text: 'Part travelogue, part documentary, part GoPro footage, the resulting film draws on a surprisingly specific and distinctive tradition of travel documentaries following oil and gas pipelines, discovered in the Eni archives. These films include <i>La via del petrolio – Parte III: Attraverso l\'Europa</i> (Bernardo Bertolucci, 1967), <i>Arterie d\'acciaio</i> (Edmondo Cancellieri, 1956) and <i>Chilometri 1696 = Gasducto del Sur</i> (Valentino Orsini, 1966).\n\nVenturing into the remote areas inhabited by these infrastructures, the journey unfolds as a slow technological pilgrimage along forgotten trade routes. Moving between rural landscapes and urbanised territories, the pipeline gradually disappears into the vastness of today\'s European distribution network, revealing the paradox of an infrastructure that is everywhere yet almost impossible to see. An accidental and somewhat absurd journey becomes a way of stepping into the anonymous spaces of infrastructure, following its traces through the overlooked corners of the built environment. This is a journey through what has become hidden in plain sight.' },
      'img/video-travel/2.jpg',
      'img/video-travel/8.jpg',
      'img/video-travel/9.jpg',
      'img/video-travel/10.jpg',
      'img/video-travel/15.jpg',
      'img/video-travel/17.jpg',
      'img/video-travel/19.jpg',
      'img/video-travel/20.jpg',
      'img/video-travel/27.jpg',
      'img/video-travel/28.jpg',
      'img/ilsignore/TheGasRoute_4.jpg',
      { text: 'The title "Il signore che viene da lontano" is borrowed from an article published in <i>ECOS</i>, Eni\'s corporate magazine and propaganda publication: "E\' il metano, la più nobile, la più pulita e la più discreta delle fonti d\'energia, che entra nelle industrie più sofisticate come nelle case più modeste [...]” (English) "It is methane, the noblest, cleanest and most discreet of energy sources, entering the most sophisticated industries as well as the humblest homes [...]"\n\n<a href="https://vimeo.com/883737424?fl=pl&fe=sh">You can watch the trailer here</a>' },
    ],
    related: ['shadow-circuits', 'gas-route'],
    // generated from content:
    body: 'Between Italy and the Netherlands lies an invisible path, traced by an underground pipeline buried in 1973 by the Italian energy company Eni to increase the import of natural gas into the national grid.\nStretching approximately nine hundred kilometres, this infrastructure was originally promoted and documented as a promise of clean and seemingly endless energy, intended to fuel Italian industry and everyday life, and to replace another fossil fuel: oil. More than fifty years after its construction, this immense object remains largely unnoticed, camouflaged by the landscape and marked only by yellow (and orange) ground poles and empty spaces. Its subtle presence and superhuman scale make it difficult to grasp, both physically and geographically.\n\nFollowing a year-long visual and cartographic research project, combining satellite imagery, archival photographs and corporate documents (see research of <a href="https://matteo-bettini.com/#gas-route">The Gas Route</a>), Matteo, with the precious support of the collective 4khd, traced the pipeline for thirteen days in April 2023, travelling by bikepacking and walk. An attempt to measure the out-of-scale dimensions of this infrastructure, follow the immateriality of its promises and retrace the long journey of gas.\n\nPart travelogue, part documentary, part GoPro footage, the resulting film draws on a surprisingly specific and distinctive tradition of travel documentaries following oil and gas pipelines, discovered in the Eni archives. These films include <i>La via del petrolio – Parte III: Attraverso l\'Europa</i> (Bernardo Bertolucci, 1967), <i>Arterie d\'acciaio</i> (Edmondo Cancellieri, 1956) and <i>Chilometri 1696 = Gasducto del Sur</i> (Valentino Orsini, 1966).\n\nVenturing into the remote areas inhabited by these infrastructures, the journey unfolds as a slow technological pilgrimage along forgotten trade routes. Moving between rural landscapes and urbanised territories, the pipeline gradually disappears into the vastness of today\'s European distribution network, revealing the paradox of an infrastructure that is everywhere yet almost impossible to see. An accidental and somewhat absurd journey becomes a way of stepping into the anonymous spaces of infrastructure, following its traces through the overlooked corners of the built environment. This is a journey through what has become hidden in plain sight.\n\nThe title "Il signore che viene da lontano" is borrowed from an article published in <i>ECOS</i>, Eni\'s corporate magazine and propaganda publication: "E\' il metano, la più nobile, la più pulita e la più discreta delle fonti d\'energia, che entra nelle industrie più sofisticate come nelle case più modeste [...]” (English) "It is methane, the noblest, cleanest and most discreet of energy sources, entering the most sophisticated industries as well as the humblest homes [...]"\n\n<a href="https://vimeo.com/883737424?fl=pl&fe=sh">You can watch the trailer here</a>',
    images: [
      'img/video-travel/2.jpg',
      'img/video-travel/8.jpg',
      'img/video-travel/9.jpg',
      'img/video-travel/10.jpg',
      'img/video-travel/15.jpg',
      'img/video-travel/17.jpg',
      'img/video-travel/19.jpg',
      'img/video-travel/20.jpg',
      'img/video-travel/27.jpg',
      'img/video-travel/28.jpg',
      'img/ilsignore/TheGasRoute_4.jpg',
    ],
  },

  'algo': {
    hidden: true,   // left out of the site, with its carousel pictures
    title: 'Algorithmic Memories',
    meta: ['2021'],
    content: [
      { text: 'Hidden behind the simple interfaces of our phones, algorithms silently mediate the creation of future memories. Choosing which photos to bring out and which to hide, they use machine learning to analyse the contents of each image, in search of the perfect memory.' },
      { text: 'By examining the influence of algorithms on a collection of 20,000 personal images, "Algorithmic Memories" dissects how iOS devices and their interfaces affect the perception of ourselves and of our visual memories. The publication visually deconstructs each section of the "Photos" app, and the way every image is transformed into a measurable value.' },
      'img/algo/adventure.jpg',
      'img/algo/AlgorithmicMemories_1.jpg',
      'img/algo/AlgorithmicMemories_2.jpg',
    ],
    // generated from content:
    body: 'Hidden behind the simple interfaces of our phones, algorithms silently mediate the creation of future memories. Choosing which photos to bring out and which to hide, they use machine learning to analyse the contents of each image, in search of the perfect memory.\n\nBy examining the influence of algorithms on a collection of 20,000 personal images, "Algorithmic Memories" dissects how iOS devices and their interfaces affect the perception of ourselves and of our visual memories. The publication visually deconstructs each section of the "Photos" app, and the way every image is transformed into a measurable value.',
    images: [
      'img/algo/adventure.jpg',
      'img/algo/AlgorithmicMemories_1.jpg',
      'img/algo/AlgorithmicMemories_2.jpg',
    ],
  },

  'a-place': {
    title: 'A Place Without a Name',
    meta: ['2023–2026'],
    content: [
      { text: 'Names do not simply describe places; they shape the ways we perceive, approach, and relate to the world. The Italian-Swiss Monte Rosa massif, due to its altitude and inaccessibility, remained for centuries one of the least-known and largely unnamed regions of the European continent. What once existed as an indistinct and distant territory is today densely covered by hundreds of names, symbols, routes, and measurements attempting to define, classify, and enclose the mountain.' },
      { text: '"A Place Without a Name" traces the slow and surprisingly recent process through which the high alpine landscape became visible, recognisable, and ultimately governable through cartography and language. Through a toponymic map of the massif, it examines how naming transforms the unknown into something culturally and politically legible, revealing how maps do not merely reflect territory but actively produce it.\nFollowing the emergence of paths, glaciers, peaks, shelters, and borders across different historical maps, the work investigates the relationship between exploration, representation, and conquest. The mountain appears not as a fixed geographical object, but as a landscape progressively constructed through acts of measurement, orientation, and naming. What was once a place without names became fragmented into a dense surface of references and coordinates, where every feature demands identification.' },
      { text: 'By focusing on a situated case, the project reflects more broadly on how humans confront unfamiliar environments: reducing distance through representation, transforming uncertainty into knowledge, and translating territory into language. The map becomes both a document of discovery and a tool through which the unknown is gradually occupied.' },
      'img/a-place/SpitzeOhneName_2.jpg',
      'img/a-place/SpitzeOhneName_1.jpg',
      'img/a-place/aplace_2.jpg',
      { src: 'img/a-place/aplace_4.jpg', caption: 'List of the toponyms of Monte Rosa peaks and their explanations. CAI Journal, date unknown.' },
      'img/a-place/aplace_3.jpg',
      { text: 'You can read the full text <a href="https://metamorphiczone.com/field-notes/a-place-without-a-name">here</a>.' },
    ],
    // generated from content:
    body: 'Names do not simply describe places; they shape the ways we perceive, approach, and relate to the world. The Italian-Swiss Monte Rosa massif, due to its altitude and inaccessibility, remained for centuries one of the least-known and largely unnamed regions of the European continent. What once existed as an indistinct and distant territory is today densely covered by hundreds of names, symbols, routes, and measurements attempting to define, classify, and enclose the mountain.\n\n"A Place Without a Name" traces the slow and surprisingly recent process through which the high alpine landscape became visible, recognisable, and ultimately governable through cartography and language. Through a toponymic map of the massif, it examines how naming transforms the unknown into something culturally and politically legible, revealing how maps do not merely reflect territory but actively produce it.\nFollowing the emergence of paths, glaciers, peaks, shelters, and borders across different historical maps, the work investigates the relationship between exploration, representation, and conquest. The mountain appears not as a fixed geographical object, but as a landscape progressively constructed through acts of measurement, orientation, and naming. What was once a place without names became fragmented into a dense surface of references and coordinates, where every feature demands identification.\n\nBy focusing on a situated case, the project reflects more broadly on how humans confront unfamiliar environments: reducing distance through representation, transforming uncertainty into knowledge, and translating territory into language. The map becomes both a document of discovery and a tool through which the unknown is gradually occupied.\n\nYou can read the full text <a href="https://metamorphiczone.com/field-notes/a-place-without-a-name">here</a>.',
    images: [
      'img/a-place/SpitzeOhneName_2.jpg',
      'img/a-place/SpitzeOhneName_1.jpg',
      'img/a-place/aplace_2.jpg',
      { src: 'img/a-place/aplace_4.jpg', caption: 'List of the toponyms of Monte Rosa peaks and their explanations. CAI Journal, date unknown.' },
      'img/a-place/aplace_3.jpg',
    ],
  },

  'ima': {
    hidden: true,   // left out of the site, with its carousel pictures
    title: 'Trésors sauvés de Gaza: 5000 ans d’histoire',
    meta: ['Institut du Monde Arabe, Paris', 'Poster designed for Studio Folder', '2025'],
    content: [
      { text: 'In 2025, at the Institut du Monde Arabe, “Trésors sauvés de Gaza” presented 130 archaeological artifacts from Gaza, amphorae, figurines, mosaics, and funerary steles, spanning 5,000 years of history, from the Bronze Age to the Ottoman period: a travelling collection held elsewhere, unable to return home.' },
      { text: 'Designed for Studio Folder, the poster maps all the artifacts on display. Its source is a low-resolution digital catalogue of the collection. Borrowing the tools of topography and GIS, contour lines usually drawn to describe terrain trace each blurred image, making the remaining shapes of the objects emerge. Conceived to carry their traces beyond the museum walls, the poster turns an archive of degraded pixels into a map of what has been saved.' },
      { text: 'More on <a href="https://www.studiofolder.it/tresors-sauves-de-gaza-5000-ans-dhistoire/">Studio Folder</a>.' },
      'img/ima/IMA-gaza_01.jpg',
      'img/ima/IMA-gaza_02_objects.mp4',
      'img/ima/IMA-gaza_03.jpg',
      'img/ima/IMA-gaza_catalogue.png',
      'img/ima/IMA-gaza_04.jpg',
      'img/ima/IMA-gaza_07.jpg',
      'img/ima/IMA-gaza_08.png',
      'img/ima/IMA-gaza_09.png',
      'img/ima/IMA-gaza_10.png',
      'img/ima/IMA-gaza_unused_5_8.png',
    ],
    // generated from content:
    body: 'In 2025, at the Institut du Monde Arabe, “Trésors sauvés de Gaza” presented 130 archaeological artifacts from Gaza, amphorae, figurines, mosaics, and funerary steles, spanning 5,000 years of history, from the Bronze Age to the Ottoman period: a travelling collection held elsewhere, unable to return home.\n\nDesigned for Studio Folder, the poster maps all the artifacts on display. Its source is a low-resolution digital catalogue of the collection. Borrowing the tools of topography and GIS, contour lines usually drawn to describe terrain trace each blurred image, making the remaining shapes of the objects emerge. Conceived to carry their traces beyond the museum walls, the poster turns an archive of degraded pixels into a map of what has been saved.\n\nMore on <a href="https://www.studiofolder.it/tresors-sauves-de-gaza-5000-ans-dhistoire/">Studio Folder</a>.',
    images: [
      'img/ima/IMA-gaza_01.jpg',
      'img/ima/IMA-gaza_02_objects.mp4',
      'img/ima/IMA-gaza_03.jpg',
      'img/ima/IMA-gaza_catalogue.png',
      'img/ima/IMA-gaza_04.jpg',
      'img/ima/IMA-gaza_07.jpg',
      'img/ima/IMA-gaza_08.png',
      'img/ima/IMA-gaza_09.png',
      'img/ima/IMA-gaza_10.png',
      'img/ima/IMA-gaza_unused_5_8.png',
    ],
  },

};
