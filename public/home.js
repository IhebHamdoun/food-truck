const menuElement = document.querySelector('#menu')
const eventsElement = document.querySelector('#events')

const renderMenu = (menu) => {
  menu.forEach(item => {
    const card = document.createElement('div')
    card.className = 'card'

    const img = document.createElement('img')
    img.src = item.image
    img.alt = item.name

    const name = document.createElement('h3')
    name.textContent = item.name

    const description = document.createElement('p')
    description.textContent = item.description

    const price = document.createElement('p')
    price.className = 'price'
    price.textContent = formatPrice(item.price)

    card.append(img, name, description, price)
    menuElement.append(card)
  })
}

const renderEvents = (events) => {
  events.forEach(event => {
    const li = document.createElement('li')

    const link = document.createElement('a')
    link.className = 'event-link'
    link.href = '/event/' + event._id

    const name = document.createElement('span')
    name.className = 'event-name'
    name.textContent = event.name

    const date = document.createElement('span')
    date.className = 'event-date'
    date.textContent = formatDate(event.date)

    link.append(name, date)
    li.append(link)
    eventsElement.append(li)
  })
}

const loadHome = async () => {
  try {
    const menuResponse = await fetch('/api/v1/menu')
    renderMenu(await menuResponse.json())

    const eventsResponse = await fetch('/api/v1/events')
    renderEvents(await eventsResponse.json())
  } catch (error) {
    console.log('Could not load the page data:', error)
  }
}

loadHome()
