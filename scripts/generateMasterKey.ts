import 'dotenv/config'

import { randomBytes } from 'node:crypto'
import chalk from 'chalk'
import ora from 'ora'
import { db } from 'utils/db'
import { Redis } from 'utils/redis'

export async function generateMasterKey() {
    const spinner = ora({
        text: chalk.cyan('Checking master user and generating master key...'),
        color: 'cyan'
    }).start()

    try {
        let master = await db.user.findFirst({
            where: { isMaster: true }
        })

        if (!master) {
            master = await db.user.create({
                data: {
                    name: 'Master',
                    isMaster: true
                }
            })
        }

        const masterKey = "DREAM_" + randomBytes(64).toString('hex')
        await Redis.set('master_key', masterKey, { EX: 300 })

        spinner.succeed(chalk.green('Master key generated and stored'))

        console.table({
            userId: { field: 'Master User ID', value: master.id },
            masterKey: { field: 'Master Key', value: masterKey },
            ttl: { field: 'Expires In', value: '5m' }
        })

    } catch (err) {
        spinner.fail(chalk.red('Failed to generate master key'))
        console.error(chalk.red(err instanceof Error ? err.message : String(err)))
        process.exitCode = 1
    } finally {
        await Redis.quit()
    }
}

await generateMasterKey()