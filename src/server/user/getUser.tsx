'use server'
import { auth } from "../auth"
import { db } from "../db"

export const getUser = async (): Promise<any> => {
    const session: any = await auth()

    if (!session) return null
    const user = await db.user.findUnique({
        where: { id: session.user.id },
        select: {
            id: true,
            name: true,
            email: true,
            image: true,
        }
    })

    if (!user) return null

    return {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image ?? null,
    }
}