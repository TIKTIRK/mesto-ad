const config = {
	baseUrl: 'https://mesto.ffapi.ru/v1/apf-cohort-203',
	headers: {
		authorization: 'b96588d8-660c-42ae-8d4f-1717e87a7af5',
		'Content-Type': 'application/json',
	},
}

const getResponseData = res => {
	return res.ok ? res.json() : Promise.reject(`Ошибка: ${res.status}`)
}

export const getUserInfo = () => {
	return fetch(`${config.baseUrl}/users/me`, {
		headers: config.headers,
	}).then(getResponseData)
}

export const getCardList = () => {
	return fetch(`${config.baseUrl}/cards`, {
		headers: config.headers,
	}).then(getResponseData)
}

export const setUserInfo = ({ name, about }) => {
	return fetch(`${config.baseUrl}/users/me`, {
		method: 'PATCH',
		headers: config.headers,
		body: JSON.stringify({
			name,
			about,
		}),
	}).then(getResponseData)
}

export const updateAvatar = avatar => {
	return fetch(`${config.baseUrl}/users/me/avatar`, {
		method: 'PATCH',
		headers: config.headers,
		body: JSON.stringify({
			avatar: avatar,
		}),
	}).then(getResponseData)
}

export const addCard = (name, link) => {
	return fetch(`${config.baseUrl}/cards`, {
		method: 'POST',
		headers: config.headers,
		body: JSON.stringify({
			name: name,
			link: link,
		}),
	}).then(getResponseData)
}

export const deleteCardRequest = cardId => {
	return fetch(`${config.baseUrl}/cards/${cardId}`, {
		method: 'DELETE',
		headers: config.headers,
	}).then(getResponseData)
}

export const changeLikeStatus = (cardId, isLiked) => {
	return fetch(`${config.baseUrl}/cards/likes/${cardId}`, {
		method: isLiked ? 'DELETE' : 'PUT',
		headers: config.headers,
	}).then(getResponseData)
}
