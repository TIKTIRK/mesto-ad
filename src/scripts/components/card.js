export const likeCard = likeButton => {
	likeButton.classList.toggle('card__like-button_is-active')
}

export const deleteCard = (cardElement, cardId, deleteRequest) => {
	deleteRequest(cardId)
		.then(() => {
			cardElement.remove()
		})
		.catch(err => {
			console.log('Ошибка при удалении карточки:', err)
		})
}

const getTemplate = () => {
	return document
		.getElementById('card-template')
		.content.querySelector('.card')
		.cloneNode(true)
}

export const createCardElement = (
	data,
	{ onPreviewPicture, onLikeIcon, onDeleteCard, deleteRequest, curUserId },
) => {
	const cardElement = getTemplate()
	const likeButton = cardElement.querySelector('.card__like-button')
	const deleteButton = cardElement.querySelector(
		'.card__control-button_type_delete',
	)
	const cardImage = cardElement.querySelector('.card__image')

	cardImage.src = data.link
	cardImage.alt = data.name
	cardElement.querySelector('.card__title').textContent = data.name

	if (data.owner._id !== curUserId) {
		deleteButton.remove()
	}

	if (onLikeIcon) {
		likeButton.addEventListener('click', () => onLikeIcon(likeButton))
	}

	if (onDeleteCard && deleteButton.parentNode) {
		deleteButton.addEventListener('click', () =>
			onDeleteCard(cardElement, data._id, deleteRequest),
		)
	}

	if (onPreviewPicture) {
		cardImage.addEventListener('click', () =>
			onPreviewPicture({ name: data.name, link: data.link }),
		)
	}

	if (data.owner._id !== curUserId) {
		deleteButton.remove()
	}
	return cardElement
}
