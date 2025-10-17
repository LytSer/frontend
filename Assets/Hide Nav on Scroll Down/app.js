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