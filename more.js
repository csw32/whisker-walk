// Second adventure, extra scenes and real-life dares. Same chapter shape as content.js, plus:
// twist: {read, acts} appears halfway through a chapter. starry: true = only when star cats are on.
const a = (label, trait, diff, uhoh, but, yes, wow) => ({ label, trait, diff, uhoh, but, yes, wow });

// Things to really do. Keep them safe near other people, and never while crossing or near a road.
export const DARES = [
  "Everyone walk 20 steps without making a sound. If anyone hears a footstep, start again.",
  "Stalk like a hunting cat to the next big tree. Low, slow, no giggling.",
  "Freeze! Stay as still as statues while somebody counts to 15.",
  "Walk in a line, each stepping exactly where the cat in front stepped, for 20 steps.",
  "Everyone find something smaller than a fingernail. Show each other.",
  "Listen for 20 seconds. Then each name a sound nobody else has said.",
  "Find five different shades of one colour before you reach the next corner.",
  "Do your cat's happy walk for ten steps, then its grumpy walk for ten steps.",
  "Pass a secret message down the line in whispers. What comes out at the end?",
  "Everyone balance on one leg for ten seconds. Tails out for balance.",
  "Walk ten steps with a leaf or a glove balanced on your head.",
  "Find something shaped like a letter in one of your cats' names.",
  "Move in slow motion until somebody counts to 20.",
  "Make a secret paw-shake with at least three moves. You'll need it later.",
  "Find something soft, something rough and something cold. Touch each with one careful paw.",
  "Choose a leader. Copy everything they do for 30 seconds.",
  "Invent a call only your team knows. Test it: one cat calls, the others answer.",
  "Stand in a circle, all looking outwards. Each say one thing only you can see.",
  "Spot a face in something that isn't alive: a tree, a wall, a cloud.",
  "Have a staring contest. Winner chooses which paw everybody leads with next.",
  "Guess how many steps it is to something ahead. Count them together. Closest cat wins.",
  "Everybody hum the same note. Hold it for as long as you can.",
  "Shadow tag for 30 seconds, on open ground. No shadows? Be each other's shadow instead.",
  "Two cats lead the other one ten safe steps using only miaows and pointing.",
  "Build a tiny cat bed from fallen leaves and twigs. Leave it for somebody small.",
  "Each cat does one trick. The others clap politely, like judges.",
];

const EXTRA_GUESTS = {
  nip: { name: "King Nip", icon: "👑", line: "Ringmaster, ruler, and very small flea" },
  rumble: { name: "Old Rumble", icon: "⛰️", line: "The biggest cat in the world" },
  dot: { name: "Dot", coat: "calico", line: "Very small, and very sure she can help" },
};
export { EXTRA_GUESTS };

