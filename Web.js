document.addEventListener("DOMContentLoaded", function () {
  const modeToggle = document.getElementById("modeToggle");

  modeToggle.addEventListener("click", function () {
      document.body.classList.toggle("light-mode");
      modeToggle.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
  });
  const chatContainer = document.querySelector('.chat-container');
  const openChatBtn = document.getElementById('open-chat');
  const closeChatBtn = document.getElementById('chat-toggle');
  const sendBtn = document.getElementById('send-btn');
  const chatInput = document.getElementById('chat-message');
  const chatBody = document.getElementById('chat-body');

  if(chatContainer && openChatBtn && closeChatBtn && sendBtn && chatInput && chatBody){

      // Open chat
      openChatBtn.addEventListener('click', () => {
        chatContainer.style.display = 'flex';
        openChatBtn.style.display = 'none';
      });

      // Close chat
      closeChatBtn.addEventListener('click', () => {
        chatContainer.style.display = 'none';
        openChatBtn.style.display = 'block';
      });

      // Send message
      sendBtn.addEventListener('click', () => {
        const msg = chatInput.value.trim();
        if(msg === '') return;

        // User message
        const userMsg = document.createElement('div');
        userMsg.classList.add('message', 'user');
        userMsg.textContent = msg;
        chatBody.appendChild(userMsg);

        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;

        // Bot reply (dummy)
        setTimeout(() => {
          const botMsg = document.createElement('div');
          botMsg.classList.add('message', 'bot');
          botMsg.textContent = "Thanks for your message! I'll get back to you soon response your messaage Please wait ";
          chatBody.appendChild(botMsg);
          chatBody.scrollTop = chatBody.scrollHeight;
        }, 800);
      });

      // Enter key sends message
      chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') sendBtn.click();
      });

  } else {
      console.warn("Chat elements not found. Please check your HTML IDs and classes.");
  }

});












