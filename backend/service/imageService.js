// import axios from "axios";
// import dotenv from "dotenv";
// dotenv.config();

// export const generateImageFromText = async (prompt) => {
//     try {
//         const response = await axios.post(
//             "https://api.deepai.org/api/text2img",
//             { text: prompt },
//             {
//                 headers: {
//                     "Api-Key": process.env.DEEPAI_API_KEY,
//                     "Content-Type": "application/x-www-form-urlencoded"
//                 }
//             }
//         );

//         console.log("Image generation response:", response.data);

//         const imageUrl = response?.data?.output_url || response?.data?.output;
//         if (!imageUrl) {
//             throw new Error("Image URL not found in the response");
//         }

//         return imageUrl;
//     } catch (error) {
//         console.error("Image generation error:", error.response?.data || error.message);
//         throw new Error("Image generation failed. Please try again later.");
//     }
// };


import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const generateImageFromText = async (prompt) => {
    try {
        const response = await axios.post(
            "https://stablehorde.net/api/v2/generate/async",
            {
                prompt: prompt,
                params: {
                    n: 1,
                    width: 512,
                    height: 512,
                    steps: 20,
                },
                nsfw: false,
                censor_nsfw: true,
                models: ["stable_diffusion"],
            },
            {
                headers: {
                    "apikey": process.env.IMAGE_API_URL,
                    "Client-Agent": "content-bot/1.0"
                }
            }
        );

        const { id } = response.data;

        // Poll the status until image is ready
        const pollForResult = async () => {
            const status = await axios.get(`https://stablehorde.net/api/v2/generate/status/${id}`);
            if (status.data.done) {
                return status.data.generations[0].img;
            } else {
                // console.log("Waiting for image...");
                await new Promise((r) => setTimeout(r, 3000));
                return pollForResult();
            }
        };

        return await pollForResult();

    } catch (error) {
        console.error("AI Horde Image Generation Error:", error.response?.data || error.message);
        throw new Error("Image generation failed.");
    }
};



