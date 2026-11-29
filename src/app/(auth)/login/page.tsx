"use client"

import { useRouter } from "next/navigation"
import Logo from "@/components/global/Logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { LoaderCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { cn } from "cn"
import { signIn } from "next-auth/react"
import { toast } from "sonner"

export default function Page() {

  const router = useRouter()

  const [mode, setMode] = useState<"email" | "key">("email")
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    email: "",
    name: "",
    masterKey: "",
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = mode === "key" ?
        { masterKey: form.masterKey.trim(), redirect: false }
        : { email: form.email.trim(), name: form.name.trim(), redirect: false }

      const res = await signIn("credentials", payload)
      if (res?.error) {
        if (res.code === "invalid_master_key") {
          toast.error("Invalid master key. Please check your key and try again.")
        } else {
          toast.error("Unable to sign in. Please try again.")
        }
      }

      router.refresh()
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-md">
      <Logo className="mb-4" />
      <form onSubmit={handleSubmit} className="mt-3 space-y-3">
        {mode === "email" ? (
          <>
            <div>
              <Label htmlFor="email" className="mb-2 mt-3 block">
                Email <span className="text-primary">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                required
                autoComplete="email"
                autoFocus
              />
            </div>

            <div>
              <Label htmlFor="name" className="mb-2 mt-3 block">
                Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                autoComplete="name"
              />
            </div>
          </>
        ) : (
          <div>
            <Label htmlFor="masterKey" className="mb-2 mt-3 block">
              Master Key <span className="text-primary">*</span>
            </Label>
            <Input
              id="masterKey"
              type="password"
              placeholder="DREAM_"
              value={form.masterKey}
              onChange={(e) => setForm((prev) => ({ ...prev, masterKey: e.target.value }))}
              required
              autoComplete="off"
              autoFocus
            />
          </div>
        )}
        <div className="mt-2 flex items-center justify-between">
          <button type="button" onClick={() => setMode(mode === "email" ? "key" : "email")} className="text-sm text-primary/60 hover:text-primary">{mode === "email" ? "Use master key" : "Login with email"}</button>
          <Button type="submit" className={cn(!loading && "px-7 ", "rounded-xl")} disabled={loading}>
            {loading ? <HugeiconsIcon icon={LoaderCircleIcon} className="animate-spin" /> : "Login"}
          </Button>
        </div>
      </form>
    </div>
  )
}
