import { createAndPublishPost } from '../service/instagramService.js';

export const postToInstagram = async (req, res) => {
  const { imageUrl, caption } = req.body;

  try {
    const result = await createAndPublishPost(imageUrl, caption);
    res.json({ success: true, postId: result });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};