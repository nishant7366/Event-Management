const Event = require('../models/Event.js')
// const eventSchema = require('../models/Event.js')

const getAllEvents = async (req, res) => {
    try {
        const filters = {};
        if (req.query.category) {
            filters.category = req.query.category;
        }
        if (req.query.ticketPrice) {
            filters.ticketPrice = req.query.ticketPrice;
        }
        const events = await Event.find();
        res.json(events)
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
}

// getEventById

const getEventById = async(req, res)=>{
    try{
        const events = await Event.findById(req.params.id);
        if(!events){
            return res.status(404).json({error: "Events not found"})
        }
        res.json(events)
    }catch (err) {
        res.status(500).json({ err: err.message });
}
}

// craeteEvent

const createEvent = async(req, res)=>{
     const { title, description, date, location, category, totalSeats, ticketPrice, image } = req.body;
     try{
     const event = await Event.create({
        title, description, date, location, category, totalSeats, ticketPrice, image
     })
     res.status(201).json(event);
    }
    catch (err) {
        res.status(500).json({ err: err.message });
}
}

// upadteEvent
const updateEvent = async(req, res)=>{
     const { title, description, date, location, category, totalSeats, ticketPrice, image } = req.body;
     try{
        const event = await Event.findByIdAndUpdate(req.params.id,{
            title, description, date, location, category, totalSeats, ticketPrice, image
        }, {new:true})
        if(!event){
            res.status(404).json({error: "Event Not found"})
        }
        res.json(event)
     }     catch (err) {
        res.status(500).json({ err: err.message });
}
    
}

// deleteEvent

 const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


module.exports = {getAllEvents,getEventById, createEvent, updateEvent, deleteEvent}