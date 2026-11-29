"use client"
import { motion } from "framer-motion";
import { FlickeringGrid } from "../ui/flickering-grid";
import Logo from "./Logo";

export default function LoadingPage() {
    return (
        <div className="h-full w-full full items-center justify-center relative flex">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <Logo rotate={true} size="xl" glow={true} showLoading />
            </motion.div>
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
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 0.8, height: "20%" }}
                transition={{ duration: 3, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                className="absolute bottom-0 left-0 right-0 w-full blur-2xl bg-linear-to-t from-orange-600 via-orange-500/50 to-transparent -z-20"
            />
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 0.9, height: "10%" }}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                className="absolute bottom-0 left-0 right-0 w-full blur-xl bg-linear-to-t from-orange-300 via-orange-300/40 to-transparent -z-20"
            />
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 0.8, height: "3%" }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
                className="absolute bottom-0 left-0 right-0 w-full bg-linear-to-t from-white via-orange-100/60 to-transparent blur-md -z-20"
            />
        </div>
    )
}