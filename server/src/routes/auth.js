const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { v4: uuidv4 } = require('uuid')
const { db } = require('../services/firebaseService')

const router = express.Router()

router.post('/register', async (req, res, next) => {
  try {
    const { email, password, fullName } = req.body

    if (!email || !password || !fullName) {
      return res.status(422).json({ success: false, error: 'Validation failed: all fields are required' })
    }

    if (password.length < 8) {
      return res.status(422).json({ success: false, error: 'Validation failed: password must be at least 8 characters' })
    }

    const existingUser = await db.collection('users').where('email', '==', email).get()
    if (!existingUser.empty) {
      return res.status(400).json({ success: false, error: 'Email already registered' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const userId = uuidv4()

    await db.collection('users').doc(userId).set({
      id: userId,
      email,
      passwordHash,
      fullName,
      createdAt: new Date().toISOString(),
    })

    const token = jwt.sign(
      { userId, email, fullName },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      success: true,
      data: {
        token,
        user: { id: userId, email, fullName },
      },
    })
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body

    const userSnapshot = await db.collection('users').where('email', '==', email).get()
    if (userSnapshot.empty) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' })
    }

    const userDoc = userSnapshot.docs[0]
    const user = userDoc.data()

    const passwordMatch = await bcrypt.compare(password, user.passwordHash)
    if (!passwordMatch) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' })
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, fullName: user.fullName },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      success: true,
      data: {
        token,
        user: { id: user.id, email: user.email, fullName: user.fullName },
      },
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
