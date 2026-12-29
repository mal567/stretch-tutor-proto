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
    years: [4],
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
  {
    id: 'plants',
    grp: 'science',
    years: [3],
    emoji: '🌱',
    subject: 'science',
    title: 'Plants',
    blurb: 'Roots, flowers and how plants grow!',
    facts: [
      {
        text: 'Roots usually grow below the surface of the soil, and they absorb (soak up) water and nutrients. Tiny root hairs help them absorb as much water as possible.',
        quiz: { q: 'What do roots absorb from the soil?', options: ['Water and nutrients', 'Sunlight', 'Seeds', 'Oxygen only'], a: 0 },
      },
      {
        text: 'Nutrients are substances that plants and animals need to grow and stay healthy.',
        quiz: { q: 'What are nutrients?', options: ['Substances living things need to grow', 'Types of rock', 'Kinds of weather', 'Parts of a flower'], a: 0 },
      },
      {
        text: 'Roots do NOT make food for the plant — that job belongs to the green leaves, using sunlight.',
        quiz: { q: 'Which of these is NOT a job of roots?', options: ['Making food for the plant', 'Absorbing water', 'Holding the plant in the soil', 'Taking in nutrients'], a: 0 },
      },
      {
        text: 'The function of flowers is to help the plant reproduce — flowers are where seeds are made.',
        quiz: { q: 'In which part of a plant are seeds made?', options: ['The flower', 'The roots', 'The stem', 'The soil'], a: 0 },
      },
      {
        text: 'Pollination happens when pollen is transferred from the male parts of a flower to the female part. Brightly coloured petals help animals find the flowers and pollinate them!',
        quiz: { q: 'Why are flower petals often brightly coloured?', options: ['To help animals find and pollinate them', 'To scare animals away', 'To absorb more water', 'To make the plant taller'], a: 0 },
      },
      {
        text: 'Plants need air, light, water, nutrients from the soil and room to grow. Different plants need different conditions — requirements vary from plant to plant.',
        quiz: { q: 'Which of these do plants need to grow?', options: ['Air, light, water and nutrients', 'Only sunlight', 'Only soil', 'Only warmth'], a: 0 },
      },
      {
        text: 'Different habitats suit different plants: a desert suits plants that need very little water and hot temperatures, while a pond suits plants that need lots of water.',
        quiz: { q: 'Which habitat suits a plant that needs very little water and hot temperatures?', options: ['A desert', 'A pond', 'A rainforest', 'A glacier'], a: 0 },
      },
      {
        text: 'A life cycle is the way a living thing changes as it grows older — plants have life cycles too!',
        quiz: { q: 'What is a life cycle?', options: ['The way a living thing changes as it ages', 'A type of flower', 'A plant root', 'A weather pattern'], a: 0 },
      },
    ],
  },
  {
    id: 'light',
    grp: 'science',
    years: [3],
    emoji: '💡',
    subject: 'science',
    title: 'Light & Shadows',
    blurb: 'Blocking light, bouncing light and making shadows!',
    facts: [
      {
        text: 'A shadow is formed on a surface when an object blocks light from a light source.',
        quiz: { q: 'How is a shadow formed?', options: ['When an object blocks light', 'When light bounces off a mirror', 'When water evaporates', 'When the Sun sets'], a: 0 },
      },
      {
        text: 'Opaque materials do not let light pass through them — and they make the darkest shadows.',
        quiz: { q: 'Which materials make the darkest shadows?', options: ['Opaque materials', 'Transparent materials', 'Translucent materials', 'All materials equally'], a: 0 },
      },
      {
        text: 'Transparent materials let light through so we can see clearly through them — like window glass. Translucent materials let only some light through.',
        quiz: { q: 'What is special about transparent materials?', options: ['We can see clearly through them', 'They block all light', 'They make their own light', 'They are always colourful'], a: 0 },
      },
      {
        text: 'The shape of a shadow depends on the shape of the object that is blocking the light.',
        quiz: { q: 'What does the shape of a shadow depend on?', options: ['The shape of the object blocking the light', 'The colour of the object', 'The temperature', 'The time of year'], a: 0 },
      },
      {
        text: 'The closer an object is to a light source, the bigger its shadow. Move it further away and the shadow gets smaller.',
        quiz: { q: 'What happens to a shadow when the object moves further from the light source?', options: ['It gets smaller', 'It gets bigger', 'It disappears', 'It changes colour'], a: 0 },
      },
      {
        text: 'Reflection happens when light bounces off a surface — the surface is the top or outside layer of something.',
        quiz: { q: 'What is reflection?', options: ['Light bouncing off a surface', 'Light being blocked', 'Light making heat', 'Light changing colour'], a: 0 },
      },
      {
        text: 'The Sun is a natural light source. Fire is too — and some light sources, like torches and bulbs, are made by humans.',
        quiz: { q: 'Which of these is a natural light source?', options: ['The Sun', 'A torch', 'A light bulb', 'A street lamp'], a: 0 },
      },
      {
        text: 'Light from the Sun can be dangerous — never look directly at it, and protect your eyes with hats and sunglasses.',
        quiz: { q: 'Why should we protect our eyes from the Sun?', options: ['Its light can be dangerous', 'It makes us sleepy', 'It changes our hair', 'It makes shadows'], a: 0 },
      },
    ],
  },
  {
    id: 'forces',
    grp: 'science',
    years: [3],
    emoji: '🧲',
    subject: 'science',
    title: 'Forces & Magnets',
    blurb: 'Pushes, pulls, friction and magnet magic!',
    facts: [
      {
        text: 'Forces are pushes and pulls. Rowing a boat uses both — you pull the oars and push the water!',
        quiz: { q: 'Which activity uses both pushing and pulling?', options: ['Rowing a boat', 'Reading a book', 'Sleeping', 'Listening to music'], a: 0 },
      },
      {
        text: 'Friction is a force that slows moving objects down — it acts between surfaces that touch.',
        quiz: { q: 'What does friction do to moving objects?', options: ['Slows them down', 'Speeds them up', 'Makes them float', 'Changes their colour'], a: 0 },
      },
      {
        text: 'Magnets attract some metals. Steel is magnetic because it contains iron.',
        quiz: { q: 'Why is steel magnetic?', options: ['Because it contains iron', 'Because it is shiny', 'Because it is heavy', 'Because it is cold'], a: 0 },
      },
      {
        text: 'A bar magnet has two ends: a north-seeking pole (N) and a south-seeking pole (S).',
        quiz: { q: 'What does the S on the end of a bar magnet stand for?', options: ['South-seeking', 'North-seeking', 'Silver', 'Static'], a: 0 },
      },
      {
        text: 'If two magnets repel each other, they move away from each other.',
        quiz: { q: 'What do two magnets do when they repel each other?', options: ['Move away from each other', 'Stick together', 'Disappear', 'Make light'], a: 0 },
      },
      {
        text: 'Magnets do not need to touch an object to cause a force — a force that acts without touching is called a non-contact force.',
        quiz: { q: 'What is a non-contact force?', options: ['A force that works without touching', 'A force that needs a big push', 'A force made by water', 'A force that only works upstairs'], a: 0 },
      },
      {
        text: 'Hang a bar magnet from a piece of string and it spins freely until one end faces north and the other faces south!',
        quiz: { q: 'What happens when a bar magnet hangs freely from string?', options: ['It turns until one end faces north', 'It falls off the string', 'It melts', 'It stops being magnetic'], a: 0 },
      },
    ],
  },
  {
    id: 'space',
    grp: 'science',
    years: [5],
    emoji: '🪐',
    subject: 'science',
    title: 'Earth, Sun & Space',
    blurb: 'Our planet, our star and why we have night!',
    facts: [
      {
        text: 'Earth is approximately a sphere — ball-shaped — just like the Sun and the Moon.',
        quiz: { q: 'What shape is Earth?', options: ['A sphere', 'A cube', 'A flat circle', 'A cylinder'], a: 0 },
      },
      {
        text: 'Earth orbits (travels around) the Sun. The Sun is a star, and our primary source of heat and light.',
        quiz: { q: 'What is the Sun?', options: ['A star', 'A planet', 'A moon', 'A comet'], a: 0 },
      },
      {
        text: 'Day and night happen because Earth spins — rotates — on its axis, an imaginary line through its centre. One full spin takes 24 hours.',
        quiz: { q: 'Why do we have day and night?', options: ['Because Earth spins on its axis', 'Because the Sun switches off', 'Because the Moon covers the Sun', 'Because clouds move'], a: 0 },
      },
      {
        text: 'At night time, our part of Earth is facing away from the Sun.',
        quiz: { q: 'Why is it night time where we live?', options: ['Our part of Earth faces away from the Sun', 'The Sun hides behind the Moon', 'The Sun goes to sleep', 'Earth stops spinning'], a: 0 },
      },
      {
        text: 'The Sun only appears to move across the sky each day because Earth is rotating.',
        quiz: { q: 'Why does the Sun seem to move across the sky?', options: ['Because Earth is rotating', 'Because the Sun orbits Earth', 'Because clouds push it', 'Because the Moon pulls it'], a: 0 },
      },
      {
        text: 'The North Pole and South Pole are at the top and bottom of Earth.',
        quiz: { q: 'Where are the North and South Poles?', options: ['At the top and bottom of Earth', 'In the middle of Earth', 'On the Moon', 'Only under the sea'], a: 0 },
      },
      {
        text: 'Scientists who study space are called astronomers, and they use telescopes to find out more about objects in space.',
        quiz: { q: 'What do you call a scientist who studies space?', options: ['An astronomer', 'A biologist', 'A chemist', 'A geologist'], a: 0 },
      },
      {
        text: 'Evidence that Earth is round: when a ship sails towards you from over the horizon, you see the top of it first! Long ago some people thought Earth was at the centre of everything — scientific ideas change as evidence grows.',
        quiz: { q: 'Which evidence helps show that Earth is round?', options: ['You see the top of a ship first as it approaches over the horizon', 'Shadows are dark', 'The Sun is bright', 'Mountains are tall'], a: 0 },
      },
    ],
  },
  {
    id: 'classify',
    grp: 'science',
    years: [6],
    emoji: '🔍',
    subject: 'science',
    title: 'Classifying Living Things',
    blurb: 'Sorting life into groups — from Linnaeus to microbes!',
    facts: [
      {
        text: 'To classify means to sort things into groups. Scientists classify living things using their observable characteristics — things we can see and observe.',
        quiz: { q: 'What do scientists use to classify living things into groups?', options: ['Their observable characteristics', 'Their names only', 'Their size only', 'Where they live only'], a: 0 },
      },
      {
        text: 'An organism is a living thing.',
        quiz: { q: 'What is an organism?', options: ['A living thing', 'A type of rock', 'A scientific tool', 'A plant root'], a: 0 },
      },
      {
        text: 'Vertebrates are animals with backbones. Invertebrates are animals without backbones.',
        quiz: { q: 'What is a vertebrate?', options: ['An animal with a backbone', 'An animal without a backbone', 'A type of plant', 'A micro-organism'], a: 0 },
      },
      {
        text: 'Carl Linnaeus developed the systems for classifying and naming organisms that we still use today — the binomial system gives each organism a two-part name.',
        quiz: { q: 'What is Carl Linnaeus famous for?', options: ['Developing systems for classifying and naming organisms', 'Discovering penicillin', 'Inventing the telescope', 'Mapping the Moon'], a: 0 },
      },
      {
        text: 'Micro-organisms are tiny living things — bacteria can be found almost everywhere. Some micro-organisms are helpful and some are harmful.',
        quiz: { q: 'Which statement about micro-organisms is correct?', options: ['Some are helpful and some are harmful', 'They are all harmful', 'They are all plants', 'They are all visible to the naked eye'], a: 0 },
      },
      {
        text: 'Decomposers are micro-organisms and small animals that break down dead plants and animals — they turn waste into compost!',
        quiz: { q: 'What do decomposers do?', options: ['Break down dead plants and animals', 'Make sunlight', 'Hunt prey', 'Produce rain'], a: 0 },
      },
      {
        text: 'Penicillin, an antibiotic that comes from fungi, was discovered by Dr Alexander Fleming in 1928 — one of the greatest scientific achievements of the 1900s.',
        quiz: { q: 'Who first discovered penicillin in 1928?', options: ['Dr Alexander Fleming', 'Carl Linnaeus', 'Isaac Newton', 'Charles Darwin'], a: 0 },
      },
    ],
  },
  {
    id: 'circulatory',
    grp: 'science',
    years: [6],
    emoji: '❤️',
    subject: 'science',
    title: 'The Circulatory System',
    blurb: 'Your heart, blood and the body\'s delivery service!',
    facts: [
      {
        text: 'The circulatory system is the heart, blood vessels and blood working together.',
        quiz: { q: 'Which parts work together in the circulatory system?', options: ['The heart, blood vessels and blood', 'The brain and nerves', 'The lungs and stomach', 'The bones and muscles'], a: 0 },
      },
      {
        text: 'Blood vessels are the tubes that carry blood around the body.',
        quiz: { q: 'What are blood vessels?', options: ['Tubes that carry blood around the body', 'Tubes that carry air', 'Muscles in the arm', 'Bones in the leg'], a: 0 },
      },
      {
        text: 'Blood delivers oxygen and nutrients to all parts of the body.',
        quiz: { q: 'What does blood deliver to all parts of the body?', options: ['Oxygen and nutrients', 'Sunlight and water', 'Sound and light', 'Only water'], a: 0 },
      },
      {
        text: 'Blood also transports carbon dioxide to the lungs so it can be removed from the body.',
        quiz: { q: 'What does blood transport to the lungs to be removed?', options: ['Carbon dioxide', 'Oxygen', 'Nutrients', 'Digested food'], a: 0 },
      },
      {
        text: 'Veins are blood vessels that return blood low in oxygen back to the heart.',
        quiz: { q: 'What do veins do?', options: ['Return blood low in oxygen to the heart', 'Carry food to the stomach', 'Make new blood', 'Pump air into the lungs'], a: 0 },
      },
      {
        text: 'A model is a representation that helps us understand something — like using a sieve to model part of the digestive system.',
        quiz: { q: 'What is a model in science?', options: ['A representation that helps us understand something', 'A fashion display', 'A small toy', 'A type of graph'], a: 0 },
      },
    ],
  },
];
