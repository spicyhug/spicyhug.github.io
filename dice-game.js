/*
 * Dice configuration — edit the faces here.
 * Each die has 6 faces, in order (side 1 to side 6). A face can be:
 *   null                   -> dots (the side's number)
 *   'Text or emoji'        -> text / emoji
 *   { image: 'path/or/url' } -> an image, e.g. { image: 'image/kiss.png' }
 */
const DICE_MODES = {
    single: {
        title: 'Single Dice',
        description: 'Roll the die to get a number from 1 to 6.',
        buttonLabel: '🎲 Roll Dice',
        dice: [
            { name: 'Die', faces: [null, null, null, null, null, null] }
        ]
    },
    double: {
        title: 'Double Dice',
        description: 'Roll both dice together and see their combined total.',
        buttonLabel: '🎲 Roll 2 Dice',
        dice: [
            { name: 'Die 1', faces: [null, null, null, null, null, null] },
            { name: 'Die 2', faces: [null, null, null, null, null, null] }
        ]
    },
    custom: {
        title: 'Action Dice',
        description: 'One die picks the action, the other picks the place.',
        buttonLabel: '🎲 Roll Action Dice',
        dice: [
            { name: 'Action die', faces: ['💋 Kiss', '🤲 Touch', '👅 Lick', '💆 Massage', '🗣️ Whisper', '🤗 Hug'] },
            { name: 'Place die', faces: ['Neck', 'Lips', 'Hands', 'Back', 'Ear', 'Shoulder'] }
        ]
    }
};

