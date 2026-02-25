import Joi from 'joi';

export const cardAddSchema = Joi.object({
    card_number: Joi.number().required().min(1).messages({
        'any.required': 'card card_number must be exist.',
        'number.base': 'card card_number must be numebr',
        'number.greater': 'card card_number must be greater than 0',
    }),
    term: Joi.string().required().messages({
        'any.required': 'word term must be exist.',
        'string.base': 'word term must be string',
        'string.empty': 'word term cannot be empty',
    }),
    transcription: Joi.string().required().messages({
        'any.required': 'word transcription must be exist.',
        'string.base': 'word transcription must be string',
        'string.empty': 'word transcription cannot be empty',
    }),
    examples: Joi.string().required().messages({
        'any.required': 'word examples must be exist.',
        'string.base': 'word examples must be string',
        'string.empty': 'word examples cannot be empty',
    }),
    audio_file: Joi.string().required().messages({
        'any.required': 'word audio_file must be exist.',
        'string.base': 'word audio_file must be string',
        'string.empty': 'word audio_file cannot be empty',
    }),
    translation: Joi.string().required().messages({
        'any.required': 'translation translation must be exist.',
        'string.base': 'translation translation must be string',
        'string.empty': 'translation translation cannot be empty',
    }),
    examples_translation: Joi.string().required().messages({
        'any.required': 'translation examples_translation must be exist.',
        'string.base': 'translation examples_translation must be string',
        'string.empty': 'translation examples_translation cannot be empty',
    }),
    topic: Joi.number().required().min(1).messages({
        'any.required': 'topic title must be exist.',
        'number.base': 'topic title must be numebr',
        'number.greater': 'topic title must be greater than 0',
    }),
});

export const cardUpdateSchema = Joi.object({
    card_number: Joi.string().messages({
        'string.base': 'card card_number must be string',
    }),
    term: Joi.string().messages({
        'string.base': 'word term must be string',
    }),
    transcription: Joi.string().messages({
        'string.base': 'word transcription must be string',
    }),
    examples: Joi.string().messages({
        'string.base': 'word examples must be string',
    }),
    audio_file: Joi.string().messages({
        'string.base': 'word audio_file must be string',
    }),
    translation: Joi.string().messages({
        'string.base': 'translation translation must be string',
    }),
    examples_translation: Joi.string().messages({
        'string.base': 'translation examples_translation must be string',
    }),
    title: Joi.number().min(1).messages({
        'number.base': 'topic title must be numebr',
        'number.greater': 'topic title must be greater than 0',
    }),
})
    .min(1)
    .messages({
        'object.min': 'Body must have at least one field',
    });