function initLucknowWidget() {
    const weatherText = document.getElementById('lw-text');
    const timeText = document.getElementById('lw-time');

    // --- Part A: Time (Yeh hamesha chalega) ---
    function updateClock() {
        const now = new Date();
        const options = { 
            hour: '2-digit', 
            minute: '2-digit', 
            hour12: true, 
            timeZone: 'Asia/Kolkata' 
        };
        if (timeText) {
            timeText.innerText = " | " + now.toLocaleTimeString('en-IN', options);
        }
    }
    setInterval(updateClock, 1000);
    updateClock();

    // --- Part B: Weather (Fetch logic) ---
    // Agar ye key kaam na kare toh: 8ac5339d67562098485202687588e1e7 (Nayi key)
    const API_KEY = "8ac5339d67562098485202687588e1e7"; 
    const city = "Lucknow";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`)
        .then(res => res.json())
        .then(data => {
            if (data.main && weatherText) {
                const temp = Math.round(data.main.temp);
                const desc = data.weather[0].main;
                weatherText.innerText = `Lucknow: ${temp}°C | ${desc}`;
            }
        })
        .catch(err => {
            console.warn("Weather API Error:", err);
            if (weatherText) weatherText.innerText = "Lucknow, UP";
        });
}

// Ensure it runs after HTML loads
document.addEventListener("DOMContentLoaded", initLucknowWidget);

































/* --- 🚀 Professional Social Buttons Fix --- */
(function() {
    function activateSocialIcons() {
        // Hum un sabhi buttons ko dhoondenge jinme 'social-btn' class hai
        const buttons = document.querySelectorAll('.social-btn');

        buttons.forEach(btn => {
            // 1. CSS Force (Click block hone se rokne ke liye)
            btn.style.position = "relative";
            btn.style.zIndex = "9999";
            btn.style.pointerEvents = "auto";
            btn.style.cursor = "pointer";

            // 2. Direct Click Handler
            btn.onclick = function(e) {
                const url = this.getAttribute('href');
                if (url) {
                    console.log("Opening: " + url);
                    window.open(url, '_blank');
                }
            };

            // 3. Hover Effect (Zoom & Glow)
            btn.addEventListener('mouseenter', () => {
                btn.style.transform = "translateY(-8px) scale(1.15)";
                btn.style.boxShadow = "0 10px 20px rgba(255, 255, 255, 0.3)";
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = "translateY(0) scale(1)";
                btn.style.boxShadow = "none";
            });
        });
    }

    // Page load hone ke 1 second baad chalao taaki baaki scripts disturb na karein
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(activateSocialIcons, 1000));
    } else {
        setTimeout(activateSocialIcons, 1000);
    }
})();

































// 1. Initialize Google
window.googleTranslateElementInit = function() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'hi,en',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
};

// 2. Load Google Script
(function loadGT() {
    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.head.appendChild(script);
})();

// 3. Toggle Menu
function toggleLangMenu() {
    var menu = document.getElementById('langMenu');
    menu.style.display = (menu.style.display === 'none' || menu.style.display === '') ? 'flex' : 'none';
    checkEngine();
}

// 4. Check Engine Function
function checkEngine() {
    var select = document.querySelector('.goog-te-combo');
    var status = document.getElementById('lang-status');
    if (select) {
        status.innerText = "Engine Ready ✅";
        status.style.color = "#4ade80";
    } else {
        status.innerText = "Loading Engine... (Wait 2s)";
        status.style.color = "#facc15";
    }
}

// 5. Force Translation Logic
function triggerTranslation(langCode) {
    var selectField = document.querySelector(".goog-te-combo");
    
    if (selectField) {
        selectField.value = langCode;
        selectField.dispatchEvent(new Event('change'));
        document.getElementById('langMenu').style.display = 'none';
    } else {
        // Agar buttons fail ho rahe hain toh manually dropdown dikhayein
        alert("Google is taking too long. Please use the dropdown inside the menu.");
        document.getElementById('google_translate_element').style.display = 'block';
    }
}


document.addEventListener("DOMContentLoaded", function(){

  const btn = document.getElementById("chat5Btn");
  const box = document.getElementById("chat5Box");
  const close = document.getElementById("chat5Close");
  const send = document.getElementById("chat5Send");
  const input = document.getElementById("chat5Input");
  const body = document.getElementById("chat5Body");
  const sound = document.getElementById("chatSound");
  const waLink = document.getElementById("chat5WA");

  const phoneNumber = "919795700178";
  waLink.href = `https://wa.me/${phoneNumber}`;

  btn.onclick = ()=> {
    box.style.display = "flex";
    btn.style.display = "none";
  };

  close.onclick = ()=> {
    box.style.display = "none";
    btn.style.display = "block";
  };

  function addMessage(text, type){
    const msg = document.createElement("div");
    msg.classList.add("msg", type);
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  function aiReply(userText){
    let reply = "Sorry, I didn't understand that.";

    if(userText.includes("email")) reply = "My email is: uttamsingh1411@gmail.com";
        if(userText.includes("location")) reply = "My Location is: Lucknow, Uttar Pradesh, 226028";

    if(userText.includes("phone")) reply = "My contact number is: +91 9795700178";
    if(userText.includes("contact")) reply = "You can contact me via WhatsApp or email.";
    if(userText.includes("portfolio")) reply = "I am a web developer creating modern websites.";
    if(userText.includes("services")) reply = "I provide website design, development & UI/UX.";

    setTimeout(()=>{
      addMessage(reply,"bot");
      sound.play();
    },1000);
  }

  send.onclick = ()=> {
    const text = input.value.trim().toLowerCase();
    if(text === "") return;

    addMessage(input.value,"user");
    input.value = "";

    aiReply(text);
  };

});


const chatContainer = document.getElementById("chat-container");
const chatToggle = document.getElementById("chat-toggle");
const closeChat = document.getElementById("close-chat");
const chatBody = document.getElementById("chat-body");

