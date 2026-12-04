/*
 * Single Dice configuration — edit the faces here.
 * Each die has 6 faces, in order (side 1 to side 6). A face can be:
 *   null                       -> dots (the side's number)
 *   'Text or emoji'            -> text / emoji
 *   '<i class="fa-solid fa-heart"></i>' -> an icon (any HTML starting with "<")
 *   { image: 'image/kiss.png' } -> an image (optionally with label: 'Kiss')
 */
const DICE_CONFIG = {
    title: 'Single Dice',
    description: 'Roll the die to get a number from 1 to 6.',
    buttonLabel: '🎲 Roll Dice',
    instructions: {
        steps: [
            'Tap "Roll Dice" and watch the die tumble.',
            'The number on top is your roll, from 1 to 6.',
            'Agree before you start what each number means, for example the number of kisses or seconds.',
            'Take turns rolling and doing what the number says.'
        ],
        note: 'Keep it fun and only do what you both want.'
    },
    dice: [
        { name: 'Die', faces: [null, null, null, null, null, null] }
    ]
};
