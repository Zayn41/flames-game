const firstUser = document.querySelector("#first-user");
const secondUser = document.querySelector("#second-user");
const relationStatus = document.querySelector("#relation-status");
const resultBtn = document.querySelector("#result-btn");

const flames = {
    f: "Friends 🤝",
    l: "Love ❤️",
    a: "Affection 🥰",
    m: "Marriage 💍",
    e: "Enemy ⚔️",
    s: "Siblings 👨‍👩‍👧‍👦"
};

const removeCommonChars = () => {
    let name1 = firstUser.value.trim().toLowerCase().replace(/\s+/g, "");
    let name2 = secondUser.value.trim().toLowerCase().replace(/\s+/g, "");

    if(!name1 || !name2) {
        return 0;
    }

    let freq1 = Array(26).fill(0);
    let freq2 = Array(26).fill(0);

    for(let ch of name1) {
        let idx = ch.charCodeAt(0) - 97;
        if(idx >= 0 && idx < 26) {
            freq1[idx]++;
        }
    }

    for(let ch of name2) {
        let idx = ch.charCodeAt(0) - 97;
        if(idx >= 0 && idx < 26) {
            freq2[idx]++;
        }
    }

    let total = 0;
    for(let i = 0; i < 26; i++) {
        total += Math.abs(freq1[i] - freq2[i]);
    }

    return total;

};

const getFlamesResult = () => {
    let count = removeCommonChars();

    if(count === 0) {
        relationStatus.textContent = "Please enter both names or try different ones!";
        return;
    }

    let letters = ["f", "l", "a", "m", "e", "s"];
    let idx = 0;
    while(letters.length > 1) {
        idx = (idx + count - 1) % letters.length;
        letters.splice(idx, 1);
    }

    const finalLetter = letters[0];
    relationStatus.textContent = `Relation Status: ${flames[finalLetter]}`;
    relationStatus.classList.remove("show");
    setTimeout(() => relationStatus.classList.add("show"), 50);
    firstUser.value = "";
    secondUser.value = "";
    firstUser.focus();
};

resultBtn.addEventListener("click", getFlamesResult);

