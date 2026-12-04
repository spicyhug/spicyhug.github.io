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
    title: 'Double Dice',
    description: 'One die picks the action, the other picks the place.',
    buttonLabel: '🎲 Roll 2 Dice',
    instructions: {
        steps: [
            'Tap "Roll 2 Dice" to throw both dice at once.',
            'The first die gives the action and the second gives the place.',
            'Do the action on that place for as long as you both enjoy it.',
            'Swap roles and roll again.'
        ],
        note: 'Skip any roll that doesn\'t feel right and roll again.'
    },
    dice: [
        { name: 'Action die', faces: ['💋 Kiss', '🤲 Touch', '👅 Lick', '💆 Massage', '🗣️ Whisper', '🤗 Hug'] },
        { name: 'Place die', faces: ['Neck', 'Lips', 'Hands', 'Back', 'Ear', 'Shoulder'] }
    ]
};
