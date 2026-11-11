const textEl = document.getElementById("text");
const words = textEl.innerText.split(" ");

textEl.innerHTML = words
    .map(word => `<span class="word">${word}&nbsp;</span>`)
    .join("");

const wordSpans = document.querySelectorAll(".word");

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const maxScroll = 1000;

    const progress = Math.min(scrollY / maxScroll, 1);
    const activeWords = Math.floor(progress * wordSpans.length);

    wordSpans.forEach((word, index) => {
        if (index <= activeWords) {
            word.style.opacity = 1;
        } else {
            word.style.opacity = 0.2;
        }
    });
});