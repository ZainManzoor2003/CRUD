const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller')

router.get('/',(req,res)=>{
    res.send('Hello');
})

router.post('/addUser',controller.addUser)
router.put('/editUser/:id',controller.editUser)
router.post('/deleteUser/:id',controller.deleteUser)

router.get('/fetchAllUsers',controller.getAllUsers)

router.get('/googleAuth',controller.googleAuth)

module.exports = router;