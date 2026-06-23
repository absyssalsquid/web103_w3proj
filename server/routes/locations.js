import express from 'express'
import path from 'path'

import { fileURLToPath } from 'url'
import controller from '../controllers/locations.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

console.log(__dirname)

const router = express.Router()

router.get('/', controller.getLocations);
router.get('/:id', controller.getLocationById);

export default router
