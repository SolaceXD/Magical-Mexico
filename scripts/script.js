console.log("Hello world");

// ========== Datos iniciales ==========
const cards = [
    {
        image:
    "https://images.pexels.com/photos/32835341/pexels-photo-32835341.jpeg",
    name: "regrigeracion liquida"
    },
    {
        image:
    "https://images.pexels.com/photos/32769442/pexels-photo-32769442.jpeg",
    name: "disipador por aire"
    },
    {
        image:
    "https://images.pexels.com/photos/27350792/pexels-photo-27350792.jpeg",
    name: "pc gamer"
    }
];

// ========== Selección de Elementos ==========
const placesGalleryList = document.querySelector(".places-gallery__list");
const modalNewPlace = document.querySelector("#modal-new-place");
const modalProfile = document.querySelector("#modal-id-profile");
const modalsCloseButtons = Array.from(document.querySelectorAll(".modal__close"));
const addPlaceBtn = document.querySelector(".traveler-profile__add-place-btn");
const travelerProfileEditBtn = document.querySelector(".traveler-profile__edit-btn");
const profileDetails = document.querySelector(".traveler-profile__details");
const profileName = profileDetails.querySelector(".traveler-profile__name");
const formNewPlace = document.querySelector("#form-new-place");
const formEditProfile = document.querySelector("#form-edit-profile");
const modalsForms = document.querySelectorAll(".modal__form"); // ✅ agregado

// ========== Función para validar si el botón debe estar deshabilitado ==========
function validarButton(inputs) {
  // Devuelve true si algún input no es válido
  return inputs.some(input => !input.validity.valid);
}

// ========== Validación de inputs en todos los formularios ==========
modalsForms.forEach((modalForm) => {

  const modalButton = modalForm.querySelector(".modal__submit"); // ✅ corregido
  const modalinputs = Array.from(modalForm.querySelectorAll(".modal__input")); // ✅ corregido

  // Estado inicial del botón
  modalButton.disabled = validarButton(modalinputs);

  // Escuchar cambios en cada input
  modalinputs.forEach((modalinput) => {
    modalinput.addEventListener("input", () => {
      modalButton.disabled = validarButton(modalinputs);

      let modalError = modalForm.querySelector(`#${modalinput.id}-error`);
      if (!modalinput.validity.valid) {
        modalError.textContent = modalinput.validationMessage; // ✅ más útil
        modalError.classList.add("modal__error_visible");
      } else {
        modalError.textContent = "";
        modalError.classList.remove("modal__error_visible");
      }
    });
  });
});

// ========== Función para Agregar una Tarjeta ==========
const addCard = (card) => {
  const template = document
    .querySelector("#template-place-card")
    .content
    .cloneNode(true);

  const image = template.querySelector(".place-card__image");
  const title = template.querySelector(".place-card__title");
  const deleteButton = template.querySelector(".place-card__delete-button");

  image.src = card.image;
  image.alt = card.name;
  title.textContent = card.name;

  // Eliminar tarjeta al hacer click en el botón de borrar
  deleteButton.addEventListener("click", (evt) => {
    evt.target.closest(".place-card").remove();
  });

  placesGalleryList.appendChild(template);
};

// ========== Renderizar Tarjetas Iniciales ==========
cards.forEach(addCard);

// ========== Abrir modales ==========
travelerProfileEditBtn.addEventListener("click", () => {
  modalProfile.classList.add("modal_is-opened");
});

addPlaceBtn.addEventListener("click", () => {
  modalNewPlace.classList.add("modal_is-opened");
});

// ========== Cerrar modales ==========
modalsCloseButtons.forEach((btn) => {
  btn.addEventListener("click", (evt) => {
    const modal = evt.target.closest(".modal");
    modal.classList.remove("modal_is-opened");
  });
});

// ========== Guardar cambios de perfil ==========
formEditProfile.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const nameInput = document.querySelector("#profile-name");
  const descInput = document.querySelector("#profile-description");

  profileName.textContent = nameInput.value;
  profileDetails.querySelector(".traveler-profile__bio").textContent = descInput.value;

  modalProfile.classList.remove("modal_is-opened");
  formEditProfile.reset();
});

// ========== Crear nuevo lugar ==========
formNewPlace.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const titleInput = document.querySelector("#place-title");
  const imageInput = document.querySelector("#place-image-url");

  const newCard = {
    name: titleInput.value,
    image: imageInput.value
  };

  addCard(newCard);

  modalNewPlace.classList.remove("modal_is-opened");
  formNewPlace.reset();
});

// ========== Nombre inicial del perfil ==========
profileName.textContent = "Solace";
