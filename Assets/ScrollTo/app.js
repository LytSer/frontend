document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        let href = this.getAttribute('href').substring(1);

        const scrollTarget = document.getElementById(href);

        //const topOffset = document.querySelector('.header').offsetHeight;

        const topOffset = 0;

        const elementPosition = scrollTarget.getBoundingClientRect().top;

        const offsetPosition = elementPosition - topOffset;

        window.scrollBy({
            top: offsetPosition,
            behavior: 'smooth'
        })
    })
})

let scoll1 = window.pageYOffset;

window.onscroll = () => {
    let scoll2 = window.pageYOffset;

    if (scoll1 > scoll2) {
        document.querySelector('header').style.top = "0";
    } else {
        document.querySelector('header').style.top = "-200px"
    }

    scoll1 = scoll2;
}