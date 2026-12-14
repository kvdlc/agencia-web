import { createFileRoute } from '@tanstack/react-router'
import { AgenciaHome } from '~/components/agencia/AgenciaHome'
import { sitio } from '~/data/contenido'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [{ rel: 'canonical', href: `${sitio.dominio}/` }],
  }),
  component: AgenciaHome,
})
