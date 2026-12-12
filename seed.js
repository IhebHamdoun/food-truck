const getDb = require('./dbconnect')

const menu = [
  { name: 'Carne Asada Tacos', description: 'Grilled steak, onion, cilantro and lime on warm corn tortillas.', price: 4.5, image: 'https://placehold.co/600x400?text=Carne+Asada+Tacos' },
  { name: 'Al Pastor Tacos', description: 'Marinated pork with pineapple, onion and cilantro.', price: 4.0, image: 'https://placehold.co/600x400?text=Al+Pastor+Tacos' },
  { name: 'Baja Fish Tacos', description: 'Crispy fish, cabbage slaw and chipotle crema.', price: 5.0, image: 'https://placehold.co/600x400?text=Baja+Fish+Tacos' },
  { name: 'Loaded Nachos', description: 'Tortilla chips, queso, black beans, jalapenos and pico de gallo.', price: 8.5, image: 'https://placehold.co/600x400?text=Loaded+Nachos' },
  { name: 'Horchata', description: 'Cold, creamy rice drink with cinnamon.', price: 3.0, image: 'https://placehold.co/600x400?text=Horchata' }
]

const events = [
  { name: 'Downtown Farmers Market', location: 'Main Street Plaza', date: '2026-12-19', time: '10:00' },
  { name: 'Riverfront Food Festival', location: 'Riverside Park', date: '2026-12-26', time: '12:00' },
  { name: 'Campus Lunch Rush', location: 'University Quad', date: '2027-01-08', time: '11:30' },
  { name: 'Brewery Night', location: 'Hopside Brewing Co.', date: '2027-01-15', time: '17:00' },
  { name: 'Winter Lights Walk', location: 'Lakeside Pavilion', date: '2027-01-23', time: '18:30' }
]

;(async () => {
  const db = await getDb()

  await db.collection('menu').deleteMany({})
  await db.collection('events').deleteMany({})

  await db.collection('menu').insertMany(menu)
  await db.collection('events').insertMany(events)

  console.log(`Added ${menu.length} menu items and ${events.length} events.`)
  process.exit()
})()