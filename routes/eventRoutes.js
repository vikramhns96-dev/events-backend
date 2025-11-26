const e = require('express');
const express = require('express');
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '../data/events.json');

const router = express.Router();

function readEventsFromFile() {
    try{
        const data = fs.readFileSync(FILE, 'utf-8');
        return JSON.parse(data);
    }
    catch(err){
        return [];
    }
}

function writeEventsToFile(events) {
    fs.writeFileSync(FILE, JSON.stringify(events, null, 2));
}

router.post('/events', (req, res)  =>{
    const{ title, description, date } = req.body;

    if(!title || !description || !date){
        return  res.status(400).json({ message: 'Title, description, and date are required' });
    }

    const events = readEventsFromFile();
    const newEvent = {
        id: Date.now().toString(),
        title,
        description,
        date
    };
    events.push(newEvent);
    writeEventsToFile(events);
    res.status(201).json(newEvent);
});


router.get('/events', (req, res) => {
    const events = readEventsFromFile();
    res.json(events);
});


router.get('/events/:id', (req, res) => {
    const events = readEventsFromFile();
    const event = events.find(e => e.id === req.params.id);
    if (event) {
        res.json(event);
    } else {
        res.status(404).json({ message: 'Event not found' });
    }
});


router.put('/events/:id', (req,res)=>{
    const { title, description, date } = req.body;

    if(!title || !description || !date){
        return res.status(400).json({ message: 'Title, description, and date are required' });
    }
    const events = readEventsFromFile();
    const eventIndex = events.findIndex(e => e.id === req.params.id);
    if(eventIndex !== -1){
        events[eventIndex] = { id: req.params.id, title, description, date };
        writeEventsToFile(events);
        res.json(events[eventIndex]);
    } else {
        res.status(404).json({ message: 'Event not found' });
    }
})

router.delete('/events/:id', (req, res)=>{
    const events = readEventsFromFile();
    const eventIndex = events.findIndex(e => e.id === req.params.id);
    if(eventIndex !== -1){
        const deletedEvent = events.splice(eventIndex, 1);
        writeEventsToFile(events);
        res.json(deletedEvent[0]);
    }else{
        res.status(404).json({message:"Events not found"});

    }

    
});

const eventRoutes = router;
module.exports = eventRoutes;