import { generateImageFromText } from "../service/imageService.js";

export const generateImage = async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ message: "Prompt is required" });
    }

    try {
        const imageBase64 = await generateImageFromText(prompt);
        res.json({ image: imageBase64 });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// import { generateImageFromText } from "../service/imageService.js";

// export const generateImage = async (req, res) => {
//   const { prompt } = req.body;

//   if (!prompt) {
//     return res.status(400).json({ message: "Prompt is required" });
//   }

//   try {
//     const result = await generateImageFromText(prompt);

//     // This assumes result is a string (either a URL or a base64)
//     let image = result;

//     // Check if it's a URL or base64 data
//     const isUrl = image.startsWith('http') || image.startsWith('https://');

//     res.json({
//       image: isUrl ? image : `data:image/png;base64,${image}`,
//     });

//   } catch (error) {
//     console.error("Image generation error:", error.message);
//     res.status(500).json({ message: "Failed to generate image", error: error.message });
//   }
// };


