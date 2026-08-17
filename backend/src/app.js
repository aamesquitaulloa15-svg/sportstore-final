import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import authRoutes from './routes/authRoutes.js'
import productsRoutes from './routes/productsRoutes.js'
import ordersRoutes from './routes/ordersRoutes.js'
import inventoryRoutes from './routes/inventoryRoutes.js'
import couponsRoutes from './routes/couponsRoutes.js'
import claimsRoutes from './routes/claimsRoutes.js'
import reportsRoutes from './routes/reportsRoutes.js'
import { checkDatabase } from './config/db.js'
import { asyncHandler } from './utils/http.js'
import { errorHandler, notFoundRoute } from './middleware/error.js'

const app = express()
app.disable('x-powered-by')
app.use(helmet({ crossOriginResourcePolicy: false }))
app.use(cors({ origin: (process.env.FRONTEND_URL || 'http://localhost:5173').split(',').map(x=>x.trim()), credentials: true }))
app.use(express.json({ limit: '6mb' }))
app.use(express.urlencoded({ extended: true, limit: '6mb' }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use('/api/auth', rateLimit({ windowMs: 15*60*1000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false }))

app.get('/api/health', asyncHandler(async (req,res)=>{
  let database='ok'; try{await checkDatabase()}catch(e){database='error'}
  res.status(database==='ok'?200:503).json({ok:database==='ok',service:'sportstore-backend',database,time:new Date().toISOString()})
}))
app.use('/api/auth',authRoutes)
app.use('/api/products',productsRoutes)
app.use('/api/orders',ordersRoutes)
app.use('/api/inventory',inventoryRoutes)
app.use('/api/coupons',couponsRoutes)
app.use('/api/claims',claimsRoutes)
app.use('/api/reports',reportsRoutes)
app.use(notFoundRoute)
app.use(errorHandler)
export default app
