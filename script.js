document.addEventListener("DOMContentLoaded", () => {
    const allKnowledgeData = [];
    if (typeof jsKnowledgeData !== "undefined") {
        allKnowledgeData.push(...jsKnowledgeData);
    }
    if (typeof jsKnowledgeDataIntermediate !== "undefined") {
        allKnowledgeData.push(...jsKnowledgeDataIntermediate);
    }
    if (typeof jsKnowledgeDataAdvanced !== "undefined") {
        allKnowledgeData.push(...jsKnowledgeDataAdvanced);
    }

    let currentCards = [];
    let currentIndex = 0;
    let isShuffle = false;
    let isFlipped = false;
    let currentLevel = "All"; // เก็บสถานะของ Level Filter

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
        levelBtns: document.querySelectorAll(".level-btn"), // ดึงปุ่ม Level ทั้งหมด
    };

    // --- Core Logic ---
    function init() {
        if (allKnowledgeData.length === 0) {
            alert("ไม่พบไฟล์ข้อมูล (data.js / data2.js)");
            return;
        }
        populateCategories(); // สร้าง Dropdown ครั้งแรก
        applyFilters(); // กรองข้อมูลและดึงการ์ดมาแสดง
    }

    // อัปเดต Dropdown ให้สัมพันธ์กับ Level ที่ผู้ใช้เลือก
    function populateCategories() {
        els.catFilter.innerHTML = '<option value="All">All Categories</option>';

        // ถ้าระบุระดับ ให้โชว์แค่ระดับนั้น, ถ้าเลือก All ให้โชว์หมดแล้วแยก Group
        const levelsToProcess =
            currentLevel === "All"
                ? ["Beginner", "Intermediate", "Advanced"]
                : [currentLevel];

        levelsToProcess.forEach((level) => {
            const dataForLevel = allKnowledgeData.filter(
                (c) => c.level === level,
            );
            const uniqueCategories = [
                ...new Set(dataForLevel.map((c) => c.category)),
            ];

            if (uniqueCategories.length > 0) {
                let parentNode = els.catFilter;

                // ถ้าเลือก All ให้ใช้ <optgroup> สร้างหัวข้อคั่นให้ดูง่าย
                if (currentLevel === "All") {
                    const optGroup = document.createElement("optgroup");
                    optGroup.label = `━━ ${level.toUpperCase()} ━━`;
                    els.catFilter.appendChild(optGroup);
                    parentNode = optGroup;
                }

                uniqueCategories.forEach((cat) => {
                    const option = document.createElement("option");
                    option.value = cat;
                    option.textContent = cat;
                    parentNode.appendChild(option);
                });
            }
        });
    }

    // รวบรวมเงื่อนไข กรองข้อมูล และจัดเรียง
    function applyFilters() {
        const selectedCat = els.catFilter.value;
        let baseData = [...allKnowledgeData];

        // 1. กรองตาม Level
        if (currentLevel !== "All") {
            baseData = baseData.filter((c) => c.level === currentLevel);
        }

        // 2. กรองตาม Category
        if (selectedCat !== "All") {
            baseData = baseData.filter((c) => c.category === selectedCat);
        }

        // 3. จัดการ Shuffle
        currentCards = isShuffle ? shuffleArray(baseData) : baseData;
        currentIndex = 0;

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

        // การคำนวณตัวเลขบอกตำแหน่ง (UX/UI)
        // หาตำแหน่ง Original Index ของการ์ดใบนี้จากฐานข้อมูลทั้งหมด
        const globalIndex =
            allKnowledgeData.findIndex((c) => c.cardId === card.cardId) + 1;

        // ถ้าไม่ได้ดูทั้งหมดแบบเรียงลำดับ ให้แสดง (ID ดั้งเดิม) ห้อยท้ายด้วย
        if (
            isShuffle ||
            currentLevel !== "All" ||
            els.catFilter.value !== "All"
        ) {
            els.currIdx.innerHTML = `${currentIndex + 1} <span class="text-zinc-500 font-normal"> / ${currentCards.length} </span> <span class="text-[#F7DF1E]/70 text-[10px] ml-1">(Card #${globalIndex})</span>`;
        } else {
            // โหมดปกติ อ่านเรียง 1 ถึงจบ
            els.currIdx.innerHTML = `${currentIndex + 1} <span class="text-zinc-500 font-normal"> / ${currentCards.length} </span>`;
        }

        // ซ่อน total แบบเก่าไป รวมไว้ใน els.currIdx แน้ว
        els.total.style.display = "none";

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
            currentIndex =
                currentIndex < currentCards.length - 1 ? currentIndex + 1 : 0;
            playTibetanBowl(432);
        } else {
            currentIndex =
                currentIndex > 0 ? currentIndex - 1 : currentCards.length - 1;
            playTibetanBowl(396);
        }
        renderCard();
    }

    // --- Web Audio API ---
    function initAudio() {
        if (!audioCtx)
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
    }

    function playTibetanBowl(baseFreq) {
        if (!isSoundEnabled || !audioCtx) return;
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc1.type = "sine";
        osc2.type = "sine";
        osc1.frequency.value = baseFreq;
        osc2.frequency.value = baseFreq + 1.5;

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const now = audioCtx.currentTime;
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05); // เพิ่ม ลดความดัง sfx
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 3);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 3.5);
        osc2.stop(now + 3.5);
    }

    if (els.soundToggle) {
        els.soundToggle.addEventListener("click", () => {
            isSoundEnabled = !isSoundEnabled;
            if (isSoundEnabled) {
                initAudio();
                if (bgmAudio)
                    bgmAudio
                        .play()
                        .catch((e) => console.log("BGM Play Error:", e));
                els.soundToggle.classList.replace(
                    "text-zinc-500",
                    "text-[#F7DF1E]",
                );
                els.soundToggle.classList.replace("bg-zinc-900", "bg-zinc-800");
                els.soundIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>`;
                // playTibetanBowl(528);
            } else {
                if (bgmAudio) bgmAudio.pause();
                els.soundToggle.classList.replace(
                    "text-[#F7DF1E]",
                    "text-zinc-500",
                );
                els.soundToggle.classList.replace("bg-zinc-800", "bg-zinc-900");
                els.soundIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>`;
            }
        });
    }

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

        if (Math.abs(currentX) < 10) {
            isFlipped = !isFlipped;
            els.inner.classList.toggle("rotate-y-180");
            els.wrapper.style.transition =
                "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)";
            els.wrapper.style.transform = "";
            fireParticles(e.clientX, e.clientY);
            playTibetanBowl(528);
            currentX = 0;
            return;
        }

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

    // --- Event Listeners (Controls) ---

    // Level Selection
    els.levelBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            if (btn.disabled) return;

            // สลับสีปุ่มที่ถูกเลือก
            els.levelBtns.forEach((b) => {
                b.classList.remove("bg-[#F7DF1E]", "text-black");
                b.classList.add("text-zinc-400");
            });
            btn.classList.add("bg-[#F7DF1E]", "text-black");
            btn.classList.remove("text-zinc-400");

            // อัปเดต State และรีเซ็ต Dropdown
            currentLevel = btn.dataset.level;
            populateCategories();
            els.catFilter.value = "All"; // กลับไปหน้าแรกของหมวดหมู่เสมอ

            applyFilters();
        });
    });

    // Shuffle Mode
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

        applyFilters();
    });

    // Category Selection
    els.catFilter.addEventListener("change", (e) => {
        applyFilters();
    });

    init();
});
