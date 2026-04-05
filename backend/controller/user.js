import User from "../database/models/userModels.js";
import generateToken from "../utils/generateToken.js";
import bcrypt from "bcryptjs";




// User Registration

export const registerUser = async (req, res) => {
    try {
      const { name, email, password } = req.body;
  
      // Check if user already exists
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ message: "User already exists" });
      }
  
      // Hash password before saving user
    //   console.log("Bcrypt Loaded:", bcrypt);
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
  
      // Create new user
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
      });
  
      if (user) {
        res.status(201).json({
          _id: user.id,
          name: user.name,
          email: user.email,
        });
      } else {
        res.status(400).json({ message: "Invalid user data" });
      }
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  };

// User Login

export async function loginUser(req, res) {
    try {
       const { email, password } = req.body;
       const user = await User.findOne({ email });
         
       if (user && (await user.matchPassword(password))) {
        const token = generateToken(user._id);
        res.cookie('jwt', token, {
          httpOnly: true,
          secure:process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        })
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id),
        });
       } else {
        res.status(401).json({ message: "Invalid email or password" });
       }
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: error.message });
    }
}

// Update User Profile

export async function updateProfile(req, res) {
    try {
        const { name, email, password} = req.body;
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = name || user.name;
            user.email = email || user.email;
            if (password) user.password = password;

            const updatedUser = await user.save();
            res.json({
                message: " Profile updated successfully", user: updatedUser 
            });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
}

// Delete user 

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// get current user profile

export const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};


// list all users (admin only)

export const listUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};