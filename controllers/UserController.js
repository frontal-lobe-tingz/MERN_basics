const User = require("../models/User");

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = User.create({
      name,
      email,
      password,
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({
      where: { email: email },
    });

    if (!email || !password) {
      res.status(401).json({ message: "Email and Password Required" });
    }

    if (!user) {
      res.status(404).json({ message: "user not found" });
    }

    if (user.password !== password) {
      res.status(401).json({ message: "invlid passwor" });
    }

    res.status(200).json({ message: "login succesful", user });
  } catch (error) {
    res.status(500).json({ error: message.error });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, email, password } = req.body;

    await User.update(
      {
        name,
        email,
        password,
      },
      { where: { id } },
    );

    res.status(200).json({ message: "profile updated" });
  } catch (error) {
    res.status(500).json({ message: message.error });
  }
};

exports.deleteProfile = async (req, res) => {
  try {
    const { id } = req.params;

    await User.destroy({
      where: { id },
    });
    res.json({ message: "user profile deleted" });
  } catch (error) {
    res.status(500).json({ message: message.error });
  }
};
