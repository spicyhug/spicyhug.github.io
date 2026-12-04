const defaultCardMessages = [
  // Slow Burn
  { header: "Tell your partner what you've been thinking about doing to them all day", message: "go into detail" },
  { header: "Describe your partner's swimsuit like you're seeing it for the first time", message: "say what you'd like to do about it" },
  { header: "Float on your back and let your partner admire you", message: "they say what they love most, out loud" },
  { header: "Trace a water droplet down your partner's shoulder with your finger", message: "follow it with a kiss" },
  { header: "Swim slowly toward your partner without breaking eye contact", message: "stop an inch from their lips and wait" },
  { header: "Whisper the naughtiest thing you can think of", message: "the water keeps the secret" },
  { header: "Stand behind your partner and wrap your arms around them", message: "whisper what you want tonight" },
  { header: "Rub sunscreen on your partner, slowly", message: "no spot is skipped, and no rushing" },

  // Wet & Close
  { header: "Pull your partner close by their waist", message: "kiss them for a full minute, no hands wandering yet" },
  { header: "Slow dance in the water to a song your partner picks", message: "keep it as close as possible" },
  { header: "Lift your partner and carry them across the pool", message: "claim a kiss as your toll" },
  { header: "Back your partner against the pool wall", message: "kiss their neck for 30 seconds" },
  { header: "Sit on the pool edge while your partner stands between your knees", message: "they get to be as flirty as they like" },
  { header: "Wrap your legs around your partner in the water", message: "tell them what you love about this moment" },
  { header: "Give your partner a slow, wet massage", message: "shoulders, back, and wherever they request" },
  { header: "Kiss your partner underwater", message: "hold it for 5 seconds, then come up for a breathless second kiss" },

  // Tease & Play
  { header: "Trace your partner's swimsuit line with your fingertip", message: "and stop right when they least want you to" },
  { header: "Hold an ice cube in your mouth", message: "kiss your partner somewhere unexpected" },
  { header: "Splash your partner, then run", message: "if they catch you, you owe them a kiss" },
  { header: "Close your eyes while your partner chooses a spot to kiss", message: "guess it, and a right answer earns a bonus kiss" },
  { header: "Play dead float while your partner tries to tempt you", message: "if you move, they win" },
  { header: "Give your partner 60 seconds to tease you however they like", message: "no kissing on the lips allowed" },
  { header: "Untie one string of your partner's swimsuit", message: "or ask them to untie yours" },
  { header: "Steal your partner's swimsuit piece and hold it hostage", message: "negotiate a ransom" },

  // Confessions
  { header: "Confess your favorite memory of us in water", message: "recreate one part of it right now" },
  { header: "Tell your partner a fantasy you've never mentioned", message: "they respond with how much they like it" },
  { header: "Say where else you'd love to be with them", message: "a beach, a hotel pool, a waterfall, anywhere" },
  { header: "Tell your partner what part of them you can't stop looking at", message: "keep looking while you say it" },
  { header: "Describe the hottest moment we've ever had", message: "now describe how to top it" },
  { header: "Whisper one thing you want your partner to do to you tonight", message: "they decide when to deliver" },
  { header: "Rate your partner's kissing from 1 to 10", message: "then tell them what would make it a 10" },
  { header: "Reveal the moment you first got turned on by them", message: "no skipping the details" },

  // Power Play
  { header: "Give your partner three commands", message: "they must follow them, within comfort limits" },
  { header: "Become your partner's pool boy or cabana girl for 5 minutes", message: "they're the boss" },
  { header: "Challenge your partner to a race to the other side", message: "the winner picks the prize" },
  { header: "Take total control for 3 minutes", message: "your partner can only say 'yes'" },
  { header: "Hand your partner a drink, then feed them a bite of something sweet", message: "make it as sexy as possible" },

  // Finale
  { header: "Lead your partner to the shallow steps or hot tub", message: "make the next 5 minutes slow and intimate" },
  { header: "Wrap your partner in a towel, then kiss them from head to toe", message: "take your time" },
  { header: "Pick any card from the deck and double it", message: "no skipping" },
  { header: "Tell your partner exactly how the night ends", message: "then make it happen" }
];

// Cards per group, in order: Slow Burn, Wet & Close, Tease & Play, Confessions, Power Play, Finale
const groupSizes = [8, 8, 8, 8, 5, 4];


// Shown on the "How to Play" card when the game opens
const gameInstructions = {
  steps: [
    "Made for the pool or hot tub. Keep a towel close by.",
    "Take turns drawing a card and reading it out loud.",
    "Do the dare in the water, then let your partner respond.",
    "Some cards are talk only, so you can play them on the pool edge too.",
    "Finish all six groups, from Slow Burn to the Finale, to end the night."
  ],
  note: "Stay safe in the water: no drinking and diving, and always play with consent."
};
