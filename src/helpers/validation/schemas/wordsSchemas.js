import Joi from 'joi';

export const wordAddSchema = Joi.object({
    term: Joi.string().required().messages({
        'any.required': 'word term must be exist.',
        'string.base': 'word term must be string',
        'string.empty': 'word term cannot be empty',
    }),
    transcription: Joi.string().required().messages({
        'any.required': 'word transcription must be exist.',
        'string.base': 'word transcription must be string',
        'string.empty': 'word term cannot be empty',
    }),
    examples: Joi.string().required().messages({
        'any.required': 'word examples must be exist.',
        'string.base': 'word examples must be string',
        'string.empty': 'word term cannot be empty',
    }),
    audio_file: Joi.string().required().messages({
        'any.required': 'word audio_file must be exist.',
        'string.base': 'word audio_file must be string',
        'string.empty': 'word term cannot be empty',
    }),
});

export const wordUpdateSchema = Joi.object({
    term: Joi.string().messages({
        'string.empty': 'word term cannot be empty',
        'string.base': 'word term must be string',
    }),
    transcription: Joi.string().messages({
        'string.empty': 'word transcription cannot be empty',
        'string.base': 'word transcription must be string',
    }),
    examples: Joi.string().messages({
        'string.empty': 'word examples cannot be empty',
        'string.base': 'word examples must be string',
    }),
    audio_file: Joi.string().messages({
        'string.empty': 'word audio_file cannot be empty',
        'string.base': 'word audio_file must be string',
    }),
})
    .min(1)
    .messages({
        'object.min': 'Body must have at least one field',
    });
