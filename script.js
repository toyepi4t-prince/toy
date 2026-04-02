// --- Database: Mission 1 ---
const levels = [
    { imgA: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600", imgB: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600", imgB: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600", isAi: 'a' },
    { imgA: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600", imgB: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600", imgB: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600", isAi: 'a' },
    { imgA: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?q=80&w=600", imgB: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=600", imgB: "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=600", isAi: 'a' },
    { imgA: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600", imgB: "https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=600", isAi: 'b' },
    { imgA: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600", imgB: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=600", isAi: 'a' },
    { imgA: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600", imgB: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=600", isAi: 'b' },
    { imgA: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600", imgB: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600", isAi: 'a' }
];

// --- Database: Mission 2 ---
const phishingLevels = [
    { senderTh: "📱 SMS: K-Bank แจ้งเตือน", senderEn: "📱 SMS: K-Bank Alert", msgTh: "บัญชีของคุณมีความเคลื่อนไหวผิดปกติ ยืนยันตัวตนที่: www.k-bunk-security.com", msgEn: "Unusual activity detected. Please verify at: www.k-bunk-security.com", isPhishing: true },
    { senderTh: "✉️ Email: มหาวิทยาลัย", senderEn: "✉️ Email: University", msgTh: "ประกาศผลสอบปลายภาค ให้นักศึกษาล็อกอินเข้าระบบเพื่อตรวจสอบเกรด", msgEn: "Final exam results out. Log in to check your grades now.", isPhishing: false },
    { senderTh: "💬 Line: Shopee แจกเงิน", senderEn: "💬 Line: Shopee Bonus", msgTh: "คุณคือผู้โชคดี! ได้รับ 10,000 บาท แอดไลน์เพื่อรับสิทธิ์!", msgEn: "Lucky winner! You won 10,000 THB. Add Line to claim now!", isPhishing: true },
    { senderTh: "✉️ Email: PEA การไฟฟ้า", senderEn: "✉️ Email: PEA Official", msgTh: "ใบเสร็จค่าไฟฟ้าออกแล้ว ตรวจสอบได้ที่แอป PEA Smart Plus", msgEn: "Electricity bill is ready. Check on PEA Smart Plus app.", isPhishing: false },
    { senderTh: "📱 SMS: Flash Express", senderEn: "📱 SMS: Flash Express", msgTh: "พัสดุค้างชำระค่าปรับ 50 บาทผ่านลิงก์: bit.ly/flash-pay", msgEn: "Parcel delivery failed. Pay 50 THB fee at: bit.ly/flash-pay", isPhishing: true }
];

// --- System Variables ---
let currentLevel = 0, score = 0, targetScore = levels.length;
let timeLeft = 120, timerId = null, isProcessing = false;
let currentLang = 'th', currentPhishingLevel = 0, phishingScore = 0;

const translations = {
    th: {
        setupTitle: "SYSTEM SETUP", setupSubtitle: "เลือกอุปกรณ์ปฏิบัติการของคุณ",
        btnMobile: "มือถือ", btnIpad: "ไอแพด",
        title: "DEEPFAKE DETECTIVE", subtitle: "ระบบวิเคราะห์ข้อมูล: ตรวจจับภาพ AI",
        startBtn: "เริ่มภารกิจ", labelTime: "เวลา", labelScore: "คะแนน",
        instruction: "คำถาม: ภาพใดคือภาพที่ถูกสร้างโดย AI?", badgeA: "ภาพ A", badgeB: "ภาพ B",
        resSuccess: "ภารกิจสำเร็จ", resFail: "การวิเคราะห์ล้มเหลว",
        resMsgSuccess: "ยอดเยี่ยม! คุณคือสุดยอดนักสืบแห่งโลกดิจิทัล", resMsgFail: "คุณถูก AI หลอกเข้าแล้ว!",
        tips: "<b>คำแนะนำ:</b> AI มักจะพลาดรายละเอียดเล็กๆ เช่น พื้นหลังเบลอแปลกๆ หรือนิ้วมือที่ผิดรูป",
        restartBtn: "เริ่มใหม่", btnToMission2: "📱 ภารกิจที่ 2",
        phishTitle: "MESSAGE CHECKER", phishSubtitle: "ระบบตรวจสอบข้อความน่าสงสัย",
        phishInstruction: "คำถาม: วิเคราะห์ข้อความนี้ว่า 'ปลอดภัย' หรือ 'น่าสงสัย'",
        btnSafe: "🟢 ปลอดภัย", btnFake: "🔴 น่าสงสัย",
        finalRankPerfect: "ระดับ: Professional", 
        finalRankFlawed: "ระดับ: ผู้ใช้งานทั่วไป",
        finalRankImgPerfect: "https://static.vecteezy.com/system/resources/thumbnails/038/025/202/large/ai-generated-medium-shot-of-confident-mixed-race-man-wearing-elegant-suit-looking-at-camera-on-white-background-photo.jpg",
        finalRankImgFlawed: "https://cdn-icons-png.flaticon.com/512/7547/7547999.png",
        finalMsgPerfect: "คุณมีความรู้เท่าทันสื่อดิจิทัล สามารถจับผิด AI และหลบเลี่ยงกลโกงออนไลน์ได้อย่างสมบูรณ์แบบ!",
        finalMsgFlawed: "คุณยังวิเคราะห์ข้อความน่าสงสัยพลาดไปบ้าง ต้องระมัดระวังก่อนคลิกลิงก์นะ!",
        btnDownload: "ดาวน์โหลดผลการวิเคราะห์", downloadFile: "ผลการทดสอบ_นักสืบไซเบอร์.png"
    },
    en: {
        setupTitle: "SYSTEM SETUP", setupSubtitle: "SELECT OPERATING DEVICE",
        btnMobile: "PHONE", btnIpad: "IPAD",
        title: "DEEPFAKE DETECTIVE", subtitle: "DATA SYSTEM: DETECTING AI",
        startBtn: "START MISSION", labelTime: "TIME", labelScore: "SCORE",
        instruction: "QUESTION: WHICH IMAGE IS AI-GENERATED?", badgeA: "IMAGE A", badgeB: "IMAGE B",
        resSuccess: "MISSION ACCOMPLISHED", resFail: "MISSION FAILED",
        resMsgSuccess: "EXCELLENT! YOU ARE THE DIGITAL GUARDIAN.", resMsgFail: "SIGNAL LOST! FAILED TO IDENTIFY TRUTH.",
        tips: "<b>Advice:</b> AI often misses micro-details like blurry backgrounds.",
        restartBtn: "RESTART", btnToMission2: "📱 MISSION 2",
        phishTitle: "MESSAGE CHECKER", phishSubtitle: "SUSPICIOUS MESSAGE INSPECTION",
        phishInstruction: "QUESTION: IS THIS MESSAGE 'SAFE' OR 'SUSPICIOUS'?",
        btnSafe: "🟢 SAFE", btnFake: "🔴 SUSPICIOUS",
        finalRankPerfect: "RANK: Professional", 
        finalRankFlawed: "RANK: General User", 
        finalRankImgPerfect: "https://static.vecteezy.com/system/resources/thumbnails/038/025/202/large/ai-generated-medium-shot-of-confident-mixed-race-man-wearing-elegant-suit-looking-at-camera-on-white-background-photo.jpg",
        finalRankImgFlawed: "https://cdn-icons-png.flaticon.com/512/7547/7547999.png",
        finalMsgPerfect: "Excellent! You exposed AI fakes and avoided scams perfectly!",
        finalMsgFlawed: "You fell for some suspicious messages. Stay vigilant!",
        btnDownload: "DOWNLOAD RESULT", downloadFile: "CyberDetective_Result.png"
    }
};

// --- Fisher-Yates Shuffle ---
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function playMusic() {
    try {
        const music = document.getElementById('bg-music');
        if (music) {
            music.volume = 0.2;
            music.play().catch(() => {});
        }
    } catch (e) {}
}

function switchLang(lang) {
    currentLang = lang;
    const t = translations[lang];
    document.getElementById('btn-th').classList.toggle('active', lang === 'th');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');

    document.getElementById('title-device').innerText = t.setupTitle;
    document.getElementById('subtitle-device').innerText = t.setupSubtitle;
    document.getElementById('txt-btn-mobile').innerText = t.btnMobile;
    document.getElementById('txt-btn-ipad').innerText = t.btnIpad;
    document.getElementById('title-start').innerText = t.title;
    document.getElementById('subtitle-start').innerText = t.subtitle;
    document.querySelector('.txt-start-btn').innerText = t.startBtn;

    document.querySelectorAll('.txt-label-time').forEach(el => el.innerText = t.labelTime);
    document.querySelectorAll('.txt-label-score').forEach(el => el.innerText = t.labelScore);
    document.getElementById('txt-instruction-game1').innerText = t.instruction;
    document.querySelector('.txt-badge-a').innerText = t.badgeA;
    document.querySelector('.txt-badge-b').innerText = t.badgeB;
    document.getElementById('txt-tips-label').innerHTML = t.tips;
    document.getElementById('btn-to-mission2').innerText = t.btnToMission2;
    document.querySelectorAll('.txt-restart-btn').forEach(b => b.innerText = t.restartBtn);
    
    document.getElementById('phish-title').innerText = t.phishTitle;
    document.getElementById('subtitle-phishing').innerText = t.phishSubtitle;
    document.getElementById('txt-phishing-instruction').innerText = t.phishInstruction;
    document.getElementById('btn-phishing-safe').innerText = t.btnSafe;
    document.getElementById('btn-phishing-fake').innerText = t.btnFake;
    document.getElementById('txt-btn-download-final').innerText = t.btnDownload;
    document.getElementById('txt-btn-download-1').innerText = lang === 'th' ? "ดาวน์โหลดผลงาน" : "DOWNLOAD RESULT";

    const status = document.getElementById('res-status');
    const msg = document.getElementById('res-msg');
    if (status && msg) {
        if (score === targetScore) { status.innerText = t.resSuccess; msg.innerText = t.resMsgSuccess; }
        else { status.innerText = t.resFail; msg.innerText = t.resMsgFail; }
    }
    if(document.getElementById('screen-phishing').classList.contains('active')) loadPhishingMessage();
    updateFinalResultText();
}

function setDevice(device) {
    document.getElementById('screen-device').classList.remove('active');
    document.getElementById('screen-start').classList.add('active');
    document.getElementById('app').className = device + '-mode';
}

function startMission() {
    playMusic();
    shuffleArray(levels); // สุ่มข้อเมื่อเริ่มภารกิจ
    document.getElementById('screen-start').classList.remove('active');
    document.getElementById('screen-game').classList.add('active');
    currentLevel = 0; score = 0; isProcessing = false;
    loadLevel(); startTimer();
}

function loadLevel() {
    if (currentLevel >= targetScore) return;
    const lvl = levels[currentLevel];
    document.getElementById('img-a').src = lvl.imgA;
    document.getElementById('img-b').src = lvl.imgB;
    document.getElementById('score-text').innerText = `${score}/${targetScore}`;
}

function guessAI(choice) {
    if (isProcessing) return;
    isProcessing = true;
    const isAi = levels[currentLevel].isAi;
    const panel = document.getElementById('panel-' + choice);
    if (choice === isAi) { panel.classList.add('correct'); score++; }
    else { panel.classList.add('wrong'); }
    document.getElementById('score-text').innerText = `${score}/${targetScore}`;
    setTimeout(() => {
        panel.classList.remove('correct', 'wrong');
        currentLevel++;
        if (currentLevel >= targetScore) { clearInterval(timerId); showResult(); }
        else { loadLevel(); isProcessing = false; }
    }, 1200);
}

function startTimer() {
    if (timerId) clearInterval(timerId);
    timeLeft = 120;
    timerId = setInterval(() => {
        timeLeft--;
        let m = Math.floor(timeLeft/60), s = timeLeft%60;
        document.getElementById('timer').innerText = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
        if (timeLeft <= 0) { clearInterval(timerId); showResult(); }
    }, 1000);
}

function showResult() {
    isProcessing = false;
    document.getElementById('screen-game').classList.remove('active');
    document.getElementById('screen-result').classList.add('active');
    document.getElementById('res-score').innerText = `${score}/${targetScore}`;
    switchLang(currentLang);
}

function startNextMission(type) {
    if (type === 'phishing') {
        shuffleArray(phishingLevels); // สุ่มข้อความด่าน 2
        document.getElementById('screen-result').classList.remove('active');
        document.getElementById('screen-phishing').classList.add('active');
        startPhishingGame();
    }
}

function startPhishingGame() {
    currentPhishingLevel = 0; phishingScore = 0; isProcessing = false;
    document.getElementById('phishing-score-text').innerText = `0/5`;
    loadPhishingMessage();
}

function loadPhishingMessage() {
    if (currentPhishingLevel >= 5) return;
    const lvl = phishingLevels[currentPhishingLevel];
    document.getElementById('phish-sender').innerText = currentLang === 'th' ? lvl.senderTh : lvl.senderEn;
    document.getElementById('phish-msg').innerText = currentLang === 'th' ? lvl.msgTh : lvl.msgEn;
}

function guessPhishing(guess) {
    if (isProcessing) return;
    isProcessing = true;
    const correct = phishingLevels[currentPhishingLevel].isPhishing;
    const box = document.getElementById('phishing-box');
    if (guess === correct) { box.classList.add('correct-glow'); phishingScore++; }
    else { box.classList.add('wrong-glow'); }
    document.getElementById('phishing-score-text').innerText = `${phishingScore}/5`;
    setTimeout(() => {
        box.classList.remove('correct-glow', 'wrong-glow');
        currentPhishingLevel++;
        if (currentPhishingLevel >= 5) showFinalResult();
        else { loadPhishingMessage(); isProcessing = false; }
    }, 800);
}

function showFinalResult() {
    isProcessing = false;
    updateFinalResultText();
    document.getElementById('screen-phishing').classList.remove('active');
    document.getElementById('screen-final-result').classList.add('active');
}

function updateFinalResultText() {
    const t = translations[currentLang];
    const rank = document.getElementById('final-rank'), msg = document.getElementById('final-msg'), img = document.getElementById('final-rank-img');
    if (!rank || !msg || !img) return;
    if (phishingScore === 5) {
        rank.innerText = t.finalRankPerfect; msg.innerText = t.finalMsgPerfect;
        img.src = t.finalRankImgPerfect; rank.style.color = "var(--neon-green)";
    } else {
        rank.innerText = t.finalRankFlawed; msg.innerText = t.finalMsgFlawed;
        img.src = t.finalRankImgFlawed; rank.style.color = "var(--neon-pink)";
    }
}

function downloadResult1() {
    html2canvas(document.getElementById('result1-area'), { backgroundColor: "#0b0c10", scale: 2 }).then(canvas => {
        const link = document.createElement('a');
        link.download = currentLang === 'th' ? "ผลด่าน1_นักสืบ.png" : "Mission1_Result.png";
        link.href = canvas.toDataURL(); link.click();
    });
}

function downloadResultFinal() {
    html2canvas(document.getElementById('certificate-area'), { backgroundColor: "#0b0c10", scale: 2 }).then(canvas => {
        const link = document.createElement('a');
        link.download = translations[currentLang].downloadFile;
        link.href = canvas.toDataURL(); link.click();
    });
}

function restartMission() {
    score = 0; currentLevel = 0; phishingScore = 0; currentPhishingLevel = 0; isProcessing = false;
    if (timerId) clearInterval(timerId);
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    document.getElementById('screen-device').classList.add('active');
    switchLang(currentLang);
}

document.addEventListener('DOMContentLoaded', () => switchLang('th'));