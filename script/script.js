document.addEventListener("DOMContentLoaded", () => {
  const btnOpenModal = document.querySelector("#btnOpenModal");
  const modalBlock = document.querySelector("#modalBlock");
  const closeModal = document.querySelector("#closeModal");
  const questionTitle = document.querySelector("#question");
  const formAnswers = document.querySelector("#formAnswers");
  const prevButton = document.querySelector("#prev");
  const nextButton = document.querySelector("#next");
  const sendButton = document.querySelector("#send");

  const firebaseConfig = {
    apiKey: "AIzaSyDGyMswPwGzkyCH7HcpReyUDU1exqS2kOQ",
    authDomain: "burger-quiz-5a6a4.firebaseapp.com",
    databaseURL:
      "https://burger-quiz-5a6a4-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "burger-quiz-5a6a4",
    storageBucket: "burger-quiz-5a6a4.firebasestorage.app",
    messagingSenderId: "813784740344",
    appId: "1:813784740344:web:069ff9ba8f5c55ef51e60d",
    measurementId: "G-S4KDQ12BB5",
  };

  firebase.initializeApp(firebaseConfig);

  const getData = () => {
    formAnswers.textContent = "LOAD";
    prevButton.classList.add("d-none");
    nextButton.classList.add("d-none");
    sendButton.classList.add("d-none");

    setTimeout(() => {
      firebase
        .database()
        .ref()
        .child("questions")
        .once("value")
        .then((snap) => playTest(snap.val()))
        .catch((err) => {
          console.error(err);
          formAnswers.textContent = "Помилка завантаження даних";
        });
    }, 500);
  };

  btnOpenModal.addEventListener("click", () => {
    modalBlock.classList.add("d-block");
    getData();
  });

  closeModal.addEventListener("click", () => {
    modalBlock.classList.remove("d-block");
  });

  const playTest = (questions) => {
    const finalAnswers = [];
    let numberQuestion = 0;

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
      formAnswers.innerHTML = "";

      switch (true) {
        case numberQuestion === 0:
          questionTitle.textContent = `${questions[indexQuestion].question}`;
          renderAnswers(indexQuestion);
          nextButton.classList.remove("d-none");
          prevButton.classList.add("d-none");
          sendButton.classList.add("d-none");
          break;

        case numberQuestion > 0 && numberQuestion <= questions.length - 1:
          questionTitle.textContent = `${questions[indexQuestion].question}`;
          renderAnswers(indexQuestion);
          nextButton.classList.remove("d-none");
          prevButton.classList.remove("d-none");
          sendButton.classList.add("d-none");
          break;

        case numberQuestion === questions.length:
          questionTitle.textContent = "Введіть номер телефону";
          nextButton.classList.add("d-none");
          prevButton.classList.add("d-none");
          sendButton.classList.remove("d-none");
          formAnswers.innerHTML = `
                        <div class="form-group">
                            <label for="numberPhone">Ваш номер телефону:</label>
                            <input type="phone" class="form-control" id="numberPhone" name="numberPhone">
                        </div>
                    `;
          break;

        case numberQuestion === questions.length + 1:
          questionTitle.textContent = "";
          nextButton.classList.add("d-none");
          prevButton.classList.add("d-none");
          sendButton.classList.add("d-none");
          formAnswers.textContent =
            "Дякую за вибір! Наш менеджер з вами зв'яжеться.";
          setTimeout(() => {
            modalBlock.classList.remove("d-block");
          }, 2000);
          break;
      }
    };

    const checkAnswers = () => {
      const obj = {};

      const inputs = [...formAnswers.elements].filter(
        (elem) => elem.checked || elem.id === "numberPhone",
      );

      inputs.forEach((elem, index) => {
        switch (true) {
          case numberQuestion >= 0 && numberQuestion <= questions.length - 1:
            obj[`${index}_${questions[numberQuestion].question}`] = elem.value;
            break;

          case numberQuestion === questions.length:
            obj[elem.name] = elem.value;
            break;
        }
      });

      finalAnswers.push(obj);
    };

    nextButton.onclick = () => {
      checkAnswers();
      numberQuestion++;
      renderQuestions(numberQuestion);
    };

    prevButton.onclick = () => {
      numberQuestion--;
      renderQuestions(numberQuestion);
    };

    sendButton.onclick = () => {
      checkAnswers();
      numberQuestion++;
      renderQuestions(numberQuestion);

      firebase.database().ref().child("contacts").push(finalAnswers);
    };

    renderQuestions(numberQuestion);
  };
});