import { RUMBLE, EXTRA_GUESTS } from "./more.js";
export { DARES, EXTRA_SCENES } from "./more.js";

// Everything the game says. To add a story, copy the shape of "lostpurr" in STORIES.
// {c} becomes the rolling cat's name. fx: ouch, treat, next (+1 die next roll), heal, star.

export const COATS = [
  ["tabby", "Tabby"], ["bw", "Black & white"], ["ginger", "Ginger"], ["grey", "Grey"],
  ["black", "Black"], ["white", "White"], ["calico", "Patchwork"], ["siamese", "Dark-eared"],
  ["blue", "Magic blue"], ["pink", "Magic pink"],
];

export const TRAIT_INFO = {
  paws: { name: "Paws", icon: "🐾", hint: "run, climb, pounce" },
  whiskers: { name: "Whiskers", icon: "🔍", hint: "notice, sneak, puzzle" },
  heart: { name: "Heart", icon: "💛", hint: "befriend, comfort, be brave" },
};

export const GOODS = ["climbing", "sneaking", "sniffing things out", "making friends", "telling jokes", "jumping",
  "hiding", "finding food", "being very cute", "listening", "digging", "swimming (weirdly)", "singing", "remembering"];
export const QUIRKS = ["scared of puddles", "always sleepy", "can't resist a leaf", "very dramatic", "talks too much",
  "thinks they're a tiger", "gets the giggles", "must sniff everything", "hates being ignored", "bossy about naps",
  "collects sticks", "always hungry"];
export const SPARKS = [
  { id: "glow", icon: "✨", name: "Glow", hint: "shine as bright as a lantern" },
  { id: "float", icon: "🎈", name: "Float", hint: "drift up like a balloon" },
  { id: "vanish", icon: "👻", name: "Vanish", hint: "turn invisible (except the tail)" },
  { id: "grow", icon: "🐘", name: "Big & Small", hint: "grow huge or shrink tiny" },
  { id: "plants", icon: "🌱", name: "Green Paws", hint: "make plants grow and move" },
  { id: "frost", icon: "❄️", name: "Frost Breath", hint: "freeze puddles, make snow" },
  { id: "zoom", icon: "⚡", name: "Zoomies", hint: "run faster than anyone can see" },
  { id: "copy", icon: "🎭", name: "Copycat", hint: "sound or look like anything" },
  { id: "moon", icon: "🌙", name: "Moon Bubble", hint: "make a bubble that keeps friends safe" },
  { id: "rainbow", icon: "🌈", name: "Rainbow Slide", hint: "make a slide out of light" },
];
export const CAT_NAMES = ["Biscuit", "Pickle", "Thistle", "Moonbeam", "Captain Fluff", "Waffles", "Pebble", "Marmalade",
  "Socks", "Turnip", "Comet", "Noodle", "Bramble", "Sir Pounce", "Dumpling", "Twig", "Rocket", "Button", "Custard", "Nettle"];

export const BANDS = {
  uhoh: { title: "Uh-oh!", sub: "It goes wrong, but {c} learns something: +1 star" },
  but: { title: "Yes, but...", sub: "It works, with a snag" },
  yes: { title: "Yes!", sub: "It works" },
  wow: { title: "Yes, and wow!", sub: "It works, and something brilliant happens too" },
};

