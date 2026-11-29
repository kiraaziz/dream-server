export type FetchResponse<T = unknown> = {
	success: boolean
	message?: string
	data?: T
}
