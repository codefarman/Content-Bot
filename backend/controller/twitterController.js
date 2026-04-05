import { postTweet } from '../service/twitterService.js';

export const shareToTwitter = async (req, res) => {
  try {
    const { text, accessToken } = req.body; 
    console.log('Tweet text:', text);

    if (!accessToken) {
      return res.status(400).json({ success: false, error: 'Access token is required' });
    }

    const result = await postTweet(accessToken, text);

    console.log('Tweet sent:', result);
    res.status(200).json({ success: true, tweet: result });
  } catch (error) {
    console.error('Error posting tweet:', error?.response?.data || error.message);
    res.status(500).json({
      success: false,
      error: error?.response?.data || error.message,
    });
  }
};