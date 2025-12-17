import Joi from "joi";
export const registerDto = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required().lowercase(),
  password: Joi.string().min(6).required().lowercase(),
});

export const loginDto = Joi.object({
  email: Joi.string().email().required().lowercase(),
  password: Joi.string().min(6).required().lowercase(),
});
