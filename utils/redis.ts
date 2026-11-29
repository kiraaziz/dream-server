import { createClient } from 'redis'

export const Redis = createClient({
    url: process.env.REDIS_URL
})

Redis.on('error', (err) => console.error('Redis Client Error:', err))

await Redis.connect()