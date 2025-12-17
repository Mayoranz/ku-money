import express from 'express';


import {
  register,
} from '../controllers/auth/auth.controller.js';

import { validate } from '../middlewares/validator.middleware.js';

import { 
  registerDto, 
} from '../dto/auth.dto.js';

const router = express.Router();

// jadi pertama itum, ketika dia masuk ke route /register dan post
// maka dia akan masuk dulu ke middleware validate,
// dengan schema yang kita kirimkan adalah registerDto
// yang ada di dto/auth.dto.js
// nah disitu dia bakal di validasi dulu
// kalo lolos, baru deh masuk ke controller register
router.post('/register', validate(registerDto), register);

export default router;

