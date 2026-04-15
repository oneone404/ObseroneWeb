const root = document.documentElement;
const terminal = document.getElementById('codeTerminal');

const terminalContent = [
    { type: 'cmd', text: 'obserone --status' },
    { type: 'out', text: '<span class="term-success">[ACTIVE]</span> ObserOne Security Engine v1.2.0-stable' },
    { type: 'out', text: '>> Uptime: 14 days, 6 hours, 22 minutes' },
    { type: 'out', text: '>> Local AI: Optimized | Cloud Mesh: Connected' },
    { type: 'cmd', text: 'obserone scan --fast /sys/kernel' },
    { type: 'out', text: '[SCAN] Analyzing kernel integrity...' },
    { type: 'out', text: '[SCAN] 142 modules checked. 0 hooks detected.' },
    { type: 'out', text: '<span class="term-success">>> Result: CLEAN</span>' },
    { type: 'cmd', text: 'tail -f /var/log/obserone/behavioral.log' },
    { type: 'out', text: '[17:25:01] <span class="term-warn">[ANOMALY]</span> Unauthorized memory read at 0x4F2A' },
    { type: 'out', text: '[17:25:02] PID 4402 (unknown_srv) attempted suspicious networking' },
    { type: 'out', text: '[17:25:02] <span class="term-success">[ACTION]</span> Process isolated. Connection firewalled.' },
    { type: 'cmd', text: 'obserone --report' },
    { type: 'out', text: '>> Generating security posture report... [DONE]' },
    { type: 'out', text: '>> Threat score: 0.02 (Optimal)' }
];

let contentIdx = 0;
let xOffset = 0;
let yOffset = 0;

async function typeText(element, text, speed = 50) {
    return new Promise(resolve => {
        let i = 0;
        const interval = setInterval(() => {
            element.innerHTML += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                resolve();
            }
        }, speed);
    });
}

async function runTerminal() {
    if (!terminal) return;
    if (contentIdx < terminalContent.length) {
        const item = terminalContent[contentIdx];
        const p = document.createElement('div');
        p.className = 'mb-1';

        if (item.type === 'cmd') {
            const prompt = document.createElement('span');
            prompt.className = 'term-prompt';
            prompt.innerHTML = 'root@obserone:~# ';
            p.appendChild(prompt);

            const cmdText = document.createElement('span');
            cmdText.className = 'term-cmd';
            p.appendChild(cmdText);

            const cursor = document.createElement('span');
            cursor.className = 'term-cursor';
            p.appendChild(cursor);

            terminal.appendChild(p);
            await typeText(cmdText, item.text, 60);
            cursor.remove();
        } else {
            p.className = 'term-output mb-2';
            p.innerHTML = item.text;
            terminal.appendChild(p);
            await new Promise(r => setTimeout(r, 400));
        }

        terminal.scrollTop = terminal.scrollHeight;
        contentIdx++;
        setTimeout(runTerminal, 600);
    } else {
        setTimeout(() => {
            terminal.innerHTML = "";
            contentIdx = 0;
            runTerminal();
        }, 4000);
    }
}

// NPC Dialogue Logic
const dialogueBox = document.getElementById('npcDialogue');
const dialogueOverlay = document.getElementById('npcOverlay');
const terminalLog = document.getElementById('terminalLog');
const terminalInput = document.getElementById('terminalInput');

const dialogues = [
    { status: 'OK', msg: "Connection established. Secure tunnel active." },
    { status: 'SYS', msg: "Vitals detected... Accessing neural pathways... Hello, Operator." },
    { status: 'INFO', msg: "I am Obser, the core intelligence of this security ecosystem." },
    { status: 'INFO', msg: "My behavioral algorithms are now active on your endpoint." },
    { status: 'SYS', msg: "The architecture is ready. Shall we begin the evolution?" }
];

let dialogueIdx = 0;
let isTyping = false;

const endDialogue = () => {
    if (!dialogueBox) return;
    dialogueBox.style.opacity = '0';
    dialogueBox.style.transform = `translate(calc(-50% + ${xOffset}px), calc(-50% + ${yOffset}px)) scale(0.95)`;
    dialogueBox.style.pointerEvents = 'none';
    if (dialogueOverlay) {
        dialogueOverlay.style.opacity = '0';
        setTimeout(() => {
            dialogueBox.style.display = 'none';
            dialogueOverlay.style.display = 'none';
            document.body.style.overflow = '';
        }, 500);
    }
};

