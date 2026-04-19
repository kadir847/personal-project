// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Ebook Chapter Navigation
const chapterLinks = document.querySelectorAll('.chapter-link');
const chapters = document.querySelectorAll('.chapter-content');
const totalChapters = 10;

// Reading features
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const prevChapterBtn = document.getElementById('prev-chapter');
const nextChapterBtn = document.getElementById('next-chapter');
const chapterIndicator = document.getElementById('chapter-indicator');

let currentChapter = 1;

// Load saved reading position
function loadReadingPosition() {
    const saved = localStorage.getItem('ebook-chapter');
    if (saved) {
        currentChapter = parseInt(saved);
        navigateToChapter(currentChapter);
    }
    updateProgress();
}

// Save reading position
function saveReadingPosition() {
    localStorage.setItem('ebook-chapter', currentChapter);
}

// Update progress bar
function updateProgress() {
    const progress = (currentChapter / totalChapters) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `Chapter ${currentChapter} of ${totalChapters}`;
    chapterIndicator.textContent = `${currentChapter} / ${totalChapters}`;
    
    // Update prev/next buttons
    prevChapterBtn.disabled = currentChapter === 1;
    nextChapterBtn.disabled = currentChapter === totalChapters;
}

// Navigate to specific chapter
function navigateToChapter(chapterNum) {
    // Remove active class from all links
    chapterLinks.forEach(l => l.classList.remove('active'));
    
    // Hide all chapters
    chapters.forEach(chapter => chapter.classList.add('hidden'));
    
    // Activate target chapter
    const targetLink = document.querySelector(`[data-chapter="${chapterNum}"]`);
    const targetChapter = document.getElementById(`chapter-${chapterNum}`);
    
    if (targetLink && targetChapter) {
        targetLink.classList.add('active');
        targetChapter.classList.remove('hidden');
        currentChapter = chapterNum;
        updateProgress();
        saveReadingPosition();
    }
}

// Chapter navigation buttons
prevChapterBtn.addEventListener('click', () => {
    if (currentChapter > 1) {
        navigateToChapter(currentChapter - 1);
    }
});

nextChapterBtn.addEventListener('click', () => {
    if (currentChapter < totalChapters) {
        navigateToChapter(currentChapter + 1);
    }
});

// Update existing chapter navigation to also update progress
chapterLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const chapterNum = parseInt(link.getAttribute('data-chapter'));
        navigateToChapter(chapterNum);
    });
});

// Initialize
loadReadingPosition();

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Alpha AI Chat functionality
const alphaBtn = document.getElementById('alpha-btn');
const alphaChat = document.getElementById('alpha-chat');
const closeAlpha = document.getElementById('close-alpha');
const alphaInput = document.getElementById('alpha-input');
const alphaSend = document.getElementById('alpha-send');
const alphaMessages = document.getElementById('alpha-messages');

// Toggle chat
alphaBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alphaChat.classList.toggle('active');
});

closeAlpha.addEventListener('click', () => {
    alphaChat.classList.remove('active');
});

// Send message
alphaSend.addEventListener('click', sendAlphaMessage);
alphaInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendAlphaMessage();
});

function sendAlphaMessage() {
    const message = alphaInput.value.trim().toLowerCase();
    if (!message) return;

    // Add user message
    addMessage(alphaInput.value.trim(), 'user');
    alphaInput.value = '';

    // Get smart response based on keywords
    const response = getSmartResponse(message);
    
    // Simulate typing delay
    setTimeout(() => {
        addMessage(response, 'alpha');
    }, 800 + Math.random() * 700);
}

