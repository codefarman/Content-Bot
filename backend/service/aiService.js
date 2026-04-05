import axios from "axios";
import NodeCache from "node-cache";

const cache = new NodeCache({ stdTTL: 3600 }); // Cache for 1 hour
const OPENROUTER_API_URL = process.env.OPENROUTER_API_URL;

// Parser function to extract captions and hashtags
const parseResult = (rawText) => {
  const captionsMatch = rawText.match(/Captions:\s*(.*?)\n\n/s);
  const hashtagsMatch = rawText.match(/Hashtags:\s*(.*)/s);

  const captions = captionsMatch
    ? captionsMatch[1].trim().split("\n").map(c => c.replace(/^\d+\.\s*/, ''))
    : [];

  const hashtagsRaw = hashtagsMatch ? hashtagsMatch[1].trim().split("\n") : [];

  const hashtags = hashtagsRaw
    .flatMap(line => line.split(/\s+/)) // Split by space
    .filter(tag => tag.startsWith("#"))
    .slice(0, 5); // Limit to 5

  return { captions, hashtags };
};

// AI text generation
export const generateCaptionAndHashtags = async (content) => {
  const cachedResponse = cache.get(content);
  if (cachedResponse) {
    console.log("Returning cached response...");
    return cachedResponse;
  }

  const prompt = `
You are a social media content assistant. Based on the following description, generate:

- 3 creative captions
- 5 relevant hashtags

Description:
${content}

Please provide only the captions and hashtags without any extra text. For example:

Captions:
1. [caption 1]
2. [caption 2]
3. [caption 3]

Hashtags:
#1 [hashtag1]
#2 [hashtag2]
#3 [hashtag3]
#4 [hashtag4]
#5 [hashtag5]
`;

  try {
    const response = await axios.post(
      OPENROUTER_API_URL,
      {
        model: "mistralai/mistral-7b-instruct:free",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const data = response.data;

    let text;
    if (data.choices && data.choices.length > 0 && data.choices[0].message?.content) {
      text = data.choices[0].message.content;
    } else {
      console.error("Unexpected response structure:", data);
      throw new Error("AI service returned unexpected format.");
    }

    const parsed = parseResult(text);
    cache.set(content, parsed); // cache final parsed result

    return parsed;
  } catch (error) {
    console.error("AI generation error:", error.response?.data || error.message);
    throw new Error("Failed to generate AI content. Please try again later.");
  }
};
