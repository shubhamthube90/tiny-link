import prisma from '../lib/prisma'

export default function RedirectPage() {
  return null
}

export async function getServerSideProps({ params, res }) {
  const { code } = params
  const link = await prisma.link.findUnique({ where: { code } })
  if (!link) {
    return { notFound: true }
  }
  // update clicks & lastClicked
  await prisma.link.update({
    where: { code },
    data: { clicks: link.clicks + 1, lastClicked: new Date() },
  })
  res.writeHead(302, { Location: link.url })
  res.end()
  return { props: {} }
}