function getSmartResponse(message) {
    // Priority-ordered keyword list (longer/more specific first)
    const keywords = [
        // School - most specific first
        ['still i rise', "Still I Rise International School is amazing! Located along Huruma Road in Mathare, Kenya. It's the FIRST school in the world to offer the IB curriculum for FREE to refugees! They provide Armani uniforms, two meals daily, health insurance (NHIF), and transport. About half the students are refugees from DRC, Somalia, and South Sudan."],
        ['international school', "Still I Rise International School is in Mathare, Kenya - the first school in the world to offer the IB curriculum for FREE to refugees!"],
        ['huruma road', "Still I Rise International School is located along Huruma Road in Mathare, Kenya. It's a special school that offers free IB education to refugees!"],
        ['mathare', "Still I Rise International School is located in Mathare, Nairobi, Kenya. It's an amazing school that provides free IB education to refugees!"],
        ['the school', "Still I Rise International School is located along Huruma Road in Mathare, Kenya. It's the FIRST school in the world to offer the IB curriculum for FREE to refugees! They provide Armani uniforms, two meals daily, health insurance (NHIF), and transport."],
        ['school', "Still I Rise International School is in Mathare, Kenya - the first school in the world to offer the IB curriculum for FREE to refugees!"],
        
        // School features
        ['armani', "The school provides uniforms designed by Armani! They also give students two meals daily, health insurance through NHIF, and transport to and from school."],
        ['refugee', "Still I Rise supports refugee students from DRC, Somalia, and South Sudan. About half the students are refugees - it's a truly inclusive school!"],
        ['ib curriculum', "The International Baccalaureate (IB) is a global education program. Still I Rise is the first school in the world to offer it for FREE to refugees!"],
        ['myp5', "MYP5 is the final year of the IB Middle Years Programme. Abdikadir is in MYP5 at Still I Rise International School - he's 15 years old!"],
        
        // Ebook/Coding
        ['ebook', "Abdikadir's ebook teaches coding basics for beginners! It has 10 chapters covering HTML, CSS, JavaScript, and more. Perfect for anyone wanting to learn web development!"],
        ['coding book', "The ebook has 10 chapters covering programming basics, HTML, CSS, and JavaScript. It's designed for complete beginners!"],
        ['web development', "Web development uses HTML (structure), CSS (style), and JavaScript (interactivity). Abdikadir's ebook teaches all three!"],
        ['javascript', "JavaScript adds interactivity to websites! Things like buttons, animations, and this chat box you're talking to right now!"],
        ['css', "CSS = Cascading Style Sheets. It makes websites pretty! Controls colors, fonts, layout, and makes sites responsive for mobile."],
        ['html', "HTML = HyperText Markup Language. It's the structure of webpages - like the skeleton of a house. Tags like <h1>, <p>, <a> create elements!"],
        ['programming', "Programming is giving computers step-by-step instructions. Like a recipe: ingredients (data) + instructions (code) = result!"],
        ['code', "Coding is telling computers what to do using code. Abdikadir's ebook teaches HTML, CSS, and JavaScript - the basics of web development!"],
        
        // About Abdikadir
        ['from kenya', "Abdikadir is from Kenya! He attends Still I Rise International School in Mathare, Nairobi."],
        ['kenyan', "Abdikadir is Kenyan! He's a student at Still I Rise International School in Mathare, Nairobi."],
        ['15 years old', "Abdikadir is 15 years old! He's in MYP5 (IB programme) at Still I Rise International School."],
        ['how old', "Abdikadir is 15 years old! He's in MYP5 at Still I Rise International School in Kenya."],
        ['what is his name', "His name is Abdikadir! He's a 15-year-old student from Kenya."],
        
        // Portfolio
        ['portfolio', "Abdikadir's portfolio showcases his coding journey as a MYP5 student at Still I Rise International School. It features his projects and a free coding ebook!"],
        ['this website', "This website was built by Abdikadir himself using HTML, CSS, and JavaScript. Pretty impressive for a 15-year-old!"],
        ['built this', "Abdikadir built this website himself! It's made with HTML, CSS, and JavaScript - the basics of web development."],
        
        // Greetings
        ['hi', "Hey there! 👋 How can I help you today? Ask me about Abdikadir, his school, or coding!"],
        ['hello', "Hello! 😊 Feel free to ask me anything about the portfolio, Still I Rise School, or learning to code!"],
        ['hey', "Hey! 👋 What would you like to know about Abdikadir's portfolio or coding ebook?"],
        
        // Help
        ['help', "I can tell you about: Abdikadir, Still I Rise School, the coding ebook, HTML, CSS, JavaScript, or how to start coding!"],
        ['what can you do', "I'm Alpha! I can answer questions about Abdikadir, Still I Rise School, the coding ebook, or web development basics!"],
    ];

    // Check each keyword in order (most specific first)
    for (const [keyword, response] of keywords) {
        if (message.includes(keyword)) {
            return response;
        }
    }
    
    // Default responses
    const defaults = [
        "Great question! 🤔 Ask me about Abdikadir, Still I Rise School, or the coding ebook!",
        "Interesting! 😊 I know lots about Abdikadir's portfolio - want to hear about his school or coding journey?",
        "That's cool! 🎯 Want to learn more about Still I Rise International School or how to start coding?",
        "I see you're curious! 💡 Ask me about the ebook, the school, or web development basics!"
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.textContent = text;
    alphaMessages.appendChild(messageDiv);
    alphaMessages.scrollTop = alphaMessages.scrollHeight;
}

// Initial greeting
addMessage("Hey! I'm Alpha, your friendly AI helper. Ask me anything about Abdikadir's site, Still I Rise School, or coding!", 'alpha');

// Close chat on outside click
document.addEventListener('click', (e) => {
    if (!alphaChat.contains(e.target) && !alphaBtn.contains(e.target)) {
        alphaChat.classList.remove('active');
    }
});

console.log('Portfolio website loaded successfully!');

// ==================== CODE PLAYGROUND ====================

// Tab switching
const tabBtns = document.querySelectorAll('.tab-btn');
const editorPanels = document.querySelectorAll('.editor-panel');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active from all tabs and panels
        tabBtns.forEach(b => b.classList.remove('active'));
        editorPanels.forEach(p => p.classList.remove('active'));
        
        // Add active to clicked tab and corresponding panel
        btn.classList.add('active');
        const tabName = btn.getAttribute('data-tab');
        document.getElementById(`${tabName}-panel`).classList.add('active');
    });
});

