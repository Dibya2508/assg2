const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = process.env.PORT || 5002;
const JWT_SECRET = 'your-secret-key-change-in-production'; // TODO: Move to environment variable

// Middleware setup
app.use(cors());
app.use(express.json());

// Simple in-memory storage for demo purposes
// In production, this would be replaced with a proper database
let users = [];
let contacts = [];
let userIdCounter = 1;
let contactIdCounter = 1;

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').notEmpty().trim()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password, name } = req.body;

  // Check if user already exists
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const newUser = {
    id: userIdCounter++,
    email,
    password: hashedPassword,
    name
  };

  users.push(newUser);

  // Generate JWT token
  const token = jwt.sign(
    { userId: newUser.id, email: newUser.email },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.status(201).json({
    message: 'User registered successfully',
    token,
    user: { id: newUser.id, email: newUser.email, name: newUser.name }
  });
});

app.post('/api/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  // Find user
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  // Check password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, email: user.email, name: user.name }
  });
});

// Contacts Routes
app.get('/api/contacts', authenticateToken, (req, res) => {
  const userContacts = contacts.filter(contact => contact.userId === req.user.userId);
  res.json(userContacts);
});

app.post('/api/contacts', [
  authenticateToken,
  body('name').notEmpty().trim(),
  body('email').isEmail().normalizeEmail(),
  body('phone').optional().trim()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, phone } = req.body;

  const newContact = {
    id: contactIdCounter++,
    userId: req.user.userId,
    name,
    email,
    phone: phone || '',
    createdAt: new Date().toISOString()
  };

  contacts.push(newContact);
  res.status(201).json({ message: 'Contact added successfully', contact: newContact });
});

app.put('/api/contacts/:id', [
  authenticateToken,
  body('name').notEmpty().trim(),
  body('email').isEmail().normalizeEmail(),
  body('phone').optional().trim()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const contactId = parseInt(req.params.id);
  const { name, email, phone } = req.body;

  const contactIndex = contacts.findIndex(
    contact => contact.id === contactId && contact.userId === req.user.userId
  );

  if (contactIndex === -1) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  contacts[contactIndex] = {
    ...contacts[contactIndex],
    name,
    email,
    phone: phone || ''
  };

  res.json({ message: 'Contact updated successfully', contact: contacts[contactIndex] });
});

app.delete('/api/contacts/:id', authenticateToken, (req, res) => {
  const contactId = parseInt(req.params.id);

  const contactIndex = contacts.findIndex(
    contact => contact.id === contactId && contact.userId === req.user.userId
  );

  if (contactIndex === -1) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  contacts.splice(contactIndex, 1);
  res.json({ message: 'Contact deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
