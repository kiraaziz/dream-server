import { NextResponse } from "next/server"
import { auth } from "@/server/auth"
import { db } from "utils/db"
import type { FetchResponse } from "types/Api"

export async function POST(req: Request) {
    try {
        const session = await auth()

        if (!session || !(session as any).jti || !(session as any).exp) {
            return NextResponse.json<FetchResponse>({
                success: false,
                message: "Failed to sync."
            })
        }
        const user = session.user
        const jti = (session as any).jti
        const exp = (session as any).exp

        const { ip } = await req.json()

        if (user && user.id && jti) {
            await db.userSession.upsert({
                where: { jti },
                update: {
                    lastActiveAt: new Date(),
                    expires: exp ? new Date((exp as number) * 1000) : new Date()
                },
                create: {
                    userId: user.id,
                    jti,
                    ipAddress: ip ?? null,
                    expires: exp ? new Date((exp as number) * 1000) : new Date(),
                    lastActiveAt: new Date(),
                    forceLogout: false,
                }
            })
        }

        return NextResponse.json<FetchResponse>({
            success: true,
            message: "Synced."
        })
    } catch (error) {
        return NextResponse.json<FetchResponse>({
            success: false,
            message: "Failed to sync."
        })
    }
}

export async function DELETE(req: Request) {
    try {
        const { id } = await req.json()

        const session = await auth()
        if (!session || !session.user.id) {
            return NextResponse.json<FetchResponse>({
                success: false,
                message: "Failed to sync."
            })
        }

        const currentSession = await db.userSession.findUnique({
            where: {
                id,
                userId: session.user.id
            }
        })

        if (!currentSession) {
            return NextResponse.json<FetchResponse>({
                success: false,
                message: "Session not found."
            })
        }

        await db.userSession.update({
            where: { id },
            data: { forceLogout: true }
        })

        return NextResponse.json<FetchResponse>({
            success: true,
            message: "The session was successfully logged out."
        })
    } catch (error) {
        return NextResponse.json<FetchResponse>({
            success: false,
            message: "Failed to log out the session."
        })
    }
}