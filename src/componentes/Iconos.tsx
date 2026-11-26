import { siFacebook, siInstagram, siWhatsapp } from 'simple-icons'

type P = { className?: string; titulo?: string }

const Marca = ({ path, className, titulo }: P & { path: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" role={titulo ? 'img' : undefined} aria-hidden={titulo ? undefined : true}>
    {titulo && <title>{titulo}</title>}
    <path d={path} />
  </svg>
)

/** Ícono oficial de WhatsApp (Simple Icons, CC0). */
export const IconoWhatsApp = (p: P) => <Marca path={siWhatsapp.path} {...p} />
export const IconoInstagram = (p: P) => <Marca path={siInstagram.path} {...p} />
export const IconoFacebook = (p: P) => <Marca path={siFacebook.path} {...p} />