// Run code
const runBtn = document.getElementById('run-code');
const resetBtn = document.getElementById('reset-code');
const htmlCode = document.getElementById('html-code');
const cssCode = document.getElementById('css-code');
const jsCode = document.getElementById('js-code');
const resultFrame = document.getElementById('result-frame');

// Default code
const defaultHTML = `<!-- Write your HTML here -->
<h1>Hello World!</h1>
<p>My first webpage</p>
<button onclick='sayHello()'>Click Me</button>`;

const defaultCSS = `/* Write your CSS here */
body {
    font-family: Arial;
    background: #f0f9ff;
    text-align: center;
    padding: 20px;
}

h1 {
    color: #2563eb;
}

button {
    background: #2563eb;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background: #1e40af;
}`;

const defaultJS = `// Write your JavaScript here
function sayHello() {
    alert('Hello from Abdikadir!');
}

// You can also use console.log
console.log('Code is running!');`;

runBtn.addEventListener('click', () => {
    const html = htmlCode.value;
    const css = `<style>${cssCode.value}</style>`;
    const js = `<script>${jsCode.value}<\/script>`;
    
    const fullCode = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            ${css}
        </head>
        <body>
            ${html}
            ${js}
        </body>
        </html>
    `;
    
    resultFrame.srcdoc = fullCode;
    
    // Switch to result tab
    tabBtns.forEach(b => b.classList.remove('active'));
    editorPanels.forEach(p => p.classList.remove('active'));
    document.querySelector('[data-tab="result"]').classList.add('active');
    document.getElementById('result-panel').classList.add('active');
});

resetBtn.addEventListener('click', () => {
    if (confirm('Reset all code to default? Your changes will be lost!')) {
        htmlCode.value = defaultHTML;
        cssCode.value = defaultCSS;
        jsCode.value = defaultJS;
        resultFrame.srcdoc = '';
    }
});

// Initialize with default code
htmlCode.value = defaultHTML;
cssCode.value = defaultCSS;
jsCode.value = defaultJS;