import { WHATSAPP_URL } from './site-data'

export function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-whatsapp/40"
      >
        <span className="relative size-14 overflow-hidden rounded-full" aria-hidden="true">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LojVJJZRU1F9vZU1a1rt7VWCqykVab.png"
            alt=""
            className="absolute left-0 top-1/2 h-[146%] w-[292%] max-w-none -translate-x-[57%] -translate-y-1/2 object-cover"
          />
        </span>
      </a>
    </div>
  )
}
