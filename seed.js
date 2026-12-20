const getDb = require('./dbconnect')

const menu = [
  { name: 'Tunisian Brika', description: 'Crispy fried pastry parcel filled with egg, tuna, parsley, capers and a touch of harissa.', price: 5.5, image: '/images/brika.jpg' },
  { name: 'Tunisian Fricasse', description: 'Golden fried bun stuffed with tuna, potato, olives, boiled egg and harissa.', price: 4.5, image: '/images/fricasse.jpg' },
  { name: 'Tunisian Malfouf', description: 'Rolled flatbread wrap with grilled merguez, crispy fries, lettuce and harissa mayo.', price: 7.5, image: '/images/malfouf.jpg' },
  { name: 'Tunisian Mtabga', description: 'Flaky folded flatbread griddled with egg, tuna, cheese, olives and harissa.', price: 6.0, image: '/images/mtabga.jpg' },
  { name: 'Tunisian Tabouna', description: 'Warm clay-oven flatbread with spiced lamb, tomato, onion, mint and harissa.', price: 8.0, image: '/images/tabouna.jpg' },
  { name: 'Tunisian Chapati', description: 'Soft griddled flatbread with grilled chicken, melted cheese, tomato, lettuce and garlic sauce.', price: 7.0, image: '/images/chapati.jpg' }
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