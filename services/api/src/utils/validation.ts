import Joi from 'joi';

export const generateItinerarySchema = Joi.object({
  destination: Joi.string().required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required(),
  budget: Joi.number().required(),
  interests: Joi.array().items(Joi.string()).required(),
  language: Joi.string().optional(),
  travelers: Joi.number().integer().min(1).required(),
  userId: Joi.string().optional(),
});

export const bookItinerarySchema = Joi.object({
  itineraryId: Joi.string().required(),
  userDetails: Joi.object().required(),
  paymentToken: Joi.string().required(),
});