const o = (t, fx) => ({ t, fx });
export const OUTCOMES = {
  uhoh: {
    paws: [o("{c} trips over their own tail and rolls to a stop, upside down.", "ouch"),
      o("{c} lands in something squelchy. Nobody wants to stand next to them now."),
      o("{c} jumps, misses, and hangs there by one claw looking embarrassed.", "ouch"),
      o("{c} goes the wrong way at top speed. Everyone has to fetch them."),
      o("A branch goes TWANG and pings {c} on the nose.", "ouch"),
      o("{c}'s quirk takes over at the worst moment. Act it out!", "treat")],
    whiskers: [o("{c} follows a very exciting clue. It is their own footprint."),
      o("{c} sneaks silently, then sneezes. Everything looks round."),
      o("{c} pokes their nose in a hole. Something pokes back.", "ouch"),
      o("{c} is certain. {c} is completely wrong."),
      o("{c} walks into a post while looking for clues.", "ouch"),
      o("{c}'s quirk takes over at the worst moment. Act it out!", "treat")],
    heart: [o("{c} says the wrong thing. There is a very long silence."),
      o("{c} tries a friendly head-bump. It is much too hard.", "ouch"),
      o("{c}'s brave speech comes out as a tiny squeak."),
      o("{c} gets a hiss and a grumpy swat for their trouble.", "ouch"),
      o("Everyone misunderstands, and now they think {c} wants to fight a goose."),
      o("{c}'s quirk takes over at the worst moment. Act it out!", "treat")],
  },
  but: {
    paws: [o("{c} does it, but lands with a bump.", "ouch"), o("{c} does it, but makes a huge noise."),
      o("{c} does it, but gets stuck and needs a friend to pull them out."),
      o("{c} does it, but is now covered in mud, leaves, or both."),
      o("{c} does it, but something falls over behind them. What was it?")],
    whiskers: [o("{c} works it out, but somebody saw them do it."), o("{c} finds it, but it's only half of what they need."),
      o("{c} spots it, but gets a prickle in one paw.", "ouch"),
      o("{c} is right, but it takes ages and everyone is hungry."),
      o("{c} finds the answer, and also a brand new question. What is it?")],
    heart: [o("They agree, but they want a favour first."), o("They like {c} so much they won't stop following."),
      o("They listen, but they need {c} to sing a song first. Any song."),
      o("They help, but tell everybody {c}'s secret. What is it?"),
      o("It works, but it takes all {c}'s courage. Phew.", "ouch")],
  },
  yes: {
    paws: [o("{c} does it perfectly and pretends it was easy."), o("One leap, one twist, done."),
      o("{c} moves like a shadow with whiskers."), o("{c} makes it look like dancing.")],
    whiskers: [o("{c}'s whiskers twitch. Got it!"), o("{c} notices the one thing nobody else did."),
      o("Click! It all makes sense to {c}."), o("{c} slips past without a sound.")],
    heart: [o("{c} says exactly the right thing."), o("A slow blink from {c}, and a slow blink back. Friends."),
      o("{c} stands tall, and everyone feels braver."), o("{c} listens properly, and that is all it took.")],
  },
  wow: {
    paws: [o("Incredible! {c} even grabs a treat on the way past.", "treat"),
      o("So good that {c} feels unstoppable: +1 die next roll.", "next"),
      o("{c} does it with a triple somersault. A passing crow applauds.", "treat"),
      o("{c} does it so smoothly that an old ouchie stops hurting.", "heal")],
    whiskers: [o("{c} finds it, and a hidden treat behind it!", "treat"),
      o("{c} sees three steps ahead: +1 die next roll.", "next"),
      o("{c} spots a secret short cut. Where does it go?", "next"),
      o("{c} discovers something that will be useful later. Decide what!", "star")],
    heart: [o("They love {c}. They give the group a treat.", "treat"),
      o("They'll come running if {c} ever needs help: +1 die next roll.", "next"),
      o("It is so kind that {c} feels better too.", "heal"),
      o("Everyone cheers. {c} earns an extra star.", "star")],
  },
};

const a = (label, trait, diff, uhoh, but, yes, wow) => ({ label, trait, diff, uhoh, but, yes, wow });

