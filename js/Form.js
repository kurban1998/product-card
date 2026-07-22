export class Form {
  constructor(formId) {
    this.formId = formId;
  }

  getData() {
    const form = document.getElementById(this.formId);
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    return data;
  }

  isValid() {
    const form = document.getElementById(this.formId);
    if (!form.checkValidity()) {
      alert("Регистрация отклонена!");
      return false;
    }
    const password = document.getElementById('password').value;
    const checkPassword = document.getElementById('check-password').value;
    if (password !== checkPassword) {
      alert("Пароли не совпадают");
      return false;
    }
    return true;
  }

  reset() {
    const form = document.getElementById(this.formId);
    form.reset();
  }

}