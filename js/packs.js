// "Learn something fun" packs — curated, human-reviewed, offline.
// Pack 1: The Romans (Y4 history), sourced from Oak National Academy's
// KS2 unit "The Romans: what impact did the Romans have on Britain?"
// (lesson quizzes + lesson content, adapted for self-serve reading).
// Contains public sector information adapted from materials licensed under
// Open Government Licence v3.0 — credit Oak National Academy. See docs/PACK-PIPELINE.md.

export const PACKS = [
  {
    id: 'romans',
    emoji: '🏛️',
    subject: 'history',
    title: 'The Romans in Britain',
    blurb: 'Emperors, gladiators and a queen who burnt down London!',
    facts: [
      'Nearly 2,000 years ago, Britain was ruled from a city called Rome — way over in Italy.',
      'Julius Caesar tried to invade Britain twice, but the British warriors and the stormy seas sent him home. It took the emperor Claudius, about 100 years later, to succeed — in 43 CE.',
      'Claudius invaded partly to prove how strong he was. Roman emperors had to look powerful, because weak ones could be overthrown!',
      'A Roman soldier was called a legionary. He marched with a sword, a shield, and a javelin — and Roman armies beat much bigger armies using clever tactics.',
      'One famous Roman trick was the testudo (say it: tess-TOO-doh) — "tortoise"! Soldiers locked their shields over their heads like a tortoise shell.',
      'Before the Romans, Celtic Britons lived in roundhouses — walls of woven twigs covered in clay, with thatched straw roofs.',
      'Boudica, queen of the Iceni tribe, led a huge rebellion. She burnt the Roman towns of Camulodunum (Colchester) and Londinium (London) to the ground!',
      'To keep out the tribes of the north, the emperor Hadrian built a gigantic wall right across Britain. Parts of Hadrian\u2019s Wall still stand today — nearly 1,900 years later.',
      'Rich Romans in Britain lived in villas with colourful mosaic floors — and some even had hypocausts: underfloor heating, centuries before radiators were invented!',
      'Roman towns were built on a grid pattern, with straight paved roads connecting them. The Romans were brilliant engineers.',
      'Towns had a forum (a big meeting place), an amphitheatre for shows and fights, and aqueducts — bridge-chains carrying fresh water into town.',
      'The Roman baths in the town of Aquae Sulis (Bath) had a goddess called Sulis Minerva — a Roman goddess and a Celtic goddess rolled into one!',
    ],
    quiz: [
      { q: 'Which emperor finally succeeded in invading Britain, in 43 CE?', options: ['Julius Caesar', 'Claudius', 'Augustus', 'Hadrian'], a: 1, fact: 'Claudius invaded in 43 CE — Caesar had only tried twice before.' },
      { q: 'How many times did Julius Caesar try to invade Britain?', options: ['Once', 'Twice', 'Five times', 'Never'], a: 1, fact: 'Caesar tried twice — and never managed to stay.' },
      { q: 'What was a Roman soldier called?', options: ['A gladiator', 'A druid', 'A legionary', 'A senator'], a: 2, fact: 'Legionaries carried a sword, a shield and a javelin.' },
      { q: 'What does "testudo" mean?', options: ['Tortoise', 'Lightning', 'Wolf', 'Eagle'], a: 0, fact: 'Soldiers locked shields over their heads like a tortoise shell.' },
      { q: 'Who was the Celtic queen who led a rebellion and burnt Roman towns?', options: ['Sulis Minerva', 'Boudica', 'Cleopatra', 'Minerva'], a: 1, fact: 'Boudica of the Iceni burnt Colchester and London.' },
      { q: 'What did the emperor Hadrian build across northern Britain?', options: ['A long wall', 'A giant road', 'A temple', 'A harbour'], a: 0, fact: 'Hadrian\u2019s Wall — parts still stand today.' },
      { q: 'What was a "hypocaust"?', options: ['A type of sword', 'Underfloor heating', 'A Roman boat', 'A kind of food'], a: 1, fact: 'Roman villas could have warm floors — in Roman Britain!' },
      { q: 'What pattern were Roman town streets laid out in?', options: ['Circles', 'Zig-zags', 'A grid', 'Spirals'], a: 2, fact: 'Straight streets crossing neatly — easy to find your way.' },
      { q: 'What was a Roman amphitheatre for?', options: ['Storing grain', 'Public entertainment', 'Washing clothes', 'Keeping sheep'], a: 1, fact: 'A big arena for shows and contests.' },
      { q: 'What did an aqueduct bring into a Roman town?', options: ['Fresh water', 'Gold coins', 'Soldiers', 'Hay for horses'], a: 0, fact: 'Aqueducts were bridge-chains carrying clean water.' },
      { q: 'What were Celtic roundhouse walls made from?', options: ['Bricks', 'Woven twigs covered in clay', 'Stone blocks', 'Roman concrete'], a: 1, fact: 'Wattle and daub — with a thatched straw roof on top.' },
      { q: 'Who were the religious leaders of the Celts?', options: ['The druids', 'The legionaries', 'The senators', 'The emperors'], a: 0, fact: 'Druids led Celtic religion before the Romans arrived.' },
      { q: 'Sulis Minerva — worshipped at Bath — was a mix of a Celtic goddess and…', options: ['A Greek hero', 'A Roman goddess', 'An Egyptian queen', 'A Celtic druid'], a: 1, fact: 'The Romans blended their gods with Celtic ones.' },
      { q: 'Why did Claudius want to look strong?', options: ['It was a Roman game', 'Weak emperors could be overthrown', 'His mum told him to', 'It helped him run faster'], a: 1, fact: 'Roman emperors had to prove their power — and Claudius did it by invading Britain.' },
    ],
  },
];