const minimizeDialogue = () => {
    if (!dialogueBox) return;
    // Animate to a small point at the bottom of the screen
    dialogueBox.style.transform = `translate(calc(-50% + ${xOffset}px), 40vh) scale(0.1)`;
    dialogueBox.style.opacity = '0';
    dialogueBox.style.pointerEvents = 'none';

    if (dialogueOverlay) {
        dialogueOverlay.style.opacity = '0';
        setTimeout(() => {
            dialogueOverlay.style.display = 'none';
        }, 500);
    }
};

const addLog = async (status, msg, isTypingLog = true) => {
    const line = document.createElement('div');
    line.className = 'terminal-log-line';

    const timestamp = `[ ${new Date().getTime().toString().slice(-6).padStart(6, '0')} ]`;

    line.innerHTML = `
        <span class="log-timestamp">${timestamp}</span>
        <span class="log-status status-${status.toLowerCase()}">[ ${status} ]</span>
        <span class="log-msg"></span>
    `;

    terminalLog.appendChild(line);
    terminalLog.scrollTop = terminalLog.scrollHeight;

    const msgEl = line.querySelector('.log-msg');

    if (isTypingLog) {
        const cursor = document.createElement('span');
        cursor.className = 'terminal-cursor';
        msgEl.parentNode.appendChild(cursor);
        await typeText(msgEl, msg, 30);
        cursor.remove();
    } else {
        msgEl.innerHTML = msg;
    }
    terminalLog.scrollTop = terminalLog.scrollHeight;
    return msgEl;
};

const bootSequence = async () => {
    const items = [
        { s: 'SYS', m: 'Initializing Obser Kernel v1.2.0...' },
        { s: 'OK', m: 'Neural modules loaded.' },
        { s: 'OK', m: 'Behavioral database synchronized.' },
        { s: 'SYS', m: 'Decrypting operator handshake...' },
        { s: 'INFO', m: 'Node: /dev/operator-01 detected.' }
    ];

    for (const item of items) {
        await addLog(item.s, item.m, false);
        await new Promise(r => setTimeout(r, 200 + Math.random() * 300));
    }
};

async function playDialogue() {
    if (dialogueIdx < dialogues.length) {
        isTyping = true;
        const current = dialogues[dialogueIdx];
        await addLog(current.status, current.msg, true);
        isTyping = false;
        dialogueIdx++;
        if (dialogueIdx === dialogues.length) {
            // nextBtn.innerHTML = "<span>[ENTER]</span> INITIALIZE_CORE";
            // Stay in free interaction mode instead of closing
        }
    } else {
        // Only end if explicitly called from button or Q
        // endDialogue();
    }
}

const processCommand = async (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    const echoLine = document.createElement('div');
    echoLine.className = 'terminal-log-line';
    echoLine.style.marginTop = '0.5rem';
    echoLine.innerHTML = `
        <span class="terminal-prompt" style="min-width: 85px;">obser@kernel:~$</span>
        <span class="log-msg" style="color: #fff;">${cmd}</span>
    `;
    terminalLog.appendChild(echoLine);

    switch (cleanCmd) {
        case 'help':
            await addLog('INFO', 'Available: help, status, clear, exit, whoami, version');
            break;
        case 'status':
            await addLog('OK', 'All systems operational. Neural mesh at 98.4% capacity.');
            break;
        case 'clear':
            terminalLog.innerHTML = '';
            break;
        case 'exit':
            endDialogue();
            break;
        case 'whoami':
            await addLog('SYS', 'Identity: ROOT_OPERATOR. Access: UNRESTRICTED.');
            break;
        case 'version':
            await addLog('INFO', 'Obser Kernel v1.2.0-stable (Linux x macOS Hybrid Architecture)');
            break;
        default:
            await addLog('SYS', `Command not found: ${cleanCmd}. Type 'help' for options.`);
    }
    terminalLog.scrollTop = terminalLog.scrollHeight;
};

