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
