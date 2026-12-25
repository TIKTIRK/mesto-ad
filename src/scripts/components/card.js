export const likeCard = (
	likeButton,
	cardId,
	likeRequest,
	isLiked,
	likeCount,
) => {
	likeRequest(cardId, isLiked)
		.then(updatedCard => {
			likeButton.classList.toggle('card__like-button_is-active')
			if (likeCount) {
				likeCount.textContent = updatedCard.likes.length
			}
		})
		.catch(err => {
			console.log('Ошибка при лайке:', err)
		})
}
export const deleteCard = (
	cardElement,
	cardId,
	deleteRequest,
	deleteButton,
) => {
	const standardText = deleteButton.textContent
	deleteButton.textContent = 'Удаление...'
	deleteRequest(cardId)
		.then(() => {
			cardElement.remove()
		})
		.catch(err => {
			console.log('Ошибка при удалении карточки:', err)
		})
		.finally(() => {
			deleteButton.textContent = standardText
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
	{
		onPreviewPicture,
		onLikeIcon,
		onDeleteCard,
		deleteRequest,
		curUserId,
		likeRequest,
	},
) => {
	const cardElement = getTemplate()
	const likeButton = cardElement.querySelector('.card__like-button')
	const likeCount = cardElement.querySelector('.card__like-count')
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

	if (likeCount) {
		likeCount.textContent = data.likes.length
	}

	const userLiked = data.likes.some(like => like._id === curUserId)
	if (userLiked) {
		likeButton.classList.add('card__like-button_is-active')
	}

	if (onLikeIcon) {
		likeButton.addEventListener('click', () => {
			const isLiked = likeButton.classList.contains(
				'card__like-button_is-active',
			)
			onLikeIcon(likeButton, data._id, likeRequest, isLiked, likeCount)
		})
	}

	if (onDeleteCard && deleteButton.parentNode) {
		deleteButton.addEventListener('click', () =>
			onDeleteCard(cardElement, data._id, deleteRequest, deleteButton),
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