export const STORIES = {
  lostpurr: {
    title: "The Lost Purr",
    blurb: "Every cat in the Valley has lost their purr. Find out who took it, and get it back.",
    chapters: [
      {
        title: "The Quiet Morning",
        find: "Find a starting place: a gate, a sign or a bench. This is the edge of the Valley. Give it a name.",
        read: [
          "This morning, something is wrong in the Valley. The birds are singing. The wind is blowing. But one sound is missing.",
          "No cat can purr. Not one. You try. All that comes out is a tiny puff of air: fff.",
          "A very small kitten called Dot is sitting by the path. \"I woke up and it was gone,\" she sniffs. \"And I heard someone tiptoeing away.\"",
        ],
        ask: "Everybody try to purr. What sound does your cat make instead?",
        acts: [
          a("Cheer up Dot so she can remember more", "heart", "easy", "Dot cries louder. Now everyone is a bit sad.", "Dot cheers up, but insists on riding on {c}'s back.", "Dot smiles. \"It smelled like rain, and it was humming a sad song.\"", "Dot giggles, remembers everything, and gives {c} her lucky button."),
          a("Hunt for clues on the ground", "whiskers", "normal", "{c} finds a clue! No, it's a crisp packet.", "There is a trail of silver dust, but it makes {c} sneeze.", "Silver dust, soft as flour, leading down the path.", "Silver dust, and a tiny round footprint with no claws. Not a cat!"),
          a("Climb something and look out", "paws", "normal", "{c} climbs up, then can't remember how to climb down.", "{c} sees a silver glimmer far off, then slides down rather fast.", "From up high, {c} sees a silver trail winding ahead.", "{c} sees the trail, and a small grey shape hurrying away with a jar!"),
        ],
        end: ["The silver dust leads along the path. Whoever took the purrs went this way.", "\"Please bring my purr back,\" says Dot. \"It was only little.\"", "Tails up. Off you go!"],
      },
      {
        title: "The Hungry Witness",
        find: "Find somewhere a hungry cat would wait: a bin, a bench, a bush, a shop or a picnic spot.",
        guest: "archie",
        read: [
          "The silver dust stops. In the middle of the path sits a big black-and-white cat, licking his lips.",
          "\"I'm Archie,\" he says. \"I haven't eaten for ages. Not since breakfast. And second breakfast.\"",
          "\"Someone dropped a map just here. It smelled of fish. So I ate it.\" He burps. \"Well. Half of it.\"",
        ],
        ask: "What food would your cat offer Archie? What is the most disgusting thing he would still eat?",
        acts: [
          a("Offer Archie an amazing pretend feast", "heart", "easy", "Archie sniffs. \"Is that ALL?\" He lies down on the map.", "Archie agrees, but only if {c} promises him dinner every day for a week.", "Archie is so happy that he hands over his half of the map.", "Archie declares {c} his best friend and shares a snack from his secret stash."),
          a("Sneak the map out from under him", "whiskers", "normal", "Archie rolls over. {c} is now a cushion.", "{c} gets it, but Archie wakes up and wants a story to make up for it.", "Slowly... slowly... got it! He never stopped snoring.", "{c} gets the map AND finds a fish biscuit stuck to the back."),
          a("Challenge him to a race for it", "paws", "normal", "Archie doesn't race. Archie sits. {c} runs off alone.", "{c} wins, but Archie tells everyone it was a draw.", "{c} wins easily. Archie stopped halfway for a snack.", "{c} wins by miles, and Archie is so impressed he teaches everyone the Belly Flop."),
        ],
        end: ["The half map shows a path, a hiding place, and a drawing of a shy cat with stripes.", "\"That's Seamus,\" says Archie. \"He knows every secret path. But he's shy. Don't shout. And if you find any cheese...\"", "Archie waves goodbye with a sausage. Nobody knows where he got the sausage."],
      },
      {
        title: "The Shy Guide",
        find: "Find a really good hiding place: a hedge, a hollow, a big tree or a dark corner. Look, but don't climb in.",
        guest: "seamus",
        read: [
          "The map ends here. It's very still. Then you see it: the tip of a stripy tail, sticking out.",
          "\"There's nobody here,\" says a small voice. \"Definitely not a cat called Seamus.\"",
          "Seamus knows the secret way. But loud noises make him vanish, and he has had a frightening morning.",
        ],
        ask: "Can everyone walk twenty steps without making a sound? If you manage it, Seamus creeps out: add a treat.",
        challenge: true,
        acts: [
          a("Sit down quietly and wait for him", "heart", "easy", "{c}'s tummy rumbles like thunder. The tail disappears.", "Seamus comes out, but only as far as his ears.", "Seamus creeps out and touches noses with {c}.", "Seamus comes out and tells {c} a secret he has never told anyone."),
          a("Work out what frightened him", "whiskers", "normal", "{c} guesses \"a cucumber?\" Now Seamus is scared of cucumbers too.", "It was the thief, but Seamus only saw its shadow.", "\"It was small and grey,\" he whispers. \"It was crying.\"", "\"It was small and grey and crying. And I think it was lonelier than me.\""),
          a("Make him laugh with a silly trick", "paws", "normal", "{c} falls over with a CRASH. Seamus goes up a tree.", "Seamus laughs, then gets hiccups, and now he can't sneak.", "Seamus snorts with laughter. He forgets to be scared.", "Seamus laughs so much that he does a trick too, and it's brilliant."),
        ],
        star: {
          who: "indy", first: true,
          read: ["The light goes silvery. A tabby cat made of starlight is sitting beside you. One eye is closed. The other is very bright.", "\"I'm Indy,\" she purrs, and it is the first purr you have heard all day. \"I only ever needed one eye. You just have to really look.\"", "Indy looks at something nearby. Then, softly as snow, she is gone."],
          ask: "Everyone find one tiny thing nobody else has noticed. It points the way. Add a treat.",
        },
        end: ["\"The one you want lives past the wild cats,\" says Seamus. \"In the quietest place there is.\"", "He walks with you as far as he dares. Then he does something very brave: he says goodbye out loud."],
      },
      {
        title: "The Bracken Crew and the Puddle Crew",
        find: "Find an edge: a wall, a stream, a hedge, a fence, or where one kind of ground meets another.",
        read: [
          "This is the border. On one side live the Bracken Crew: wild cats with leaves in their fur. On the other live the Puddle Crew, who are always damp and proud of it.",
          "They are nose to nose, tails like bottle brushes. \"YOU stole our purrs!\" \"No, YOU stole OUR purrs!\"",
          "The only way on is straight through the middle.",
        ],
        ask: "Which crew would your cat belong to? What is that crew's most important rule?",
        acts: [
          a("Get both leaders to listen", "heart", "normal", "Both leaders turn round. Now they're cross with {c}.", "They stop shouting, but only if {c} judges a staring contest.", "\"You lost yours as well?\" The two leaders look at their paws. \"Oh.\"", "The leaders touch noses. For the first time in years, the crews share supper."),
          a("Prove that neither crew did it", "whiskers", "normal", "{c}'s clever explanation takes so long that half of them fall asleep.", "They believe {c}, but now they all want to come too.", "{c} shows them the silver dust. No wild cat leaves tracks like that.", "{c} proves it so well that both crews make {c} an honorary member."),
          a("Dash through the middle", "paws", "hard", "Boing. {c} bounces off a very large Puddle cat.", "{c} makes it through wearing somebody's leaf hat.", "Under, over, through! {c} is past before they can blink.", "{c} is so fast that both crews cheer, and forget why they were fighting."),
        ],
        end: ["The two crews step back and make a path between them.", "\"Go to the quiet place,\" says the Bracken leader. \"And if you get our purrs back,\" says the Puddle leader, \"we'll purr for you first.\""],
      },
      {
        title: "The Hush",
        find: "Find the quietest place you can. Everyone stand still and listen for ten seconds. What can you hear?",
        guest: "hush",
        star: {
          who: "hoot", first: true,
          read: ["Before you go in, a warm light curls around your paws. A tabby cat made of stars is grinning at you.", "\"Hello! I'm Hoot,\" she says. \"I'm just here to say you're doing really well. Being scared and going anyway? That's the bravest kind of brave.\"", "She gives each of you a starry head-bump, and fades with a wink."],
          ask: "Everyone gets a real head-bump, hug or high five. Every cat heals one ouchie.",
          heal: true,
        },
        read: [
          "In the quiet place sits a small, round creature made of mist. It's hugging a jar of tiny golden lights. Every light is a purr.",
          "\"Don't look at me,\" it whispers. \"I'm the Hush. I live in all the quiet places. I heard you purring to each other, every night.\"",
          "\"Nobody has ever purred at me.\"",
        ],
        ask: "Before anyone rolls: how does your cat feel about the Hush now?",
        acts: [
          a("Be kind: ask the Hush to be your friend", "heart", "normal", "The Hush hugs the jar tighter. \"You're only saying that.\" Try showing it instead.", "\"Really?\" says the Hush. It opens the jar a tiny crack. It needs one more kind thing.", "The Hush puts down the jar, and holds out a small misty paw.", "The Hush hugs {c}. Mist goes everywhere. The lid flies off with a POP!"),
          a("Be clever: offer the Hush a better deal", "whiskers", "normal", "The Hush is confused by the deal. So is {c}, actually.", "It agrees, if someone visits every week. Who will it be?", "\"One purr a night, given, not taken?\" The Hush nods. \"That's fairer.\"", "The Hush loves the plan so much that it offers to guard the Valley's sleep forever."),
          a("Be brave: grab the jar and let the purrs out", "paws", "hard", "{c} slides past the jar and into a bush.", "Got it! But the Hush begins to cry. What do you do?", "{c} leaps, the lid spins off, and golden lights pour out like bees.", "The jar opens in mid-air. One light floats back, all by itself, to the Hush."),
        ],
        end: [
          "The golden lights whirl up into the air. One finds Archie, who is eating. One finds Seamus, who is hiding. One tiny one finds Dot.",
          "And one finds each of you. You take a breath, and...",
          "Everybody PURR, as loudly as you can!",
          "The Hush listens with its eyes shut. And then, from somewhere deep in the mist, comes a very small, very wobbly, brand new sound. Prrr?",
        ],
      },
    ],
  },
  rumble: RUMBLE,
  free: {
    title: "Free walk",
    blurb: "No set story. Use Spot it! and see what happens.",
    chapters: [{
      title: "Wherever the path goes",
      find: "Point at the next interesting thing you see, then tap Spot it! below.",
      read: ["The Valley is wide and full of secrets. Today there is no map and no plan. Just paws, a path, and whatever is round the next corner."],
      ask: "What is your cat hoping to find today?",
      acts: [
        a("Race to the next landmark", "paws", "easy", "{c} runs the wrong way.", "{c} wins, but is now out of puff.", "{c} gets there first.", "{c} gets there so fast there's time for a nap."),
        a("Look for a secret path", "whiskers", "normal", "The secret path goes in a circle.", "There is one! It's very muddy.", "{c} finds a path only cats can see.", "The path leads straight to a hidden treat."),
        a("Say hello to whoever lives here", "heart", "normal", "Nobody answers. Then somebody giggles.", "Someone answers, but won't come out.", "A new friend steps out. Who is it?", "A whole family steps out. They've made cake."),
      ],
      end: ["The sun gets lower, and home smells of supper. Curl up and tell the story of today."],
    }],
  },
};