(() => {
    const ageOverlay = document.getElementById('ageVerificationOverlay');
    const mainContent = document.getElementById('mainContent');
    const rollButton = document.getElementById('rollDiceButton');
    const diceStage = document.getElementById('diceStage');
    const result = document.getElementById('diceResult');
    const gameTitle = document.getElementById('diceGameTitle');
    const gameDescription = document.getElementById('diceGameDescription');

    const requestedMode = new URLSearchParams(window.location.search).get('mode');
    const config = DICE_MODES[requestedMode] || DICE_MODES.single;
    const dice = [];

    const pipPositions = {
        1: [4],
        2: [2, 6],
        3: [2, 4, 6],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8]
    };
    const faceRotations = {
        1: { x: 0, y: 0 },
        2: { x: 0, y: -90 },
        3: { x: -90, y: 0 },
        4: { x: 90, y: 0 },
        5: { x: 0, y: 90 },
        6: { x: 0, y: 180 }
    };

    function showGame() {
        ageOverlay.style.display = 'none';
        mainContent.style.display = 'flex';
        sessionStorage.setItem('ageVerified', 'true');
    }

    document.getElementById('ageYes').addEventListener('click', showGame);
    document.getElementById('ageNo').addEventListener('click', () => {
        alert('Sorry, you must be 21 years or older to access this content.');
        window.location.replace('index.html');
    });

    if (sessionStorage.getItem('ageVerified') === 'true') {
        showGame();
    }

    gameTitle.textContent = config.title;
    gameDescription.textContent = config.description;
    rollButton.textContent = config.buttonLabel;
    diceStage.classList.toggle('is-double', config.dice.length > 1);

    function faceLabel(face, value) {
        if (typeof face === 'string') {
            return face.trim() || `Side ${value}`;
        }
        if (face && face.image) {
            return face.label || `Image ${value}`;
        }
        return String(value);
    }

    function fillFace(faceElement, face, value) {
        const isText = typeof face === 'string' && face.trim() !== '';
        const isImage = Boolean(face && face.image);
        faceElement.classList.toggle('has-content', isText || isImage);

        if (isText) {
            const text = document.createElement('span');
            text.className = 'die-face-text';
            text.textContent = face;
            const length = face.length;
            const ratio = length > 14 ? 0.09 : length > 8 ? 0.11 : length > 4 ? 0.14 : 0.19;
            text.style.fontSize = `calc(var(--die-size) * ${ratio})`;
            faceElement.appendChild(text);
        } else if (isImage) {
            const image = document.createElement('img');
            image.className = 'die-face-image';
            image.alt = '';
            image.src = face.image;
            faceElement.appendChild(image);
        } else {
            for (let index = 0; index < 9; index += 1) {
                const pip = document.createElement('span');
                pip.className = 'die-pip';
                pip.classList.toggle('is-visible', pipPositions[value].includes(index));
                faceElement.appendChild(pip);
            }
        }
    }

    function createDie(dieConfig) {
        const die = document.createElement('div');
        die.className = 'die';
        die.setAttribute('role', 'img');
        die.setAttribute('aria-label', `${dieConfig.name} ready to roll`);
        die.dataset.rotationX = '-18';
        die.dataset.rotationY = '-25';
        die.style.transform = 'rotateX(-18deg) rotateY(-25deg)';

        const core = document.createElement('div');
        core.className = 'die-core';
        core.setAttribute('aria-hidden', 'true');
        die.appendChild(core);

        for (let value = 1; value <= 6; value += 1) {
            const coreFace = document.createElement('div');
            coreFace.className = 'die-core-face';
            coreFace.dataset.value = String(value);
            core.appendChild(coreFace);

            const face = document.createElement('div');
            face.className = 'die-face';
            face.dataset.value = String(value);
            face.setAttribute('aria-hidden', 'true');
            fillFace(face, dieConfig.faces[value - 1], value);
            die.appendChild(face);
        }

        diceStage.appendChild(die);
        return die;
    }

    function animateDie(die, dieConfig, value) {
        const target = faceRotations[value];
        const startX = Number(die.dataset.rotationX);
        const startY = Number(die.dataset.rotationY);
        const endX = target.x + (2 + Math.floor(Math.random() * 3)) * 360;
        const endY = target.y + (2 + Math.floor(Math.random() * 3)) * 360;
        const finalTransform = `rotateX(${target.x}deg) rotateY(${target.y}deg)`;
        const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1300;
        const animation = die.animate(
            [
                { transform: `rotateX(${startX}deg) rotateY(${startY}deg)` },
                { transform: `rotateX(${endX}deg) rotateY(${endY}deg)` }
            ],
            { duration, easing: 'cubic-bezier(0.15, 0.75, 0.2, 1)' }
        );

        return animation.finished.then(() => {
            die.style.transform = finalTransform;
            die.dataset.rotationX = String(target.x);
            die.dataset.rotationY = String(target.y);
            die.setAttribute('aria-label', `${dieConfig.name} showing ${faceLabel(dieConfig.faces[value - 1], value)}`);
            animation.cancel();
        });
    }

    function describeResult(values) {
        const faces = values.map((value, index) => config.dice[index].faces[value - 1]);
        const labels = faces.map((face, index) => faceLabel(face, values[index]));
        const allNumbers = faces.every(face => !(typeof face === 'string' && face.trim()) && !(face && face.image));

        if (labels.length === 1) {
            return `You rolled ${labels[0]}.`;
        }
        if (allNumbers) {
            return `You rolled ${labels[0]} and ${labels[1]} — total: ${values[0] + values[1]}.`;
        }
        return `You rolled ${labels.join(' + ')}.`;
    }

    config.dice.forEach(dieConfig => dice.push(createDie(dieConfig)));

    rollButton.addEventListener('click', () => {
        rollButton.disabled = true;
        rollButton.textContent = 'Rolling…';
        result.textContent = 'Rolling…';
        const values = dice.map(() => Math.floor(Math.random() * 6) + 1);

        Promise.all(dice.map((die, index) => animateDie(die, config.dice[index], values[index]))).then(() => {
            result.textContent = describeResult(values);
            rollButton.disabled = false;
            rollButton.textContent = config.buttonLabel;
        });
    });
})();
