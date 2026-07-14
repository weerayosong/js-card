document.addEventListener("DOMContentLoaded", () => {
    let currentCards = [];
    let currentIndex = 0;
    let isShuffle = false;
    let isFlipped = false;

    // --- Audio System Variables ---
    let isSoundEnabled = false;
    let audioCtx = null;
    const bgmAudio = document.getElementById("bgmAudio");
    bgmAudio.volume = 0.3; // ปรับความดัง BGM คลอเบาๆ 30%

    const els = {
        wrapper: document.getElementById("cardWrapper"),
        inner: document.getElementById("cardInner"),
        modeToggle: document.getElementById("modeToggle"),
        soundToggle: document.getElementById("soundToggle"),
        soundIcon: document.getElementById("soundIcon"),
        catFilter: document.getElementById("categoryFilter"),
        frontCat: document.getElementById("frontCategory"),
        frontId: document.getElementById("frontId"),
        frontTopic: document.getElementById("frontTopic"),
        frontQuestion: document.getElementById("frontQuestion"),
        backAnswer: document.getElementById("backAnswer"),
        backCode: document.getElementById("backCode"),
        currIdx: document.getElementById("currentIndex"),
        total: document.getElementById("totalCards"),
        codeContainer: document.getElementById("codeContainer"),
    };

    function init() {
        if (typeof jsKnowledgeData === "undefined") {
            alert("ไม่พบไฟล์ data.js กรุณาตรวจสอบการเชื่อมต่อไฟล์");
            return;
        }
        currentCards = [...jsKnowledgeData];
        const categories = [...new Set(jsKnowledgeData.map((c) => c.category))];
        categories.forEach((cat) => {
            const option = document.createElement("option");
            option.value = cat;
            option.textContent = cat;
            els.catFilter.appendChild(option);
        });
        renderCard();
    }

    function renderCard() {
        if (!currentCards.length) return;
        const card = currentCards[currentIndex];

        els.frontCat.textContent = card.category;
        els.frontId.textContent = card.cardId;
        els.frontTopic.textContent = card.topic;
        els.frontQuestion.textContent = card.question;
        els.backAnswer.textContent = card.answer;
        els.backCode.textContent = card.codeSnippet;

        els.currIdx.textContent = currentIndex + 1;
        els.total.textContent = currentCards.length;

        isFlipped = false;
        els.inner.classList.remove("rotate-y-180");
        els.wrapper.style.transform = "";
        els.wrapper.style.transition =
            "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";

        els.wrapper.style.opacity = "0";
        setTimeout(() => (els.wrapper.style.opacity = "1"), 50);
    }

    function changeCard(direction) {
        if (direction === 1) {
            // ปัดซ้าย (ถัดไป)
            currentIndex =
                currentIndex < currentCards.length - 1 ? currentIndex + 1 : 0;
            playTibetanBowl(432); // Healing Frequency (Forward)
        } else {
            // ปัดขวา (ย้อนกลับ)
            currentIndex =
                currentIndex > 0 ? currentIndex - 1 : currentCards.length - 1;
            playTibetanBowl(396); // Liberating Frequency (Backward)
        }
        renderCard();
    }

    // --- Web Audio API: สังเคราะห์เสียงขันทิเบต (Tibetan Bowl Synthesizer) ---
    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
    }

    function playTibetanBowl(baseFreq) {
        if (!isSoundEnabled || !audioCtx) return;

        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        // สร้างคลื่นเสียง Sine (นุ่มนวลเหมือนเสียงระฆัง/ขัน)
        osc1.type = "sine";
        osc2.type = "sine";

        osc1.frequency.value = baseFreq;
        // Detune คลื่นที่ 2 เล็กน้อยเพื่อสร้างปรากฏการณ์ Beat (เสียงวูบวาบกังวานแบบขันทิเบต)
        osc2.frequency.value = baseFreq + 1.5;

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const now = audioCtx.currentTime;
        // สร้างซองเสียง (Envelope) ให้ตีดังปุ๊บ แล้วค่อยๆ จางหายไปอย่างเป็นธรรมชาติ
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.05, now + 0.05); // Attack
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 3); // Release

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 3.5);
        osc2.stop(now + 3.5);
    }

    // --- Sound Toggle Logic ---
    els.soundToggle.addEventListener("click", () => {
        isSoundEnabled = !isSoundEnabled;

        if (isSoundEnabled) {
            initAudio(); // ปลดล็อก Audio Context บนมือถือ
            bgmAudio.play().catch((e) => console.log("BGM Play Error:", e));

            els.soundToggle.classList.replace(
                "text-zinc-500",
                "text-[#F7DF1E]",
            );
            els.soundToggle.classList.replace("bg-zinc-900", "bg-zinc-800");
            els.soundIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>`;
            // playTibetanBowl(528); // ลองตีขัน 1 ทีตอนเปิดเสียง
        } else {
            bgmAudio.pause();
            els.soundToggle.classList.replace(
                "text-[#F7DF1E]",
                "text-zinc-500",
            );
            els.soundToggle.classList.replace("bg-zinc-800", "bg-zinc-900");
            els.soundIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
        }
    });

    // --- Particle System ---
    function fireParticles(x, y) {
        const colors = ["#F7DF1E", "#ffffff", "#333333"];
        const shapes = ["50%", "0%"];

        for (let i = 0; i < 20; i++) {
            const el = document.createElement("div");
            const size = Math.random() * 6 + 4;
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;
            el.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];
            el.style.borderRadius =
                shapes[Math.floor(Math.random() * shapes.length)];
            el.style.position = "fixed";
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
            el.style.pointerEvents = "none";
            el.style.zIndex = "50";
            document.body.appendChild(el);

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 80 + 40;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            const rot = Math.random() * 360;

            const anim = el.animate(
                [
                    {
                        transform:
                            "translate(-50%, -50%) rotate(0deg) scale(1)",
                        opacity: 1,
                    },
                    {
                        transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) rotate(${rot}deg) scale(0)`,
                        opacity: 0,
                    },
                ],
                {
                    duration: 600 + Math.random() * 300,
                    easing: "cubic-bezier(0, .9, .57, 1)",
                },
            );

            anim.onfinish = () => el.remove();
        }
    }

    // --- ระบบ Copy Code ---
    const copyBtn = document.getElementById("copyBtn");
    const copyToast = document.getElementById("copyToast");

    // ดักไว้ไม่ให้ตอนกดปุ่ม Copy ทะลุไปสั่งพลิกการ์ดหรือเริ่มลากการ์ด
    copyBtn.addEventListener("pointerdown", (e) => e.stopPropagation());

    copyBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // กันการพลิกการ์ด
        const codeText = els.backCode.textContent;

        // ใช้ API ของ Browser ก๊อปปี้ข้อความ
        navigator.clipboard.writeText(codeText).then(() => {
            // โชว์คำว่า Copied! แล้วเฟดหายไป
            copyToast.classList.replace("opacity-0", "opacity-100");
            setTimeout(
                () => copyToast.classList.replace("opacity-100", "opacity-0"),
                1500,
            );
        });
    });

    // --- Swipe Mechanics ---
    let isDragging = false;
    let startX = 0,
        currentX = 0;
    const dragThreshold = 100;

    els.wrapper.addEventListener("pointerdown", (e) => {
        e.preventDefault();

        isDragging = true;
        startX = e.clientX;
        els.wrapper.style.transition = "none";
        els.wrapper.setPointerCapture(e.pointerId);
    });

    els.wrapper.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        currentX = e.clientX - startX;
        const rotate = currentX * 0.08;
        els.wrapper.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;
    });

    els.wrapper.addEventListener("pointerup", (e) => {
        if (!isDragging) return;
        isDragging = false;
        els.wrapper.releasePointerCapture(e.pointerId);

        // กรณี Tap สั้นๆ (Flip Card)
        if (Math.abs(currentX) < 10) {
            isFlipped = !isFlipped;
            els.inner.classList.toggle("rotate-y-180");
            els.wrapper.style.transition =
                "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)";
            els.wrapper.style.transform = "";
            fireParticles(e.clientX, e.clientY);

            // เล่นเสียง 528Hz (Miracle/DNA Repair) ตอนพลิกการ์ด
            playTibetanBowl(528);
            currentX = 0;
            return;
        }

        // กรณี Swipe ปัดออก
        if (Math.abs(currentX) > dragThreshold) {
            const direction = currentX > 0 ? 1 : -1;
            const throwX = direction * (window.innerWidth + 200);

            els.wrapper.style.transition = "transform 0.4s ease-out";
            els.wrapper.style.transform = `translateX(${throwX}px) rotate(${direction * 45}deg)`;

            fireParticles(e.clientX, e.clientY);

            setTimeout(() => {
                changeCard(direction);
                currentX = 0;
            }, 300);
        } else {
            els.wrapper.style.transition =
                "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            els.wrapper.style.transform = "";
            currentX = 0;
        }
    });

    // --- Systems ---
    function shuffleArray(array) {
        let shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    els.modeToggle.addEventListener("click", (e) => {
        isShuffle = !isShuffle;
        const cat = els.catFilter.value;
        const baseData =
            cat === "All"
                ? [...jsKnowledgeData]
                : jsKnowledgeData.filter((c) => c.category === cat);

        currentCards = isShuffle ? shuffleArray(baseData) : baseData;
        currentIndex = 0;

        document.getElementById("modeText").textContent = isShuffle
            ? "สุ่ม"
            : "เรียงลำดับ";

        if (isShuffle) {
            els.modeToggle.classList.replace("bg-zinc-900", "bg-[#F7DF1E]");
            els.modeToggle.classList.replace("text-zinc-300", "text-black");
        } else {
            els.modeToggle.classList.replace("bg-[#F7DF1E]", "bg-zinc-900");
            els.modeToggle.classList.replace("text-black", "text-zinc-300");
        }

        const rect = els.modeToggle.getBoundingClientRect();
        fireParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
        renderCard();
    });

    els.catFilter.addEventListener("change", (e) => {
        const cat = e.target.value;
        const baseData =
            cat === "All"
                ? [...jsKnowledgeData]
                : jsKnowledgeData.filter((c) => c.category === cat);
        currentCards = isShuffle ? shuffleArray(baseData) : baseData;
        currentIndex = 0;
        renderCard();
    });

    init();
});
