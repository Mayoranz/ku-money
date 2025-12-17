export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Cek apakah email sudah terdaftar
    const existingUser = await userDatasource.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password dengan bcrypt (salt: 10)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan user ke database
    const user = await userDatasource.createUser({
      email,
      name,
      status: 'free',
      password: hashedPassword,
    });

    res.status(201).json({ 
      message: 'User registered',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        status: user.status,
        verified: user.verified,
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};