const paragraph = document.querySelector('.paragraph');
const spans = paragraph.textContent.trim().split(' ').map(
    word => `<span>${word}&nbsp;</span>`
);

paragraph.innerHTML = spans.join('')


window.addEventListener("scroll", (e) =>{
    let scrollPosition = window.scrollY;
    let paragraphTop =  paragraph.getBoundingClientRect().top;
})