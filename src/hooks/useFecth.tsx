import { useRouter } from "next/navigation"
import { useTransition, type ReactNode } from "react"
import { toast } from "sonner"

const LINK_REGEX = /([\w.+-]+@[\w-]+\.[\w.-]+|https?:\/\/[^\s]+)/g

const linkify = (text: string): ReactNode => {
	const parts = text.split(LINK_REGEX)
	return parts.map((part, i) => {
		if (i % 2 === 0) return part
		const href = part.includes("@") && !part.startsWith("http") ? `mailto:${part}` : part
		return (
			<a key={i} href={href} className="underline font-medium text-secondary" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
				{part}
			</a>
		)
	})
}

export function useFetch(
	path: string,
	method: "GET" | "POST" | "DELETE" | "PUT" | "PATCH",
	action?: (data: { [key: string]: any }) => void,
	canRefrech = true,
	showToaster = true,
): [boolean, (data: { [key: string]: any }, showInfo?: boolean) => Promise<void>] {
	const [isPending, startTransition] = useTransition()
	const router = useRouter()

	const Run = async (data: any, showInfo: boolean = true): Promise<void> => {
		startTransition(async () => {
			try {
				const req = await fetch(`/api${path}`, {
					method: method,
					body: method === "GET" ? undefined : JSON.stringify(data),
					headers: {
						"Content-Type": "application/json",
					},
					cache: "no-cache",
				})

				if (!req.ok) {
					throw new Error(`HTTP error! Status: ${req.status}`)
				}

				const res: any = await req.json()

				if (!res.success) {
					showInfo && showToaster && toast.error(linkify(`${res.message}`))
				} else {
					if (canRefrech) {
						router.refresh()
					}
					showInfo && showToaster && toast.success(linkify(`${res.message}`))
					action?.(res)
				}
			} catch (error: any) {
				showToaster && toast.error(`${error.message}`)
			}
		})
	}

	return [isPending, Run]
}