export const GUESTS = {
  ...EXTRA_GUESTS,
  archie: { name: "Archie", coat: "bw", line: "Always hungry" },
  seamus: { name: "Seamus", coat: "tabby", line: "Shy, and knows every secret path" },
  indy: { name: "Indy", coat: "tabby", star: true, oneEye: true, line: "Star cat who sees what others miss" },
  hoot: { name: "Hoot", coat: "tabby", star: true, line: "Star cat who turns up just when you need a friend" },
  floof: { name: "Floof", coat: "cream", fluffy: true, line: "Toughest cat in the street (according to Floof)" },
  shadow: { name: "Shadow", coat: "black", line: "Small, shy, and looking for a home" },
  penny: { name: "Penny", coat: "silver", line: "Old, chatty, and everybody's friend" },
  hush: { name: "The Hush", hush: true, line: "Small, misty and lonely" },
};

export const HOOT_RESCUE = "Starlight curls round {c} like a warm blanket. A tabby star cat winks. \"I'm Hoot. Not tired out on MY watch.\" All of {c}'s ouchies are gone.";
export const REVIVES = ["Give them a real hug", "Everyone walk 20 steps in total silence", "Sing them a very quiet lullaby",
  "Tell them three things they are good at", "Do your best cat stretch, all together", "Everyone slow-blink at them five times",
  "Carry them ten steps, or at least pretend to", "Everybody do the tuckered-out cat's silliest walk", "Make a circle round them and purr until they laugh"];

