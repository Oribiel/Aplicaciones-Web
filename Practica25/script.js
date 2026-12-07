const video = document.getElementById('video');
const emoji = document.getElementById('emoji');
const emotionText= document.getElementById('emotion-text');

async function loadModels() {
    await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
    await faceapi.nets.faceExpressionNet.loadFromUri('/models');
  

}

async function startCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true
    });
    video.srcObject = stream;
    await video.play();
}

async function detectEmotion() {
    const deteccion = await faceapi
        .detectSingleFace(
            video,
            new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceExpressions();

    if (deteccion) {
        const expression = deteccion.expressions;
        console.log(expression);
        const mainEmotion = getMainEmotion(expression);
        updateUI(mainEmotion);
    }
}

async function init() {
    try {
        await loadModels();
        await startCamera();
        setInterval(detectEmotion, 300);
    } catch (error) {
        console.error("No se pudo iniciar el detector:", error);
        emotionText.textContent = "No se pudo iniciar la cámara o cargar los modelos";
    }
}

function updateUI(emotion) {
    const emojis = {
        happy: "😄",
        sad: "😢",
        angry: "😡",
        surprised: "😲",
        fearful: "😨",
        disgusted: "🤢",
        neutral: "😐"
    };


    // Textos bonitos
    const texts = {
        happy: "Felicidad",
        sad: "Tristeza",
        angry: "Enojo",
        surprised: "Sorpresa",
        fearful: "Miedo",
        disgusted: "Desagrado",
        neutral: "Neutral"
    };
   emoji.textContent = emojis[emotion];
    emotionText.textContent = texts[emotion];
}

function getMainEmotion(expressions) {


    // Valor inicial
    let maxValue = 0;


    // Emoción inicial
    let mainEmotion = "neutral";


    // Recorre cada emoción
    for (let emotion in expressions) {


        // Si encuentra una emoción mayor
        if (expressions[emotion] > maxValue) {


            // Guarda el valor más alto
            maxValue = expressions[emotion];


            // Guarda emoción principal
            mainEmotion = emotion;
        }
    }


    return mainEmotion;
}

init();
