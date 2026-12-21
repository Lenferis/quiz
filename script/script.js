document.addEventListener("DOMContentLoaded", () => {
    const btnOpenModal = document.querySelector("#btnOpenModal");
    const modalBlock = document.querySelector("#modalBlock");
    const closeModal = document.querySelector("#closeModal");
    const questionTitle = document.querySelector("#question");
    const formAnswers = document.querySelector("#formAnswers");
    const prevButton = document.querySelector("#prev");
    const nextButton = document.querySelector("#next");
    const sendButton = document.querySelector("#send");

    const questions = [
        {
            question: "Якого кольору бургер?",
            answers: [
                {
                    title: 'Стандарт',
                    url: './image/burger.png'
                },
                {
                    title: 'Чорний',
                    url: './image/burgerBlack.png'
                }
            ],
            type: 'radio'
        },
        {
            question: "З якого м'яса котлета?",
            answers: [
                {
                    title: 'Курка',
                    url: './image/chickenMeat.png'
                },
                {
                    title: 'Яловичина',
                    url: './image/beefMeat.png'
                },
                {
                    title: 'Свинина',
                    url: './image/porkMeat.png'
                }
            ],
            type: 'radio'
        },
        {
            question: "Додаткові інгредієнти ?",
            answers: [
                {
                    title: 'Помідор',
                    url: './image/tomato.png'
                },
                {
                    title: 'Огірок',
                    url: './image/cucumber.png'
                },
                {
                    title: 'Салат',
                    url: './image/salad.png'
                },
                {
                    title: 'Цибуля',
                    url: './image/onion.png'
                }
            ],
            type: 'checkbox'
        },
        {
            question: "Додати соус?",
            answers: [
                {
                    title: 'Часниковий',
                    url: './image/sauce1.png'
                },
                {
                    title: 'Томатний',
                    url: './image/sauce2.png'
                },
                {
                    title: 'Гірчичний',
                    url: './image/sauce3.png'
                }
            ],
            type: 'radio'
        }
    ];

    let numberQuestion = 0;
    const finalAnswers = [];

    btnOpenModal.addEventListener("click", () => {
        modalBlock.classList.add('d-block');
        numberQuestion = 0;
        finalAnswers.length = 0;
        playTest();
    });

    closeModal.addEventListener("click", () => {
        modalBlock.classList.remove("d-block");
    });

    const playTest = function () {
        const renderAnswers = (index) => {
            questions[index].answers.forEach((answer, i) => {
                const burgerName = answer.title;
                const burgerImg = answer.url;

                formAnswers.innerHTML += `
                    <div class="answers-item d-flex flex-column">
                        <input type="${questions[index].type}" id="answerItem${i}" name="answer" class="d-none" value="${burgerName}">
                        <label for="answerItem${i}" class="d-flex flex-column justify-content-between">
                            <img class="answerImg" src="${burgerImg}" alt="burger">
                            <span>${burgerName}</span>
                        </label>
                    </div>
                `;
            });
        };

        const renderQuestions = (indexQuestion) => {
            formAnswers.innerHTML = '';

            switch (true) {
                case (numberQuestion === 0):
                    questionTitle.textContent = `${questions[indexQuestion].question}`;
                    renderAnswers(indexQuestion);
                    nextButton.classList.remove('d-none');
                    prevButton.classList.add('d-none');
                    sendButton.classList.add('d-none');
                    break;

                case (numberQuestion > 0 && numberQuestion <= questions.length - 1):
                    questionTitle.textContent = `${questions[indexQuestion].question}`;
                    renderAnswers(indexQuestion);
                    nextButton.classList.remove('d-none');
                    prevButton.classList.remove('d-none');
                    sendButton.classList.add('d-none');
                    break;

                case (numberQuestion === questions.length):
                    questionTitle.textContent = 'Введіть номер телефону';
                    nextButton.classList.add('d-none');
                    prevButton.classList.add('d-none');
                    sendButton.classList.remove('d-none');
                    formAnswers.innerHTML = `
                        <div class="form-group">
                            <label for="numberPhone">Ваш номер телефону:</label>
                            <input type="phone" class="form-control" id="numberPhone" name="numberPhone">
                        </div>
                    `;
                    break;

                case (numberQuestion === questions.length + 1):
                    questionTitle.textContent = '';
                    nextButton.classList.add('d-none');
                    prevButton.classList.add('d-none');
                    sendButton.classList.add('d-none');
                    formAnswers.textContent = 'Дякую за вибір! Наш менеджер з вами зв\'яжеться.';
                    setTimeout(() => {
                        modalBlock.classList.remove('d-block');
                    }, 2000);
                    break;
            }
        };

        renderQuestions(numberQuestion);
    };

    const checkAnswers = () => {
        const obj = {};

        const inputs = [...formAnswers.elements]
            .filter((elem) => elem.checked || elem.id === 'numberPhone');

        inputs.forEach((elem, index) => {
            switch (true) {
                case (numberQuestion >= 0 && numberQuestion <= questions.length - 1):
                    obj[`${index}_${questions[numberQuestion].question}`] = elem.value;
                    break;

                case (numberQuestion === questions.length):
                    obj[elem.name] = elem.value;
                    break;
            }
        });

        finalAnswers.push(obj);
        console.log(finalAnswers);
    };

    nextButton.addEventListener("click", () => {
        checkAnswers();
        numberQuestion++;
        playTest();
    });

    prevButton.addEventListener("click", () => {
        numberQuestion--;
        playTest();
    });

    sendButton.addEventListener("click", () => {
        checkAnswers();
        numberQuestion++;
        playTest();
    });
});