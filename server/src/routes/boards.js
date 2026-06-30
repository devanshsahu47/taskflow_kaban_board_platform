const express = require('express')
const { v4: uuidv4 } = require('uuid')
const { db } = require('../services/firebaseService')
const auth = require('../middleware/auth')

const router = express.Router()

router.get('/', auth, async (req, res, next) => {
  try {
    const boardsSnapshot = await db
      .collection('boards')
      .where('ownerId', '==', req.user.userId)
      .orderBy('createdAt', 'desc')
      .get()

    const boards = boardsSnapshot.docs.map((doc) => doc.data())
    res.json({ success: true, data: boards })
  } catch (error) {
    next(error)
  }
})

router.post('/', auth, async (req, res, next) => {
  try {
    const { name, color } = req.body

    if (!name || name.length > 50) {
      return res.status(422).json({ success: false, error: 'Validation failed: name is required and must be less than 50 characters' })
    }

    const boardId = uuidv4()
    const board = {
      id: boardId,
      ownerId: req.user.userId,
      name,
      color: color || 'blue',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    await db.collection('boards').doc(boardId).set(board)
    res.json({ success: true, data: board })
  } catch (error) {
    next(error)
  }
})

router.get('/:boardId', auth, async (req, res, next) => {
  try {
    const boardDoc = await db.collection('boards').doc(req.params.boardId).get()

    if (!boardDoc.exists) {
      return res.status(404).json({ success: false, error: 'Board not found' })
    }

    const board = boardDoc.data()

    if (board.ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const columnsSnapshot = await db
      .collection('columns')
      .where('boardId', '==', req.params.boardId)
      .orderBy('order', 'asc')
      .get()

    const cardsSnapshot = await db
      .collection('cards')
      .where('boardId', '==', req.params.boardId)
      .get()

    const columns = columnsSnapshot.docs.map((doc) => doc.data())
    const cards = cardsSnapshot.docs.map((doc) => doc.data())

    res.json({ success: true, data: { board, columns, cards } })
  } catch (error) {
    next(error)
  }
})

router.delete('/:boardId', auth, async (req, res, next) => {
  try {
    const boardDoc = await db.collection('boards').doc(req.params.boardId).get()

    if (!boardDoc.exists) {
      return res.status(404).json({ success: false, error: 'Board not found' })
    }

    const board = boardDoc.data()

    if (board.ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const batch = db.batch()

    const cardsSnapshot = await db.collection('cards').where('boardId', '==', req.params.boardId).get()
    cardsSnapshot.docs.forEach((doc) => batch.delete(doc.ref))

    const columnsSnapshot = await db.collection('columns').where('boardId', '==', req.params.boardId).get()
    columnsSnapshot.docs.forEach((doc) => batch.delete(doc.ref))

    batch.delete(boardDoc.ref)

    await batch.commit()

    res.json({ success: true })
  } catch (error) {
    next(error)
  }
})

module.exports = router
