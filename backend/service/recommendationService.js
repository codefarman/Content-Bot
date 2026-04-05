import post from "../database/models/postModel.js";

// basic content-based filterinng using tags

export const recommendPosts = async (userId) => {
    try {
        const userPosts = await post.find({ user: userId });


        // extractinng tags from user posts

        const userTags = new Set();
        userPosts.forEach(post => {
            post.tags.forEach(tag => userTags.add(tag));
        });

        // find posts with similar tags (excludiing user's own posts  )

        const recommendations = await post.find({
            user: { $ne: userId },
            tags: {$in: [...userTags]}
        }).limit(10); // limit to 10 recommendations

        return recommendations;
    } catch (error) {
        throw new Error("Failed to fetch recommendations: " + error.message);
    }
};