/* =====================================
   NAVEGACIÓN POR SECCIONES
===================================== */

const sections =
    document.querySelectorAll(
        ".page-section"
    );

const navigationButtons =
    document.querySelectorAll(
        "[data-section]"
    );


function showSection(sectionId) {

    sections.forEach(
        section => {

            section.classList.remove(
                "active-section"
            );

        }
    );


    const selectedSection =
        document.getElementById(
            sectionId
        );


    if (selectedSection) {

        selectedSection.classList.add(
            "active-section"
        );

        selectedSection.scrollTop = 0;

    }


    /* Marcar botón activo */

    document.querySelectorAll(
        ".nav-links button"
    ).forEach(
        button => {

            button.classList.remove(
                "active"
            );

            if (
                button.dataset.section ===
                sectionId
            ) {

                button.classList.add(
                    "active"
                );

            }

        }
    );

}


/* Todos los botones de navegación */

navigationButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            function () {

                showSection(
                    this.dataset.section
                );

            }
        );

    }
);


/* =====================================
   ANIMACIÓN DE IMPRESIÓN
===================================== */

const startPrint =
    document.getElementById(
        "startPrint"
    );

const paper =
    document.getElementById(
        "paper"
    );

const finishedPaper =
    document.getElementById(
        "finishedPaper"
    );

const stepNumber =
    document.getElementById(
        "stepNumber"
    );

const processTitle =
    document.getElementById(
        "processTitle"
    );

const processDescription =
    document.getElementById(
        "processDescription"
    );


const stages = [

    document.getElementById("stage1"),

    document.getElementById("stage2"),

    document.getElementById("stage3"),

    document.getElementById("stage4"),

    document.getElementById("stage5")

];


const processSteps = [

    {
        title: "Carga",

        description:
            "El tambor fotoconductor recibe una carga eléctrica."
    },

    {
        title: "Exposición",

        description:
            "El láser crea la imagen electrostática sobre el tambor."
    },

    {
        title: "Revelado",

        description:
            "El tóner se adhiere a las zonas de la imagen creada."
    },

    {
        title: "Transferencia",

        description:
            "El tóner pasa desde el tambor hacia la hoja."
    },

    {
        title: "Fusión",

        description:
            "El fusor utiliza calor y presión para fijar el tóner."
    }

];


let printing = false;


startPrint.addEventListener(
    "click",
    function () {

        if (printing) {
            return;
        }

        printing = true;


        /* Reiniciar */

        paper.classList.remove(
            "printing"
        );

        finishedPaper.classList.remove(
            "show"
        );


        stages.forEach(
            stage => {

                stage.classList.remove(
                    "active"
                );

            }
        );


        void paper.offsetWidth;


        paper.classList.add(
            "printing"
        );


        let step = 0;


        activatePrintStep(step);


        const interval =
            setInterval(
                function () {

                    step++;


                    if (
                        step <
                        processSteps.length
                    ) {

                        activatePrintStep(
                            step
                        );

                    } else {

                        clearInterval(
                            interval
                        );


                        setTimeout(
                            function () {

                                finishedPaper.classList.add(
                                    "show"
                                );

                                stepNumber.textContent =
                                    "✓";

                                processTitle.textContent =
                                    "¡Impresión terminada!";

                                processDescription.textContent =
                                    "La hoja ha pasado por todas las etapas y el documento está listo.";

                                printing = false;

                            },
                            500
                        );

                    }

                },
                1100
            );

    }
);


/* Activar etapa */

function activatePrintStep(
    index
) {

    stages.forEach(
        stage => {

            stage.classList.remove(
                "active"
            );

        }
    );


    stages[index].classList.add(
        "active"
    );


    stepNumber.textContent =
        index + 1;


    processTitle.textContent =
        processSteps[index].title;


    processDescription.textContent =
        processSteps[index].description;

}


/* =====================================
   QUIZ
===================================== */

