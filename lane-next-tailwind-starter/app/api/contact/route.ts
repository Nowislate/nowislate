export async function POST(req: Request) {
  const formData = await req.formData()
  const payload = {
    name: String(formData.get('name') || ''),
    email: String(formData.get('email') || ''),
    message: String(formData.get('message') || '')
  }
  // TODO: Hook into Resend, Postmark, or Slack webhook.
  console.log('Contact form:', payload)
  return new Response('ok', { status: 200 })
}
