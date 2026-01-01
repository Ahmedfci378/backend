const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const userRepo = require('../repositories/User');

class UserService {
  // register فقط يضيف user للـ DB بدون token
  async register({ email, password, role }) {
    const existing = await userRepo.findByEmail(email);
    if (existing) throw new Error('Email already exists');

   // const hashed = await bcrypt.hash(password, 10);
    const user = await userRepo.create({ email, password, role });
    console.log("user saved successfully");
    
    return user; // ❌ لا نرجع token هنا
  }

  // login يتحقق ويولد token
  async login(email, password) {
    const user = await userRepo.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid credentials');

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    //console.log(token);
    
    return { user, token }; // ✅ token هنا فقط
  }
}

module.exports = new UserService();
