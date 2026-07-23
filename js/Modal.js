export class Modal {
  constructor(modalId) {
    this.modalId = modalId;
    this.onClose();
  }

  open() {
    this.modalId.classList.add("modal-showed");
    document.getElementById("overlay").classList.add("overlay-showed");
  }

  close() {
    this.modalId.classList.remove("modal-showed");
    document.getElementById("overlay").classList.remove("overlay-showed");
  }

  isOpen() {
    return this.modalId.classList.contains("modal-showed");
  }

  onClose() {
    const closeModalForm = document.querySelector(".close");
    closeModalForm.addEventListener('click', () => {
      this.close();
    });
  }
}