(() => {
    const get = (id) => document.getElementById(id);
    const canvas = get('wheelCanvas');
    const context = canvas.getContext('2d');
    const spinButton = get('spinButton');
    const colors = ['#9d245d', '#6536ad', '#176d82', '#aa492d', '#3e7453', '#8c397f'];
    const fullTurn = Math.PI * 2;
    let sections = [];
    let rotation = 0;
    let spinning = false;
    let ready = false;
    let entered = false;

    get('closeResult').addEventListener('click', () => get('resultDialog').close());

    function updateControls() {
        spinButton.disabled = spinning || !ready;
        get('showInstructions').disabled = spinning;
    }

    async function initializeWheel() {
        try {
            if (!context) throw new Error('Your browser does not support the wheel canvas. Please use a modern browser.');
            if (typeof wheelSections === 'undefined' || !Array.isArray(wheelSections) || wheelSections.length < 2 || wheelSections.length > 24) {
                throw new Error('Configure 2-24 sections in js/wheelData.js.');
            }
            sections = wheelSections.map((section, index) => {
                if (!section || typeof section.text !== 'string' || typeof section.image !== 'string' || (!section.text.trim() && !section.image.trim())) {
                    throw new Error(`Section ${index + 1} needs string text and image values, with at least one non-empty value.`);
                }
                return { text: section.text.trim(), url: section.image.trim(), image: null };
            });
            await Promise.all(sections.map(async (section, index) => {
                if (!section.url) return;
                const image = new Image();
                image.src = section.url;
                try {
                    await image.decode();
                } catch (imageError) {
                    console.error(`Section ${index + 1} image failed to load.`, imageError);
                    throw new Error(`Could not load the image for section ${index + 1}. Check its path in js/wheelData.js and reload.`);
                }
                section.image = image;
            }));
            canvas.setAttribute('aria-label', `Wheel choices: ${sections.map((section, index) => section.text || `Section ${index + 1} image`).join(', ')}`);
            drawWheel();
            ready = true;
            get('spinStatus').textContent = `${sections.length} choices. Give it a spin.`;
        } catch (configurationError) {
            console.error('Could not initialize the spinning wheel.', configurationError);
            get('wheelError').textContent = configurationError.message;
            get('spinStatus').textContent = 'The wheel is unavailable until its configuration is fixed.';
        }
        updateControls();
    }

    function drawWheel() {
        const arc = fullTurn / sections.length;
        context.clearRect(0, 0, 720, 720);
        sections.forEach((section, index) => {
            const start = rotation - Math.PI / 2 + index * arc;
            context.save();
            context.beginPath();
            context.moveTo(360, 360);
            context.arc(360, 360, 354, start, start + arc);
            context.closePath();
            context.fillStyle = colors[index % colors.length];
            context.fill();
            context.strokeStyle = '#ffffff55';
            context.lineWidth = 2;
            context.stroke();
            context.clip();
            context.translate(360, 360);
            context.rotate(start + arc / 2);
            const imageSize = Math.min(76, 420 * Math.sin(arc / 2));
            if (section.image) {
                const scale = imageSize / Math.max(section.image.width, section.image.height);
                const width = section.image.width * scale;
                const height = section.image.height * scale;
                context.drawImage(section.image, 210 - width / 2, -height / 2, width, height);
            }
            if (section.text) {
                context.fillStyle = 'white';
                context.font = '600 19px Poppins, sans-serif';
                context.textAlign = 'center';
                context.textBaseline = 'middle';
                const label = section.text.length > 18 ? `${section.text.slice(0, 16)}...` : section.text;
                context.fillText(label, section.image ? 296 : 235, 0, section.image ? 82 : 155);
            }
            context.restore();
        });
    }

    spinButton.addEventListener('click', () => {
        if (!entered || spinning || !ready) return;
        const random = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
        const winner = Math.floor(random * sections.length);
        const arc = fullTurn / sections.length;
        const start = rotation;
        const normalized = ((rotation % fullTurn) + fullTurn) % fullTurn;
        const target = fullTurn - (winner + 0.5) * arc;
        const distance = fullTurn * 5 + ((target - normalized + fullTurn) % fullTurn);
        const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 4200;
        const started = performance.now();
        spinning = true;
        updateControls();
        get('spinStatus').textContent = 'Spinning...';
        function animate(now) {
            const progress = duration === 0 ? 1 : Math.min(1, (now - started) / duration);
            rotation = start + distance * (1 - Math.pow(1 - progress, 4));
            drawWheel();
            if (progress < 1) {
                requestAnimationFrame(animate);
                return;
            }
            rotation = target;
            spinning = false;
            updateControls();
            const section = sections[winner];
            const title = section.text || `Section ${winner + 1}`;
            get('spinStatus').textContent = `Selected section ${winner + 1}: ${title}`;
            get('resultTitle').textContent = title;
            const resultImage = get('resultImage');
            resultImage.hidden = !section.image;
            if (section.image) {
                resultImage.src = section.url;
                resultImage.alt = title;
            } else {
                resultImage.removeAttribute('src');
                resultImage.alt = '';
            }
            get('resultDialog').showModal();
        }
        requestAnimationFrame(animate);
    });

    updateControls();
    setupGameEntry({
        contentId: 'wheelGame',
        continueButtonId: 'startGame',
        onEnter: () => {
            entered = true;
            initializeWheel();
            spinButton.focus();
        },
    });
})();
