const express = require('express')
const { v4: uuidv4 } = require('uuid')
const { db } = require('../services/firebaseService')
const auth = require('../middleware/auth')

const router = express.Router()

router.post('/', auth, async (req, res, next) => {
  try {
    const { boardId, title } = req.body

    if (!title || title.length > 30) {
      return res.status(422).json({ success: false, error: 'Validation failed: title is required and must be less than 30 characters' })
    }

    const boardDoc = await db.collection('boards').doc(boardId).get()
    if (!boardDoc.exists || boardDoc.data().ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const columnsSnapshot = await db.collection('columns').where('boardId', '==', boardId).get()
    const maxOrder = columnsSnapshot.docs.reduce(
      (max, doc) => Math.max(max, doc.data().order),
      -1
    )

    const columnId = uuidv4()
    const column = {
      id: columnId,
      boardId,
      title,
      order: maxOrder + 1,
      createdAt: new Date().toISOString(),
    }

    await db.collection('columns').doc(columnId).set(column)
    res.json({ success: true, data: column })
  } catch (error) {
    next(error)
  }
})

router.put('/:columnId', auth, async (req, res, next) => {
  try {
    const { title, order } = req.body

    const columnDoc = await db.collection('columns').doc(req.params.columnId).get()
    if (!columnDoc.exists) {
      return res.status(404).json({ success: false, error: 'Column not found' })
    }

    const column = columnDoc.data()
    const boardDoc = await db.collection('boards').doc(column.boardId).get()
    if (boardDoc.data().ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const updateData = {}
    if (title !== undefined) updateData.title = title
    if (order !== undefined) updateData.order = order

    await columnDoc.ref.update(updateData)
    res.json({ success: true, data: { ...column, ...updateData } })
  } catch (error) {
    next(error)
  }
})

router.delete('/:columnId', auth, async (req, res, next) => {
  try {
    const columnDoc = await db.collection('columns').doc(req.params.columnId).get()
    if (!columnDoc.exists) {
      return res.status(404).json({ success: false, error: 'Column not found' })
    }

    const column = columnDoc.data()
    const boardDoc = await db.collection('boards').doc(column.boardId).get()
    if (boardDoc.data().ownerId !== req.user.userId) {
      return res.status(403).json({ success: false, error: 'Not authorized' })
    }

    const batch = db.batch()
    const cardsSnapshot = await db.collection('cards').where('columnId', '==', req.params.columnId).get()
    cardsSnapshot.docs.forEach((doc) => batch.delete(doc.ref))
    batch.delete(columnDoc.ref)

    await batch.commit()
    res.json({ success: true })
  } catch (error) {
    next(error)
  }
})

module.exports = router
