const defaultCardMessages = [
  // Slow Burn
  { header: "Tell your partner what you've been thinking about doing to them all day", message: "go into detail" },
  { header: "Remove one piece of your partner's clothing", message: "use only your teeth" },
  { header: "Kiss your partner hard against the nearest wall", message: "make it count" },
  { header: "Sit on your partner's lap facing them", message: "touch nothing but their lips" },
  { header: "Whisper the dirtiest thing you can think of", message: "say it right against their ear" },
  { header: "Give your partner a lap dance", message: "at least 2 minutes, and they can't touch" },
  { header: "Tell your partner which part of their body you can't keep your hands off", message: "then show them" },
  { header: "Unbutton or unzip your partner with one hand", message: "keep kissing the whole time" },
  { header: "Describe how you'd undress your partner", message: "step by step, in detail" },
  { header: "Pin your partner's wrists above their head", message: "kiss them wherever you want" },

  // Getting Heated
  { header: "Blindfold your partner", message: "use ice, a feather, or your breath and let them guess" },
  { header: "Tell your partner what you want them to do to you tonight", message: "be specific" },
  { header: "Trail kisses from your partner's neck down to their hips", message: "stop right there" },
  { header: "Give your partner a full-body massage", message: "go where massages usually shouldn't" },
  { header: "Strip down to your underwear", message: "tell your partner how you want to be touched" },
  { header: "Take control for 10 minutes", message: "your partner follows every order" },
  { header: "Make your partner beg for a kiss", message: "don't give it until they do" },
  { header: "Share a fantasy that makes you blush", message: "your partner listens without judging" },
  { header: "Feed your partner something messy", message: "clean it up with your mouth" },
  { header: "Pick a spot on your partner's body", message: "mark it with a kiss they'll remember tomorrow" },

  // Turning Bold
  { header: "Tease your partner with your hands and mouth for 3 minutes", message: "they can't touch back" },
  { header: "Show your partner how you touch yourself when you think of them", message: "keep eye contact" },
  { header: "Tie your partner's hands with a scarf or tie", message: "make them ask for what they want" },
  { header: "Whisper a dirty scenario", message: "like strangers at a hotel bar, then act it out" },
  { header: "Choose any position", message: "your partner does their best to make it unforgettable" },
  { header: "Take off the rest of your partner's clothes slowly", message: "tell them what you see" },
  { header: "Edge your partner", message: "bring them close, then stop, twice" },
  { header: "Lead your partner to the bedroom, or any room", message: "don't say a word" },
  { header: "Tell your partner what you'd love them to say to you", message: "while you're in the middle of it" },
  { header: "Use your mouth to explore your partner", message: "they tell you when you find something good" },

  // No Holding Back
  { header: "Switch roles", message: "whoever is usually in charge now surrenders" },
  { header: "Spend 5 minutes focused entirely on your partner's pleasure", message: "nothing in return yet" },
  { header: "Whisper commands to your partner", message: "they follow along with their eyes closed" },
  { header: "Play out a fantasy you both agree on", message: "use costumes, roles, or a story" },
  { header: "Tell your partner the one thing you've always wanted to try", message: "discuss trying it tonight" },
  { header: "Start with a slow-building kiss", message: "take your partner from behind wherever it leads" },
  { header: "Make your partner say your name", message: "loudly" },
  { header: "Use a toy, blindfold, or restraint of your choice", message: "stay within your limits" },
  { header: "Choose your favorite move from the past", message: "do it again, slower" },
  { header: "Finale: the winner decides how the night ends", message: "the loser only says \"yes, please\"" },
];



// Shown on the "How to Play" card when the game opens
const gameInstructions = {
  steps: [
    "The heat builds from Slow Burn to No Holding Back.",
    "Draw a card, flip it and read it aloud.",
    "Do the dare, make it count, and stay in the moment.",
    "The partner who didn't draw picks the next card.",
    "Open every card in a group to turn the heat up."
  ],
  note: "Only do what you both want. A \"no\" or \"skip\" is always respected."
};
