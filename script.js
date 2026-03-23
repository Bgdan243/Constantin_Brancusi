const textElement = document.querySelector(".letter_text");
const button = document.querySelector(".typewriter_button");
const pen = document.querySelector(".pen_cursor");

const spans = document.querySelectorAll(".letter_text span");
const texts = Array.from(spans).map(span => {
    const text = span.textContent;
    span.textContent = ""; // goleste fiecare span
    return { span, text };
});
let spanIndex = 0;
let charIndex = 0;

function typeWriter() {
    if (spanIndex < texts.length) {
        const current = texts[spanIndex];
        
        if (charIndex < current.text.length) {
            current.span.textContent += current.text.charAt(charIndex);
            charIndex++;
        } else {
            spanIndex++;
            charIndex = 0;
        }

        // pozitia pixului
        const span = document.createElement("span");
        span.textContent = "|";
        span.style.opacity = "0";
        current.span.appendChild(span);
        const spanRect = span.getBoundingClientRect();
        const wrapperRect = document.querySelector(".img_wrapper").getBoundingClientRect();
        pen.style.left = (spanRect.left - wrapperRect.left + 30) + "px";
        pen.style.top = (spanRect.top - wrapperRect.top - 100) + "px";
        current.span.removeChild(span);

        setTimeout(typeWriter, 30);
    } else {
        pen.classList.remove("writing");
        pen.style.left = "";
        pen.style.top = "";
    }
}

button.addEventListener("click", () => {
    pen.classList.add("writing");
    typeWriter();
});

const documentare_button = document.querySelector(".documentare");
const forme_button = document.querySelector(".forme");
const creatie_button = document.querySelector(".creatie");

documentare_button.addEventListener("click", () => {
    document.querySelector(".wrapper").scrollIntoView({ behavior: "smooth" });
});

forme_button.addEventListener("click", () => {
    document.querySelector(".sala2").scrollIntoView({ behavior: "smooth" });
});

creatie_button.addEventListener("click", () => {
    document.querySelector(".sala3").scrollIntoView({ behavior: "smooth" });
});