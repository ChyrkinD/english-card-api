import db from '../models/index.js';

const { Topic } = db;

export const getTopics = () => Topic.findAll();
export const getTopicById = id => Topic.findByPk(id);
export const addTopic = async data => {
  const newTopic = await Topic.create(data);
  return {
    id: newTopic.id,
    title: newTopic.title,
  };
};
