const openBtn = document.querySelector('.open-modal')
const popup = document.querySelector('.popup')
const closeModal = popup.querySelector('.modal-header__close')
const field = popup.querySelector('.content__field')
const input = popup.querySelector('input')
const copy = popup.querySelector('button')

openBtn.onclick = () => {
    popup.classList.toggle('show');
}

closeModal.onclick = () => {
    openBtn.click();
}

copy.onclick = () => {
    input.select();
    if(document.execCommand('copy')) {
        field.classList.add('active');
        copy.innerText = 'Готово';
        setTimeout(() => {
            field.classList.remove('active');
            copy.innerText = 'Копировать';
            window.getSelection().removeAllRanges();
        }, 3000);
    }
}