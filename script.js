const mobileDatabase = [
    // INFINIX
    { brand: "Infinix", name: "Infinix Smart 20", defaultRam: "4GB", baseHz: 90, defaultDpi: 360, recommendedDpi: 420 },
    { brand: "Infinix", name: "Infinix Smart 8", defaultRam: "4GB", baseHz: 90, defaultDpi: 360, recommendedDpi: 410 },
    { brand: "Infinix", name: "Infinix Smart 7", defaultRam: "4GB", baseHz: 60, defaultDpi: 360, recommendedDpi: 400 },
    { brand: "Infinix", name: "Infinix Hot 50 Pro+", defaultRam: "8GB", baseHz: 120, defaultDpi: 392, recommendedDpi: 460 },
    { brand: "Infinix", name: "Infinix Hot 50", defaultRam: "6GB", baseHz: 120, defaultDpi: 380, recommendedDpi: 440 },
    { brand: "Infinix", name: "Infinix Hot 40 Pro", defaultRam: "8GB", baseHz: 120, defaultDpi: 390, recommendedDpi: 450 },
    { brand: "Infinix", name: "Infinix Hot 30", defaultRam: "8GB", baseHz: 90, defaultDpi: 360, recommendedDpi: 420 },
    { brand: "Infinix", name: "Infinix Note 40 Pro", defaultRam: "8GB", baseHz: 120, defaultDpi: 395, recommendedDpi: 480 },

    // TECNO
    { brand: "Tecno", name: "Tecno Spark 20", defaultRam: "8GB", baseHz: 90, defaultDpi: 360, recommendedDpi: 420 },
    { brand: "Tecno", name: "Tecno Spark 20 Pro+", defaultRam: "8GB", baseHz: 120, defaultDpi: 390, recommendedDpi: 450 },
    { brand: "Tecno", name: "Tecno Camon 30 Pro", defaultRam: "12GB", baseHz: 144, defaultDpi: 410, recommendedDpi: 500 },
    { brand: "Tecno", name: "Tecno Pova 6 Pro", defaultRam: "12GB", baseHz: 120, defaultDpi: 390, recommendedDpi: 460 },

    // XIAOMI / REDMI / POCO
    { brand: "Xiaomi / Redmi / Poco", name: "Redmi 13", defaultRam: "8GB", baseHz: 90, defaultDpi: 392, recommendedDpi: 440 },
    { brand: "Xiaomi / Redmi / Poco", name: "Redmi 12", defaultRam: "8GB", baseHz: 90, defaultDpi: 392, recommendedDpi: 440 },
    { brand: "Xiaomi / Redmi / Poco", name: "Redmi Note 13 Pro 5G", defaultRam: "8GB", baseHz: 120, defaultDpi: 392, recommendedDpi: 480 },
    { brand: "Xiaomi / Redmi / Poco", name: "Poco X6 Pro", defaultRam: "12GB", baseHz: 120, defaultDpi: 410, recommendedDpi: 510 },

    // SAMSUNG
    { brand: "Samsung", name: "Samsung Galaxy A05", defaultRam: "4GB", baseHz: 60, defaultDpi: 384, recommendedDpi: 411 },
    { brand: "Samsung", name: "Samsung Galaxy A15 5G", defaultRam: "6GB", baseHz: 90, defaultDpi: 384, recommendedDpi: 430 },
    { brand: "Samsung", name: "Samsung Galaxy A54 5G", defaultRam: "8GB", baseHz: 120, defaultDpi: 411, recommendedDpi: 480 },
    { brand: "Samsung", name: "Samsung Galaxy S24 Ultra", defaultRam: "12GB", baseHz: 120, defaultDpi: 411, recommendedDpi: 520 },

    // REALME
    { brand: "Realme", name: "Realme C53", defaultRam: "6GB", baseHz: 90, defaultDpi: 360, recommendedDpi: 420 },
    { brand: "Realme", name: "Realme 12 Pro+ 5G", defaultRam: "12GB", baseHz: 120, defaultDpi: 390, recommendedDpi: 470 },

    // VIVO
    { brand: "Vivo", name: "Vivo Y27", defaultRam: "6GB", baseHz: 60, defaultDpi: 380, recommendedDpi: 410 },
    { brand: "Vivo", name: "Vivo V30 5G", defaultRam: "12GB", baseHz: 120, defaultDpi: 390, recommendedDpi: 480 },

    // OPPO
    { brand: "Oppo", name: "Oppo A78", defaultRam: "8GB", baseHz: 90, defaultDpi: 360, recommendedDpi: 430 },
    { brand: "Oppo", name: "Oppo Reno 11 5G", defaultRam: "12GB", baseHz: 120, defaultDpi: 390, recommendedDpi: 480 },

    // APPLE (iPHONE)
    { brand: "Apple (iPhone)", name: "iPhone 11", defaultRam: "4GB", baseHz: 60, defaultDpi: 326, recommendedDpi: 326 },
    { brand: "Apple (iPhone)", name: "iPhone 13 Pro Max", defaultRam: "6GB", baseHz: 120, defaultDpi: 458, recommendedDpi: 458 },
    { brand: "Apple (iPhone)", name: "iPhone 15 Pro Max", defaultRam: "8GB", baseHz: 120, defaultDpi: 460, recommendedDpi: 460 }
];

