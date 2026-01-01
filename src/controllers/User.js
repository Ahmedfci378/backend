const userService = require('../services/User');

exports.register = async (req, res) => {
  try {
    const user = await userService.register(req.body); // ✅ register بدون token
    
    console.log("user created");
    res.status(201).json({
       success: true,
      user
    }); // فقط بيانات المستخدم
    
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const result = await userService.login(
      req.body.email,
      req.body.password
    );

    console.log('LOGIN RESULT:', result); // 🔴 مهم

    return res.status(200).json({
      user: {
        id: result.user._id,
        email: result.user.email,
        role: result.user.role,
      },
      token: result.token,
    });

  } catch (err) {
    console.error('LOGIN ERROR:', err.message);
    return res.status(400).json({ error: err.message });
  }
};

