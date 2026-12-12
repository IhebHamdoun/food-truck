const eventElement = document.querySelector('#event')

const eventId = location.pathname.split('/').pop()

const addDetail = (list, label, value) => {
  const dt = document.createElement('dt')
  dt.textContent = label

  const dd = document.createElement('dd')
  dd.textContent = value

  list.append(dt, dd)
}

const renderEvent = (event) => {
  eventElement.innerHTML = ''

  const title = document.createElement('h2')
  title.className = 'event-title'
  title.textContent = event.name

  const details = document.createElement('dl')
  details.className = 'details'
  addDetail(details, 'Date', formatDate(event.date))
  addDetail(details, 'Time', formatTime(event.time))
  addDetail(details, 'Location', event.location)

  eventElement.append(title, details)
}

const loadEvent = async () => {
  try {
    const response = await fetch('/api/v1/events/' + eventId)

    if (!response.ok) {
      eventElement.textContent = 'Sorry, we could not find that event.'
      return
    }

    renderEvent(await response.json())
  } catch (error) {
    console.log('Could not load the event:', error)
  }
}

loadEvent()
