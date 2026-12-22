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
    grp: 'fun',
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
  // --- Science packs: curated from Oak National Academy KS2 science units
  // (OGL v3.0). Questions adapted from Oak lesson quizzes; facts rewritten
  // for self-serve reading. One Oak quiz error corrected in curation:
  // water freezes/melts at 0°C, not 100°C.
  {
    id: 'sound',
    grp: 'science',
    years: [4],
    emoji: '🔊',
    subject: 'science',
    title: 'Sound',
    blurb: 'Vibrations, decibels and noise pollution!',
    facts: [
      {
        text: 'Sound is made when things vibrate — wobble quickly back and forth. The thing that vibrates is called a sound source.',
        quiz: { q: 'What do we call an object that vibrates to make a sound?', options: ['A sound source', 'A sound insulator', 'A decibel', 'An echo'], a: 0 },
      },
      {
        text: 'Volume means how loud or quiet a sound is. We measure volume in decibels, written dB.',
        quiz: { q: 'What is the volume of a sound measured in?', options: ['Decibels (dB)', 'Degrees Celsius', 'Metres', 'Kilograms'], a: 0 },
      },
      {
        text: 'A normal conversation is about 60 dB — not too loud, not too quiet.',
        quiz: { q: 'About how loud is a normal conversation?', options: ['60 dB', '6 dB', '600 dB', '16 dB'], a: 0 },
      },
      {
        text: 'The further away you are from a sound source, the quieter the sound sounds. Move closer and it gets louder!',
        quiz: { q: 'What happens to a sound as you move further away from it?', options: ['It gets quieter', 'It gets louder', 'It stays exactly the same', 'It disappears instantly'], a: 0 },
      },
      {
        text: 'Some materials block sound waves from travelling through. These are called sound insulators — and a cardboard box is a good one!',
        quiz: { q: 'Which of these would make good sound insulation?', options: ['A cardboard box', 'A metal fork', 'A wire fence', 'A glass of water'], a: 0 },
      },
      {
        text: 'Unwanted or harmful noise in a place is called noise pollution — like loud traffic outside your window at night.',
        quiz: { q: 'What is unwanted or harmful noise called?', options: ['Noise pollution', 'Sound volume', 'Vibration', 'A decibel'], a: 0 },
      },
      {
        text: 'Scientists use a sound sensor to measure how loud sounds are — a bit like a thermometer, but for sound!',
        quiz: { q: 'What equipment can measure the volume of sounds?', options: ['A sound sensor', 'A thermometer', 'A ruler', 'A magnet'], a: 0 },
      },
    ],
  },
  {
    id: 'states',
    grp: 'science',
    years: [4],
    emoji: '🧊',
    subject: 'science',
    title: 'States of Matter',
    blurb: 'Solids, liquids, gases — and melting snowmen!',
    facts: [
      {
        text: 'Everything around you is made of matter. Matter comes in three states: solid, liquid and gas.',
        quiz: { q: 'What are the three states of matter?', options: ['Solid, liquid and gas', 'Hot, cold and warm', 'Big, small and tiny', 'Hard, soft and rough'], a: 0 },
      },
      {
        text: 'Solids keep their own shape and volume. A brick stays a brick wherever you put it!',
        quiz: { q: 'Which state of matter has a fixed shape and a fixed volume?', options: ['Solid', 'Liquid', 'Gas', 'All three'], a: 0 },
      },
      {
        text: 'Liquids keep the same volume but flow to take the shape of their container — like water in a glass.',
        quiz: { q: 'Which state takes the shape of the bottom of its container?', options: ['Liquid', 'Solid', 'Gas', 'None of them'], a: 0 },
      },
      {
        text: 'Gases spread out to fill the whole of their container. They have no fixed volume — and you often can\'t see them!',
        quiz: { q: 'Which state spreads out to fill the whole of its container?', options: ['Gas', 'Solid', 'Liquid', 'All three'], a: 0 },
      },
      {
        text: 'Heat a solid and it can melt into a liquid. That\'s called melting — it\'s what happens to a snowman in the sun!',
        quiz: { q: 'What is it called when a solid changes into a liquid?', options: ['Melting', 'Freezing', 'Evaporation', 'Condensation'], a: 0 },
      },
      {
        text: 'Ice melts into water at 0°C. Liquid water stays liquid between 0°C and 100°C.',
        quiz: { q: 'At what temperature does ice melt into liquid water?', options: ['0°C', '100°C', '50°C', '10°C'], a: 0 },
      },
      {
        text: 'Cool a liquid and it can freeze into a solid. That\'s how water becomes ice in the freezer.',
        quiz: { q: 'What is it called when a liquid changes into a solid?', options: ['Freezing', 'Melting', 'Boiling', 'Evaporation'], a: 0 },
      },
      {
        text: 'Evaporation is when a liquid changes into a gas. It\'s how wet washing dries on the line — and it can happen at any temperature!',
        quiz: { q: 'What process causes wet washing to dry on a line?', options: ['Evaporation', 'Freezing', 'Melting', 'Condensation'], a: 0 },
      },
      {
        text: 'Condensation is when a gas changes back into a liquid. It\'s why mirrors and windows steam up in a hot bathroom!',
        quiz: { q: 'What process makes mirrors and windows steam up?', options: ['Condensation', 'Evaporation', 'Melting', 'Freezing'], a: 0 },
      },
      {
        text: 'Butter, chocolate and candle wax are solids that melt when they get warm. Lava is a liquid that cools into solid rock.',
        quiz: { q: 'Which of these is a solid that melts when warmed?', options: ['Chocolate', 'A rock', 'A glass window', 'A metal spoon'], a: 0 },
      },
      {
        text: 'We measure temperature in degrees Celsius (°C) using a thermometer.',
        quiz: { q: 'What do we use to measure temperature?', options: ['A thermometer', 'A ruler', 'A sound sensor', 'A set of scales'], a: 0 },
      },
    ],
  },
  {
    id: 'foodchains',
    grp: 'science',
    years: [4],
    emoji: '🐛',
    subject: 'science',
    title: 'Food Chains',
    blurb: 'Who eats whom — producers, predators and prey!',
    facts: [
      {
        text: 'A food chain shows how living things depend on each other for food. The arrows mean "is food for" — they point from the food to the eater.',
        quiz: { q: 'What do the arrows in a food chain mean?', options: ['Is food for', 'Is bigger than', 'Lives near', 'Is faster than'], a: 0 },
      },
      {
        text: 'Food chains start with a producer — a plant that makes its own food using sunlight. This is called photosynthesis.',
        quiz: { q: 'What do we call the living thing at the start of a food chain?', options: ['The producer', 'The predator', 'The prey', 'The habitat'], a: 0 },
      },
      {
        text: 'Consumers are animals that eat other living things. Herbivores eat only plants, carnivores eat only other animals, and omnivores eat both!',
        quiz: { q: 'What is an animal that eats only plants called?', options: ['A herbivore', 'A carnivore', 'An omnivore', 'A producer'], a: 0 },
      },
      {
        text: 'In the chain cabbage leaf → caterpillar → bird, the caterpillar eats the cabbage and the bird eats the caterpillar. The bird is the predator.',
        quiz: { q: 'In cabbage → caterpillar → bird, which living thing is the predator?', options: ['The bird', 'The cabbage', 'The caterpillar', 'All of them'], a: 0 },
      },
      {
        text: 'Some animals are both predator and prey — a frog hunts insects, but bigger animals hunt the frog!',
        quiz: { q: 'What does it mean when an animal is both predator and prey?', options: ['It hunts others and is hunted too', 'It only eats plants', 'It makes its own food', 'It lives in water'], a: 0 },
      },
      {
        text: 'Prey is the animal that gets hunted and eaten. A robin eating a worm is a predator eating its prey.',
        quiz: { q: 'What is prey?', options: ['An animal that is hunted and eaten', 'An animal that does the hunting', 'A plant that makes food', 'A type of habitat'], a: 0 },
      },
      {
        text: 'Changing one thing in a food chain affects all the other living things in it — everything is connected.',
        quiz: { q: 'What happens if one living thing in a food chain disappears?', options: ['All the others are affected', 'Nothing changes', 'The chain gets longer', 'Plants stop growing'], a: 0 },
      },
      {
        text: 'If a plant or animal dies out completely, it is extinct — there are no more of them left alive on Earth.',
        quiz: { q: 'What does extinct mean?', options: ['No more are alive anywhere', 'It is very old', 'It is asleep', 'It has moved house'], a: 0 },
      },
      {
        text: 'A habitat is the place where plants and animals live. When habitats change, the numbers of living things there can change too.',
        quiz: { q: 'What is a habitat?', options: ['The place where plants and animals live', 'A type of food', 'A kind of weather', 'A food chain'], a: 0 },
      },
    ],
  },
  {
    id: 'circuits',
    grp: 'science',
    years: [4],
    emoji: '🔌',
    subject: 'science',
    title: 'Electrical Circuits',
    blurb: 'Cells, wires, switches — make the loop complete!',
    facts: [
      {
        text: 'A circuit is a loop that electricity flows around. The parts of a circuit — cells, bulbs, buzzers, motors, wires and switches — are called components.',
        quiz: { q: 'What are the parts of a circuit called?', options: ['Components', 'Ingredients', 'Instruments', 'Segments'], a: 0 },
      },
      {
        text: 'A cell provides the power, like a battery. Wires let electricity flow between components — one wire connects to each end of the cell.',
        quiz: { q: 'What does a cell do in a circuit?', options: ['Provides power', 'Makes light', 'Breaks the loop', 'Measures electricity'], a: 0 },
      },
      {
        text: 'A complete circuit has no gaps, so electricity can flow all the way round. When everything is connected in one loop, it is called a series circuit.',
        quiz: { q: 'What is a complete circuit?', options: ['A loop with no gaps', 'A loop with a gap', 'A circle drawn on paper', 'A circuit with no wires'], a: 0 },
      },
      {
        text: 'A switch breaks the loop by making a gap, so the electricity cannot flow. That is how switches turn things off!',
        quiz: { q: 'How does a switch turn something off?', options: ['It makes a gap so electricity cannot flow', 'It uses up the electricity', 'It makes the wires longer', 'It cools the cell'], a: 0 },
      },
      {
        text: 'Conductors let electricity flow through them — metals are good conductors, like a metal spoon. Insulators block electricity.',
        quiz: { q: 'Which of these is the best conductor of electricity?', options: ['A metal spoon', 'A wooden ruler', 'A plastic bag', 'A rubber band'], a: 0 },
      },
      {
        text: 'If you put an insulator into a circuit with a motor, the motor will not turn — the electricity cannot get through.',
        quiz: { q: 'What happens if an insulator is put in a circuit with a motor?', options: ['The motor will not turn', 'The motor spins faster', 'The motor makes light', 'The motor turns backwards'], a: 0 },
      },
      {
        text: 'Different components do different jobs: bulbs make light, buzzers make sound, and motors make things move.',
        quiz: { q: 'Which component makes a sound?', options: ['A buzzer', 'A bulb', 'A cell', 'A wire'], a: 0 },
      },
      {
        text: 'Electricians are the people who investigate and fix problems with electricity and appliances — electricity can be dangerous, so leave it to them!',
        quiz: { q: 'Who should investigate problems with electrical appliances?', options: ['An electrician', 'A builder', 'A chef', 'A pilot'], a: 0 },
      },
    ],
  },
];
