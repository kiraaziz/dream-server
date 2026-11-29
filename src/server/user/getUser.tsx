import { db } from "utils/db"
import { auth } from "../auth"
import type { User } from "types/User"

export const getUser = async (): Promise<null | User> => {
    try {
        const session = await auth()
        if (!session || !session.user.id) return null

        const userSession = await db.userSession.findFirst({
            where: {
                jti: (session.user as any)?.jti
            }
        })

        const userFromDb = await db.user.findUnique({
            where: {
                id: session.user.id
            }
        })

        if (!userFromDb) return null

        return {
            id: userFromDb.id,
            name: userFromDb.name,
            email: userFromDb.email,
            image: userFromDb.image,
            isMaster: userFromDb.isMaster,
            forceLogout: !!userSession?.forceLogout,
        }
    } catch {
        return null
    }
}