// Initializations
document.addEventListener('DOMContentLoaded', () => {
    runTerminal();

    const closeBtn = document.querySelector('.dot-red');
    if (closeBtn) closeBtn.addEventListener('click', endDialogue);

    const miniBtn = document.querySelector('.dot-yellow');
    if (miniBtn) miniBtn.addEventListener('click', minimizeDialogue);

    if (terminalInput) {
        terminalInput.addEventListener('keydown', async (e) => {
            if (e.key === 'Enter') {
                e.stopPropagation(); // Avoid triggering global listeners
                const cmd = terminalInput.value;
                terminalInput.value = '';
                await processCommand(cmd);
            }
        });

        // Auto-focus input when clicking anywhere in terminal body
        terminalLog.addEventListener('click', () => terminalInput.focus());
    }

    document.addEventListener('keydown', (e) => {
        const terminalInput = document.getElementById('terminalInput');
        const isInputFocused = document.activeElement === terminalInput;

        if (dialogueBox && dialogueBox.style.display === 'block') {
            // If typing in input, don't trigger dialogue next
            if (isInputFocused) {
                if (e.code === 'KeyQ') {
                    // Allow Q to abort even if focused?
                    // Usually better not to, to allow typing 'q'
                }
                return;
            }

            if (e.code === 'Space' || e.code === 'Enter') {
                e.preventDefault();
                if (!isTyping) playDialogue();
            }
            if (e.code === 'KeyQ') {
                endDialogue();
            }
        }
    });

    setTimeout(async () => {
        if (dialogueOverlay && dialogueBox) {
            dialogueOverlay.style.display = 'block';
            dialogueBox.style.display = 'block';
            document.body.style.overflow = 'hidden';

            requestAnimationFrame(() => {
                dialogueOverlay.style.opacity = '1';
                dialogueBox.style.opacity = '1';
                dialogueBox.style.transform = 'translate(-50%, -50%) scale(1)';
                if (terminalInput) setTimeout(() => terminalInput.focus(), 600);
            });

            await bootSequence();
            playDialogue();
        }
    }, 800);
});

// Cursor Spotlight
document.addEventListener('mousemove', (e) => {
    root.style.setProperty('--mouse-x', `${(e.clientX / window.innerWidth) * 100}%`);
    root.style.setProperty('--mouse-y', `${(e.clientY / window.innerHeight) * 100}%`);
});

// Theme Toggle
const moonIcon = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>';
const sunIcon = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path>';
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

if (themeToggle && themeIcon) {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    root.setAttribute('data-theme', savedTheme);
    themeIcon.innerHTML = savedTheme === 'dark' ? moonIcon : sunIcon;
    themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        themeIcon.innerHTML = next === 'dark' ? moonIcon : sunIcon;
    });
}

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

if (mobileMenuBtn && mobileMenu) {
    const toggleMenu = () => {
        const isActive = mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('hamburger-active');
        mobileMenu.style.opacity = isActive ? '1' : '0';
        mobileMenu.style.pointerEvents = isActive ? 'all' : 'none';

        document.querySelectorAll('.mobile-nav-link, #mobileMenu div[class*="pt-10"]').forEach((el, i) => {
            if (isActive) {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, 200 + (i * 50));
            } else {
                el.style.opacity = '0';
                el.style.transform = 'translateY(1rem)';
            }
        });
        document.body.style.overflow = isActive ? 'hidden' : '';
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));
}

// Draggable Logic
const terminalHeader = document.querySelector('.terminal-header');
if (terminalHeader && dialogueBox) {
    let isDragging = false;
    let currentX, currentY, initialX, initialY;

    const dragStart = (e) => {
        if (e.type === "touchstart") {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }
        if (e.target === terminalHeader || terminalHeader.contains(e.target)) {
            isDragging = true;
            dialogueBox.style.transition = 'none';
        }
    };

    const dragEnd = () => {
        initialX = currentX; initialY = currentY;
        isDragging = false;
        dialogueBox.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    };

    const drag = (e) => {
        if (isDragging) {
            e.preventDefault();
            if (e.type === "touchmove") {
                currentX = e.touches[0].clientX - initialX;
                currentY = e.touches[0].clientY - initialY;
            } else {
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
            }
            xOffset = currentX; yOffset = currentY;
            dialogueBox.style.transform = `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px)) scale(1)`;
            dialogueBox.style.setProperty('--x-off', `${currentX}px`);
        }
    };

    document.addEventListener("touchstart", dragStart, false);
    document.addEventListener("touchend", dragEnd, false);
    document.addEventListener("touchmove", drag, false);
    document.addEventListener("mousedown", dragStart, false);
    document.addEventListener("mouseup", dragEnd, false);
    document.addEventListener("mousemove", drag, false);
}
