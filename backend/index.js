const express = require('express')
const dotenv =  require('dotenv')
const cors = require('cors')
const connectdb = require('./db/db.js')
const authRoutes = require('./routes/auth.js')
const eventRoutes = require('./routes/events.js')
const bookinRoutes = require('./routes/booking.js')


dotenv.config();
const app = express();


connectdb();
const port = process.env.PORT;

// moiddleware
app.use(express.json());
app.use(cors());



// routes
app.use('/api/auth', authRoutes);   
app.use('/api/events', eventRoutes)
app.use('/api/bookings', bookinRoutes)

app.listen(port,  ()=>{
  console.log("App is running")
})