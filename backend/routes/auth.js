import express from 'express';
import passport from "passport";
import jwt from 'jsonwebtoken';

const router = express.Router();

//start google oauth
router.get("/google",
    passport.authenticate("google", { scope: ["profile", "email"]})
);


//callback after google auth
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/login" }),
  (req, res) => {
    const user = req.user;
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    
     const htmlWithScript = `
      <script>
        window.opener.postMessage(
          {
            token: "${token}",
            user: ${JSON.stringify(req.user)}
          },
          "http://localhost:5173"
        );
        window.close();
      </script>
    `;
    res.send(htmlWithScript);
  }
);

export default router;