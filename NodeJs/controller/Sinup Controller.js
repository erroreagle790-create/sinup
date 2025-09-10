const Signup = require("./../model/SinupModel");

const handleSignup = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phoneNumber } = req.body;
 console.log(req.body);
 

    // Basic validation
    if (!firstName || !lastName || !email || !password || !phoneNumber) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await Signup.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: "Email is already registered" });
    }

    // Create new user
    const newUser = new Signup({
      firstName,
      lastName,
      email,
      password,    // Ideally hash the password before saving
      phoneNumber,
    });

    // Save user to DB
    await newUser.save();
    return res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ error: "Server error" });
  }
};

const handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find user by email
    const user = await Signup.findOne({ email });

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }else if (user.password == password) {
    // Successful login
  return res.status(200).json({ message: "Login successful", userId: user._id });
    }else{
    return res.status(401).json({ error: "Invalid password" }); 
    }

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Server error" });
  }
};
module.exports = {handleSignup,handleLogin};
