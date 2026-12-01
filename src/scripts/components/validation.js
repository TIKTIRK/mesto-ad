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

