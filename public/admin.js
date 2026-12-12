const menuForm = document.querySelector('#menu-form')
const eventForm = document.querySelector('#event-form')
const message = document.querySelector('#message')

const submitForm = async (form, url, successText) => {
  const data = Object.fromEntries(new FormData(form))

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })

    if (response.ok) {
      form.reset()
      message.textContent = successText
    } else {
      message.textContent = 'Something went wrong. Please try again.'
    }
  } catch (error) {
    message.textContent = 'Could not reach the server.'
  }
}

menuForm.addEventListener('submit', (event) => {
  event.preventDefault()
  submitForm(menuForm, '/api/v1/menu', 'Menu item added!')
})

eventForm.addEventListener('submit', (event) => {
  event.preventDefault()
  submitForm(eventForm, '/api/v1/events', 'Event added!')
})