export const RUMBLE = {
  title: "The Rumble Under the Hill",
  blurb: "The ground is growling, and nobody knows why. A longer adventure: eight chapters, with twists.",
  chapters: [
    {
      title: "The Ground Goes Grrr",
      find: "Find a starting place and put one paw flat on the ground. Can you feel anything?",
      guest: "penny",
      read: [
        "It begins under your paws. Grrrrrrr. The puddles wobble. A pigeon falls off a fence.",
        "\"There it goes again,\" says Penny, who is old and silvery and knows everybody. \"That's the ninth rumble since breakfast. My good cushion fell off the wall.\"",
        "\"The Valley hasn't rumbled since I was a kitten. My granny knew why. She told me the reason.\" Penny frowns. \"Now. What WAS it?\"",
      ],
      ask: "What does each of you remember best from your last adventure? Tell Penny. She loves a good story.",
      acts: [
        a("Help Penny remember her granny's story", "heart", "normal", "Penny remembers a different story, about a turnip. It's very long.", "She remembers one word: \"Whiskers.\" She has no idea why.", "\"It's not under the hill,\" says Penny slowly. \"Granny said it IS the hill.\"", "Penny remembers a whole verse of a very old lullaby, and teaches it to {c}."),
        a("Listen to the ground", "whiskers", "normal", "{c} puts an ear down just as a worm comes up. Both scream.", "It's a growl, but it stops as soon as {c} says \"Shh!\"", "In... and out. In... and out. The rumble sounds almost like breathing.", "{c} hears breathing, and under it, faint and tinny, a trumpet."),
        a("Rescue Penny's cushion from the bouncing puddle", "paws", "normal", "{c} gets the cushion. {c} IS now the cushion. Squelch.", "Got it! It's soggy, and there's a snail who says it's his.", "One leap, and the cushion is safe. Penny sits down with a happy sigh.", "{c} catches it in mid-air. Underneath is a tiny golden ticket!"),
      ],
      twist: {
        read: [
          "GRRRRR-UMP! The biggest rumble yet. The path tips like a boat, and Dot the kitten rolls past, shouting \"AGAIN! AGAIN!\"",
          "She's heading straight for a very deep puddle.",
        ],
        acts: [
          a("Catch Dot", "paws", "normal", "{c} dives and misses. Now there are two cats rolling.", "Caught! But Dot wants another go, and won't stop asking.", "{c} scoops her up by the scruff, just in time.", "{c} catches Dot and rides the rumble like a wave. Dot is in love."),
          a("Shout exactly the right thing", "heart", "normal", "Dot can't hear. She waves cheerfully as she goes by.", "She stops, but only because {c} promised her a job. What is it?", "\"Dot! Dig your claws in!\" She does, and squeaks to a stop.", "\"Starfish!\" yells {c}. Dot spreads out flat and stops with one whisker in the water."),
          a("Spot the way the ground will tip next", "whiskers", "hard", "{c} points confidently left. It goes right.", "{c} gets it right, but too late to stay dry.", "\"Everybody lean!\" You lean, Dot swerves, and all is well.", "{c} sees the pattern: rumble, rumble, pause. Now you can time them all day."),
        ],
      },
      end: ["The ground goes quiet. In the mud there is something new: a long line of tiny, tiny footprints, going up the hill.", "\"Follow those,\" says Penny. \"I'll stay and hold the wall up. Come back and tell me everything, dears. EVERYTHING.\""],
    },
    {
      title: "Floof Takes the Blame",
      find: "Find somebody's throne: a wall, a stump, a rock or a very important bench.",
      guest: "floof",
      read: [
        "On a throne sits an enormous ball of fur with a cross face in the middle. This is Floof.",
        "\"You may have heard a rumble,\" says Floof. \"That was ME. I growled. I am so tough that the ground is scared.\"",
        "The ground rumbles. Floof's mouth is shut. Everyone looks at Floof. \"I did it with my tummy,\" says Floof.",
      ],
      ask: "Everybody do your toughest growl. Who could frighten a hill? Who sounds more like a kettle?",
      acts: [
        a("Get Floof to admit it, kindly", "heart", "normal", "Floof is so offended that all the fur doubles in size.", "\"Fine. It wasn't me. But if you tell anybody, I'll deny it in a loud voice.\"", "\"I was scared,\" says Floof, very quietly. \"So I pretended it was mine.\"", "Floof tells {c} everything, and asks for a hug. A TOUGH hug."),
        a("Win Floof's respect in a tough-cat contest", "paws", "hard", "{c} flexes. Something pings. It was not a muscle.", "It's a draw, says Floof, who was losing.", "{c} wins. Floof nods slowly. \"Not bad. For a cat of normal size.\"", "Floof is so impressed that {c} gets a title. Decide what it is!"),
        a("Look for clues in Floof's fur", "whiskers", "normal", "{c} goes in up to the shoulders and has to be pulled out.", "{c} finds a twig, a spoon, and an extremely cross beetle.", "{c} finds a tiny poster: FLEA CIRCUS TONIGHT! BRING A WARM BODY!", "A poster, AND a map on the back, drawn by somebody very, very small."),
      ],
      twist: {
        read: [
          "Floof begins to twitch. Then scratch. Then spin. \"Something is DANCING on me!\"",
          "From deep in the fur comes a tiny drum roll, and a tiny crowd going \"Ooooh!\"",
        ],
        acts: [
          a("Chase the dancers out", "paws", "normal", "Now they're dancing on {c}. Everybody scratch!", "They leap off, but one hides in {c}'s ear and hums.", "Hop, hop, hop! Out they go, in a neat line, and off up the hill.", "{c} does one mighty shake, and they all fly out with little parachutes."),
          a("Ask them politely what they're doing", "heart", "normal", "They boo. It's a very small boo, but it hurts.", "\"Rehearsing! Go away!\" says one. But you did learn something.", "\"Practising for the BIG show,\" they say. \"On the BIG cat.\" What big cat?", "They adore {c}, and hand over free front-row seats."),
          a("Follow the sound of the drum", "whiskers", "normal", "{c} follows it carefully round and round Floof, twice.", "{c} finds the drum. It's an acorn cup, and it's been stolen from a squirrel.", "The drum beat matches the rumble exactly. That can't be an accident.", "Every time the drum goes boom, the hill goes grrr. The fleas are causing it!"),
        ],
      },
      end: ["\"Fleas,\" says Floof, with great dignity, \"never happened. We will not speak of it.\"", "Then, more quietly: \"There's a way into the hill. Shadow knows it. Shadow knows all the dark places. Be nice. Shadow's had a hard time.\""],
    },
    {
      title: "Shadow's Secret Door",
      find: "Find the darkest, cosiest corner you can see. Don't go in. Just look, and be gentle.",
      guest: "shadow",
      read: [
        "At first there's only the dark. Then the dark blinks.",
        "\"I'm Shadow,\" says a voice as soft as soot. \"I've been sleeping by the secret door, because it's warm. The hill is always warm.\"",
        "\"I can show you. But people always say thank you, and then they go home.\" Shadow looks at one paw. \"And I don't have one of those.\"",
      ],
      ask: "What makes a place feel like home? Everybody tell Shadow one thing.",
      acts: [
        a("Ask Shadow to join the team", "heart", "normal", "Shadow thinks it's a trick and turns back into plain dark.", "Shadow will come, but only at the very back, and nobody must look.", "\"Me?\" says Shadow. \"On a TEAM?\" Two bright eyes get even brighter.", "Shadow bumps heads with {c}, and purrs for the first time in a month."),
        a("Find the door in the dark", "whiskers", "hard", "{c} finds a wall. With their nose.", "Here it is! There's a riddle on it, and somebody has nibbled off the end.", "{c}'s whiskers feel warm air. There! A door made of roots.", "{c} finds the door, and a dry shelf beside it: a perfect bed for a small cat."),
        a("Copy how Shadow moves, without a sound", "paws", "normal", "Crunch. Crunch. Crunch. \"Was that quiet?\" asks {c}.", "Nearly silent, apart from the hiccups.", "Two shadows slip through the dark, and one of them is {c}.", "{c} is so quiet that Shadow loses them, and is thrilled."),
      ],
      twist: {
        read: [
          "The door opens, and warm air rushes out: hhhhhhaaaaah. It smells of grass and very old fish.",
          "Then the door starts to close again. It's closing FAST, and Shadow is frozen in the middle!",
        ],
        acts: [
          a("Hold the door open", "paws", "hard", "{c} pushes. The door pushes back. The door wins.", "It holds! But {c} is squashed as flat as a pancake for a while.", "{c} heaves, the roots creak, and everyone tumbles through.", "{c} holds it with one paw and says \"After you.\" It's extremely cool."),
          a("Tell Shadow \"I'm not leaving you\"", "heart", "normal", "Shadow is too frightened to hear. Try saying it with actions.", "Shadow runs through, over {c}'s head, using claws.", "Shadow looks at {c}, breathes in, and jumps.", "Shadow jumps, and pulls {c} through as well. Who rescued who?"),
          a("Work out why it opens and shuts", "whiskers", "normal", "{c} is still explaining the theory when it closes on their tail.", "It's like a mouth breathing! Quick, before it breathes in!", "In, out, in, out. {c} counts. \"Wait... wait... NOW!\"", "{c} tickles the root at the side. The door sneezes, and stays wide open."),
        ],
      },
      end: ["You're inside the hill. It's dim and warm, and the walls are soft. They feel like fur.", "\"Hills don't have fur,\" says Shadow. Nobody says anything for a while."],
    },
    {
      title: "The One-Eyed Star",
      starry: true,
      guest: "indy",
      find: "Find something with a hole, a gap or a frame you can look through. Look through it with one eye.",
      read: [
        "The tunnel splits into a hundred paths, and every one looks the same. Then a small star drops through a crack in the roof. It lands on four paws.",
        "It's a tabby cat made of starlight. One eye is shut. The other is as bright as morning. \"Hello,\" she says. \"I'm Indy.\"",
        "\"Everybody gets lost here, because they look at all of it at once. I only have one eye, so I look at one thing at a time. Shall I show you?\"",
      ],
      ask: "Indy's trick: cover one eye. Each choose one small thing and look at it until you notice something surprising.",
      acts: [
        a("Look at one thing at a time", "whiskers", "normal", "{c} looks so hard at one thing that they walk into another.", "{c} sees the way, but it's the narrow one with cobwebs.", "One path has a single silver hair on it. That's the way.", "{c} sees it all at once: these aren't tunnels. They're the gaps between strands of FUR."),
        a("Ask Indy what it's like, being a star", "heart", "easy", "{c} asks, then bursts into tears. Indy waits. That's all right too.", "\"Very good view. No fish,\" says Indy. She misses fish.", "\"I can see everyone I love from there,\" says Indy. \"It's a very good seat.\"", "Indy touches {c}'s nose. A tiny speck of starlight stays there. It'll be useful."),
        a("Race the starlight down the tunnel", "paws", "hard", "{c} races their own reflection, and loses.", "{c} keeps up, but arrives with every hair standing on end.", "{c} runs beside the light, and for a moment, runs ON it.", "{c} wins! \"Nobody's beaten me since Hoot,\" laughs Indy."),
      ],
      twist: {
        read: [
          "\"Now look up,\" says Indy. High above, something enormous and round slides open. It's golden. It's as big as a pond.",
          "\"Don't be afraid,\" she says. \"What do you see? What do you REALLY see?\"",
        ],
        acts: [
          a("Say what it is out loud", "whiskers", "normal", "\"The moon!\" says {c}. Indy coughs politely.", "\"It's an... eye?\" It is. It's looking at you.", "\"It's an eye,\" says {c}. \"The hill is a CAT.\"", "\"It's a cat, it's asleep, and it's having a bad dream,\" says {c}. Indy beams."),
          a("Give the giant eye a slow blink", "heart", "normal", "{c} blinks too fast. It looks like {c} has something in their eye.", "It blinks back. The wind from the eyelashes knocks everybody over.", "Slowly, slowly, the great eye blinks back, and closes again.", "It blinks back, and somewhere far below, for one second, the whole hill purrs."),
          a("Climb up for a closer look", "paws", "hard", "{c} slides down a very long eyelash. Wheee. Bump.", "{c} gets up there, and has absolutely no idea how to get down.", "From up here {c} can see the shape of it: ears, back, tail. A cat as big as a valley.", "{c} sees all of it, and a striped tent, right between the giant's ears."),
        ],
      },
      end: ["\"That's Old Rumble,\" says Indy. \"The first cat there ever was. The Valley grew on top of him while he slept.\"", "\"He won't sleep much longer with all that itching.\" She rubs her cheek on each of yours, light as a moth. \"Keep looking closely. I'll be watching. One eye's plenty.\""],
    },
    {
      title: "Archie's Snack Stand",
      find: "Find somewhere you could sell snacks: a flat stone, a wall, a bench or a table.",
      guest: "archie",
      read: [
        "You climb out between two giant ears, and there's a queue. At the front is a wobbly stall, and behind it, a large black-and-white cat.",
        "\"SNACKS!\" shouts Archie. \"Get your circus snacks! We've got fish. We had pies. We used to have cheese.\" There are crumbs all down his front.",
        "\"I've got one ticket to the Flea Circus,\" he says. \"I'd swap it. But I'm not hungry.\" You all gasp. \"I'm only joking. I'm STARVING.\"",
      ],
      ask: "Everybody invent a circus snack. It needs a name, a smell, and one terrible ingredient.",
      acts: [
        a("Sell your snack to the crowd", "heart", "normal", "Nobody buys it. A beetle asks for a refund, and he didn't even have one.", "They love it! But Archie eats the profits.", "Sold out! Archie hands over the ticket with a small bow.", "There's a queue right down the giant's nose. Archie makes {c} Head Chef."),
        a("Guard the last pie from Archie", "paws", "hard", "Where's the pie? Where's Archie? Ah.", "The pie survives. There's one bite out of it, and nobody confesses.", "{c} blocks him left, right and underneath. The pie is safe!", "{c} juggles the pie out of reach until Archie falls over laughing."),
        a("Find out what Archie knows", "whiskers", "normal", "Archie knows eleven kinds of cheese. That's what he knows.", "\"King Nip runs it. He's tiny. Don't say tiny. He goes off like a firework.\"", "\"They bounce at midnight, all at once,\" says Archie. \"A thousand of them. On his HEAD.\"", "Archie knows King Nip's secret: he's never once been clapped by a cat."),
      ],
      twist: {
        read: [
          "Oh no. Archie has gone very still. \"I may have eaten something,\" he says. \"It was flat, and it said ADMIT ONE.\"",
          "He has eaten the ticket. A beetle in a bow tie is guarding the tent. \"No ticket,\" says the beetle, \"no circus.\"",
        ],
        acts: [
          a("Sneak in under the tent", "paws", "normal", "{c} gets the front half in. The back half would like some help.", "In! But {c} is wearing part of the tent.", "One wriggle, and you're under. Nobody saw a thing.", "{c} slides under, pops up behind the beetle, and says \"Tickets, please.\""),
          a("Convince the beetle you're the star act", "heart", "normal", "\"Go on then,\" says the beetle. \"Do your act.\" {c} has no act.", "He believes it! So now you have to perform. What do you do?", "\"The Amazing {c}! You're LATE!\" He hurries you inside.", "The beetle asks for {c}'s autograph and carries your bags."),
          a("Make a ticket from what you can find", "whiskers", "normal", "The beetle reads it. \"This is a leaf.\" It is.", "He lets you in. It says you're a family of ducks, so keep quacking.", "A leaf, a claw, a bit of mud. It's perfect.", "It's so good that it's better than the real ones. You're in the royal box!"),
        ],
      },
      end: ["\"Save me a seat!\" calls Archie. \"An edible one!\"", "From inside the tent comes a drum roll. Under your paws the giant shivers, and the whole Valley shivers with him."],
    },
    {
      title: "The Flea Circus",
      find: "Find an open space that would make a good circus ring, well away from any road.",
      guest: "nip",
      read: [
        "Lights! Trumpets! A thousand fleas in sparkly pants! In the middle, on an acorn, stands a flea in a golden crown.",
        "\"I am KING NIP!\" he yells, as loudly as a mouse whispering. \"Tonight we do the BIG BOUNCE. All of us! At once! On the giant's head! It will be the greatest show EVER!\"",
        "If they do the Big Bounce, Old Rumble will wake up. And if he stands up, there won't BE a Valley.",
      ],
      ask: "Circus time! Each cat performs one real trick. Everyone else claps like mad.",
      acts: [
        a("Beat King Nip's best trick", "paws", "hard", "{c} attempts the Triple Flip and achieves the Single Flop.", "Wild applause! King Nip is furious, and demands a rematch.", "The crowd goes mad. King Nip's crown slips over his eyes.", "The fleas carry {c} around the ring. It takes nine hundred of them."),
        a("Tell him about Old Rumble", "heart", "normal", "\"You called me SMALL!\" You didn't. But he's heard it now.", "\"A giant? Under US?\" He believes you, but he thinks it's good for business.", "King Nip goes quiet. \"We're hurting him? Nobody ever told us.\"", "\"Stop the drums!\" cries King Nip, and he takes off his crown."),
        a("Find the switch for the Big Bounce", "whiskers", "normal", "{c} presses a button. It was the confetti. It's everywhere.", "Found it! There's a sign: DO NOT TOUCH. And a flea, watching.", "{c} spots the giant drum. No drum, no bounce.", "{c} swaps the giant drumstick for a sausage. Nobody will ever know. Except Archie."),
      ],
      twist: {
        read: [
          "Too late! \"FIVE! FOUR!\" chants the crowd. A thousand fleas bend a thousand tiny knees.",
          "\"I can't stop them,\" squeaks King Nip. \"They only listen to a really good SHOW.\"",
        ],
        acts: [
          a("Lead a giant slow-motion dance", "paws", "normal", "{c} dances. The fleas aren't sure if it's dancing or an emergency.", "They copy {c}, but they want it faster, and faster...", "A thousand fleas sway slowly. Nobody bounces. The ground sighs.", "It's so beautiful that even the drummer cries, and lies down for a rest."),
          a("Give them a new act: the Great Silence", "heart", "hard", "\"BOO!\" shout the fleas. {c} has invented the worst show in history.", "It works, until somebody giggles. It was {c}.", "\"The hardest trick in the world,\" says {c}. \"Can you do NOTHING?\" They can!", "A thousand fleas hold their breath. It's the best show they've ever done."),
          a("Spot who's leading the count", "whiskers", "normal", "\"It's him!\" It isn't him. He's selling programmes.", "It's a parrot flea. He'll stop for a biscuit. Who has a biscuit?", "{c} tickles the flea with the megaphone. \"Three... tw-hee hee hee!\"", "{c} takes the megaphone. \"Three... two... two and a half... BEDTIME.\" And it works!"),
        ],
      },
      end: ["\"We only wanted somewhere warm to live,\" says King Nip in a small voice. \"And for somebody to clap.\"", "But the ground is moving. Not a rumble this time. A stretch. Somewhere far below, a paw as big as a village green uncurls.", "Old Rumble is waking up."],
    },
    {
      title: "Hoot's Lantern",
      starry: true,
      guest: "hoot",
      find: "Find a place where the light changes: shade to sun, under some branches, or beneath a lamp.",
      read: [
        "The way to the giant's heart is through his ear, and it's the darkest dark you've ever seen. Nobody wants to go first.",
        "Then somebody hums. It's a silly little tune. A tabby cat made of stars comes strolling out of the dark as if she's on her way to a party.",
        "\"There you are! I'm Hoot,\" she says. \"I brought a lantern. It only works on brave things, though. You'll have to tell it some.\"",
      ],
      ask: "Light the lantern: everybody tell the cat next to them one brave or kind thing they really did today. Then do your secret paw-shake, or a hug.",
      challenge: true,
      acts: [
        a("Tell the lantern about a time you were scared", "heart", "easy", "It comes out as a squeak. \"The squeak counts,\" says Hoot.", "The lantern flickers on. It's shaped like a duck. Hoot can't explain it.", "The lantern glows gold. \"Scared, and still here,\" says Hoot. \"That's the good stuff.\"", "It blazes! Every shadow in the tunnel turns out to be shaped like a friend."),
        a("Teach everyone Hoot's silly tune", "whiskers", "normal", "{c} remembers a different tune, and now nobody can stop.", "Nearly right! The wrong bits are the best bits.", "Hum it, everybody. The dark seems smaller with a tune in it.", "The whole tunnel hums along. It's Penny's granny's lullaby!"),
        a("Go first into the dark", "paws", "normal", "{c} goes first, and comes back even faster.", "{c} goes first, holding onto somebody's tail.", "One paw. Then another. {c} leads the way.", "{c} strides in, and the dark steps politely aside."),
      ],
      twist: {
        read: [
          "WHOOSH! A great wind roars down the tunnel. The giant is yawning! The lantern shrinks to a spark.",
          "\"Close together!\" calls Hoot. \"It can't blow out what you're all holding.\"",
        ],
        acts: [
          a("Huddle up and protect the light", "heart", "normal", "Somebody's tail goes up somebody's nose. ATCHOO!", "The light stays, but now everybody smells of singed whisker.", "Shoulder to shoulder, tails wrapped round. The spark grows.", "The light goes inside {c} for a moment, and shines out through their whiskers."),
          a("Run between the gusts", "paws", "hard", "{c} runs. The wind has other plans. {c} arrives where they started.", "Through! But back to front and inside out.", "Wait. Wait. GO! Everyone makes it across.", "{c} rides the wind like a kite, and lands on all four paws."),
          a("Find a sheltered way round", "whiskers", "normal", "{c} finds a cosy little side tunnel. It's a nostril. OUT!", "There's a way round, but it's rather waxy.", "Behind this fold of fur the air is quite still. This way!", "{c} finds a warm hollow, with a boom... boom... behind the wall. His heart!"),
        ],
      },
      end: ["\"This is as far as I go,\" says Hoot. \"The next bit's yours.\"", "\"People think we star cats live a long way off.\" She taps the lantern. \"Silly. We're wherever somebody's telling a story about us.\"", "She winks, and hums, and there's only the tune left. You find that you all know it."],
    },
    {
      title: "The Biggest Cat in the World",
      find: "Find the biggest thing you can: a hill, a tree, a field or the sky. Stand together and look at it.",
      guest: "rumble",
      read: [
        "Here is the middle of everything. Boom... boom... goes a heart as big as a house.",
        "\"WHO,\" says a voice like a landslide being polite, \"IS IN MY EAR?\"",
        "It's Old Rumble. He has slept for ten thousand years, and he's had a terrible night. If he gets up, every tree and house in the Valley will fall off. And he's just about to get up.",
      ],
      ask: "Before anybody rolls: if you were as big as a hill, what would you be afraid of?",
      acts: [
        a("Be kind: ask what's wrong", "heart", "normal", "\"SPEAK UP,\" he booms. {c}'s ears fold inside out.", "\"I HAD A BAD DREAM,\" he says. \"YOU'LL LAUGH.\" Nobody must laugh.", "\"I dreamed I was all alone,\" says Old Rumble. \"Am I?\"", "A tear as big as a bath rolls by. \"NOBODY'S ASKED ME THAT IN TEN THOUSAND YEARS.\""),
        a("Be clever: solve the itch", "whiskers", "normal", "{c} finds the itchy spot. It's now itchier.", "It helps! But he wants it done for ten thousand more years.", "\"LEFT A BIT. UP A BIT. OHHHH.\" Trees sway all across the Valley.", "{c} finds the exact spot. One giant back leg starts to thump with joy. Hold on!"),
        a("Be brave: stop him standing up", "paws", "hard", "{c} pushes down on a giant paw. The paw doesn't notice.", "He stops! He's staring at {c}. \"WHAT ARE YOU, A CRUMB?\"", "{c} stands on the end of his nose and shouts \"SIT!\" And he does.", "{c} does it so bravely that he sits down in surprise. Every bell in the Valley rings."),
      ],
      twist: {
        read: [
          "\"I'M SO TIRED,\" says Old Rumble. \"BUT I'VE FORGOTTEN HOW TO FALL ASLEEP.\"",
          "Little faces appear behind you: Penny, Floof, Shadow, Archie, Dot, and King Nip with his crown in his hands. \"We came to help,\" says Shadow. \"That's what teams do.\"",
        ],
        acts: [
          a("Sing him the lullaby", "heart", "normal", "{c} starts too high. Dogs howl in three villages.", "It's working, but he wants another verse. Quick, make one up!", "One by one, everybody joins in. The great eyes begin to close.", "The whole Valley sings: cats, fleas, trees, and two new voices from high up among the stars."),
          a("Find the fleas a job that will help", "whiskers", "normal", "\"Tickling!\" says {c}. No. NO. Stop.", "They'll be his alarm clock, once every thousand years. King Nip wants a hat for it.", "A flea MASSAGE! A thousand tiny paws, all very gentle. \"OHHH, THAT'S NICE.\"", "The Great Silent Massage Circus, every night. Old Rumble claps with one claw. King Nip weeps."),
          a("Lead everyone in a giant cat cuddle", "paws", "normal", "{c} trips, and everybody lands in a heap. Actually, that might count.", "Floof takes up most of the room. Everybody else squashes in.", "Round you go, once, twice, and down in a pile, just like kittens.", "Everyone curls up against him, and the hill curls round everyone. He was never alone. He was home."),
        ],
      },
      end: [
        "The great eyes close. The rumble comes back, but it's different now. It's slow, and deep, and warm. The whole Valley is purring.",
        "Shadow is asleep in the best spot, right between two friends, with the small bag unpacked at last.",
        "Two stars come out, side by side. One of them seems to wink. (She only has the one eye, so it might just be a blink.)",
        "Everybody put one paw on the ground. Purr, all together, as low as you can. Can you feel him purring back?",
      ],
    },
  ],
};

