import { getUser } from "@/server/user/getUser"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        const user = await getUser()
        if (user) {
            return NextResponse.json({
                success: true,
                shouldLogout: user.forceLogout ?? false,
            })
        }
        return NextResponse.json({ success: true, shouldLogout: false})
    } catch {
        return NextResponse.json({ success: false, shouldLogout: false})
    }
}