// Элементы формы
const squardInput = document.querySelector('#square-input');
const squardRange = document.querySelector('#square-range');
const inputs = document.querySelectorAll('input'); // поиск всех input на странице

// Радио кнопки
const radioType = document.querySelectorAll('input[name="type"]');
const radioBuild = document.querySelectorAll('input[name="building"]');
const radioRooms = document.querySelectorAll('input[name="rooms"]');

const basePrice = 6000;
const totalPriceElement = document.querySelector('#total-price');

// Чекбоксы
const ceiling = document.querySelector('input[name="ceiling"]');
const walls = document.querySelector('input[name="walls"]');
const floor = document.querySelector('input[name="floor"]');

// Связка range c текстовым полем
// Событие Input
squardRange.addEventListener('input', () => {
    squardInput.value = squardRange.value;
})

// Связка текстовым поля с range
squardInput.addEventListener('input', () => {
    squardRange.value = squardInput.value;
})

function calculate() {
    let totalPrice = basePrice * parseInt(squardInput.value);

    for (const radio of radioType) {
        if (radio.checked === true) {
            totalPrice = totalPrice * parseFloat(radio.value);
        }
    }

    for (const building of radioBuild) {
        if (building.checked === true) {
            totalPrice = totalPrice * parseFloat(building.value);
        }
    }

    for (const rooms of radioRooms) {
        if (rooms.checked === true) {
            totalPrice = totalPrice * parseFloat(rooms.value);
        }
    }

    if (ceiling.checked === true) {
        totalPrice = totalPrice * parseFloat(ceiling.value);
    }

    if (walls.checked === true) {
        totalPrice = totalPrice * parseFloat(walls.value);
    }

    if (floor.checked === true) {
        totalPrice = totalPrice * parseFloat(floor.value);
    }
 
    const formatter = new Intl.NumberFormat('ru');
    totalPriceElement.innerText = formatter.format(totalPrice);
}

calculate();

for (const input of inputs) {
    input.addEventListener('input', () => {
        calculate();
    })
}