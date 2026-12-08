import { inject } from 'vitest'

process.env.NODE_ENV = 'test'
process.env.MONGODB_URI = inject('mongoUri')
