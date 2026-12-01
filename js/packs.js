// "Learn something fun" packs — curated, human-reviewed, offline.
// Pack 1: The Romans (Y4 history), sourced from Oak National Academy's
// KS2 unit "The Romans: what impact did the Romans have on Britain?"
// (lesson quizzes + lesson content, adapted for self-serve reading).
// Contains public sector information adapted from materials licensed under
// Open Government Licence v3.0 — credit Oak National Academy. See docs/PACK-PIPELINE.md.
//
// Every fact carries its own quiz question — the child is only ever quizzed
// on what they just read (retrieval practice on presented material).

export const PACKS = [
  {
    id: 'romans',
    emoji: '🏛️',
    subject: 'history',
    title: 'The Romans in Britain',
    blurb: 'Emperors, gladiators and a queen who burnt down London!',
    facts: [
      {
        text: 'Nearly 2,000 years ago, Britain was ruled from a city called Rome — way over in Italy.',
        quiz: { q: 'Britain was ruled from which city?', options: ['Rome', 'Paris', 'Cairo', 'Dublin'], a: 0 },
      },
      {
        text: 'Julius Caesar tried to invade Britain twice, but the warriors and the stormy seas sent him home. It took the emperor Claudius, about 100 years later, to succeed — in 43 CE.',
        quiz: { q: 'Which emperor finally succeeded in invading Britain, in 43 CE?', options: ['Julius Caesar', 'Claudius', 'Augustus', 'Hadrian'], a: 1 },
      },
      {
        text: 'Claudius invaded partly to prove how strong he was. Roman emperors had to look powerful, because weak ones could be overthrown!',
        quiz: { q: 'Why did Claudius want to look strong?', options: ['It helped him run faster', 'Weak emperors could be overthrown', 'It was a Roman game', 'His mum told him to'], a: 1 },
      },
      {
        text: 'A Roman soldier was called a legionary. He marched with a sword, a shield, and a javelin.',
        quiz: { q: 'What was a Roman soldier called?', options: ['A gladiator', 'A druid', 'A legionary', 'A senator'], a: 2 },
      },
      {
        text: 'One famous Roman trick was the testudo (say it: tess-TOO-doh) — "tortoise"! Soldiers locked their shields over their heads like a tortoise shell.',
        quiz: { q: 'What does "testudo" mean?', options: ['Tortoise', 'Lightning', 'Wolf', 'Eagle'], a: 0 },
      },
      {
        text: 'Before the Romans, Celtic Britons lived in roundhouses — walls of woven twigs covered in clay, with thatched straw roofs.',
        quiz: { q: 'What were Celtic roundhouse walls made from?', options: ['Bricks', 'Woven twigs covered in clay', 'Stone blocks', 'Roman concrete'], a: 1 },
      },
      {
        text: 'Boudica, queen of the Iceni tribe, led a huge rebellion. She burnt the Roman towns of Camulodunum (Colchester) and Londinium (London) to the ground!',
        quiz: { q: 'Who was the Celtic queen who led a rebellion and burnt Roman towns?', options: ['Sulis Minerva', 'Boudica', 'Cleopatra', 'Minerva'], a: 1 },
      },
      {
        text: 'To keep out the tribes of the north, the emperor Hadrian built a gigantic wall right across Britain. Parts of Hadrian\u2019s Wall still stand today — nearly 1,900 years later.',
        quiz: { q: 'What did the emperor Hadrian build across northern Britain?', options: ['A long wall', 'A giant road', 'A temple', 'A harbour'], a: 0 },
      },
      {
        text: 'Rich Romans in Britain lived in villas with colourful mosaic floors — and some even had hypocausts: underfloor heating, centuries before radiators were invented!',
        quiz: { q: 'What was a "hypocaust"?', options: ['A type of sword', 'Underfloor heating', 'A Roman boat', 'A kind of food'], a: 1 },
      },
      {
        text: 'Roman towns were built on a grid pattern, with straight paved roads connecting them. The Romans were brilliant engineers.',
        quiz: { q: 'What pattern were Roman town streets laid out in?', options: ['Circles', 'Zig-zags', 'A grid', 'Spirals'], a: 2 },
      },
      {
        text: 'Towns had a forum (a big meeting place), an amphitheatre for shows and contests, and aqueducts — bridge-chains carrying fresh water into town.',
        quiz: { q: 'What did an aqueduct bring into a Roman town?', options: ['Fresh water', 'Gold coins', 'Soldiers', 'Hay for horses'], a: 0 },
      },
      {
        text: 'The Roman baths in the town of Aquae Sulis (Bath) had a goddess called Sulis Minerva — a Roman goddess and a Celtic goddess rolled into one!',
        quiz: { q: 'Sulis Minerva was a mix of a Celtic goddess and…', options: ['A Greek hero', 'A Roman goddess', 'An Egyptian queen', 'A Celtic druid'], a: 1 },
      },
    ],
  },
];
