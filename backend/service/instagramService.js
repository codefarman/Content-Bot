import axios from 'axios';
import { INSTAGRAM_ACCOUNT_ID, ACCESS_TOKEN } from '../config/instagramConfig.js';

export const createAndPublishPost = async (imageUrl, caption) => {
    const containerRes = await axios.post(
        `https://graph.facebook.com/v19.0/${INSTAGRAM_ACCOUNT_ID}/media`,
        null,
        {
            params: {
                image_url: imageUrl,
                caption,
                access_token: ACCESS_TOKEN,
            },
        }
    );

    const containerId = containerRes.data.id;

    // publish the content

    const publishRes = await axios.post(
        `https://graph.facebook.com/v19.0/${INSTAGRAM_ACCOUNT_ID}/media_publish`,
    null,
    {
        params: {
            creation_id: containerId,
            access_token: ACCESS_TOKEN,
        },
    }
    );
    return publishRes.data.id;
};