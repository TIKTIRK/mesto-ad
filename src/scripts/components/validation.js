const showInputError = (options, form, input, errorText) => {
	const error = form.querySelector(`#${input.id}-error`)
	input.classList.add(options.inputErrorClass)
	error.classList.add(options.errorClass)
	error.textContent = errorText
}

const hideInputError = (options, form, input) => {
	const error = form.querySelector(`#${input.id}-error`)
	input.classList.remove(options.inputErrorClass)
	error.classList.remove(options.errorClass)
	error.textContent = ''
}

const checkInputValidity = (options, form, input) => {
	if (input.validity.patternMismatch) {
		input.setCustomValidity(input.dataset.errorMessage)
	} else {
		input.setCustomValidity('')
	}

	if (!input.validity.valid) {
		showInputError(options, form, input, input.validationMessage)
	} else {
		hideInputError(options, form, input)
	}
}

const hasInvalidInput = formInputs => {
	return formInputs.some(input => {
		return !input.validity.valid
	})
}

const disableSubmitButton = (options, button) => {
	button.disabled = true
	button.classList.add(options.inactiveButtonClass)
}

const enableSubmitButton = (options, button) => {
	button.disabled = false
	button.classList.remove(options.inactiveButtonClass)
}

const toggleButtonState = (options, formInputs, button) => {
	if (hasInvalidInput(formInputs)) {
		disableSubmitButton(options, button)
	} else {
		enableSubmitButton(options, button)
	}
}

const setEventListeners = (options, form) => {
	const button = form.querySelector(options.submitButtonSelector)
	const formInputs = Array.from(form.querySelectorAll(options.inputSelector))

	toggleButtonState(options, formInputs, button)

	formInputs.forEach(input => {
		input.addEventListener('input', () => {
			checkInputValidity(options, form, input)
			const curFormInputs = Array.from(
				form.querySelectorAll(options.inputSelector),
			)
			toggleButtonState(options, curFormInputs, button)
		})
	})
}

const clearValidation = (options, form) => {
	const button = form.querySelector(options.submitButtonSelector)
	const formInputs = Array.from(form.querySelectorAll(options.inputSelector))

	formInputs.forEach(input => {
		hideInputError(options, form, input)
	})

	disableSubmitButton(options, button)
}

const enableValidation = options => {
	const formInputs = Array.from(document.querySelectorAll(options.formSelector))

	formInputs.forEach(form => {
		setEventListeners(options, form)
	})
}

export { enableValidation, clearValidation }
