import { Strategy as InstagramStrategy } from 'passport-instagram-graph';
import passport from 'passport';


passport.use(
    new InstagramStrategy(
        {
            clientID: process.env.INSTAGRAM_CLIENT_ID,
            clientSecret: process.env.INSTAGRAM_CLIENT_SECRET,
            callbackURL: process.env.INSTAGRAM_CALLBACK_URL,
        },
        function (accessToken, refreshToken, profile, done) {
           // you can save the profile information to your database here
            // For example, using a User model:
            console.log('Instagram profile:', profile);
            return done(null, profile); // Pass the profile to the next middleware
        }
    )
);

