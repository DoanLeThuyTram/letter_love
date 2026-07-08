const music = document.getElementById("bgMusic");
const disk = document.getElementById("disk");
const musicBtn = document.getElementById("musicBtn");

window.onload = function () {
    music.play();

    disk.classList.add("playing");
    musicBtn.innerHTML = "⏸ Pause Music";
};

function toggleMusic() {
    if (music.paused) {
        music.play();
        disk.classList.add("playing");
        musicBtn.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        disk.classList.remove("playing");
        musicBtn.innerHTML = "▶ Play Music";
    }
}

function scrollMemories(direction) {
    const row = document.getElementById("memoryRow");

    row.scrollBy({
        left: direction * 350,
        behavior: "smooth"
    });
}

function openGiftAnimation() {
    const giftPopup = document.getElementById("giftPopup");
    const giftBox = document.getElementById("giftBox");

    giftPopup.classList.add("show");

    giftBox.classList.remove("shake");
    giftBox.classList.remove("open");
}

document.getElementById("giftBox").onclick = function () {
    const giftPopup = document.getElementById("giftPopup");
    const gamePopup = document.getElementById("gamePopup");

    this.classList.add("shake");

    setTimeout(() => {
        this.classList.remove("shake");
        this.classList.add("open");
    }, 600);

    setTimeout(() => {
        giftPopup.classList.remove("show");
        gamePopup.classList.add("show");
    }, 1400);
};

function closeGamePopup() {
    document.getElementById("gamePopup").classList.remove("show");
}

function openReward(type) {
    const popup = document.getElementById("popup");
    const title = document.getElementById("popupTitle");
    const text = document.getElementById("popupText");
    const image = document.getElementById("popupImage");

    const rewards = {
        matcha: {
            title: "Voucher được đi uống matcha latte với người đẹppp",
            text: "Đi uống matcha latte bất cứ lúc nào ảnh muốn.",
            image: "images/matcha.jpg"
        },
        hug: {
            title: "Voucher được ôm 1 cáiii",
            text: "Ôm bất cứ lúc nào ảnh muốn.",
            image: "images/om.jpg"
        },
        kiss: {
            title: "Voucher được thơm má 2 cáiii",
            text: "Thơm má bất cứ lúc nào ảnh muốn.",
            image: "images/kiss.jpg"
        },
        slap: {
            title: "Voucher được đấm 1 cáiii",
            text: "Được đấm bất cứ lúc nào ảnh làm tui tức giận :))",
            image: "images/dam.jpg"
        },
        me: {
            title: "🎉 Bất ngờ chưa ông cố!",
            text: "Tặng 1 em ngiu đẹp gái ngoan ngoãn dịu zàngg ♡",
            image: "images/me.png"
        },
        cake: {
            title: "Voucher được đi ăn bánh mì múi ớt với người đẹppp",
            text: "Đi ăn bánh mì múi ớt bất cứ lúc nào ảnh muốn.",
            image: "images/bmi.jpg"
        }
    };

    title.innerHTML = rewards[type].title;
    text.innerHTML = rewards[type].text;

    image.src = rewards[type].image;
    image.style.display = "block";

    popup.classList.add("show");
    createConfetti();
}

function closePopup() {
    document.getElementById("popup").classList.remove("show");
}

function createConfetti() {
    const popup = document.querySelector(".popup-content");

    const icons = ["💖", "✨", "🌸", "🎉", "🩷", "⭐", "♡", "💫"];

    for (let i = 0; i < 45; i++) {
        const item = document.createElement("div");

        item.className = "confetti";
        item.innerHTML = icons[Math.floor(Math.random() * icons.length)];

        const angle = Math.random() * Math.PI * 2;
        const distance = 150 + Math.random() * 180;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        item.style.setProperty("--x", x + "px");
        item.style.setProperty("--y", y + "px");
        item.style.fontSize = 18 + Math.random() * 18 + "px";

        popup.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 1500);
    }
}