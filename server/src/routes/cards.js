const express = require('express')
const { v4: uuidv4 } = require('uuid')
const { db } = require('../services/firebaseService')
const auth = require('../middleware/auth')

const router = express.Router()

router.post('/', auth, async (req, res, next) => {
  try {
    const { columnId, boardId, title } = req.body

    if (!title || title.length > 100) {
      return res.status(422).json({ success: false, error: 'Validation failed: title is required and must be less than 100 characters' })
    }

    const columnDoc = await db.collection('columns').doc(columnId).get()
    const boardDoc = await db.collection('boards').doc(boardId).get()
    if (!columnDoc.exists || !boardDoc.exists || boardDoc.data().ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const cardsSnapshot = await db.collection('cards').where('columnId', '==', columnId).get()
    const maxOrder = cardsSnapshot.docs.reduce(
      (max, doc) => Math.max(max, doc.data().order),
      -1
    )

    const cardId = uuidv4()
    const card = {
      id: cardId,
      columnId,
      boardId,
      title,
      description: '',
      priority: 'low',
      labels: [],
      order: maxOrder + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    await db.collection('cards').doc(cardId).set(card)
    res.json({ success: true, data: card })
  } catch (error) {
    next(error)
  }
})

router.put('/:cardId', auth, async (req, res, next) => {
  try {
    const { title, description, priority, labels, dueDate, assignee, columnId, order } = req.body

    const cardDoc = await db.collection('cards').doc(req.params.cardId).get()
    if (!cardDoc.exists) {
      return res.status(404).json({ success: false, error: 'Card not found' })
    }

    const card = cardDoc.data()
    const boardDoc = await db.collection('boards').doc(card.boardId).get()
    if (boardDoc.data().ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const updateData = { updatedAt: new Date().toISOString() }
    if (title !== undefined) updateData.title = title
    if (description !== undefined) updateData.description = description
    if (priority !== undefined) updateData.priority = priority
    if (labels !== undefined) updateData.labels = labels
    if (dueDate !== undefined) updateData.dueDate = dueDate
    if (assignee !== undefined) updateData.assignee = assignee
    if (columnId !== undefined) updateData.columnId = columnId
    if (order !== undefined) updateData.order = order

    await cardDoc.ref.update(updateData)
    res.json({ success: true, data: { ...card, ...updateData } })
  } catch (error) {
    next(error)
  }
})

router.delete('/:cardId', auth, async (req, res, next) => {
  try {
    const cardDoc = await db.collection('cards').doc(req.params.cardId).get()
    if (!cardDoc.exists) {
      return res.status(404).json({ success: false, error: 'Card not found' })
    }

    const card = cardDoc.data()
    const boardDoc = await db.collection('boards').doc(card.boardId).get()
    if (boardDoc.data().ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    await cardDoc.ref.delete()
    res.json({ success: true })
  } catch (error) {
    next(error)
  }
})

router.put('/:cardId/move', auth, async (req, res, next) => {
  try {
    const { targetColumnId, targetIndex } = req.body

    const cardDoc = await db.collection('cards').doc(req.params.cardId).get()
    if (!cardDoc.exists) {
      return res.status(404).json({ success: false, error: 'Card not found' })
    }

    const card = cardDoc.data()
    const boardDoc = await db.collection('boards').doc(card.boardId).get()
    if (boardDoc.data().ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const batch = db.batch()

    const targetCardsSnapshot = await db
      .collection('cards')
      .where('columnId', '==', targetColumnId)
      .orderBy('order', 'asc')
      .get()

    targetCardsSnapshot.docs.forEach((doc) => {
      const docData = doc.data()
      if (docData.order >= targetIndex) {
        batch.update(doc.ref, { order: docData.order + 1 })
      }
    })

    batch.update(cardDoc.ref, {
      columnId: targetColumnId,
      order: targetIndex,
      updatedAt: new Date().toISOString(),
    })

    await batch.commit()
    res.json({ success: true })
  } catch (error) {
    next(error)
  }
})

module.exports = router
