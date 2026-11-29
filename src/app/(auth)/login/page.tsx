"use client"

import * as React from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type AuthMode = "email" | "master"

export default function LoginForm({ callbackUrl = "/" }: { callbackUrl?: string }) {
  const router = useRouter()
  const [mode, setMode] = React.useState<AuthMode>("email")
  const [email, setEmail] = React.useState("")
  const [name, setName] = React.useState("")
  const [masterKey, setMasterKey] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode)
    setError(null)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const payload =
        mode === "master"
          ? { masterKey: masterKey.trim(), redirect: false }
          : { email: email.trim(), name: name.trim(), redirect: false }

      const res = await signIn("credentials", payload)

      if (res?.error) {
        setError(
          mode === "master"
            ? "Invalid or already-revoked master key."
            : "Unable to sign in with that email."
        )
        return
      }

      router.push(callbackUrl)
      router.refresh()
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="space-y-3">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          <Button
            type="button"
            variant={mode === "email" ? "default" : "ghost"}
            size="sm"
            onClick={() => switchMode("email")}
            className="w-full"
          >
            Email
          </Button>
          <Button
            type="button"
            variant={mode === "master" ? "default" : "ghost"}
            size="sm"
            onClick={() => switchMode("master")}
            className="w-full"
          >
            Master Key
          </Button>
        </div>

        <div>
          <CardTitle className="text-xl">
            {mode === "email" ? "Sign in" : "Master login"}
          </CardTitle>
          <CardDescription>
            {mode === "email"
              ? "Enter your email to sign in or create an account."
              : "Paste your one-time master key. It revokes on use."}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "email" ? (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="name">Name (optional)</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            </>
          ) : (
            <div className="space-y-1.5">
              <Label htmlFor="masterKey">Master Key</Label>
              <Input
                id="masterKey"
                type="password"
                placeholder="Enter master key"
                value={masterKey}
                onChange={(e) => setMasterKey(e.target.value)}
                required
                autoComplete="off"
              />
            </div>
          )}

          {error && (
            <p className="text-sm font-medium text-destructive" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading
              ? "Signing in..."
              : mode === "email"
                ? "Continue with Email"
                : "Sign in with Master Key"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}