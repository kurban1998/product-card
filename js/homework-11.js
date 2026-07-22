import { Modal } from './Modal.js';
import { Form } from './Form.js';

const modal = document.getElementById("modal");
const modalWindow = new Modal(modal);

const form = new Form("modal-form");

const email = document.querySelector("#email_form");
email.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = form.getData();
  console.log(data);
});

const overlay = document.getElementById("overlay");
const registrationButton = document.querySelector(".registration-button");

registrationButton.addEventListener('click', (event) => {
  modalWindow.open();
});

const modalBtn = document.getElementById("modal-btn");
const modalForm = document.getElementById("modal-form");

modalBtn.addEventListener('click', (event) => {
  event.preventDefault();
  if (!form.isValid()) {
    return;
  }

  const data = form.getData();
  const user = { ...data, createdOn: new Date() };
  console.log(user);

  modalWindow.close();
}
);
