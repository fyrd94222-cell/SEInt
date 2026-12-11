document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#search-form");
  const input = document.querySelector("#search-input");
  const cards = document.querySelectorAll(".recipe-card");
  const message = document.querySelector("#search-message");
  const themeToggle = document.querySelector("#theme-toggle");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = input.value.trim().toLocaleLowerCase("uk");
      let visibleCount = 0;

      cards.forEach((card) => {
        const title = card.querySelector("h3").textContent.toLocaleLowerCase("uk");
        const matches = title.includes(query);
        card.hidden = !matches;
        if (matches) visibleCount++;
      });

      message.textContent = visibleCount
        ? `Знайдено рецептів: ${visibleCount}`
        : "Рецептів із такою назвою не знайдено.";
    });
  }

  if (input) {
    input.addEventListener("input", () => {
      if (!input.value.trim()) {
        cards.forEach((card) => { card.hidden = false; });
        message.textContent = "";
      }
    });
  }

  const toggleButtons = document.querySelectorAll(".toggle-steps");

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const details = btn.nextElementSibling; 
      
      if (details && details.classList.contains("hidden")) {
        details.classList.remove("hidden");
        btn.textContent = "Приховати";
      } else if (details) {
        details.classList.add("hidden");
        btn.textContent = "Детальніше";
      }
    });
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      
      if (document.body.classList.contains("dark-theme")) {
        themeToggle.textContent = "Світла тема";
      } else {
        themeToggle.textContent = "Темна тема";
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#feedback-form");
  const nameInput = document.querySelector("#feedback-name");
  const emailInput = document.querySelector("#feedback-email");
  const subjectInput = document.querySelector("#feedback-subject");
  const messageInput = document.querySelector("#feedback-message");
  const confirmationInput = document.querySelector("#feedback-confirmation");
  const status = document.querySelector("#feedback-status");
  const savedMessagesList = document.querySelector("#saved-messages");

  const storageKey = "studentRecipeFeedback";

  function updateTextValidity() {
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length === 0) {
      nameInput.setCustomValidity("Введіть ім’я.");
    } else if (name.length < 2) {
      nameInput.setCustomValidity("Ім’я має містити щонайменше 2 символи.");
    } else {
      nameInput.setCustomValidity("");
    }

    if (message.length === 0) {
      messageInput.setCustomValidity("Введіть повідомлення.");
    } else if (message.length < 10) {
      messageInput.setCustomValidity(
        "Повідомлення має містити щонайменше 10 символів."
      );
    } else {
      messageInput.setCustomValidity("");
    }
  }

  function getSavedMessages() {
    const storedData = localStorage.getItem(storageKey);

    if (storedData === null) {
      return [];
    }

    const messages = JSON.parse(storedData);

    if (!Array.isArray(messages)) {
      throw new Error("Некоректний формат збережених даних.");
    }

    return messages;
  }

  function renderSavedMessages() {
    savedMessagesList.replaceChildren();

    try {
      const messages = getSavedMessages();

      if (messages.length === 0) {
        const item = document.createElement("li");
        item.textContent = "Збережених повідомлень немає.";
        savedMessagesList.appendChild(item);
        return;
      }

      messages.forEach((message) => {
        const item = document.createElement("li");
        item.className = "saved-message";

        const fields = [
          ["Ім’я", message.name],
          ["Електронна пошта", message.email],
          ["Тема", message.subject],
          ["Повідомлення", message.message]
        ];

        fields.forEach(([label, value]) => {
          const paragraph = document.createElement("p");
          paragraph.textContent = `${label}: ${value}`;
          item.appendChild(paragraph);
        });

        savedMessagesList.appendChild(item);
      });
    } catch {
      const item = document.createElement("li");
      item.textContent = "Не вдалося прочитати збережені повідомлення.";
      savedMessagesList.appendChild(item);
    }
  }

  form.addEventListener("input", () => {
    updateTextValidity();
    status.textContent = "";
  });

  form.addEventListener("change", () => {
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    nameInput.value = nameInput.value.trim();
    emailInput.value = emailInput.value.trim();
    messageInput.value = messageInput.value.trim();

    updateTextValidity();

    if (!form.checkValidity()) {
      form.reportValidity();
      status.textContent = "Перевірте поля форми та виправте помилки.";
      return;
    }

    const newMessage = {
      name: nameInput.value,
      email: emailInput.value,
      subject: subjectInput.value,
      message: messageInput.value
    };

    try {
      const messages = getSavedMessages();
      messages.push(newMessage);

      localStorage.setItem(storageKey, JSON.stringify(messages));

      form.reset();
      renderSavedMessages();
      status.textContent = "Повідомлення перевірено та збережено.";
    } catch {
      status.textContent = "Не вдалося зберегти повідомлення у браузері.";
    }
  });

  renderSavedMessages();
});