chatToggle.addEventListener("click", () => {
    chatContainer.classList.toggle("active");
});

closeChat.addEventListener("click", () => {
    chatContainer.classList.remove("active");
});

function sendMessage() {
    const input = document.getElementById('user-input');
    const body = document.getElementById('chat-body');
    const message = input.value.trim();

    if (message !== "") {
        // 1. User ka message screen par dikhao
        const userDiv = document.createElement('div');
        userDiv.className = 'user-message';
        userDiv.textContent = message;
        body.appendChild(userDiv);
        input.value = "";

        // 2. Bot ka smart response
        setTimeout(() => {
            const botDiv = document.createElement('div');
            botDiv.className = 'bot-message';
            
            let response = "";
            let msg = message.toLowerCase(); // Sab small letters mein check hoga

            // Smart Logic Table
            if (msg.includes("hi") || msg.includes("hello") || msg.includes("hy")) {
                response = "Hello! 👋 How can I help you today?";
            } 
            else if (msg.includes("email") || msg.includes("mail") || msg.includes("contact")) {
                response = "Uttam's official email is: uttamsingh1411@gmail.com";
            } 
            else if (msg.includes("skills") || msg.includes("work")) {
                response = "Uttam is skilled in Web Development (HTML, CSS, JS), Flutter, and Android development.";
            } 
            else if (msg.includes("location") || msg.includes("kahan") || msg.includes("address")) {
                response = "Uttam is originally from Basti but currently building big things in Lucknow, UP! 📍";
            }
            else if (msg.includes("education") || msg.includes("college") || msg.includes("bca")) {
                response = "Uttam is pursuing BCA in Computer Science at Goel Institute, Lucknow (2025-26).";
            }
            else if (msg.includes("who are you") || msg.includes("intro")) {
                response = "I am Uttam's AI Assistant, a future software developer's companion.";
            }
            else if (msg.includes("phone") || msg.includes("number") || msg.includes("mobile")) {
                response = "You can reach out at: 9795700178";
            }
            else if (msg.includes("project")) {
                response = "Currently, Uttam is working on a College Event Management System and a Personal Portfolio.";
            }
            else {
                response = "I'm still learning! You can ask about Uttam's email, skills, location, or projects.";
            }

            botDiv.textContent = response;
            body.appendChild(botDiv);
            
            // Auto scroll to bottom
            body.scrollTop = body.scrollHeight;
        }, 600);
    }
}

