// Game pages require fresh age approval before instructions and gameplay.
function setupGameEntry({
    contentId = 'mainContent',
    continueButtonId = 'continueGame',
    instructions: instructionData,
    requireFreshApproval = true,
    denialMessage = 'Sorry, you must be 21 or older to play.',
    onEnter = () => {},
} = {}) {
    const get = (id) => document.getElementById(id);
    const ageDialog = get('ageDialog');
    const content = get(contentId);
    let instructions = get('instructionsDialog');
    let approved = false;
    let entered = false;

    if (!instructions && instructionData) {
        instructions = document.createElement('dialog');
        instructions.id = 'instructionsDialog';
        instructions.setAttribute('aria-labelledby', 'instructionsTitle');
        const title = document.createElement('h2');
        title.id = 'instructionsTitle';
        title.textContent = 'How to play';
        const steps = document.createElement('ol');
        instructionData.steps.forEach((step) => {
            const item = document.createElement('li');
            item.textContent = step;
            steps.append(item);
        });
        const note = document.createElement('p');
        note.textContent = instructionData.note;
        const button = document.createElement('button');
        button.id = continueButtonId;
        button.className = 'primary';
        button.textContent = instructionData.buttonLabel || "Let's play";
        instructions.append(title, steps, note, button);
        document.body.append(instructions);
    }

    function enter() {
        if (!approved) return;
        content.hidden = false;
        if (!entered) {
            entered = true;
            onEnter();
        }
    }

    function afterApproval() {
        if (instructions) instructions.showModal();
        else enter();
    }

    ageDialog.addEventListener('cancel', (event) => event.preventDefault());
    if (instructions) {
        instructions.addEventListener('cancel', (event) => {
            if (!entered) event.preventDefault();
        });
        get(continueButtonId).addEventListener('click', () => {
            if (!approved) return;
            instructions.close();
            enter();
        });
        get('showInstructions').addEventListener('click', () => instructions.showModal());
    }
    get('approveAge').addEventListener('click', () => {
        if (get('approveAge').disabled) return;
        approved = true;
        try {
            sessionStorage.setItem('ageVerified', 'true');
        } catch (storageError) {
            console.warn('Age approval cannot be saved for this session.', storageError);
        }
        ageDialog.close();
        afterApproval();
    });
    get('declineAge').addEventListener('click', () => {
        get('ageMessage').textContent = denialMessage;
        get('approveAge').disabled = true;
    });

    if (!requireFreshApproval) {
        try {
            approved = sessionStorage.getItem('ageVerified') === 'true';
        } catch (storageError) {
            console.warn('Could not read session age approval.', storageError);
        }
    }
    if (approved) afterApproval();
    else ageDialog.showModal();
}
