import { Strategy as LinkedInStrategy } from 'passport-linkedin-oauth2';
import passport from 'passport';

passport.use(new LinkedInStrategy({
    clientID: process.env.LINKEDINN_CLIENT_ID,
    clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
    callbackURL: "http://localhost:8000/auth/linkedin/callback",
    scope: ['r_liteprofile', 'r_emailaddress'],
}, function(accessToken, refreshToken, profile, done) {
    // Here you can save the user profile to your database or perform any other actions
    // For example:
    console.log('LinkedIn Profile:', profile);
    // You can create or find a user in your database and return it
    return done(null, profile); // Pass the user profile to the next middleware
}
))