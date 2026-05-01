import app from './routes/notes.js'
import logger from './middleware/logger.js'

// app.use(express.json())
// app.use(logger)

app.listen(3000, () => console.log('Server running on port 3000'))