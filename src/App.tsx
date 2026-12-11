import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Agenda from './pages/Agenda'
import EventDetail from './pages/EventDetail'
import VieEtudiante from './pages/VieEtudiante'
import ContentPageView from './pages/ContentPageView'
import { useParams } from 'react-router-dom'
import LeBde from './pages/LeBde'
import Equipe from './pages/Equipe'
import Contact from './pages/Contact'
import TonAvis from './pages/TonAvis'
import NotFound from './pages/NotFound'

// Administration chargée à la demande : les visiteurs ne téléchargent pas son code.
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const Connexion = lazy(() => import('./pages/admin/Connexion'))
type NomEcran = keyof typeof import('./pages/admin/Ecrans')
const ecrans = new Map<NomEcran, React.ComponentType>()
function ecran(nom: NomEcran) {
  if (!ecrans.has(nom)) ecrans.set(nom, lazy(() => import('./pages/admin/Ecrans').then((m) => ({ default: m[nom] }))))
  const C = ecrans.get(nom)!
  return <Suspense fallback={null}><C /></Suspense>
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="agenda/:slug" element={<EventDetail />} />
          <Route path="vie-etudiante" element={<VieEtudiante />} />
          <Route path="vie-etudiante/:slug" element={<PageParSlug />} />
          <Route path="mentions-legales" element={<ContentPageView slug="mentions-legales" />} />
          <Route path="le-bde" element={<LeBde />} />
          <Route path="le-bde/equipe" element={<Equipe />} />
          <Route path="le-bde/:slug" element={<PageParSlug />} />
          <Route path="ton-avis" element={<TonAvis />} />
          <Route path="contact" element={<Contact />} />
          <Route path="guide" element={<Navigate to="/vie-etudiante" replace />} />
          <Route path="bde" element={<Navigate to="/le-bde" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="admin/connexion" element={<Suspense fallback={null}><Connexion /></Suspense>} />
        <Route path="admin" element={<Suspense fallback={null}><AdminLayout /></Suspense>}>
          <Route index element={<Navigate to="messages" replace />} />
          <Route path="messages" element={ecran('Messages')} />
          <Route path="annonces" element={ecran('Annonces')} />
          <Route path="evenements" element={ecran('Evenements')} />
          <Route path="sondages" element={ecran('Sondages')} />
          <Route path="pages" element={ecran('Pages')} />
          <Route path="equipe" element={ecran('Equipe')} />
          <Route path="liens" element={ecran('Liens')} />
          <Route path="accueil" element={ecran('Accueil')} />
          <Route path="*" element={<Navigate to="messages" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

function PageParSlug() {
  const { slug = '' } = useParams()
  return <ContentPageView slug={slug} />
}
