import prisma from '../../../lib/prisma'
import { isValidUrl, isValidCode } from '../../../lib/validate'
import { customAlphabet } from 'nanoid'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
const nano = customAlphabet(alphabet, 6)

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const links = await prisma.link.findMany({ orderBy: { createdAt: 'desc' } })
    return res.status(200).json(links)
  }

  if (req.method === 'POST') {
    try {
      const { url, code } = req.body || {}
      if (!url || !isValidUrl(url)) {
        return res.status(400).json({ error: 'Invalid URL. Include http:// or https://' })
      }

      let finalCode = code
      if (finalCode) {
        if (!isValidCode(finalCode)) {
          return res.status(400).json({ error: 'Code must match /^[A-Za-z0-9]{6,8}$/' })
        }
      } else {
        // generate unique code (loop until unique)
        let attempts = 0
        while (!finalCode) {
          const candidate = nano()
          // check exists
          const exists = await prisma.link.findUnique({ where: { code: candidate } })
          if (!exists) finalCode = candidate
          attempts++
          if (attempts > 5 && !finalCode) {
            finalCode = nano() + nano().slice(0, Math.max(0, 6 - candidate.length))
          }
        }
      }

      const created = await prisma.link.create({
        data: {
          code: finalCode,
          url,
        },
      })
      return res.status(201).json(created)
    } catch (err) {
      // handle unique constraint error (P2002)
      if (err && err.code === 'P2002') {
        return res.status(409).json({ error: 'Code already exists' })
      }
      console.error(err)
      return res.status(500).json({ error: 'Server error' })
    }
  }

  res.setHeader('Allow', 'GET,POST')
  res.status(405).end('Method Not Allowed')
}