export const KINDS = [
  { id: "dog", icon: "🐕", name: "Dog", safe: "Watch from here. Only stroke a dog if its owner says yes." },
  { id: "bird", icon: "🦆", name: "Bird" }, { id: "cat", icon: "🐈", name: "Cat" },
  { id: "animal", icon: "🐿️", name: "Other animal", safe: "Watch from a distance." },
  { id: "bug", icon: "🐌", name: "Bug" }, { id: "tree", icon: "🌳", name: "Tree" },
  { id: "plant", icon: "🍄", name: "Plant or fungus", safe: "Look, don't pick or taste." },
  { id: "water", icon: "💧", name: "Water", safe: "Stay back from the edge." },
  { id: "hole", icon: "🕳️", name: "Hole", safe: "No hands in holes." },
  { id: "gate", icon: "🌉", name: "Gate or bridge" }, { id: "building", icon: "🏚️", name: "Building" },
  { id: "person", icon: "🚶", name: "Person", safe: "Play this one quietly, so nobody feels stared at." },
  { id: "vehicle", icon: "🚜", name: "Vehicle", safe: "Stand well away from the road first." },
  { id: "sky", icon: "☁️", name: "Sky or weather" }, { id: "lost", icon: "🧤", name: "Lost thing", safe: "Leave it where it is, especially if it's sharp or dirty." },
];

const e = (who, say, ...acts) => ({ who, say, acts: acts.map(([label, trait, diff]) => ({ label, trait, diff })) });
// Cats from the neighbourhood. They turn up under both "Cat" and "Surprise us".
const NEIGHBOURS = [
  { guest: "floof", ...e("Floof, the Toughest Cat in the World", "\"Stop right there. I'm Floof. I am extremely dangerous.\" A breeze goes by, and Floof turns into a giant dandelion. \"Do NOT say fluffy.\"", ["Pretend to be very, very scared", "heart", "easy"], ["Challenge Floof to a tough-cat contest", "paws", "normal"], ["Say something nice without using the word fluffy", "whiskers", "normal"]) },
  { guest: "floof", ...e("Floof, guarding the path", "\"I fought a bin lorry once. It ran away.\" There is a leaf stuck in Floof's fur. And a twig. And possibly a small bird.", ["Ask Floof to be your bodyguard", "heart", "easy"], ["Get the twig out without Floof noticing", "whiskers", "hard"]) },
  { guest: "shadow", ...e("Shadow, small and shy", "Two bright eyes are watching from a dark corner. \"Is your house warm?\" whispers Shadow. \"I'm only asking. For a friend.\"", ["Sit close by and slow-blink", "heart", "easy"], ["Work out what Shadow is really asking", "whiskers", "normal"], ["Show Shadow the way to the cosiest spot", "paws", "normal"]) },
  { guest: "shadow", ...e("Shadow, who has packed a bag", "Shadow has a very small bag. Inside are one sock and half a biscuit. \"I could be useful,\" says Shadow. \"I'm good at being quiet.\"", ["Tell Shadow what your home is like", "heart", "easy"], ["Find a secret job only a small black cat could do", "whiskers", "normal"]) },
  { guest: "penny", ...e("Penny, who knows everyone", "\"Hello, dears! Lovely to see you. Have I told you about the time I met a hedgehog? Sit down, sit down.\" Penny is old and a bit thin, with silver stripes and the kindest eyes.", ["Listen to the whole story", "heart", "easy"], ["Spot the clue hidden in Penny's story", "whiskers", "normal"]) },
  { guest: "penny", ...e("Penny, having a little rest", "\"I'm not as quick as I was, dears, but I still know every cat in the Valley. Walk with me a minute?\"", ["Walk slowly beside Penny and chat", "heart", "easy"], ["Find Penny a sunny place to sit", "whiskers", "easy"], ["Fetch Penny something warm", "paws", "normal"]) },
];

