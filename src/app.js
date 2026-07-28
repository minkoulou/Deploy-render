import express from 'express'
import rateLimit from 'express-rate-limit'
import router from './routes/blog.route.js'
import auth_router from './routes/auth.route.js'
import comment_router from './routes/comment.route.js'
import morgan from 'morgan'
import cors from 'cors'

const app = express()


const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {error: 'Trop de requete depuis cette adresse ip, reessayez plus tard'}
})

app.use(express.json())
app.use(limiter)
app.use(morgan('combined'))
app.use(cors())


app.use('/api', router)
app.use('/api/auth', auth_router)
app.use('/api/comment', comment_router)



export default app