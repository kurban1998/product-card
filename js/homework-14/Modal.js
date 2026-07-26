export class Modal {
  #shouldCloseOnOverlay;
  #closeHandler;

  constructor(modalId, buttonId, shouldCloseOnOverlay) {
    this.modal = document.getElementById(modalId);
    this.overlay = document.getElementById('overlay');
    
    this.#closeHandler = () => {
      this.close();
    };

    this.#shouldCloseOnOverlay = shouldCloseOnOverlay;
    
    const button = document.getElementById(buttonId);
    button.addEventListener('click', () => {
      this.open();
    });
  }

  open() {
    this.modal.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');
    
    const closeButton = this.modal.querySelector('#modal-close-button');
    closeButton.addEventListener('click', this.#closeHandler);

    if (this.#shouldCloseOnOverlay) {
      this.overlay.addEventListener('click', this.#closeHandler);
    }
  }

  close() {
    this.modal.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');
    
    const closeButton = this.modal.querySelector('#modal-close-button');
    closeButton.removeEventListener('click', this.#closeHandler);

    if (this.#shouldCloseOnOverlay) {
      this.overlay.removeEventListener('click', this.#closeHandler);
    }
  }
}
