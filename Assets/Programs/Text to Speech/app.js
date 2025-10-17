const textarea = document.querySelector('textarea')
const voiceList = document.querySelector('select')
const speechBtn = document.querySelector('.wrapper__btn')

let synth = speechSynthesis;
let isSpeaking = true;

function voices() {
    for(let voice of synth.getVoices()) {
        let selected = voice.name === 'Google русский' ? 'selected' : '';
        let option = `<option value="${voice.name}" ${selected}>${voice.name} ${voice.lang}</option>`;
        voiceList.insertAdjacentHTML('beforeend', option)
    }
}

synth.addEventListener('voiceschanged', voices);

function textToSpeech(text) {
    let utternance = new SpeechSynthesisUtterance(text);
    for(let voice of synth.getVoices()) {
        if(voice.name === voiceList.value) {
            utternance.voice = voice;
        }
    }
    synth.speak(utternance);
}

speechBtn.addEventListener('click', e => {
    e.preventDefault();
    if(textarea.value !== '') {
        if(!synth.speaking) {
            textToSpeech(textarea.value);
        }
        if(textarea.value.length > 80) {
            if(isSpeaking) {
                synth.resume();
                isSpeaking = false;
                speechBtn.innerText = 'Пауза';
            } else {
                synth.pause();
                isSpeaking = true;
                speechBtn.innerText = 'Продолжить';
            }

            setInterval(() => {
                if(!synth.speaking && !isSpeaking) {
                    isSpeaking = true;
                    speechBtn.innerText = 'Преобразовать';  
                }
            })
        } else {
            speechBtn.innerText = 'Преобразовать';
        }
    }
    
})