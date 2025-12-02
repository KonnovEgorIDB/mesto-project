// @todo: Темплейт карточки
const cardTemplate = document.querySelector('#card-template').content;
const placesList = document.querySelector('.places__list');

// @todo: DOM узлы

// Кнопка добавления мест
const openFormButton = document.querySelector('.profile__add-button');

// Поп-ап создание новой карты
const newCard = document.querySelector('.popup_type_new-card');
const closeNewCard = newCard.querySelector('.popup__close');
const newPopupForm = newCard.querySelector('.popup__form');

const newCardName = document.querySelector('.popup__input_type_card-name');
const newCardURL = document.querySelector('.popup__input_type_url');

const addCardButton = newPopupForm.querySelector('.popup__button');

// Поп-ап открытия фотографии
const openImagePopup = document.querySelector('.popup_type_image');
const popupImage = openImagePopup.querySelector('.popup__image');
const closeImagePopup = openImagePopup.querySelector('.popup__close');

const popupCaption = openImagePopup.querySelector('.popup__caption');

const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');

// Поп-ап изменения имени и занятия
const editFormButton = document.querySelector('.profile__edit-button');
const editProfilePopup = document.querySelector('.popup_type_edit');

const editPopupForm = editProfilePopup.querySelector('.popup__form');
const closeEditProfile = editProfilePopup.querySelector('.popup__close');

const editProfileButton = editPopupForm.querySelector('.popup__button');
const profileEditName = editPopupForm.querySelector('.popup__input_type_name'); 
const profileEditDescription = editPopupForm.querySelector('.popup__input_type_description');


// @todo: Изменение имени и занятия

editPopupForm.addEventListener('submit', function(evt){
    evt.preventDefault();
    
    profileTitle.textContent = profileEditName.value;
    profileDescription.textContent = profileEditDescription.value;

    closePopup(editProfilePopup);
});

// @todo: добавление анимаций открытия и закрытия поп-апа и отработка закрытия поп-апа

function AddAnimation(popup){
    popup.classList.add('popup_is-animated');
}

AddAnimation(newCard);
AddAnimation(openImagePopup);
AddAnimation(editProfilePopup);

closeImagePopup.addEventListener('click', () => closePopup(openImagePopup));
closeNewCard.addEventListener('click', () => closePopup(newCard));
closeEditProfile.addEventListener('click', () => closePopup(editProfilePopup));

// @todo: Функция создания карточки 

// Создание заготовленных карточек
initialCards.forEach( (item) => createCard(item.link, item.name));

newPopupForm.addEventListener('submit', function(evt){
    evt.preventDefault();
    
    createCard(newCardURL.value,newCardName.value);

    newCardURL.value = '';
    newCardName.value = '';
    closePopup(newCard);
});

// Создание через форму
function createCard(link, name){
    const card = cardTemplate.querySelector('.places__item').cloneNode(true);
    card.querySelector('.card__image').src = link;
    card.querySelector('.card__image').alt = name;
    card.querySelector('.card__title').textContent = name;

    card.querySelector('.card__image').addEventListener('click', (event) => openImage(event));
    
    card.querySelector('.card__like-button').addEventListener('click', function(event){
        event.target.classList.toggle('card__like-button_is-active');
    });

    card.querySelector('.card__delete-button').addEventListener('click',() => deleteCard(card));

    placesList.prepend(card);
}

// @todo: Функция удаления карточки

function deleteCard(card){
    const deletedCard = card.closest('.places__item');
    deletedCard.remove();
}

// @todo: Функция закрытия поп-апа

function closePopup(popup){
    popup.classList.remove("popup_is-opened");
}

// @todo: Вывести карточки на страницу

function openImage(event){
    const cardImage = event.target.src;
    const cardDescription = event.target.nextElementSibling.nextElementSibling.firstElementChild.textContent
    popupImage.src = cardImage;
    popupCaption.textContent = cardDescription;
    

    openImagePopup.classList.add("popup_is-opened");
}

// @todo: Функции открытия поп-апов добавления изображения и изменения имени

openFormButton.addEventListener('click', () => newCard.classList.add("popup_is-opened"));
editFormButton.addEventListener('click', () => {
    profileEditName.value = profileTitle.textContent; 
    profileEditDescription.value = profileDescription.textContent;
    editProfilePopup.classList.add("popup_is-opened");
});