/*
  Файл index.js является точкой входа в наше приложение
  и только он должен содержать логику инициализации нашего приложения
  используя при этом импорты из других файлов

  Из index.js не допускается что то экспортировать
*/

import { createCardElement, deleteCard, likeCard } from './components/card.js'
import {
	openModalWindow,
	closeModalWindow,
	setCloseModalWindowEventListeners,
} from './components/modal.js'
import { enableValidation } from './components/validation.js'
import {
	getCardList,
	getUserInfo,
	setUserInfo,
	updateAvatar,
	addCard,
	deleteCardRequest,
	changeLikeStatus,
} from './components/api.js'

// DOM узлы
const placesWrap = document.querySelector('.places__list')
const profileFormModalWindow = document.querySelector('.popup_type_edit')
const profileForm = profileFormModalWindow.querySelector('.popup__form')
const profileTitleInput = profileForm.querySelector('.popup__input_type_name')
const profileDescriptionInput = profileForm.querySelector(
	'.popup__input_type_description',
)

const cardFormModalWindow = document.querySelector('.popup_type_new-card')
const cardForm = cardFormModalWindow.querySelector('.popup__form')
const cardNameInput = cardForm.querySelector('.popup__input_type_card-name')
const cardLinkInput = cardForm.querySelector('.popup__input_type_url')

const imageModalWindow = document.querySelector('.popup_type_image')
const imageElement = imageModalWindow.querySelector('.popup__image')
const imageCaption = imageModalWindow.querySelector('.popup__caption')

const openProfileFormButton = document.querySelector('.profile__edit-button')
const openCardFormButton = document.querySelector('.profile__add-button')

const profileTitle = document.querySelector('.profile__title')
const profileDescription = document.querySelector('.profile__description')
const profileAvatar = document.querySelector('.profile__image')

const avatarFormModalWindow = document.querySelector('.popup_type_edit-avatar')
const avatarForm = avatarFormModalWindow.querySelector('.popup__form')
const avatarInput = avatarForm.querySelector('.popup__input')

const headerLogo = document.querySelector('.header__logo')
const statsModal = document.querySelector('.popup_type_info')
const statsModalTitle = statsModal.querySelector('.popup__title')
const statsModalInfoList = statsModal.querySelector('.popup__info')
const statsModalUserList = statsModal.querySelector('.popup__list')

const handlePreviewPicture = ({ name, link }) => {
	imageElement.src = link
	imageElement.alt = name
	imageCaption.textContent = name
	openModalWindow(imageModalWindow)
}

const handleProfileFormSubmit = evt => {
	evt.preventDefault()
	const submitButton = profileForm.querySelector('.popup__button')
	const standardText = submitButton.textContent

	setButtonWaitText(submitButton, 'Сохранение...')
	setUserInfo({
		name: profileTitleInput.value,
		about: profileDescriptionInput.value,
	})
		.then(userData => {
			profileTitle.textContent = userData.name
			profileDescription.textContent = userData.about
			closeModalWindow(profileFormModalWindow)
		})
		.catch(err => {
			console.log(err)
		})
		.finally(() => {
			setButtonWaitText(submitButton, standardText, false)
		})
}

const handleAvatarFromSubmit = evt => {
	evt.preventDefault()
	const submitButton = avatarForm.querySelector('.popup__button')
	const standardText = submitButton.textContent

	setButtonWaitText(submitButton, 'Сохранение...')
	updateAvatar(avatarInput.value)
		.then(userData => {
			profileAvatar.style.backgroundImage = `url(${userData.avatar})`
			closeModalWindow(avatarFormModalWindow)
		})
		.catch(err => {
			console.log('Ошибка обновления аватара пользователя:', err)
		})
		.finally(() => {
			setButtonWaitText(submitButton, standardText, false)
		})
}

const handleCardFormSubmit = evt => {
	evt.preventDefault()
	const submitButton = cardForm.querySelector('.popup__button')
	const standardText = submitButton.textContent

	setButtonWaitText(submitButton, 'Создание...')
	addCard(cardNameInput.value, cardLinkInput.value)
		.then(newCard => {
			placesWrap.prepend(
				createCardElement(newCard, {
					onPreviewPicture: handlePreviewPicture,
					onLikeIcon: likeCard,
					onDeleteCard: deleteCard,
					deleteRequest: deleteCardRequest,
					curUserId: curUserId,
					likeRequest: changeLikeStatus,
				}),
			)
			closeModalWindow(cardFormModalWindow)
			cardForm.reset()
		})
		.catch(err => {
			console.log('Ошибка при добавлении карточки:', err)
		})
		.finally(() => {
			setButtonWaitText(submitButton, standardText, false)
		})
}

