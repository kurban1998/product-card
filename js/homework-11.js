function getObjectFromForm(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  return data;
}

const email = document.querySelector("#email_form");
email.addEventListener('submit', (event) => {
  event.preventDefault();

  const form = event.target;
  const data = getObjectFromForm(form)
  console.log(data);
});

const modal = document.getElementById("modal");
const overlay = document.getElementById("overlay");
const registrationButton = document.querySelector(".registration-button");

registrationButton.addEventListener('click', (event) => {
  modal.classList.add("modal-showed");
  overlay.classList.add("overlay-showed");
});


const modalBtn = document.getElementById("modal-btn");
const modalForm = document.getElementById("modal-form");

modalBtn.addEventListener('click', (event) => {
  event.preventDefault();
  if (modalForm.checkValidity()) {
    const password = document.getElementById('password').value;
    const checkPassword = document.getElementById('check-password').value;
    if (password !== checkPassword) {
      alert("Пароли не совпадают");
      return;
    }
    
    const data = getObjectFromForm(modalForm);

    const user = { ...data, createdOn: new Date() };
    console.log(user);

    modal.classList.remove("modal-showed");
    overlay.classList.remove("overlay-showed");
  } else {
    alert("Регистрация отклонена!");
  }
});

const closeModalForm = document.querySelector(".close");
closeModalForm.addEventListener('click', () => {
  modal.classList.remove("modal-showed");
  overlay.classList.remove("overlay-showed");
});

