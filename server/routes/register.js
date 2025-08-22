import express from 'express'
const router = express.Router();
import handleNewUser from '../controller/registerController.js'

router.post('/',handleNewUser);

export default  router;