document.addEventListener("DOMContentLoaded", function () {
    const brandSelect = document.getElementById("brandSelect");
    const searchInput = document.getElementById("deviceSearch");
    const dropdown = document.getElementById("deviceDropdown");
    const ramSelect = document.getElementById("ramSelect");
    const refreshRateSelect = document.getElementById("refreshRateSelect");
    const dpiModeSelect = document.getElementById("dpiModeSelect");
    const form = document.getElementById("sensiForm");
    const loader = document.getElementById("loading");
    const results = document.getElementById("results");

    // Audio Background Music Toggle
    const bgMusic = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
    const musicText = document.getElementById("musicText");
    let isPlaying = false;

    musicBtn.addEventListener("click", function() {
        if (!isPlaying) {
            bgMusic.play().then(() => {
                isPlaying = true;
                musicText.innerText = "Pause Music";
                musicBtn.style.background = "#00e676";
                musicBtn.style.color = "#000";
            }).catch(e => {
                console.log("Audio play blocked", e);
            });
        } else {
            bgMusic.pause();
            isPlaying = false;
            musicText.innerText = "Play BG Music";
            musicBtn.style.background = "rgba(20, 23, 31, 0.9)";
            musicBtn.style.color = "#fff";
        }
    });

    let selectedDeviceObj = null;

    brandSelect.addEventListener("change", function() {
        searchInput.value = "";
        dropdown.innerHTML = "";
        dropdown.classList.add("hidden");
    });

    searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase().trim();
        const selectedBrand = brandSelect.value;
        dropdown.innerHTML = "";

        if (!query) {
            dropdown.classList.add("hidden");
            return;
        }

        let filtered = mobileDatabase.filter(d => {
            const matchesQuery = d.name.toLowerCase().includes(query);
            const matchesBrand = selectedBrand ? d.brand === selectedBrand : true;
            return matchesQuery && matchesBrand;
        });

        if (filtered.length > 0) {
            filtered.forEach(item => {
                const div = document.createElement("div");
                div.className = "dropdown-item";
                div.innerText = item.name;
                div.addEventListener("click", function () {
                    selectedDeviceObj = item;
                    searchInput.value = item.name;
                    brandSelect.value = item.brand;
                    ramSelect.value = item.defaultRam;
                    refreshRateSelect.value = item.baseHz.toString();
                    dropdown.classList.add("hidden");
                });
                dropdown.appendChild(div);
            });
            dropdown.classList.remove("hidden");
        } else {
            dropdown.classList.add("hidden");
        }
    });

    document.addEventListener("click", function (e) {
        if (!e.target.closest(".search-box-container")) {
            dropdown.classList.add("hidden");
        }
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const modelName = searchInput.value.trim();
        if (!modelName) {
            alert("Please type or select a mobile model!");
            return;
        }

        const selectedRam = ramSelect.value;
        const selectedHz = parseInt(refreshRateSelect.value);
        const dpiMode = dpiModeSelect.value; // 'default' or 'with_dpi'

        results.classList.add("hidden");
        loader.classList.remove("hidden");

        setTimeout(() => {
            loader.classList.add("hidden");
            results.classList.remove("hidden");

            // Hardware & DPI calculation logic for magnet aim lock
            let baseDpi = selectedDeviceObj ? selectedDeviceObj.defaultDpi : 360;
            let targetDpi = selectedDeviceObj ? selectedDeviceObj.recommendedDpi : 420;

            let calculatedGen = 185;
            let fireBtnSize = "42%";
            let displayDpiText = "";

            if (dpiMode === "default") {
                displayDpiText = `Default DPI (${baseDpi})`;
                // Compensate sensitivity for default DPI
                if (selectedHz >= 120) calculatedGen = 178;
                else if (selectedHz === 90) calculatedGen = 188;
                else calculatedGen = 196; // 60Hz needs maximum drag response
            } else {
                displayDpiText = `Set DPI to: ${targetDpi} (Boosted)`;
                if (selectedHz >= 120) calculatedGen = 172;
                else if (selectedHz === 90) calculatedGen = 182;
                else calculatedGen = 190;
            }

            // RAM optimization logic
            const ramNum = parseInt(selectedRam);
            if (ramNum <= 4) calculatedGen += 3;
            else if (ramNum >= 8) calculatedGen -= 2;

            // Clamp values
            const genVal = Math.min(200, Math.max(130, calculatedGen));
            const redDotVal = Math.min(200, genVal + 6);
            const scope2x = Math.min(200, genVal - 2);
            const scope4x = Math.min(200, genVal - 4);
            const sniperVal = 115;
            const freeLookVal = 140;

            document.getElementById("resDeviceTitle").innerText = modelName.toUpperCase() + " (MAGNET AIM LOCK)";
            document.getElementById("resSummary").innerText = `Specs: ${selectedRam} RAM | ${selectedHz}Hz Display | Mode: ${dpiMode === 'default' ? 'Default DPI' : 'Custom DPI'}`;

            document.getElementById("dGen").innerText = genVal;
            document.getElementById("dRed").innerText = redDotVal;
            document.getElementById("d2x").innerText = scope2x;
            document.getElementById("d4x").innerText = scope4x;
            document.getElementById("dSnip").innerText = sniperVal;
            document.getElementById("dFree").innerText = freeLookVal;

            document.getElementById("resDpiValue").innerText = displayDpiText;
            document.getElementById("resFireValue").innerText = fireBtnSize;

            results.scrollIntoView({ behavior: 'smooth' });
        }, 1100);
    });
});
