import { TwitterApi } from 'twitter-api-v2';
import dotenv from 'dotenv';
dotenv.config();

const {
  TWITTER_API_KEY = TWITTER_API_KEY,
  TWITTER_API_SECRET_KEY,
  TWITTER_ACCESS_TOKEN,
  TWITTER_ACCESS_TOKEN_SECRET,
} = process.env;

// Create a Twitter client using OAuth 1.0a credentials
const twitterClient = new TwitterApi({
  appKey: TWITTER_API_KEY,
  appSecret: TWITTER_API_SECRET_KEY,
  accessToken: TWITTER_ACCESS_TOKEN,
  accessSecret: TWITTER_ACCESS_TOKEN_SECRET,
});

// Exported function to post a tweet
export const postTweet = async (text) => {
  try {
    const tweet = await twitterClient.v2.tweet(text);
    return tweet;
  } catch (error) {
    console.error('Failed to post tweet:', error.response?.data || error.message);
    throw error;
  }
};