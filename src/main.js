const paragraph = document.querySelector('.paragraph');
const spans = paragraph.textContent.trim().split(' ').map(
    word => `<span>${word}&nbsp;</span>`
);

paragraph.innerHTML = spans.join('')


window.addEventListener("scroll", (e) =>{
    let scrollPosition = window.scrollY;
    let paragraphTop =  paragraph.getBoundingClientRect().top;

    document.querySelectorAll(".paragraph span").forEach(
        (span, index) => {
            let spanTop = paragraphTop + (span.offsetHeight + 20) * index;
            span.classList.toggle('reveal', scrollPosition > spanTop - 20)
        } 
    )
})