const setButtonWaitText = (buttonElement, text, isDisabled = true) => {
	buttonElement.textContent = text
	buttonElement.disabled = isDisabled
}

const formatDate = date =>
	date.toLocaleDateString('ru-RU', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	})

const createInfoString = (term, description) => {
	const template = document.getElementById('popup-info-definition-template')
	const element = template.content.cloneNode(true)
	element.querySelector('.popup__info-term').textContent = term
	element.querySelector('.popup__info-description').textContent = description
	return element
}

const createUserBadge = userName => {
	const template = document.getElementById('popup-info-user-preview-template')
	const element = template.content.cloneNode(true)
	element.querySelector('.popup__list-item').textContent = userName
	return element
}

const handleLogoClick = () => {
	getCardList()
		.then(cards => {
			statsModalInfoList.innerHTML = ''
			statsModalUserList.innerHTML = ''

			const uniqueUsers = []
			const userCardCount = {}
			cards.forEach(card => {
				if (!uniqueUsers.some(user => user._id === card.owner._id)) {
					uniqueUsers.push(card.owner)
				}
				const id = card.owner._id
				userCardCount[id] = (userCardCount[id] || 0) + 1
			})

			const maxCards = Math.max(0, ...Object.values(userCardCount))

			statsModalTitle.textContent = 'Статистика пользователей'

			statsModalInfoList.append(
				createInfoString('Всего карточек:', cards.length),
			)
			statsModalInfoList.append(
				createInfoString(
					'Первая создана:',
					formatDate(new Date(cards[cards.length - 1].createdAt)),
				),
			)
			statsModalInfoList.append(
				createInfoString(
					'Последняя создана:',
					formatDate(new Date(cards[0].createdAt)),
				),
			)
			statsModalInfoList.append(
				createInfoString('Всего пользователей:', uniqueUsers.length),
			)
			statsModalInfoList.append(
				createInfoString('Максимум карточек от одного:', maxCards),
			)
			uniqueUsers.forEach(user => {
				statsModalUserList.append(createUserBadge(user.name))
			})

			openModalWindow(statsModalWindow)
		})
		.catch(err => {
			console.log('Ошибка при получении статистики:', err)
		})
}

// EventListeners
profileForm.addEventListener('submit', handleProfileFormSubmit)
cardForm.addEventListener('submit', handleCardFormSubmit)
avatarForm.addEventListener('submit', handleAvatarFromSubmit)
headerLogo.addEventListener('click', handleLogoClick)

openProfileFormButton.addEventListener('click', () => {
	profileTitleInput.value = profileTitle.textContent
	profileDescriptionInput.value = profileDescription.textContent
	openModalWindow(profileFormModalWindow)
})

profileAvatar.addEventListener('click', () => {
	avatarForm.reset()
	openModalWindow(avatarFormModalWindow)
})

openCardFormButton.addEventListener('click', () => {
	cardForm.reset()
	openModalWindow(cardFormModalWindow)
})

//настраиваем обработчики закрытия попапов
const allPopups = document.querySelectorAll('.popup')
allPopups.forEach(popup => {
	setCloseModalWindowEventListeners(popup)
})

// Создание объекта с настройками валидации
const validationSettings = {
	formSelector: '.popup__form',
	inputSelector: '.popup__input',
	submitButtonSelector: '.popup__button',
	inactiveButtonClass: 'popup__button_disabled',
	inputErrorClass: 'popup__input_type_error',
	errorClass: 'popup__error_visible',
}
let curUserId = null

Promise.all([getCardList(), getUserInfo()])
	.then(([cards, userData]) => {
		curUserId = userData._id
		profileTitle.textContent = userData.name
		profileDescription.textContent = userData.about
		profileAvatar.style.backgroundImage = `url(${userData.avatar})`

		cards.forEach(card => {
			placesWrap.append(
				createCardElement(card, {
					onPreviewPicture: handlePreviewPicture,
					onLikeIcon: likeCard,
					onDeleteCard: deleteCard,
					deleteRequest: deleteCardRequest,
					curUserId: curUserId,
					likeRequest: changeLikeStatus,
				}),
			)
		})
	})
	.catch(err => {
		console.log(err)
	})

enableValidation(validationSettings)
