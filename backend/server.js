const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sendEmail = require('./utils/sendEmail');
  

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// CORS setup
app.use(cors({
  origin: process.env.CLIENT_URL,
  methods: ['POST'],
  credentials: true
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const Router = express.Router();

// Contact form route
Router.post("/send/mail", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Please provide all the fields" });
  }

  try {
    await sendEmail({
      email: process.env.SMTP_MAIL,  // Aapke Gmail address
      subject: 'GYM WEBSITE CONTACT',
      message,
      userEmail: email
    });

    return res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

app.use(Router);

// Test route
app.get('/', (req, res) => res.send('Hello World!'));

// Start server
app.listen(port, () => console.log(`Server running on port ${port}`));
