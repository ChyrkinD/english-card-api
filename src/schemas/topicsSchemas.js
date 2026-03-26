import Joi from 'joi';

export const topicAddSchema = Joi.object({
    title: Joi.string().required().messages({
        'any.required': 'topic title must be exist.',
        'string.base': 'topic title must be string',
        'string.empty': 'topic title cannot be empty',
    }),
});
