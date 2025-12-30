import express from 'express';
const router = express.Router();


router.get('/', (req, res) => {
    res.render('index');
});

router.use((req, res) => {
    res.send('Error 404');
});


export default router;