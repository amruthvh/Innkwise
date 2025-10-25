const { registerUser } = require('../model/register.model');

module.exports = function(app) {
  app.post('/userRegistration', async (req, res) => {
    try {
      const { name, email, mobile_no, platform, creator_type } = req.body;
      if (!name || !email || !mobile_no, !platform, !creator_type) {
        return res.status(400).json({ error: 'name, email, mobile_no, platform, creator_type  are required' });
      }

      const user = await registerUser({ name, email, mobile_no, platform, creator_type });
      return res.status(200).json({ success: true, message: "User Register successfully" });
    } catch (err) {
      console.error('Registration error:', err.message);
      return res.status(500).json({ success: false, error: err.message });
    }
  });
};