const questions = [

    {
        question:
            "¿Qué utiliza una impresora láser para imprimir?",

        answers: [
            "A) Tinta líquida",
            "B) Tóner",
            "C) Agua",
            "D) Cera"
        ],

        correct: 1
    },

    {
        question:
            "¿Qué componente crea la imagen electrostática?",

        answers: [
            "A) Fusor",
            "B) Bandeja",
            "C) Láser",
            "D) Rodillo"
        ],

        correct: 2
    },

    {
        question:
            "¿Qué componente recibe el tóner?",

        answers: [
            "A) Tambor fotoconductor",
            "B) Fusor",
            "C) Bandeja",
            "D) Papel"
        ],

        correct: 0
    },

    {
        question:
            "¿Qué función cumple el fusor?",

        answers: [
            "A) Crear la imagen",
            "B) Almacenar el papel",
            "C) Fijar el tóner al papel mediante calor y presión",
            "D) Cargar el tóner"
        ],

        correct: 2
    },

    {
        question:
            "¿En qué etapa el tóner pasa al papel?",

        answers: [
            "A) Carga",
            "B) Exposición",
            "C) Transferencia",
            "D) Limpieza"
        ],

        correct: 2
    },

    {
        question:
            "¿Cuál es una ventaja de la impresora láser?",

        answers: [
            "A) Imprime lentamente",
            "B) Alta velocidad de impresión",
            "C) No necesita electricidad",
            "D) Utiliza agua"
        ],

        correct: 1
    },

    {
        question:
            "¿Cuál es el orden correcto del proceso de impresión?",

        answers: [
            "A) Fusión → carga → transferencia → exposición",
            "B) Carga → exposición → revelado → transferencia → fusión",
            "C) Transferencia → fusión → carga → revelado",
            "D) Exposición → fusión → carga → transferencia"
        ],

        correct: 1
    },

    {
        question:
            "¿Las impresoras láser pueden imprimir a color?",

        answers: [
            "A) No",
            "B) Sí",
            "C) Solo fotografías",
            "D) Solo documentos pequeños"
        ],

        correct: 1
    }

];


let currentQuestion = 0;

let score = 0;


const questionNumber =
    document.getElementById(
        "questionNumber"
    );

const question =
    document.getElementById(
        "question"
    );

const answers =
    document.getElementById(
        "answers"
    );

const quizMessage =
    document.getElementById(
        "quizMessage"
    );

const nextQuestion =
    document.getElementById(
        "nextQuestion"
    );

const quizGame =
    document.getElementById(
        "quizGame"
    );

const gameOver =
    document.getElementById(
        "gameOver"
    );

const finalScore =
    document.getElementById(
        "finalScore"
    );

const finalMessage =
    document.getElementById(
        "finalMessage"
    );

const restartQuiz =
    document.getElementById(
        "restartQuiz"
    );


/* =====================================
   CARGAR PREGUNTA
===================================== */

function loadQuestion() {

    const current =
        questions[currentQuestion];


    questionNumber.textContent =
        currentQuestion + 1;


    question.textContent =
        current.question;


    answers.innerHTML =
        "";


    quizMessage.textContent =
        "";


    nextQuestion.style.display =
        "none";


    current.answers.forEach(
        (answer, index) => {

            const button =
                document.createElement(
                    "button"
                );


            button.textContent =
                answer;


            button.addEventListener(
                "click",
                function () {

                    checkAnswer(
                        index,
                        button
                    );

                }
            );


            answers.appendChild(
                button
            );

        }
    );

}


/* =====================================
   RESPONDER
===================================== */

function checkAnswer(
    selected,
    button
) {

    const current =
        questions[currentQuestion];


    const allButtons =
        answers.querySelectorAll(
            "button"
        );


    /* Evitar cambiar la respuesta */

    allButtons.forEach(
        btn => {

            btn.disabled = true;

        }
    );


    if (
        selected ===
        current.correct
    ) {

        button.classList.add(
            "correct"
        );

        quizMessage.textContent =
            "✅ ¡Correcto!";

        score++;

    } else {

        button.classList.add(
            "incorrect"
        );


        allButtons[
            current.correct
        ].classList.add(
            "correct"
        );


        quizMessage.textContent =
            "❌ Incorrecto. La respuesta correcta está marcada en verde.";

    }


    /* Ahora aparece Siguiente */

    nextQuestion.style.display =
        "inline-block";

}


/* =====================================
   SIGUIENTE
===================================== */

nextQuestion.addEventListener(
    "click",
    function () {

        currentQuestion++;


        if (
            currentQuestion <
            questions.length
        ) {

            loadQuestion();

        } else {

            finishGame();

        }

    }
);


/* =====================================
   JUEGO TERMINADO
===================================== */

function finishGame() {

    quizGame.classList.add(
        "hide"
    );


    gameOver.classList.add(
        "show"
    );


    finalScore.textContent =
        `${score} / ${questions.length}`;


    const percentage =
        Math.round(
            (
                score /
                questions.length
            ) * 100
        );


    if (percentage === 100) {

        finalMessage.textContent =
            "🏆 ¡Perfecto! Dominas completamente el tema.";

    } else if (percentage >= 75) {

        finalMessage.textContent =
            "🎉 ¡Excelente trabajo! Tienes un gran conocimiento.";

    } else if (percentage >= 50) {

        finalMessage.textContent =
            "👍 ¡Buen trabajo! Sigue aprendiendo.";

    } else {

        finalMessage.textContent =
            "📚 Puedes volver a intentarlo para mejorar tu puntuación.";

    }

}


/* =====================================
   REINICIAR
===================================== */

restartQuiz.addEventListener(
    "click",
    function () {

        currentQuestion = 0;

        score = 0;


        gameOver.classList.remove(
            "show"
        );


        quizGame.classList.remove(
            "hide"
        );


        loadQuestion();

    }
);


/* =====================================
   INICIAR
===================================== */

loadQuestion();

showSection("inicio");