export const ENCOUNTERS = {
  dog: [
    e("Sir Barks-a-Lot, Knight of the Path", "\"HALT! Nobody passes without the password! I have forgotten the password! HALT!\"", ["Invent a password so good he believes it", "heart", "normal"], ["Tiptoe past while he's shouting", "whiskers", "normal"], ["Zoom through his legs", "paws", "hard"]),
    e("A dog who thinks it's a cat", "\"Fellow cats! At last! Shall we do some cat things? What ARE cat things?\"", ["Teach it one cat thing", "heart", "easy"], ["Show it how to climb", "paws", "normal"], ["Work out why it wants to be a cat", "whiskers", "normal"]),
    e("The Sniffer, best nose in the Valley", "\"I smell adventure. Also ham. Mostly ham.\"", ["Ask it to sniff out a clue", "heart", "normal"], ["Follow its nose", "whiskers", "easy"]),
    e("A dog who has lost their very best stick", "\"It was the BEST stick. It was stick-shaped and everything.\"", ["Find a new stick", "whiskers", "easy"], ["Fetch one from up high", "paws", "normal"], ["Comfort the dog", "heart", "easy"]),
  ],
  bird: [
    e("Agent Feather of the Bird Secret Service", "\"You didn't see me. What do you know about the bread?\"", ["Swap secrets", "heart", "normal"], ["Spot the hidden bread", "whiskers", "normal"]),
    e("A bird who is scared of heights", "\"Don't laugh. It's very high up there.\"", ["Give it courage", "heart", "easy"], ["Climb up alongside it", "paws", "normal"]),
    e("The Valley News", "\"NEWS! NEWS! Somebody has done something somewhere! More news later!\"", ["Ask the right question", "whiskers", "normal"], ["Flatter it until it tells you everything", "heart", "easy"], ["Chase the story", "paws", "normal"]),
    e("A very grand bird with a very small kingdom", "\"Bow to me. This puddle, this twig and that bit of grass are all MINE.\"", ["Bow magnificently", "heart", "easy"], ["Cross its kingdom without touching the ground", "paws", "hard"]),
  ],
  cat: [
    ...NEIGHBOURS,
    e("A cat who has seen everything", "\"I know who you are. I know where you've been. I know what you had for lunch.\"", ["Trade gossip", "heart", "normal"], ["Work out how it knows", "whiskers", "normal"]),
    e("The Champion of Sitting", "\"I have been sitting here for nine hours. Can you beat me?\"", ["Out-sit the champion", "heart", "normal"], ["Do something sillier than sitting", "paws", "easy"]),
    e("A cat on a secret mission", "\"Quick, act normal. More normal than that.\"", ["Act normal", "whiskers", "normal"], ["Create a distraction", "paws", "easy"], ["Offer to help", "heart", "easy"]),
  ],
  animal: [
    e("Professor Nibbles, inventor", "\"My machine turns acorns into... different acorns. I need a tester!\"", ["Be the tester", "heart", "normal"], ["Fix the machine", "whiskers", "hard"]),
    e("A creature late for something very important", "\"No time! No time! Wait, which way is it?\"", ["Work out the way", "whiskers", "normal"], ["Give it a ride", "paws", "normal"]),
    e("A gang of tiny bandits", "\"Give us your treats! Or, um, a cuddle. Whichever.\"", ["Offer the cuddle", "heart", "easy"], ["Outrun the bandits", "paws", "normal"], ["Trick them", "whiskers", "normal"]),
  ],
  bug: [
    e("The Smallest Dragon", "\"Fear me! My fire is just very, very little!\"", ["Pretend to be terrified", "heart", "easy"], ["Find where it hides its treasure", "whiskers", "normal"]),
    e("A traveller crossing the Great Path", "\"I set out on Tuesday. I hope to reach that leaf by spring.\"", ["Clear the way without touching it", "whiskers", "easy"], ["Ask for its wisest advice", "heart", "normal"]),
    e("The Bug Orchestra", "\"We need a drummer! The last one was a beetle, and he rolled away.\"", ["Drum with your paws", "paws", "easy"], ["Sing the solo", "heart", "normal"]),
  ],
  tree: [
    e("Old Grandfather Bark", "\"Hmmmm. I had something to tell you. I thought of it... a hundred years ago.\"", ["Listen very patiently", "heart", "normal"], ["Read the story in its bark", "whiskers", "normal"], ["Climb to where its memories are", "paws", "normal"]),
    e("A tree that is only pretending to be asleep", "One branch moves. There isn't any wind.", ["Tickle its roots", "paws", "easy"], ["Catch it peeking", "whiskers", "normal"]),
    e("The Lookout Tower of the Squirrel Queen", "\"Who goes there? State your business, and your favourite nut!\"", ["Give a very good answer", "heart", "easy"], ["Climb up in secret", "paws", "hard"]),
    e("A dead tree with a door in it", "It looks like an old, bare tree. But cats can see the tiny door, and there's a light on inside.", ["Knock politely", "heart", "normal"], ["Peek through the keyhole", "whiskers", "normal"]),
  ],
  plant: [
    e("The Grumpy Garden", "\"Mind my leaves. MIND my LEAVES. You're minding them wrong.\"", ["Say sorry beautifully", "heart", "easy"], ["Leap over it", "paws", "normal"]),
    e("A plant that whispers secrets", "\"Psst. Come closer. No, not that close.\"", ["Listen hard", "whiskers", "normal"], ["Tell it a secret first", "heart", "easy"]),
    e("A tiny village", "Under the leaves are doors, chimneys and washing lines. Everyone is running about in a panic.", ["Ask what's wrong", "heart", "normal"], ["Look for the problem", "whiskers", "normal"], ["Become a helpful bridge", "paws", "easy"]),
  ],
  water: [
    e("The Mirror Cats", "Your reflections aren't doing what you're doing. One of them waves.", ["Wave back and make friends", "heart", "normal"], ["Work out what they're pointing at", "whiskers", "normal"]),
    e("Something under the surface", "\"Blub blub BLUB,\" it says crossly. It seems to be a complaint.", ["Learn to speak Blub", "whiskers", "hard"], ["Calm it down", "heart", "normal"]),
    e("The Great Wet Problem", "Cats and water. There must be a way to the other side that doesn't involve getting damp.", ["Make a pretend leap across", "paws", "hard"], ["Think of a clever way over", "whiskers", "normal"]),
  ],
  hole: [
    e("The Office of Underground Affairs", "\"Do you have an appointment? Nobody goes down without an appointment.\"", ["Pretend you have one", "whiskers", "normal"], ["Be extremely charming", "heart", "normal"]),
    e("Somebody snoring", "Zzzzz... zzzz... \"five more minutes\"... zzzz.", ["Sneak past", "whiskers", "easy"], ["Wake them kindly", "heart", "normal"]),
    e("An echo that answers back", "You say hello. The hole says, \"Hello yourself.\"", ["Win an argument with it", "heart", "normal"], ["Find out who is really there", "whiskers", "normal"]),
  ],
  gate: [
    e("The Bridge Troll's little sister", "\"My brother's on holiday. The toll is one joke. It has to be funny.\"", ["Tell her a joke", "heart", "easy"], ["Slip through while she's laughing", "whiskers", "normal"]),
    e("A gate between two worlds", "For a moment, everything on the other side looks a slightly different colour.", ["Jump through at the right second", "paws", "normal"], ["Work out where it leads", "whiskers", "normal"]),
    e("The Floor Is Lava", "A sign, which only cats can read, says: THE NEXT TEN STEPS ARE LAVA.", ["Cross it stylishly", "paws", "normal"], ["Persuade the lava to cool down", "heart", "hard"]),
  ],
  building: [
    e("The House That Hums", "Somebody inside is humming a tune. Your cat has heard it before, in a dream.", ["Remember the dream", "whiskers", "normal"], ["Hum along", "heart", "easy"]),
    e("A castle in disguise", "Humans see an ordinary building. Cats can see the flags, the towers and the very bored guard.", ["Entertain the guard", "heart", "easy"], ["Find the secret way in", "whiskers", "normal"], ["Scale the wall", "paws", "hard"]),
    e("The Museum of Lost Socks", "\"Welcome! Every sock that ever vanished is here. Please don't unravel the exhibits.\"", ["Find a very special sock", "whiskers", "normal"], ["Resist pouncing on the socks", "heart", "hard"]),
  ],
  person: [
    e("A wizard in ordinary clothes", "They look like a normal human. But your whiskers are tingling, and that is definitely a wand. Or an umbrella.", ["Work out what spell they're casting", "whiskers", "normal"], ["Send them a friendly thought", "heart", "easy"]),
    e("A human who needs a bit of luck", "Cats can tell. Today this human could do with something nice happening.", ["Send them good luck", "heart", "easy"], ["Plan a secret nice surprise", "whiskers", "normal"]),
    e("A spy from the Ministry of Dogs", "They're pretending to go for a walk. A bit TOO well.", ["Look innocent", "heart", "normal"], ["Shadow them silently for ten steps", "paws", "normal"]),
  ],
  vehicle: [
    e("A roaring metal beast", "It growls. It has shining eyes. It smells of old crisps.", ["Stand your ground, bravely, from here", "heart", "normal"], ["Work out what it eats", "whiskers", "easy"]),
    e("A spaceship, badly disguised", "\"Greetings, Earth cats. We are perfectly normal traffic. Where is your leader?\"", ["Say that YOU are the leader", "heart", "normal"], ["Spot the clue that gives it away", "whiskers", "easy"]),
    e("The Travelling Biscuit Wagon", "It can't stop. But something delicious has just fallen off the back, on the safe side of the path.", ["Pounce on it", "paws", "normal"], ["Share it out fairly", "heart", "easy"]),
  ],
  sky: [
    e("The Sky Whale", "Look up! That cloud just blinked.", ["Sing to it", "heart", "normal"], ["Work out where it's going", "whiskers", "normal"]),
    e("The Wind, who is in a mood", "\"I have been blowing ALL DAY and nobody has said thank you.\"", ["Say thank you properly", "heart", "easy"], ["Race the wind", "paws", "hard"]),
    e("Weather with a message", "The sky is trying to tell you something. It's not very good at spelling.", ["Read the message", "whiskers", "normal"], ["Do a weather dance", "paws", "easy"]),
  ],
  lost: [
    e("A lost thing with feelings", "\"They'll come back for me. They always come back. Won't they?\"", ["Comfort it", "heart", "easy"], ["Work out who it belongs to", "whiskers", "normal"]),
    e("Evidence!", "Someone was here. They left in a hurry. They had very sticky paws.", ["Solve the case", "whiskers", "normal"], ["Act out what happened", "paws", "easy"]),
    e("Treasure from another world", "On its own planet, this is the most valuable thing there is. The guards will be along any minute.", ["Hide until the guards have gone", "whiskers", "normal"], ["Explain things to the guards", "heart", "normal"]),
  ],
};

