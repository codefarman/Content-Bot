// import Post from "../database/models/postModel.js";
// import { recommendPosts } from "../service/recommendationService.js";


// // create post
// export const createPost = async (req, res) => {
//     const { title, content, tags } = req.body;
    
//     try {
//         const post = new  Post({
//             user: req.user._id,
//             title,
//             content,
//             tags,
//         });
//         await post.save();
//         res.status(201).json(post);
//     } catch (error) {
//         res.status(500).json({ messge: "Error creating post", error });
//     }
// };

// // get all user posts
// export const getUserPosts = async (req, res) => {
//     try {
//         const posts = await Post.find({ user: req.user._id });
//         res.json(posts);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };


// // edit post

// export const updatePost = async (req, res) => {
//     const { id } = req.params;
//     try {
//         const post = await Post.findById(id);
//         if (!post) return res.status(404).json({ message: "Post not found" });

//         if (post.user.toString() !== req.user._id.toString()) {
//             return res.status(401).json({ message: "Not authorized" });
//         }

//         post.title = req.body.title || post.title;
//         post.content = req.body.content || post.content;
//         post.tags = req.body.tags || post.tags;

//         const updated = await post.save();
//         res.json(updated);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };


// // delete post


// export const deletePost = async (req, res) => {
//     const { id } = req.params;
//     try {
//         const post = await Post.findById(id);
//         if (!post) return res.status(404).json({ message: "Post not found" });

//         if (post.user.toString() !== req.user._id.toString()) {
//             return res.status(401).json({ message: "Not authorized" });
//         }

//         await post.deleteOne();
//         res.json({ message: "Post deleted" });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // get recommended posts
// export const getRecommendedPosts = async (req, res) => {
//     try {
//         const recommendations = await recommendPosts(req.user._id);
//         res.json(recommendations);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };



import Post from "../database/models/postModel.js";

export const createPost = async (req, res) => {
  const { imageUrl, captions, hashtags } = req.body;

  try {
    const newPost = await Post.create({
      user: req.user._id,
      imageUrl,
      captions,
      hashtags,
    });

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: "Failed to create post", error: err.message });
  }
};



export const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch posts", error: err.message });
  }
};

export const deletePost = async (req, res) => {
    const { id } = req.params;
    try {
        const post = await Post.findById(id);
        if (!post) return res.status(404).json({ message: "Post not found" });

        if (post.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized" });
        }

        await post.deleteOne();
        res.json({ message: "Post deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};