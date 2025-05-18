import React, { useEffect, useState, useRef, createContext, useContext } from "react";
import axios from "axios";

const ToastContext = createContext();

const ToastProvider = ({ children }) => {
  const [message, setMessage] = useState(null);
  const timeoutRef = useRef(null);

  const showToast = (msg) => {
    setMessage(msg);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setMessage(null), 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          role="alert"
          aria-live="assertive"
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-90 text-black px-6 py-3 rounded-md shadow-lg z-50 transition-opacity duration-300"
        >
          <div className="flex items-center space-x-3">
            <i className="fas fa-check-circle text-green-600 text-lg"></i>
            <p className="text-sm font-semibold">{message}</p>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

const EditableField = ({ label, value, onChange, type = "text", id, name, ariaLabel }) => (
  <div className="mb-3">
    <label htmlFor={id} className="block text-sm font-semibold mb-1">
      {label}
    </label>
    <input
      id={id}
      name={name}
      type={type}
      aria-label={ariaLabel || label}
      value={value}
      onChange={onChange}
      className="w-full rounded-md bg-gray-900 border border-gray-700 focus:border-white focus:ring-1 focus:ring-white text-white px-3 py-2 transition-all duration-300 outline-none"
    />
  </div>
);

const PostCard = ({ post, onDelete }) => {
  const { showToast } = useContext(ToastContext);

  const copyToClipboard = () => {
    const textToCopy = `${post.captions || ""}\n${(post.hashtags || []).join(" ")}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      showToast("Copied caption and hashtags!");
    });
  };

  const handleDelete = () => {
    if (window.confirm("are you sure you want to delete this post? ")) {
      onDelete(post._id);
    }
  }

  return (
    <article
      tabIndex="0"
      aria-label={`Post with caption: ${post.captions || "No caption"}`}
      className="bg-[#111] rounded-lg p-4 flex flex-col shadow-md border border-gray-700 hover:shadow-[0_0_10px_#fff] transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-white"
    >
      {post.imageUrl ? (
        <img
          src={post.imageUrl}
          alt={`Post image: ${post.captions || "No caption"}`}
          className="w-full h-48 object-cover rounded-md mb-3 flex-shrink-0"
        />
      ) : (
        <div className="w-full h-48 bg-gray-800 text-white flex items-center justify-center mb-3 rounded-md">
          No Image
        </div>
      )}
      <p className="font-serif text-white mb-2 break-words">{post.captions || "No caption"}</p>
      <ul aria-label="Hashtags" className="flex flex-wrap gap-2 mb-4">
        {(post.hashtags || []).map((tag, i) => (
          <li key={i} className="text-sm text-gray-300 font-mono bg-gray-700 rounded px-2 py-0.5 select-text">
            #{tag}
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-label="Copy caption and hashtags to clipboard"
        onClick={copyToClipboard}
        className="rounded-md border w-25 border-white px-6 py-2 text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
      >
        Copy
      </button>
      <button 
      aria-label="Delete post"
      className="rounded-md mt-2 w-25  border border-white px-6 py-2 text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
      onClick={handleDelete}
      type="button"
      >
        Delete
      </button>
    </article>
  );
};

const Profile = ({ user, setUser }) => {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ username: "", email: "" });
  const [posts, setPosts] = useState([]);
  const { showToast } = useContext(ToastContext);

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  useEffect(() => {
    // Fetch posts from backend
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) throw new Error("Not authenticated");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const { data } = await axios.get("http://localhost:8000/api/posts", config);
        setPosts(data);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setPosts([]);
      }
    };

    fetchPosts();
  }, []);

  const toggleEdit = async () => {
    if (editMode) {
      // Save changes to backend
      try {
        const token = localStorage.getItem("authToken");
        if (!token) throw new Error("Not authenticated");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        };

        const body = {
          name: formData.username.trim(),
          email: formData.email.trim(),
        };

        const { data } = await axios.put("http://localhost:8000/api/users/update", body, config);

        // Update local user state with backend response
        setUser((prev) => ({
          ...prev,
          username: data.user.name,
          email: data.user.email,
        }));

        showToast("Profile updated successfully");
        setEditMode(false);
      } catch (error) {
        console.error("Update profile error:", error);
        showToast(error.response?.data?.message || "Failed to update profile");
      }
    } else {
      setEditMode(true);
    }
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Dlete post handler
  const handleDeletePost = async (postId) => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('Not authenticated');

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      //Delete req. to backend to delete the post by ID
      await axios.delete(`http://localhost:8000/api/posts/${postId}`, config);

      //Remove deleted post from local state
      setPosts((prevPosts) => prevPosts.filter((post) => post._id !== postId));

      showToast("Post deleted successfully");
    } catch (error) {
      console.error('Delete post error:', error);
      showToast(error.response?.data?.message || "Failed to delete post");
    }
  };

  if (!user) {
    return (
      <section className="flex justify-center items-center min-h-[200px] text-white">
        <p>Loading profile...</p>
      </section>
    );
  }

  return (
    <div className=" bg-black flex flex-col gap-6 mt-30 max-w-7xl mx-auto px-4">
      {/* Profile Section */}
      <section
        aria-label="User Profile"
        className="flex flex-col md:flex-row max-w-full items-center md:items-start bg-gray-900 bg-opacity-40 rounded-lg p-6 shadow-lg"
      >
        <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-8">
          <img
            src="https://placehold.co/128x128/png?text=User+Avatar&font=roboto"
            alt="User Avatar"
            className="rounded-full w-32 h-32 object-cover shadow-md border-2 border-white"
            width={128}
            height={128}
          />
        </div>
        <div className="flex-grow w-full max-w-lg mt-5">
          {!editMode ? (
            <div>
              <h1 tabIndex="0" aria-live="polite" className="text-3xl font-semibold mb-2 font-serif">
                {user.username || user.name}
              </h1>
              <p className="mb-4 break-all">
                <span className="font-semibold">Email:</span> {user.email || "Not specified"}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                toggleEdit();
              }}
            >
              <EditableField id="username" name="username" label="Username" value={formData.username} onChange={onChange} />
              <EditableField id="email" name="email" label="Email" value={formData.email} onChange={onChange} type="email" />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-md border border-white px-6 py-2 text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
                >
                  Save
                </button>
              </div>
            </form>
          )}
          <button
            onClick={toggleEdit}
            aria-pressed={editMode}
            aria-label={editMode ? "Cancel editing profile" : "Edit profile"}
            className="rounded-md border border-white px-6 py-2 text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
            type="button"
          >
            {editMode ? "Cancel" : "Edit Profile"}
          </button>
        </div>
      </section>

      {/* Generated Posts Section */}
      <section aria-label="Generated Posts" className="mb-10 max-w-7xl mx-auto px-4 w-full">
        <h2
          tabIndex="0"
          className="sticky top-0 bg-black text-white text-2xl font-serif font-semibold mb-6 py-2 border-b border-gray-700 z-10"
        >
          Generated Posts
        </h2>
        {posts.length === 0 ? (
          <p className="text-center text-gray-400 font-serif text-lg">No generated content yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post._id || post.id || post.captions} post={post} onDelete={handleDeletePost} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const MyProfile = () => {
  const [user, setUser] = useState(null);

  // Fetch user profile from backend on mount
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("authToken");
        if (!token) throw new Error("Not authenticated");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const { data } = await axios.get("http://localhost:8000/api/users/profile", config);

        setUser({
          username: data.name,
          email: data.email,
        });
      } catch (error) {
        console.error("Fetch user profile error:", error);
        setUser(null);
      }
    };

    fetchUserProfile();
  }, []);

  return (
    <ToastProvider>
      <Profile user={user} setUser={setUser} />
    </ToastProvider>
  );
};

export default MyProfile;