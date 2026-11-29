export default function Logo({
    size = "base",
    showName = true,
    showLoading = false,
    glow = false,
    rotate = false,
    className = "",
}: {
    size?: "sm" | "base" | "lg" | "xl"
    showName?: boolean
    showLoading?: boolean
    glow?: boolean
    rotate?: boolean
    className?: string
}) {
    const sizeClasses = {
        sm: { img: "h-6", text: "text-base", loading: "text-xs" },
        base: { img: "h-8", text: "text-xl", loading: "text-sm" },
        lg: { img: "h-10", text: "text-2xl", loading: "text-base" },
        xl: { img: "h-13", text: "text-3xl", loading: "text-lg" },
    }

    const displayLoading = showLoading ?? rotate

    return (
        <div className="relative">
            <div className={`flex items-center justify-start gap-4 ${sizeClasses[size].text} ${className}`}   >
                <img
                    src="/logo.svg"
                    alt="Dream Server"
                    className={`${sizeClasses[size].img} ${rotate ? "animate-spin" : ""}`}
                />
                {(showName || displayLoading) && (
                    <div className="flex flex-col -space-y-1">
                        {showName && <span>Dream Server</span>}
                        {displayLoading && (
                            <span className={`${sizeClasses[size].loading} text-foreground/50`}>
                                Loading
                            </span>
                        )}
                    </div>
                )}
            </div>
            {glow && (
                <div
                    className={`flex items-center justify-start gap-4 absolute top-0 blur-xl opacity-60 ${sizeClasses[size].text} ${className}`} >
                    <img
                        src="/logo.svg"
                        alt="Dream Server"
                        className={`${sizeClasses[size].img} ${rotate ? "animate-spin" : ""}`}
                    />
                    {(showName || displayLoading) && (
                        <div className="flex flex-col -space-y-1">
                            {showName && <span>Dream Server</span>}
                            {displayLoading && (
                                <span className={`${sizeClasses[size].loading} text-foreground/50`}>
                                    Loading...
                                </span>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}