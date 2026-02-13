const authService = require("../services/authService");

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = await authService.signupService(name, email, password);

    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const data = await authService.loginService(email, password);

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
