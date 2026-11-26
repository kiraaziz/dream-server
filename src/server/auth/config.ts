import { PrismaAdapter } from "@auth/prisma-adapter"
import { type DefaultSession, type NextAuthConfig } from "next-auth"
import Credentials from "next-auth/providers/credentials"

import { db } from "@/server/db"

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string
    } & DefaultSession["user"]
  }
}

export const authConfig = {
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        name: { label: "Name", type: "text" },
      },
      authorize: async (credentials) => {
        const email = credentials?.email as string | undefined
        const name = credentials?.name as string | undefined

        if (!email) return null

        let user = await db.user.findUnique({ where: { email } })

        if (!user) {
          user = await db.user.create({
            data: {
              email,
              name: name || email.split("@")[0],
            },
          })
        }

        return user
      },
    }),
  ],
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) token.id = user.id
      return token
    },
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.id as string,
      },
    }),
  },
} satisfies NextAuthConfig