
import LoadingPage from "@/components/global/LoadingPage"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import { getUser } from "@/server/user/getUser"
import { redirect } from "next/navigation"
import { Suspense } from "react"

export default function layout({ children }: { children: React.ReactNode }) {

    return <Suspense fallback={<div className="h-svh w-svw flex">
        <LoadingPage />
    </div>}>
        <LayoutLoader>
            {children}
        </LayoutLoader>
    </Suspense>
}

async function LayoutLoader({ children }: { children: React.ReactNode }) {

    const user = await getUser()
    if (user) redirect("/w")

    return (
        <div className="h-svh w-svw full items-center justify-center relative flex">
            {children}
            <div className="h-full w-full absolute top-0 left-0 overflow-hidden opacity-60 -z-10">
                <div className="absolute h-full w-full bg-linear-to-b from-background via-background to-background/70" />
                <FlickeringGrid
                    squareSize={5}
                    gridGap={6}
                    color="#ffffff"
                    maxOpacity={0.4}
                    flickerChance={0.2}
                />
            </div>
            <div className="absolute blur-2xl bottom-8 h-7 w-full mx-auto bg-orange-500 left-0 right-0 -z-20" />
            <div className="absolute blur-lg bottom-3 h-5 w-full mx-auto bg-orange-300 left-0 right-0 -z-20" />
            <div className="absolute blur w-full bottom-0 h-2 mx-auto bg-white left-0 right-0 -z-20" />
        </div>
    )
}
