import 'dotenv/config'

import express from 'express'
import cors from 'cors'

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// First API route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'DevTrack server is running!',
  })
})

// Start the server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
