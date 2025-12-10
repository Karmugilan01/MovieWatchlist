import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
    res.json({message:'List of movies'});
});

router.post('/', (req, res) => {
    res.json({message:'Create a new movie'});
});

router.post('/', (req, res) => {
    res.json({message:'put'});
});

router.delete('/', (req, res) => {
    res.json({message:'dekete'});
});

export default router;