let speech = new SpeechSynthesisUtterance();

let voices = [];

let voiceSelect = document.querySelector()


document.querySelector("button").addEventListener("click",() => {
    speech.text = document.querySelector("textarea").value;
    window.speechSynthesis.speak(speech);
});