// Building blocks: drop one into any story when the walk is longer than the plot.
export const EXTRA_SCENES = [
  {
    title: "The Troll Who Collects Walks",
    find: "Find something to cross or go through: a bridge, a gate, a gap or a line on the ground.",
    read: ["\"STOP!\" says a troll the size of a teapot. \"To pass, you must pay me one walk.\"", "\"Not a walk you go on. A walk you DO. I collect them. I've got a waddle, a strut and a tiptoe. Show me a new one.\""],
    ask: "Each cat invents a brand new walk and does it for ten steps. Give it a name.",
    acts: [
      a("Perform the best walk ever walked", "paws", "normal", "\"I've got that one,\" yawns the troll. \"It's called Falling Over.\"", "He loves it, but he keeps your ordinary walk. {c} must hop for a while.", "\"MAGNIFICENT!\" He writes it down in a tiny book.", "He names it after {c}, and gives you a pass for every bridge in the world."),
      a("Ask to see his collection", "heart", "easy", "He shows you all four hundred. It takes a while.", "He cries with joy and won't let go of {c}'s leg.", "\"Nobody ever asks!\" He lets you through for free.", "He teaches {c} the Forbidden Moonwalk."),
      a("Find the loophole in his rules", "whiskers", "normal", "The loophole has a second troll in it.", "Technically you can pass. Backwards.", "\"It says one walk per GROUP,\" says {c}. He checks. It does.", "It turns out he owes YOU a walk. He carries your bags."),
    ],
    end: ["The troll waves until you're out of sight. He's practising your walk. He's nearly got it."],
  },
  {
    title: "The Tree That Forgot Its Name",
    find: "Find a tree with a face, a funny shape, or a lot of character.",
    read: ["\"Excuse me,\" says a tree. \"This is embarrassing. I've forgotten who I am.\"", "\"I know it began with something. A letter, possibly.\""],
    ask: "Everybody look closely, touch the bark gently, and suggest a name that suits it.",
    acts: [
      a("Look for clues on the tree", "whiskers", "normal", "There's a name carved on it! It says \"Bench\". Wrong thing.", "{c} finds a clue, and also a squirrel who has a lot of opinions.", "The bark, the shape, the birds... {c} knows exactly what it is.", "{c} finds its birthday too. It's TODAY."),
      a("Tell the tree what's good about it", "heart", "easy", "\"You're very... wooden,\" says {c}. There's a silence.", "It's so pleased that it drops twigs on everybody.", "\"Oh,\" says the tree, standing taller. \"Oh, I'm ME.\"", "It blooms on the spot. One flower, just for {c}."),
      a("Climb up in your imagination and ask the birds", "paws", "normal", "The birds call {c} something very rude.", "They know, but they'll only sing it. Backwards.", "\"It's what we've always called home,\" say the birds.", "The birds throw a naming party. There's cake. It's mostly worms."),
    ],
    end: ["\"I'll remember you,\" says the tree. \"Trees are good at that. Usually.\"", "Say its new name out loud, all together, so it sticks."],
  },
  {
    title: "The Upside-Down Hour",
    find: "Find a reflection: a puddle, a window or something shiny.",
    read: ["DING. Somewhere a clock strikes sideways, and everything flips. Up is down. Yes is no. Dogs are polite.", "\"Goodbye!\" says a passing mouse, arriving."],
    ask: "Until this scene ends, yes means no and no means yes. Anyone who forgets has to miaow.",
    acts: [
      a("Walk on the ceiling, which is the ground", "paws", "normal", "{c} falls UP. It takes three friends to get them down.", "It works, but {c}'s ears are now on backwards.", "Left is right, right is left, and {c} glides along.", "{c} is better at this than at normal walking. Suspicious."),
      a("Solve the backwards riddle", "whiskers", "hard", "{c} gets the answer right, which is wrong.", "Got it. But now {c} can only talk in questions?", "The answer comes first, so all you need is the question.", "{c} solves it before it's asked. The clock is furious."),
      a("Comfort a lost cloud on the ground", "heart", "normal", "It rains on {c}. Only on {c}.", "It cheers up, and follows {c} like a damp puppy.", "\"Up is that way,\" says {c}, pointing down. The cloud says thank you.", "The cloud gives everybody a ride, about three inches high."),
    ],
    end: ["GNID. The clock strikes the right way round again. Up is up. Yes is yes.", "The mouse walks past again. \"Hello!\" it says, leaving."],
  },
  {
    title: "The Snail Post",
    find: "Find something that could be a letterbox: a crack, a hollow or a hole. Look, but keep paws out.",
    read: ["A snail in a postman's cap is crying slowly. \"I have... an urgent... letter,\" he says. \"I set off... in March.\"", "The envelope says: FOR THE BRAVEST CAT. OPEN AT ONCE."],
    ask: "What does the letter say? Take turns, one word each, until it makes a sentence.",
    acts: [
      a("Deliver the rest of his post at top speed", "paws", "normal", "{c} delivers everything very fast to the wrong houses.", "All delivered! One parcel was ticking. Never mind.", "Zoom! Every letter lands on the right leaf.", "{c} delivers the lot, and gets a medal the size of a lentil."),
      a("Work out who the bravest cat is", "whiskers", "normal", "{c} decides it's a nearby stick.", "There are clues, but they point to three different cats.", "{c} reads the tiny writing: it's for all of you.", "It's from your future selves. It says: \"Bring a jumper.\""),
      a("Cheer up the snail", "heart", "easy", "He does feel better. It takes him an hour to smile.", "He's so happy that he hugs {c}. It's quite sticky.", "\"Slow is just... thorough,\" says {c}. He sits up straight.", "He makes {c} an official Snail. There's a certificate. It'll come in March."),
    ],
    end: ["\"Thank... you...\" he calls. You're a long way down the path before he gets to the \"you\"."],
  },
  {
    title: "Seamus and the Very Small Party",
    guest: "seamus",
    find: "Find a tucked-away spot where a shy cat might hold a party.",
    read: ["A paper invitation is sticking out of a bush. It says: PARTY. PLEASE COME. BUT NOT TOO MUCH.", "Seamus peeps out in a party hat. \"I've never had one before,\" he whispers. \"What happens now?\""],
    ask: "Hold the world's quietest party: dance for 20 seconds with no sound at all.",
    acts: [
      a("Give Seamus a present you found or made up", "heart", "easy", "It's a cucumber. It's always a cucumber. He's up the tree.", "He loves it so much that he hides it, and then can't find it.", "\"For ME?\" His ears go pink. He puts it on his head.", "He gives {c} one back. He's been carrying it about for weeks, waiting to be brave."),
      a("Teach him a party game", "whiskers", "normal", "It's hide and seek. He's too good. It's been an hour.", "He wins, and is so shocked that he has to lie down.", "Whisper-charades is an enormous hit.", "Seamus invents a new game himself. What are the rules?"),
      a("Show off your quietest dance move", "paws", "normal", "CRASH. The cake is now a hat.", "Beautiful, silent, and then the hiccups start.", "Seamus claps with two claws, so as not to disturb anybody.", "Seamus joins in! He's AMAZING. Who knew?"),
    ],
    end: ["\"That was the best party ever,\" says Seamus. \"Can everybody go home now, please?\" But he says it with a purr."],
  },
  {
    title: "The Goose of Doom",
    find: "Find something with a long neck, or something that looks as if it's guarding the way.",
    read: ["The birds stop singing. The wind stops blowing. HONK.", "It stands in the middle of the path. It has never lost a fight. Its name is Susan."],
    ask: "Everybody do your best goose. Then agree on a team plan in whispers, so Susan can't hear.",
    acts: [
      a("Get past Susan", "paws", "hard", "HONK. {c} is now travelling in the other direction.", "Past her! Minus a bit of tail fluff and most of their dignity.", "A dodge, a duck (sorry, Susan) and {c} is through.", "{c} goes OVER her with a somersault. Susan gives one slow nod."),
      a("Find out Susan's weakness", "whiskers", "normal", "Susan has no weaknesses. Susan has found YOURS.", "It's compliments. But they have to be really good ones.", "She's guarding something: one small, wobbly gosling.", "It's knitting. She's run out of wool. You happen to know a sheep."),
      a("Ask Susan if she's OK", "heart", "normal", "Honk. That was not an \"I'm OK\" honk.", "She tells you. It takes ages. It's mostly about ducks.", "\"Nobody ever asks,\" says Susan. \"They just run.\"", "Susan joins the team until the end of the scene. NOBODY will mess with you now."),
    ],
    end: ["Susan watches you go. \"Honk,\" she says. It means: safe travels, small warriors."],
  },
];
