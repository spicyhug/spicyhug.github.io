(() => {
    const get = (id) => document.getElementById(id);
    const inputs = get('playerInputs');
    const rows = [];
    let entered = false;
    let players = [];
    let currentPlayer = 0;
    let round = 1;
    let hasPrompt = false;
    let prompts = null;
    let nextInputId = 0;


    function updateRows() {
        rows.forEach((row, index) => {
            row.label.textContent = `Player ${index + 1}`;
            row.remove.textContent = 'Remove';
            row.remove.setAttribute('aria-label', `Remove player ${index + 1}`);
            row.remove.disabled = rows.length <= 2;
        });
    }

    function addPlayer() {
        const element = document.createElement('div');
        element.className = 'player-row';
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.id = `player-name-${nextInputId++}`;
        input.type = 'text';
        input.required = true;
        input.maxLength = 40;
        input.autocomplete = 'off';
        input.placeholder = 'Enter a name';
        label.htmlFor = input.id;
        input.addEventListener('input', () => {
            input.setCustomValidity('');
            get('setupError').textContent = '';
        });
        const fields = document.createElement('div');
        fields.className = 'player-fields';
        const remove = document.createElement('button');
        remove.type = 'button';
        const row = { element, label, input, remove };
        remove.addEventListener('click', () => {
            if (rows.length <= 2) return;
            const index = rows.indexOf(row);
            rows.splice(index, 1);
            element.remove();
            updateRows();
            rows[Math.min(index, rows.length - 1)].input.focus();
        });
        fields.append(input, remove);
        element.append(label, fields);
        inputs.append(element);
        rows.push(row);
        updateRows();
        return input;
    }
    get('addPlayer').addEventListener('click', () => addPlayer().focus());
    addPlayer();
    addPlayer();

    function validatePrompts() {
        if (typeof truthPrompts === 'undefined' || typeof darePrompts === 'undefined') {
            get('gameError').textContent = 'The prompt data is missing. Check js/truthOrDareData.js and reload.';
            console.error('Truth or Dare prompt arrays are missing.');
            return false;
        }
        for (const [type, values] of [['truth', truthPrompts], ['dare', darePrompts]]) {
            if (!Array.isArray(values) || values.length === 0 || values.some((value) => typeof value !== 'string' || !value.trim())) {
                get('gameError').textContent = `The ${type} array must contain non-empty text prompts. Fix js/truthOrDareData.js and reload.`;
                console.error(`Invalid ${type} prompt array.`);
                return false;
            }
        }
        prompts = {
            truth: truthPrompts.map((value) => value.trim()),
            dare: darePrompts.map((value) => value.trim()),
        };
        return true;
    }

    get('playerForm').addEventListener('submit', (event) => {
        event.preventDefault();
        if (!entered || players.length > 0) return;
        if (rows.length < 2) {
            get('setupError').textContent = 'Add at least two players.';
            return;
        }
        const empty = rows.find((row) => !row.input.value.trim());
        if (empty) {
            get('setupError').textContent = 'Enter a name for every player.';
            empty.input.setCustomValidity('Enter a player name, not just spaces.');
            empty.input.reportValidity();
            empty.input.focus();
            return;
        }
        if (!get('playerForm').reportValidity() || !prompts) return;
        players = rows.map((row) => row.input.value.trim());
        get('playerSetup').hidden = true;
        get('playArea').hidden = false;
        const list = get('playerList');
        list.replaceChildren();
        players.forEach((name, index) => {
            const item = document.createElement('li');
            item.textContent = `${index + 1}. ${name}`;
            list.append(item);
        });
        showTurn();
    });

    function showTurn() {
        hasPrompt = false;
        get('roundLabel').textContent = `Round ${round} - Player ${currentPlayer + 1} of ${players.length}`;
        get('turnTitle').textContent = `${players[currentPlayer]}'s turn`;
        Array.from(get('playerList').children).forEach((item, index) => {
            if (index === currentPlayer) item.setAttribute('aria-current', 'step');
            else item.removeAttribute('aria-current');
        });
        get('promptText').textContent = '';
        get('promptType').textContent = '';
        get('promptArea').hidden = true;
        get('choiceArea').hidden = false;
        get('turnTitle').focus();
    }

    function choose(type) {
        if (!entered || players.length < 2 || hasPrompt || !prompts) return;
        const choices = prompts[type];
        const random = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
        const prompt = choices[Math.floor(random * choices.length)];
        hasPrompt = true;
        get('promptType').textContent = type === 'truth' ? 'Truth' : 'Dare';
        get('promptText').textContent = prompt;
        get('choiceArea').hidden = true;
        get('promptArea').hidden = false;
        get('nextPlayer').focus();
    }
    get('chooseTruth').addEventListener('click', () => choose('truth'));
    get('chooseDare').addEventListener('click', () => choose('dare'));
    get('nextPlayer').addEventListener('click', () => {
        if (!hasPrompt) return;
        currentPlayer++;
        if (currentPlayer === players.length) {
            currentPlayer = 0;
            round++;
        }
        showTurn();
    });
    get('restartGame').addEventListener('click', () => get('restartDialog').showModal());
    get('cancelRestart').addEventListener('click', () => get('restartDialog').close());
    get('confirmRestart').addEventListener('click', () => {
        if (players.length < 2) return;
        currentPlayer = 0;
        round = 1;
        get('restartDialog').close();
        showTurn();
    });

    get('startGame').disabled = !validatePrompts();
    setupGameEntry({
        requireFreshApproval: true,
        denialMessage: 'Every player must be 21 or older to play.',
        onEnter: () => {
            entered = true;
            rows[0].input.focus();
        },
    });
})();
