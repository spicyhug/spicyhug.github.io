/*
 * Double Dice configuration — edit the faces here.
 * Each die has 6 faces, in order (side 1 to side 6). A face can be:
 *   null                       -> dots (the side's number)
 *   'Text or emoji'            -> text / emoji
 *   '<i class="fa-solid fa-heart"></i>' -> an icon (any HTML starting with "<")
 *   { image: 'image/kiss.png' } -> an image (optionally with label: 'Kiss')
 */
/*
 * Example: mix text, icon and image faces on one die
 * faces: [
 *   '💋 Kiss',                                        // text / emoji
 *   '<i class="fa-solid fa-heart"></i>',              // <i> icon tag
 *   '<i class="fa-solid fa-hand"></i>',
 *   { image: 'image/lips.png', label: 'Lips' },       // image (label is read out in the result)
 *   { html: '<i class="fa-solid fa-fire"></i>', label: 'Fire' },  // icon with a result label
 *   null                                              // dots
 * ]
 */
const DICE_CONFIG = {
    title: 'Double Desire',
    description: 'Roll two dice to discover a playful action and surprise body spot. Tease, touch, and enjoy together!',
    buttonLabel: '🎲 Roll 2 Dice',
    instructions: {
        steps: [
            'Tap "Roll Dice" to roll both dice together.',
            'The Action Die reveals a playful action to perform.',
            'The Place Die selects the body spot for that action.',
            'Take turns rolling the dice and performing the selected action on your partner.',
            'Switch roles after each turn and enjoy the surprises together!'
        ],
        note: 'Remember: Agree on boundaries beforehand, respect each other\'s comfort, and keep the fun mutual!'
    },
    dice: [
        { name: 'Action die', faces: ['💋 Kiss slowly', '🔥 Tease with warm breath on', '🤫 Whisper something naughty against', '💧 Kiss the water droplets on', '😈 Nibble gently on', '🎲 Wild Card (any touch you like)'] },
        { name: 'Place die', faces: ['Lips', 'Neck', 'Collarbone', 'Lower back', 'Inner thigh', 'Partner\'s choice'] }
    ]
};
