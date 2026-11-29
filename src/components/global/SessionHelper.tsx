"use client"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import { useFetch } from "@/hooks/useFecth"

async function fetchGeoData() {
    try {
        const res = await fetch("https://geolocation-db.com/json/")
        if (!res.ok) throw new Error()
        const data = await res.json()
        return { ip: data.IPv4 ?? null, country: data.country_name ?? null }
    } catch {
        return { ip: null, country: null }
    }
}

const SessionHelper = () => {
    const pathName = usePathname()
    const [_, syncSession] = useFetch("/sessions", "POST", undefined, false, false)
    const [__, checkSession] = useFetch("/sessions/check", "GET", async (d) => {
        if (d && d.shouldLogout) {
            await signOut()
        }
    }, false, false)

    useEffect(() => {
        const handleSyncSession = async () => {
            try {
                const { ip } = await fetchGeoData()
                await syncSession((ip))
                await checkSession({})
            } catch { }
        }

        handleSyncSession()
    }, [pathName])

    return null
}

export default SessionHelper