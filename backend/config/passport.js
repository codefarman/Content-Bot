import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../database/models/userModels.js";
import dotenv from "dotenv";
import  generateToken  from "../utils/generateToken.js"; // Import token generator

dotenv.config();

// Validate environment variables
if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || !process.env.GOOGLE_CALLBACK_URL) {
  throw new Error("Missing Google OAuth environment variables");
}

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      const { displayName, emails } = profile;
      const email = emails && emails[0] ? emails[0].value : null;

      if (!email) {
        return done(new Error("Email not available from Google profile"), null);
      }

      try {
        // Check if the user already exists in the database
        let user = await User.findOne({ email });
        if (!user) {
     let token=user.token = generateToken(user._id); // Add the token after creation
          // If not, create a new user
          user = await User.create({
            name: displayName,
            email,
            password: null, // Password is not needed for Google users
            isGoogleUser: true,
            token:user.token = generateToken(user._id),
          });
          await user.save(); // Save the updated user
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user._id); // Store the user ID in the session
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    if (!user) {
      return done(new Error("User not found"), null);
    }
    done(null, user); // Attach the user object to the request object
  } catch (error) {
    done(error, null);
  }
});