import { PrismaAdapter } from "@auth/prisma-adapter"
import { type DefaultSession, type NextAuthConfig } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { db } from "utils/db"
import { Redis } from "utils/redis"
import { CredentialsSignin } from "next-auth"

class InvalidMasterKeyError extends CredentialsSignin {
  code = "invalid_master_key"
}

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
        masterKey: { label: "Master Key", type: "password" },
      },
      authorize: async (credentials) => {
        const rawMasterKey = credentials?.masterKey as string | undefined
        const masterKey = rawMasterKey?.trim()

        if (masterKey) {
          const storedKey = await Redis.get("master_key")
          if (!storedKey || storedKey !== masterKey) {
            throw new InvalidMasterKeyError()
          }


          let masterUser = await db.user.findFirst({
            where: { isMaster: true },
          })

          if (!masterUser) return null

          await Redis.del("master_key")

          return masterUser
        }


        // TO BE REMOVED
        const email = (credentials?.email as string | undefined)?.trim().toLowerCase()
        const name = (credentials?.name as string | undefined)?.trim()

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
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24,
  },
  jwt: {
    maxAge: 60 * 60 * 24,
  },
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
  pages: {
    signIn: "/login",
    error: "/login",
  },
} satisfies NextAuthConfig