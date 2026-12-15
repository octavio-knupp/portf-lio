import type { getContactChannels } from '../data/contact'

type Channel = ReturnType<typeof getContactChannels>[number]['id']

const paths: Record<Channel, string> = {
  email: 'M3 6h18v12H3Zm0 1 9 6 9-6',
  linkedin: 'M3 3h18v18H3Zm5 8v5m0-8v.1m4 7.9v-5m0 2a2 2 0 0 1 4 0v3',
  github: 'M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4c0-.9-.3-1.5-.7-1.8 2.4-.3 4.9-1.2 4.9-5.3 0-1.2-.4-2.1-1.1-2.9.1-.3.5-1.4-.1-2.8 0 0-.9-.3-2.9 1.1a10 10 0 0 0-5.2 0C7.9 4.8 7 5.1 7 5.1c-.6 1.4-.2 2.5-.1 2.8a4 4 0 0 0-1.1 2.9c0 4.1 2.5 5 4.9 5.3-.4.3-.7 1-.7 1.8v3.4',
}

export function ContactIcon({ channel }: { channel: Channel }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[channel]} />
    </svg>
  )
}
