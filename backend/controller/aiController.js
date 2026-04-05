// import { generateCaptionAndHashtags } from "../service/aiService.js";

// export const generateAIContent = async (req, res) => {
//     try {
//         const { content } = req.body;
//         if (!content) {
//             return res.status(400).json({ "message": "Content is required" });
//         }

//         const result = await generateCaptionAndHashtags(content);
//         res.status(200).json({ result });
//     } catch (error) {
//         res.status(500).json({ message: "AI generation failed", error: error.message });
//     }
// };

import { generateCaptionAndHashtags } from "../service/aiService.js";

export const generateAIContent = async (req, res) => {
    const { content } = req.body;
    if (!content) {
        return res.status(400).json({ message: "Content is required" });
    }

    try {
        const result = await generateCaptionAndHashtags(content);
        res.json({ result });
    } catch (error) {
        console.error("AI generation error:", error.message);
        res.status(500).json({ message: "AI generation failed", error: error.message });
    }
}