// Used when you type in something that has no button. {x} is what you typed.
export const ANYTHING = [
  e("{x}, but it can talk", "\"At last, somebody who listens! I've been waiting here for ages to tell you something.\"", ["Listen to its story", "heart", "normal"], ["Work out if it's telling the truth", "whiskers", "normal"]),
  e("{x}, guardian of this place", "\"Only the brave, the clever or the very funny may pass.\"", ["Be brave", "paws", "normal"], ["Be clever", "whiskers", "normal"], ["Be very funny", "heart", "normal"]),
  e("{x}, under a spell", "It wasn't always like this. Something magic happened here, and not long ago.", ["Break the spell", "whiskers", "hard"], ["Ask what it used to be", "heart", "normal"]),
  e("{x}, who needs your help", "\"Please! There isn't much time! Well, there's a bit of time. But not loads.\"", ["Jump straight in", "paws", "normal"], ["Ask some sensible questions", "whiskers", "easy"]),
];

export const SURPRISES = [
  ...NEIGHBOURS,
  e("A sudden shower of leaves", "They swirl into the shape of an arrow, then a fish, then a rude face.", ["Catch one", "paws", "easy"], ["Follow the arrow", "whiskers", "normal"]),
  e("Archie, again", "\"Oh, it's you! I was just passing. Do you have any food? Is that food? What about that?\"", ["Find him something", "whiskers", "easy"], ["Distract him with a story", "heart", "normal"]),
  e("A stripy tail behind something", "It's Seamus, following you at a safe distance. He goes pink when you notice.", ["Invite him to walk with you", "heart", "easy"], ["Pretend you haven't seen him", "whiskers", "easy"]),
  e("A message scratched on the ground", "It says: BEWARE OF THE. And then it stops.", ["Work out the missing word", "whiskers", "normal"], ["Be ready for anything", "paws", "normal"]),
  e("The Tickle Fog", "A pink mist rolls in. Anybody it touches gets the giggles.", ["Run through it", "paws", "normal"], ["Keep a straight face", "heart", "hard"]),
  e("A tiny parade", "Forty mice with trumpets. They're coming this way, and they expect you to join in.", ["March along", "paws", "easy"], ["Give a royal wave", "heart", "easy"], ["Find out what it's for", "whiskers", "normal"]),
];

export const QUESTIONS = ["Did you help somebody?", "Did everybody have fun?", "Did your cat learn something, or do something brave?"];

// Pictures that exist in img/. Anything missing falls back to a drawn cat.
export const PICTURES = ["cover", "archie", "seamus", "indy", "hoot", "hush", "penny", "shadow", "nip", "rumble"];