// Enter key support
document.getElementById('user-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Grab Elements
const input = document.querySelector('.challenge-input');
const btn = document.querySelector('.challenge-btn');
const result = document.querySelector('.challenge-result');
const scoreBar = document.querySelector('.challenge-score-bar');
const meta = document.querySelector('.challenge-meta');

// Function to generate random edge cases
function randomEdgeCases(userNum) {
  const edgeCases = [
    userNum + 1,
    userNum - 1,
    userNum * 2,
    userNum / 2,
    Math.pow(userNum, 2),
    Math.floor(Math.random() * 1000)
  ];
  return edgeCases;
}

// Function to calculate a "score" for fun
function calculateScore(userNum) {
  // Random fun logic: lower numbers = higher score
  let score = Math.max(0, 100 - Math.abs(userNum % 50) * 2);
  if(score > 100) score = 100;
  return score;
}

// Run Test
btn.addEventListener('click', () => {
  const userNum = parseFloat(input.value);
  
  if(isNaN(userNum)) {
    result.textContent = "⚠️ Please enter a valid number!";
    scoreBar.style.width = '0%';
    meta.textContent = '';
    return;
  }

  // Generate edge cases
  const edgeCases = randomEdgeCases(userNum);
  result.textContent = `Edge Cases: ${edgeCases.join(', ')}`;

  // Update Score
  const score = calculateScore(userNum);
  scoreBar.style.width = `${score}%`;

  // Update Meta Info
  meta.textContent = `Your score: ${score} / 100`;
});


// Grab Elements
const engineInput = document.querySelector('.engine-input');
const engineBtn = document.querySelector('.engine-btn');
const stackEl = document.querySelector('.engine-stack');
const hostingEl = document.querySelector('.engine-hosting');
const perfFill = document.querySelector('.engine-performance-fill');
const perfText = document.querySelector('.engine-performance-text');

// Predefined sample stacks & hosting
const techStacks = [
  "React + Node.js + MongoDB",
  "Vue.js + Firebase",
  "Angular + .NET + SQL Server",
  "Next.js + PostgreSQL + Vercel",
  "Django + PostgreSQL + AWS"
];

const hostingOptions = [
  "AWS EC2 + S3",
  "Vercel / Netlify",
  "Firebase Hosting",
  "DigitalOcean",
  "Heroku"
];

// Simple hash function to map input to index
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

// Button Click Event
engineBtn.addEventListener('click', () => {
  const projectDesc = engineInput.value.trim();

  if (!projectDesc) {
    stackEl.textContent = "⚠️ Please enter a project description.";
    hostingEl.textContent = "";
    perfFill.style.width = '0%';
    perfText.textContent = "";
    return;
  }

  // Determine index based on project description
  const index = hashString(projectDesc) % techStacks.length;

  // Update Stack & Hosting
  stackEl.textContent = techStacks[index];
  hostingEl.textContent = hostingOptions[index];

  // Simulate Performance Score
  const score = 50 + (hashString(projectDesc) % 51); // 50 to 100
  perfFill.style.width = score + "%";
  perfText.textContent = `Estimated Performance: ${score} / 100`;
}); 


// Elements
const perfIndicator = document.getElementById('perf-indicator');
const perfHeader = document.getElementById('perf-header');
const perfDot = document.getElementById('perf-dot');
const perfLighthouse = document.getElementById('perf-lighthouse');
const perfScore = document.getElementById('perf-score');
const perfSecure = document.getElementById('perf-secure');

// Simulated status data
let siteStatus = {
  online: true,
  performanceScore: 95,
  lighthouse: true,
  secure: true
};

// Update panel info
function updatePerf() {
  perfDot.style.background = siteStatus.online ? '#25D366' : '#FF3B30';
  perfLighthouse.textContent = siteStatus.lighthouse ? '🟢 Lighthouse Optimized' : '⚠️ Lighthouse Check Needed';
  perfScore.textContent = `⚡ ${siteStatus.performanceScore} Performance Score`;
  perfSecure.textContent = siteStatus.secure ? '🔒 Secure Architecture' : '⚠️ Security Warning';
}

// Initial update
updatePerf();

// Toggle expand/collapse on click
perfHeader.addEventListener('click', () => {
  perfIndicator.classList.toggle('expanded');
});

// Simulate dynamic changes
setInterval(() => {
  siteStatus.online = Math.random() > 0.1;
  siteStatus.performanceScore = Math.floor(Math.random() * 21) + 80; // 80-100
  siteStatus.lighthouse = Math.random() > 0.2;
  siteStatus.secure = Math.random() > 0.1;
  updatePerf();
}, 5000);


// Radar Chart
const ctx = document.getElementById('radarChart');

new Chart(ctx, {
  type: 'radar',
  data: {
    labels: ['HTML', 'CSS', 'JavaScript', 'React', 'Node'],
    datasets: [{
      label: 'Skill Level',
      data: [90, 85, 80, 75, 70],
      backgroundColor: 'rgba(0,255,204,0.2)',
      borderColor: '#00ffcc',
      pointBackgroundColor: '#00ffcc'
    }]
  },
  options: {
    scales: {
      r: {
        angleLines: { color: '#444' },
        grid: { color: '#444' },
        pointLabels: { color: 'white' },
        ticks: { display: false }
      }
    },
    plugins: {
      legend: { labels: { color: 'white' } }
    }
  }
});

// Circular Animation
document.querySelectorAll('.circle').forEach(circle => {
  const percent = circle.getAttribute('data-percent');
  const progress = circle.querySelector('.progress');
  const offset = 314 - (314 * percent) / 100;
  setTimeout(() => {
    progress.style.strokeDashoffset = offset;
  }, 500);
});





document.addEventListener("DOMContentLoaded", function(){

  const btn = document.getElementById("wa4Button");
  const chat = document.getElementById("wa4Chat");
  const closeBtn = document.getElementById("wa4Close");
  const typing = document.getElementById("wa4Typing");
  const body = document.getElementById("wa4Body");
  const link = document.getElementById("wa4Link");

  const phoneNumber = "9795700178"; // 🔥 apna number

  link.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello, I visited your website!")}`;

  btn.addEventListener("click", ()=>{
    chat.style.display = "flex";
    btn.style.display = "none";
  });

  closeBtn.addEventListener("click", ()=>{
    chat.style.display = "none";
    btn.style.display = "block";
  });

  // Fake typing animation
  setTimeout(()=>{
    typing.style.display = "none";
    const newMsg = document.createElement("div");
    newMsg.classList.add("wa4-msg","bot");
    newMsg.textContent = "How can I help you today?";
    body.appendChild(newMsg);
  }, 2000);

  // Auto open once
  if(!sessionStorage.getItem("wa4Shown")){
    setTimeout(()=>{
      chat.style.display = "flex";
      btn.style.display = "none";
      sessionStorage.setItem("wa4Shown","true");
    }, 5000);
  }

});



document.addEventListener("DOMContentLoaded", function(){

  const btn = document.getElementById("chat5Btn");
  const box = document.getElementById("chat5Box");
  const close = document.getElementById("chat5Close");
  const send = document.getElementById("chat5Send");
  const input = document.getElementById("chat5Input");
  const body = document.getElementById("chat5Body");
  const sound = document.getElementById("chatSound");
  const waLink = document.getElementById("chat5WA");

  const phoneNumber = "9795700178";
  waLink.href = `https://wa.me/${phoneNumber}`;

  btn.onclick = ()=> {
    box.style.display = "flex";
    btn.style.display = "none";
  };

  close.onclick = ()=> {
    box.style.display = "none";
    btn.style.display = "block";
  };

  function addMessage(text, type){
    const msg = document.createElement("div");
    msg.classList.add("msg", type);
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  function aiReply(userText){
    let reply = "Sorry, I didn't understand that.";

    if(userText.includes("email")) reply = "My email is: uttamsingh1411@gmail.com";
    if(userText.includes("phone")) reply = "My contact number is: +91 9795700178";
        if(userText.includes("ourse")) reply = "(BCA) Bachelor of Computer Application ";

    if(userText.includes("contact")) reply = "You can contact me via WhatsApp or email.";
    if(userText.includes("portfolio")) reply = "I am a web developer creating modern websites.";
    if(userText.includes("services")) reply = "I provide website design, development & UI/UX.";

    setTimeout(()=>{
      addMessage(reply,"bot");
      sound.play();
    },1000);
  }

  send.onclick = ()=> {
    const text = input.value.trim().toLowerCase();
    if(text === "") return;

    addMessage(input.value,"user");
    input.value = "";

    aiReply(text);
  };

});


(function(){

  const buttons = document.querySelectorAll(".pro-magbtn");
  const successBtn = document.querySelector(".pro-success-btn");
  const successMsg = document.querySelector(".pro-success-message");

  // 🎵 Premium Click Sound (Web Audio API)
  function playClickSound(){
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.value = 800;
    gain.gain.value = 0.05;

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.05);
  }

  buttons.forEach(btn => {

    btn.addEventListener("mousemove", function(e){
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;

      btn.style.transform = 
        `translate(${x*0.2}px, ${y*0.2}px)`;
    });

    btn.addEventListener("mouseleave", function(){
      btn.style.transform = "translate(0,0)";
    });

    btn.addEventListener("click", function(){

      playClickSound();

      btn.style.transform += " scale(0.9)";
      setTimeout(()=>{
        btn.style.transform = "translate(0,0)";
      },150);

    });

  });

  // 🎉 Confetti Burst Effect
  function createConfetti(){
    for(let i=0;i<20;i++){
      const conf = document.createElement("div");
      conf.style.position="fixed";
      conf.style.width="6px";
      conf.style.height="6px";
      conf.style.background="hsl(" + Math.random()*360 + ",100%,50%)";
      conf.style.top="50%";
      conf.style.left="50%";
      conf.style.pointerEvents="none";
      conf.style.borderRadius="50%";
      conf.style.zIndex="9999";
      document.body.appendChild(conf);

      const angle = Math.random()*2*Math.PI;
      const distance = Math.random()*200;

      conf.animate([
        { transform: "translate(0,0)", opacity:1 },
        { 
          transform: `translate(${Math.cos(angle)*distance}px, ${Math.sin(angle)*distance}px)`,
          opacity:0
        }
      ],{
        duration:800,
        easing:"ease-out"
      });

      setTimeout(()=> conf.remove(),800);
    }
  }

  if(successBtn){
    successBtn.addEventListener("click", function(){
      successMsg.style.display="block";
      createConfetti();
    });
  }

})();
































(function(){

const btn = document.querySelector(".ultra-btn");
const glow = document.querySelector(".cursor-glow");

if(!btn) return;

/* ===== PREMIUM SOUND SYSTEM ===== */

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(freq, duration){
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.frequency.value = freq;
  osc.type = "sine";
  gain.gain.value = 0.05;
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

/* ===== SPRING PHYSICS ===== */

let posX = 0, posY = 0;
let targetX = 0, targetY = 0;

function animate(){
  posX += (targetX - posX) * 0.15;
  posY += (targetY - posY) * 0.15;

  btn.style.transform = `
    translate(${posX}px, ${posY}px)
    rotateX(${-posY/3}deg)
    rotateY(${posX/3}deg)
  `;

  requestAnimationFrame(animate);
}

animate();

/* ===== MAGNETIC EFFECT ===== */

btn.addEventListener("mousemove", (e)=>{
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width/2;
  const y = e.clientY - rect.top - rect.height/2;

  targetX = x * 0.3;
  targetY = y * 0.3;
});

btn.addEventListener("mouseleave", ()=>{
  targetX = 0;
  targetY = 0;
});

/* ===== CURSOR GLOW ===== */

document.addEventListener("mousemove",(e)=>{
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

/* ===== HOVER SOUND ===== */

btn.addEventListener("mouseenter",()=>{
  playSound(600,0.05);
});

/* ===== CLICK EFFECT ===== */

btn.addEventListener("click",(e)=>{
  playSound(200,0.1);
  createParticles(e.clientX,e.clientY);
});

/* ===== PARTICLE BURST ===== */

function createParticles(x,y){
  for(let i=0;i<25;i++){
    const p = document.createElement("div");
    p.style.position="fixed";
    p.style.width="6px";
    p.style.height="6px";
    p.style.borderRadius="50%";
    p.style.background="hsl(" + Math.random()*360 + ",100%,50%)";
    p.style.left=x+"px";
    p.style.top=y+"px";
    p.style.pointerEvents="none";
    p.style.zIndex="9999";
    document.body.appendChild(p);

    const angle = Math.random()*2*Math.PI;
    const dist = Math.random()*150;

    p.animate([
      {transform:"translate(0,0)", opacity:1},
      {transform:`translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px)`, opacity:0}
    ],{
      duration:700,
      easing:"ease-out"
    });

    setTimeout(()=>p.remove(),700);
  }
}

})();





































(function(){

  const section = document.querySelector(".challenge-section");
  if(!section) return;

  const input = section.querySelector(".challenge-input");
  const button = section.querySelector(".challenge-btn");
  const result = section.querySelector(".challenge-result");
  const scoreBar = section.querySelector(".challenge-score-bar");
  const meta = section.querySelector(".challenge-meta");

  function safeFunction(n){
    // Sample safe logic
    if(typeof n !== "number" || isNaN(n)) return false;
    if(n < 0) return false;
    if(n > 1000000) return false;
    return true;
  }

  function runTest(){

    const startTime = performance.now();
    const value = Number(input.value);

    let passed = 0;
    let totalTests = 5;

    // Random edge case tests
    const tests = [
      value,
      value + Math.random()*10,
      -value,
      1000001,
      0
    ];

    tests.forEach(test=>{
      if(safeFunction(test)) passed++;
    });

    const endTime = performance.now();
    const responseTime = (endTime - startTime).toFixed(2);

    const score = Math.round((passed / totalTests) * 100);

    scoreBar.style.width = score + "%";

    if(score > 80){
      result.textContent = "🔥 Solid Input Handling!";
    } else if(score > 40){
      result.textContent = "⚠ Decent, but can be improved.";
    } else {
      result.textContent = "❌ You broke it!";
    }

    meta.textContent = 
      "Performance Score: " + score + "% | Response Time: " + responseTime + "ms";
  }

  button.addEventListener("click", runTest);

})();















(function(){

  const section = document.querySelector(".decision-engine");
  if(!section) return;

  const input = section.querySelector(".engine-input");
  const button = section.querySelector(".engine-btn");
  const resultBox = section.querySelector(".engine-result");
  const stackEl = section.querySelector(".engine-stack");
  const hostingEl = section.querySelector(".engine-hosting");
  const perfFill = section.querySelector(".engine-performance-fill");
  const perfText = section.querySelector(".engine-performance-text");

  function analyzeProject(text){

    text = text.toLowerCase();

    let stack = "React + Node.js";
    let hosting = "Vercel / DigitalOcean";
    let performance = 85;

    if(text.includes("ecommerce")){
      stack = "Next.js + Node.js + MongoDB";
      hosting = "Vercel + AWS S3";
      performance = 92;
    }

    if(text.includes("high traffic")){
      hosting = "AWS EC2 + Cloudflare CDN";
      performance = 95;
    }

    if(text.includes("1 month") || text.includes("urgent")){
      stack = "Next.js + Firebase";
      performance = 88;
    }

    if(text.includes("ai") || text.includes("machine learning")){
      stack = "Python + FastAPI + React";
      hosting = "AWS + GPU Instance";
      performance = 90;
    }

    return { stack, hosting, performance };
  }

  button.addEventListener("click", function(){

    const text = input.value.trim();
    if(!text) return;

    const decision = analyzeProject(text);

    stackEl.textContent = decision.stack;
    hostingEl.textContent = decision.hosting;
    perfFill.style.width = decision.performance + "%";
    perfText.textContent = decision.performance + "% Optimized Architecture";

    resultBox.style.display = "block";
  });

})();






















(function(){

  const indicator = document.querySelector(".perf-indicator");
  if(!indicator) return;

  indicator.addEventListener("click", function(){
    this.classList.toggle("active");
  });

})();



































































function setTheme(mode) {
  if (mode === "auto") {
    localStorage.setItem("theme", "auto");
    applyAutoTheme();
    return;
  }

  document.body.classList.remove("light", "dark", "neon");
  document.body.classList.add(mode);
  localStorage.setItem("theme", mode);
}

function applyAutoTheme() {
  const hour = new Date().getHours();
  document.body.classList.remove("light", "dark", "neon");

  if (hour >= 6 && hour < 18) {
    document.body.classList.add("light");
  } else {
    document.body.classList.add("dark");
  }
}

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "auto") {
    applyAutoTheme();
  } else if (savedTheme) {
    document.body.classList.add(savedTheme);
  }
}

loadTheme();




const playBtn = document.getElementById("playBtn");
const stopBtn = document.getElementById("stopBtn");

let speech;

playBtn.addEventListener("click", () => {

  speech = new SpeechSynthesisUtterance(
    "Hello, I am a full stack developer. Welcome to my portfolio website. Feel free to explore my projects and contact me for collaboration."
  );

  speech.rate = 1;
  speech.pitch = 1;
  speech.volume = 1;

  speechSynthesis.speak(speech);
});

stopBtn.addEventListener("click", () => {
  speechSynthesis.cancel();
});


// Live User Counter Simulation
const totalUsersEl = document.getElementById('totalUsers');

// Default starting number
let totalUsers = 4785;

// Function to increment live counter
function incrementUsers() {
    // Random increment to simulate live visits
    const increment = Math.floor(Math.random() * 3) + 1; // 1-3 users per interval
    totalUsers += increment;

    // Update UI with animation
    totalUsersEl.textContent = totalUsers.toLocaleString();
}

// Increment every 1.5 seconds
setInterval(incrementUsers, 1500);







let circles = document.querySelectorAll(".circle");

circles.forEach(circle => {

let percent = circle.getAttribute("data-percent");

let degree = percent * 3.6;

circle.style.background =
`conic-gradient(#38bdf8 ${degree}deg,#0f172a ${degree}deg)`;

});









const feedbackForm = document.getElementById('feedbackForm');

feedbackForm.addEventListener('submit', async function(e) {
    e.preventDefault(); // Page refresh hone se rokne ke liye

    const button = feedbackForm.querySelector('button');
    const originalText = button.innerHTML;
    
    // 1. Loading State: Button ko badal do
    button.disabled = true;
    button.innerHTML = 'Sending... ⏳';

    // 2. Form Data collect karo
    const formData = new FormData(feedbackForm);
    
    try {
        // 3. Formspree API ko data bhejo
        // 'your_unique_id' ki jagah apna Formspree ID daalna mat bhulna
        const response = await fetch('https://formspree.io/f/your_unique_id', {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            // 4. Success: User ko thank you bolo
            button.style.background = '#22c55e'; // Green color
            button.innerHTML = 'Message Sent! ✅';
            feedbackForm.reset(); // Form clear kar do
            
            setTimeout(() => {
                button.disabled = false;
                button.style.background = ''; 
                button.innerHTML = originalText;
            }, 3000);

        } else {
            throw new Error('Server Error');
        }
    } catch (error) {
        // 5. Error: Agar kuch galat ho jaye
        button.style.background = '#ef4444'; // Red color
        button.innerHTML = 'Failed! ❌ Try Again';
        
        setTimeout(() => {
            button.disabled = false;
            button.style.background = '';
            button.innerHTML = originalText;
        }, 3000);
    }
});



function sendFeedbackNow() {
    const btn = document.getElementById('finalBtn');
    const status = document.getElementById('statusTxt');
    const form = document.getElementById('directForm');
    
    // Check if form is empty
    if(!form.name.value || !form.email.value || !form.message.value) {
        alert("Required");
        return;
    }

    btn.innerHTML = "Sending... ⏳";
    btn.disabled = true;

    const formData = new FormData(form);

    fetch('https://formspree.io/f/mreyzrqj', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            status.innerHTML = "Success!  ✅";
            status.style.color = "#22c55e";
            status.style.display = "block";
            form.reset();
        } else {
            status.innerHTML = "Error! ID check Please ❌";
            status.style.color = "#ef4444";
            status.style.display = "block";
        }
    }).catch(err => {
        status.innerHTML = "Network issue! ❌";
        status.style.display = "block";
    }).finally(() => {
        btn.innerHTML = "Submit Feedback 🚀";
        btn.disabled = false;
    });
}


const wrapper = document.querySelector('.map-wrapper');
const iframe = document.querySelector('.map-wrapper iframe');

wrapper.addEventListener('click', () => {
    iframe.style.pointerEvents = 'auto';
});

wrapper.addEventListener('mouseleave', () => {
    iframe.style.pointerEvents = 'none';
});












