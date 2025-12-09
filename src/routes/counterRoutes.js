import { Router } from 'express'
import { getCount, doAction } from '../controllers/counterController.js'

const router = Router()

router.get('/', getCount)
router.post('/:action', doAction)

export default router

