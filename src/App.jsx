import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import { LINGUE_SUPPORTATE, LINGUA_DEFAULT } from '@/i18n'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import ScrollToTop from './components/ScrollToTop'
import { Analytics } from '@vercel/analytics/react'
import { useAuth } from './context/AuthContext'
import { HelmetProvider } from 'react-helmet-async'
import Verifica2FA from './pages/auth/Verifica2FA'
import LanguageWrapper from './components/LanguageWrapper'
import RootRedirect from './components/RootRedirect'

import AdminLayout from './components/layouts/AdminLayout'
import AvvocatoLayout from './components/layouts/AvvocatoLayout'
import FiduciarioLayout from './components/layouts/FiduciarioLayout'
import ProgettistaLayout from './components/layouts/ProgettistaLayout'
import ClienteLayout from './components/layouts/ClienteLayout'
import UserLayout from './components/layouts/UserLayout'
import GuscioVetrina from './components/layouts/GuscioVetrina'
import StaticoPronto from './components/StaticoPronto'

// ── Vetrina ──
import Home from './pages/Home'
import PerAvvocati from '@/pages/PerAvvocati'
import PerFiduciari from './pages/PerFiduciari'
import PerProgettisti from './pages/PerProgettisti'
import Contatti from './pages/Contatti'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import TerminiServizio from '@/pages/TerminiServizio'
import PagamentoEsito from './pages/PagamentoEsito'
import Strumenti from './pages/strumenti/Strumenti'
import CreaFattura from './pages/strumenti/CreaFattura'
import Soluzione from './pages/Soluzione'
import { SEGMENTO } from './lib/soluzioni'
import Novita from './pages/Novita'
import NovitaArticolo from './pages/NovitaArticolo'
import ContaVisite from './components/ContaVisite'

// ── Auth ──
import Login from './pages/auth/Login'
import Registrati from './pages/auth/Registrati'
import { RecuperaPassword, ResetPassword } from './pages/auth/Password'
import EmailVerificata from './pages/auth/EmailVerificata'

// ── Admin ──
import AdminDashboard from './pages/admin/Dashboard'
import AdminUtenti from './pages/admin/Utenti'
import AdminUtentiDettaglio from './pages/admin/UtentiDettaglio'
import { AdminProdotti, AdminProdottiForm } from './pages/admin/Prodotti'
import AdminCodiciSconto from './pages/admin/CodiciSconto'
import { AdminPagamenti } from './pages/admin/Pagamenti'
import { AdminAssistenza, AdminAssistenzaDettaglio } from './pages/admin/Assistenza'
import LexLogs from './pages/admin/LexLogs'
import MailLog from '@/pages/admin/MailLog'
import AdminCalendario from './pages/admin/Calendario'
import AdminProfilo from './pages/admin/Profilo'
import NormativaAggiornamentiCH from './pages/admin/NormativaAggiornamenti'
import AdminTesti from './pages/admin/Testi'
import AdminNovita from './pages/admin/Novita'

// ── Avvocato ──
import AvvocatoDashboard from './pages/avvocato/Dashboard'
import FiduciarioDashboard from './pages/fiduciario/Dashboard'
import { AvvocatoClienti } from './pages/avvocato/clienti/Lista'
import AvvocatoClientiNuovo from './pages/avvocato/clienti/Nuovo'
import AvvocatoClientiDettaglio from './pages/avvocato/clienti/Dettaglio'
import { AvvocatoPratiche, AvvocatoPraticheNuova } from './pages/avvocato/Pratiche'
import PraticaDettaglio from './pages/avvocato/PraticaDettaglio'
import AvvocatoStudio from './pages/avvocato/Studio'
import { AvvocatoAssistenza, AvvocatoAssistenzaNuovo, AvvocatoAssistenzaDettaglio } from './pages/avvocato/Assistenza'
import AvvocatoProfilo from './pages/avvocato/Profilo'
import AvvocatoFatturazione from './pages/avvocato/Fatturazione'
import AvvocatoFatturazioneNuova from './pages/avvocato/FatturazioneNuova'
import AvvocatoFatturazioneDettaglio from './pages/avvocato/FatturazioneDettaglio'
import AvvocatoCalendar from './pages/avvocato/AvvocatoCalendar'
import { BancaDati, NuovaChat } from './pages/avvocato/BancaDati'
import MandatoDettaglio from './pages/fiduciario/MandatoDettaglio'
import ProgettistaDashboard from './pages/progettista/Dashboard'
import Progetti from './pages/progettista/Progetti'
import ProgettoDettaglio from './pages/progettista/ProgettoDettaglio'
import Archivio from '@/pages/avvocato/Archivio'
import ArchivioDettaglio from '@/pages/avvocato/ArchivioDettaglio'
import SentenzaDettaglio from './pages/avvocato/SentenzaDettaglio'
import PrassiDettaglio from './pages/avvocato/PrassiDettaglio'
import { NormaDettaglio } from './pages/avvocato/NormaDettaglio'
import BancoLavoro from '@/pages/fiduciario/BancoLavoro'

// ── Cliente ──
import ClientePanoramica from './pages/cliente/Panoramica'
import ClientePratiche from './pages/cliente/Pratiche'
import ClienteMandati from './pages/cliente/Mandati'
import ClienteScadenze from './pages/cliente/Scadenze'
import ClienteAppuntamenti from './pages/cliente/Appuntamenti'
import ClienteDocumenti from './pages/cliente/Documenti'
import { ClienteComunicazioni, ClienteComunicazioniDettaglio, ClienteComunicazioniNuovo } from './pages/cliente/Comunicazioni'
import ClienteFatture from './pages/cliente/Fatture'
import ClienteProfilo from './pages/cliente/Profilo'

// ── User (area personale) ──
import { UserVerifica, UserVerificaStato } from './pages/user/Verifica'
import { UserAssistenza, UserAssistenzaNuovo, UserAssistenzaDettaglio } from './pages/user/Assistenza'
import UserProfilo from './pages/user/Profilo'
import Ricerche from './pages/user/Ricerche'
import EtichettaDettaglio from './pages/user/EtichettaDettaglio'
import Acquista from './pages/user/Acquista'

import ChatWidget from '@/components/ChatWidget'
import InCostruzione from './pages/InCostruzione'

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 30000 } } })

// ─── Layout vetrina (con Navbar + Footer + Analytics) ───
// Analytics attivo solo su vetrina + auth: misura il funnel
// visitatore → registrato. L'area autenticata non viene tracciata.
function VetrinaLayout({ children, aspettaDati = false }) {
  return (
    <GuscioVetrina coda={<>
      <Analytics />
      <ContaVisite />
      {/* Il testo già pronto nell'HTML si toglie qui, o dalla pagina quando ha i suoi dati */}
      {!aspettaDati && <StaticoPronto />}
    </>}>
      {children}
    </GuscioVetrina>
  )
}

// ─── Layout auth (login, registrati, recupera password, ecc.) ───
// Niente Navbar/Footer (gestiti dalle pagine stesse), ma Analytics presente
// per chiudere il funnel di conversione lato Vercel.
function AuthLayout({ children }) {
  return (
    <>
      {children}
      <Analytics />
      <ContaVisite />
    </>
  )
}

// ─── Wrapper protetti per ruolo + layout ───
function Avv({ children }) { return <ProtectedRoute roles={['avvocato']}><AvvocatoLayout>{children}</AvvocatoLayout></ProtectedRoute> }
function Adm({ children }) { return <ProtectedRoute roles={['admin']}><AdminLayout>{children}</AdminLayout></ProtectedRoute> }
function Cli({ children }) { return <ProtectedRoute roles={['cliente']}><ClienteLayout>{children}</ClienteLayout></ProtectedRoute> }
function Usr({ children }) { return <ProtectedRoute roles={['user']}><UserLayout>{children}</UserLayout></ProtectedRoute> }

// ─── Layout dinamico professionista: sceglie il guscio in base al ruolo ───
function ProLayout({ children }) {
  const { role } = useAuth()
  const Layout = role === 'fiduciario' ? FiduciarioLayout
    : role === 'progettista' ? ProgettistaLayout
      : AvvocatoLayout
  return <Layout>{children}</Layout>
}
// Dashboard giusta per ruolo: fiduciario e progettista hanno il loro quadro generale
function DashboardRuolo() {
  const { role } = useAuth()
  if (role === 'fiduciario') return <FiduciarioDashboard />
  if (role === 'progettista') return <ProgettistaDashboard />
  return <AvvocatoDashboard />
}
// Rotte condivise avvocato + fiduciario + progettista (pagine adattate/condivise)
function Pro({ children }) { return <ProtectedRoute roles={['avvocato', 'fiduciario', 'progettista']}><ProLayout>{children}</ProLayout></ProtectedRoute> }
// Rotte solo fiduciario (banco di lavoro)
function Fid({ children }) { return <ProtectedRoute roles={['fiduciario']}><FiduciarioLayout>{children}</FiduciarioLayout></ProtectedRoute> }
// Rotte solo progettista (progetti)
function Prg({ children }) { return <ProtectedRoute roles={['progettista']}><ProgettistaLayout>{children}</ProgettistaLayout></ProtectedRoute> }

// ─── Banca dati condivisa user + avvocato ───
// Il componente BancaDati gestisce internamente la differenza di ruolo
// (mostra/nasconde pannello pratiche, pulsanti "Aggiungi a pratica", ecc.)
function BancaDatiSharedUser({ children }) {
  return <ProtectedRoute roles={['user']}><UserLayout>{children}</UserLayout></ProtectedRoute>
}
function BancaDatiSharedAvv({ children }) {
  return <ProtectedRoute roles={['avvocato', 'fiduciario', 'progettista']}><ProLayout>{children}</ProLayout></ProtectedRoute>
}

// Wrapper vetrina con prefisso :lang
function Vet({ children, aspettaDati }) {
  return (
    <LanguageWrapper>
      <VetrinaLayout aspettaDati={aspettaDati}>{children}</VetrinaLayout>
    </LanguageWrapper>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <BrowserRouter>
            <ScrollToTop />
            <ChatWidget />
            <Routes>

              {/* ═══════════════════════════════════════════════════════
    VETRINA (pubblica multilingua, /:lang/*)
    ═══════════════════════════════════════════════════════ */}
              {/* Redirect root → lingua giusta */}
              <Route path="/" element={<RootRedirect />} />

              {/* Vetrina con prefisso lingua */}
              <Route path="/:lang" element={<Vet><Home /></Vet>} />
              <Route path="/:lang/avvocati" element={<Vet><PerAvvocati /></Vet>} />
              <Route path="/:lang/fiduciari" element={<Vet><PerFiduciari /></Vet>} />
              <Route path="/:lang/progettisti" element={<Vet><PerProgettisti /></Vet>} />
              {/* La vecchia pagina Lex AI è stata fusa nella Home: redirect alla home della stessa lingua */}
              <Route path="/:lang/lex-ai" element={<RedirectLang />} />
              <Route path="/:lang/contatti" element={<Vet><Contatti /></Vet>} />
              <Route path="/:lang/privacy" element={<Vet><PrivacyPolicy /></Vet>} />
              <Route path="/:lang/termini" element={<Vet><TerminiServizio /></Vet>} />
              <Route path="/:lang/novita" element={<Vet aspettaDati><Novita /></Vet>} />
              <Route path="/:lang/novita/argomento/:argomento" element={<Vet aspettaDati><Novita /></Vet>} />
              <Route path="/:lang/novita/:slug" element={<Vet aspettaDati><NovitaArticolo /></Vet>} />
              <Route path="/:lang/strumenti" element={<Vet><Strumenti /></Vet>} />
              <Route path="/:lang/strumenti/:strumento" element={<Vet><CreaFattura /></Vet>} />
              {[...new Set(Object.values(SEGMENTO))].map(seg => (
                <Route key={seg} path={`/:lang/${seg}/:pagina`} element={<Vet><Soluzione /></Vet>} />
              ))}

              {/* Retrocompat: vecchie rotte senza prefisso → redirect alla lingua giusta */}
              <Route path="/avvocati" element={<RootRedirect to="/avvocati" />} />
              <Route path="/fiduciari" element={<RootRedirect to="/fiduciari" />} />
              <Route path="/progettisti" element={<RootRedirect to="/progettisti" />} />
              <Route path="/lex-ai" element={<RootRedirect />} />
              <Route path="/contatti" element={<RootRedirect to="/contatti" />} />
              <Route path="/privacy" element={<RootRedirect to="/privacy" />} />
              <Route path="/termini" element={<RootRedirect to="/termini" />} />
              <Route path="/novita" element={<RootRedirect to="/novita" />} />
              <Route path="/strumenti" element={<RootRedirect to="/strumenti" />} />

              {/* Retrocompat vecchie URL "per-avvocati" / "per-fiduciari" senza prefisso */}
              <Route path="/per-avvocati" element={<RootRedirect to="/avvocati" />} />
              <Route path="/per-fiduciari" element={<RootRedirect to="/fiduciari" />} />
              <Route path="/per-progettisti" element={<RootRedirect to="/progettisti" />} />

              {/* ═══════════════════════════════════════════════════════
                AUTH (tracciato da Vercel Analytics per misurare il funnel)
                ═══════════════════════════════════════════════════════ */}
              <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
              <Route path="/registrati" element={<AuthLayout><Registrati /></AuthLayout>} />
              <Route path="/recupera-password" element={<AuthLayout><RecuperaPassword /></AuthLayout>} />
              <Route path="/reset-password" element={<AuthLayout><ResetPassword /></AuthLayout>} />
              <Route path="/email-verificata" element={<AuthLayout><EmailVerificata /></AuthLayout>} />
              <Route path="/verifica-2fa" element={
                <ProtectedRoute roles={['admin', 'avvocato', 'fiduciario', 'progettista', 'cliente', 'user']}>
                  <Verifica2FA />
                </ProtectedRoute>
              } />

              {/* ═══════════════════════════════════════════════════════
                ADMIN
                ═══════════════════════════════════════════════════════ */}
              <Route path="/admin/dashboard" element={<Adm><AdminDashboard /></Adm>} />
              <Route path="/admin/utenti" element={<Adm><AdminUtenti /></Adm>} />
              <Route path="/admin/utenti/:id" element={<Adm><AdminUtentiDettaglio /></Adm>} />
              <Route path="/admin/prodotti" element={<Adm><AdminProdotti /></Adm>} />
              <Route path="/admin/codici-sconto" element={<Adm><AdminCodiciSconto /></Adm>} />
              <Route path="/admin/prodotti/nuovo" element={<Adm><AdminProdottiForm /></Adm>} />
              <Route path="/admin/prodotti/:id" element={<Adm><AdminProdottiForm /></Adm>} />
              <Route path="/admin/pagamenti" element={<Adm><AdminPagamenti /></Adm>} />
              <Route path="/admin/assistenza" element={<Adm><AdminAssistenza /></Adm>} />
              <Route path="/admin/assistenza/:id" element={<Adm><AdminAssistenzaDettaglio /></Adm>} />
              <Route path="/admin/mail-log" element={<Adm><MailLog /></Adm>} />
              <Route path="/admin/lex-logs" element={<Adm><LexLogs /></Adm>} />
              <Route path="/admin/calendario" element={<Adm><AdminCalendario /></Adm>} />
              <Route path="/admin/normativa" element={<Adm><NormativaAggiornamentiCH /></Adm>} />
              <Route path="/admin/testi" element={<Adm><AdminTesti /></Adm>} />
              <Route path="/admin/novita" element={<Adm><AdminNovita /></Adm>} />
              <Route path="/admin/profilo" element={<Adm><AdminProfilo /></Adm>} />

              {/* ═══════════════════════════════════════════════════════
                AVVOCATO
                ═══════════════════════════════════════════════════════ */}
              <Route path="/dashboard" element={<Pro><DashboardRuolo /></Pro>} />
              <Route path="/clienti" element={<Pro><AvvocatoClienti /></Pro>} />
              <Route path="/clienti/nuovo" element={<Pro><AvvocatoClientiNuovo /></Pro>} />
              <Route path="/clienti/:id" element={<Pro><AvvocatoClientiDettaglio /></Pro>} />
              <Route path="/pratiche" element={<Avv><AvvocatoPratiche /></Avv>} />
              <Route path="/pratiche/nuova" element={<Avv><AvvocatoPraticheNuova /></Avv>} />
              <Route path="/pratiche/:id" element={<Avv><PraticaDettaglio /></Avv>} />
              <Route path="/calendario" element={<Pro><AvvocatoCalendar /></Pro>} />
              <Route path="/fatturazione" element={<Pro><AvvocatoFatturazione /></Pro>} />
              <Route path="/fatturazione/nuova" element={<Pro><AvvocatoFatturazioneNuova /></Pro>} />
              <Route path="/fatturazione/:id" element={<Pro><AvvocatoFatturazioneDettaglio /></Pro>} />
              <Route path="/assistenza" element={<Pro><AvvocatoAssistenza /></Pro>} />
              <Route path="/assistenza/nuovo" element={<Pro><AvvocatoAssistenzaNuovo /></Pro>} />
              <Route path="/assistenza/:id" element={<Pro><AvvocatoAssistenzaDettaglio /></Pro>} />
              <Route path="/archivio" element={<Pro><Archivio /></Pro>} />
              <Route path="/archivio/:id" element={<Pro><ArchivioDettaglio /></Pro>} />
              <Route path="/profilo" element={<Pro><AvvocatoProfilo /></Pro>} />

              {/* Ricerche (condivise avvocato + fiduciario) */}
              <Route path="/ricerche" element={<Pro><Ricerche /></Pro>} />
              <Route path="/etichette/:id" element={<Pro><EtichettaDettaglio /></Pro>} />

              {/* Banco di lavoro (solo fiduciario) — placeholder finché non costruiamo i mandati */}
              <Route path="/banco-lavoro/:id" element={<Fid><MandatoDettaglio /></Fid>} />
              <Route path="/banco-lavoro" element={<Fid><BancoLavoro /></Fid>} />

              {/* Progetti (solo progettista) */}
              <Route path="/progetti" element={<Prg><Progetti /></Prg>} />
              <Route path="/progetti/:id" element={<Prg><ProgettoDettaglio /></Prg>} />

              {/* Banca dati avvocato (con pannello pratiche attivo) */}
              <Route path="/banca-dati" element={<BancaDatiSharedAvv><BancaDati /></BancaDatiSharedAvv>} />
              {/* Lex ha la sua pagina (29-10-2026, come nell'app e su IT): in Banca Dati resta la ricerca manuale */}
              <Route path="/chat" element={<BancaDatiSharedAvv><NuovaChat /></BancaDatiSharedAvv>} />
              <Route path="/banca-dati/norma-federale/:id" element={<BancaDatiSharedAvv><NormaDettaglio /></BancaDatiSharedAvv>} />
              <Route path="/banca-dati/norma-cantonale/:id" element={<BancaDatiSharedAvv><NormaDettaglio /></BancaDatiSharedAvv>} />
              <Route path="/banca-dati/norma-ue/:id" element={<BancaDatiSharedAvv><NormaDettaglio /></BancaDatiSharedAvv>} />
              <Route path="/banca-dati/sentenza-ch/:id" element={<BancaDatiSharedAvv><SentenzaDettaglio fonte="ch" /></BancaDatiSharedAvv>} />
              <Route path="/banca-dati/sentenza-ue/:id" element={<BancaDatiSharedAvv><SentenzaDettaglio fonte="ue" /></BancaDatiSharedAvv>} />
              <Route path="/banca-dati/prassi-ch/:id" element={<BancaDatiSharedAvv><PrassiDettaglio /></BancaDatiSharedAvv>} />

              {/* Studio condiviso avvocato + fiduciario + progettista + user */}
              <Route path="/studio" element={
                <ProtectedRoute roles={['avvocato', 'fiduciario', 'progettista', 'user']}>
                  <AvvocatoLayoutOrUser><AvvocatoStudio /></AvvocatoLayoutOrUser>
                </ProtectedRoute>
              } />

              {/* ═══════════════════════════════════════════════════════
                CLIENTE
                ═══════════════════════════════════════════════════════ */}
              <Route path="/portale" element={<Cli><ClientePanoramica /></Cli>} />
              <Route path="/portale/pratiche" element={<Cli><ClientePratiche /></Cli>} />
              <Route path="/portale/mandati" element={<Cli><ClienteMandati /></Cli>} />
              <Route path="/portale/scadenze" element={<Cli><ClienteScadenze /></Cli>} />
              <Route path="/portale/appuntamenti" element={<Cli><ClienteAppuntamenti /></Cli>} />
              <Route path="/portale/documenti" element={<Cli><ClienteDocumenti /></Cli>} />
              <Route path="/portale/comunicazioni" element={<Cli><ClienteComunicazioni /></Cli>} />
              <Route path="/portale/comunicazioni/nuovo" element={<Cli><ClienteComunicazioniNuovo /></Cli>} />
              <Route path="/portale/comunicazioni/:id" element={<Cli><ClienteComunicazioniDettaglio /></Cli>} />
              <Route path="/portale/fatture" element={<Cli><ClienteFatture /></Cli>} />
              <Route path="/portale/profilo" element={<Cli><ClienteProfilo /></Cli>} />

              {/* ═══════════════════════════════════════════════════════
                USER (area personale)
                ═══════════════════════════════════════════════════════ */}
              {/* Home utente = banca dati embedded */}
              <Route path="/area" element={<Usr><BancaDati /></Usr>} />
              <Route path="/area/chat" element={<Usr><NuovaChat /></Usr>} />
              <Route path="/area/ricerche" element={<Usr><Ricerche /></Usr>} />
              {/* Archivio dei privati (02-10-2026): 50 MB gratuiti, 2 GB con il Piano Personale */}
              <Route path="/area/archivio" element={<Usr><Archivio /></Usr>} />
              <Route path="/area/strumenti" element={<Usr><CreaFattura portale /></Usr>} />
              <Route path="/area/archivio/:id" element={<Usr><ArchivioDettaglio /></Usr>} />
              <Route path="/area/etichette/:id" element={<Usr><EtichettaDettaglio /></Usr>} />
              <Route path="/area/acquista" element={<Usr><Acquista /></Usr>} />
              <Route path="/area/assistenza" element={<Usr><UserAssistenza /></Usr>} />
              <Route path="/area/assistenza/nuovo" element={<Usr><UserAssistenzaNuovo /></Usr>} />
              <Route path="/area/assistenza/:id" element={<Usr><UserAssistenzaDettaglio /></Usr>} />
              <Route path="/area/profilo" element={<Usr><UserProfilo /></Usr>} />

              {/* Rientro dalla cassa Tagadapay (28-10-2026): «Custom Thank-You URL» del negozio */}
              <Route path="/pagamento/esito" element={<PagamentoEsito />} />

              {/* Banca dati dettagli per user */}
              <Route path="/area/norma-federale/:id" element={<Usr><NormaDettaglio /></Usr>} />
              <Route path="/area/norma-cantonale/:id" element={<Usr><NormaDettaglio /></Usr>} />
              <Route path="/area/norma-ue/:id" element={<Usr><NormaDettaglio /></Usr>} />
              <Route path="/area/sentenza-ch/:id" element={<Usr><SentenzaDettaglio fonte="ch" /></Usr>} />
              <Route path="/area/sentenza-ue/:id" element={<Usr><SentenzaDettaglio fonte="ue" /></Usr>} />
              <Route path="/area/prassi-ch/:id" element={<Usr><PrassiDettaglio /></Usr>} />

              {/* Verifica identità (per diventare avvocato) */}
              <Route path="/verifica" element={<Usr><UserVerifica /></Usr>} />
              <Route path="/verifica/stato" element={<Usr><UserVerificaStato /></Usr>} />

              {/* ═══════════════════════════════════════════════════════
                REDIRECT (retro-compatibilità)
                ═══════════════════════════════════════════════════════ */}
              <Route path="/pagamenti" element={<Navigate to="/fatturazione" replace />} />
              <Route path="/abbonamenti" element={<Navigate to="/area/acquista" replace />} />
              <Route path="/abbonamenti/checkout" element={<Navigate to="/area/acquista" replace />} />
              <Route path="/normativa" element={<Navigate to="/banca-dati" replace />} />

              {/* Vecchie rotte ricerche/:id → etichette/:id (canonical change) */}
              <Route path="/ricerche/:id" element={<RicercheToEtichetta />} />
              <Route path="/area/ricerche/:id" element={<AreaRicercheToEtichetta />} />
              <Route path="/etichette" element={<Navigate to="/ricerche" replace />} />
              <Route path="/area/etichette" element={<Navigate to="/area/ricerche" replace />} />

              {/* Vecchie rotte /user/* → /area/* */}
              <Route path="/user/assistenza" element={<Navigate to="/area/assistenza" replace />} />
              <Route path="/user/assistenza/nuovo" element={<Navigate to="/area/assistenza/nuovo" replace />} />
              <Route path="/user/assistenza/:id" element={<UserRedirectAssistenza />} />
              <Route path="/user/profilo" element={<Navigate to="/area/profilo" replace />} />

              {/* ═══════════════════════════════════════════════════════
                FALLBACK
                ═══════════════════════════════════════════════════════ */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  )
}

// ─── Wrapper per /studio condiviso user/avvocato ───
function AvvocatoLayoutOrUser({ children }) {
  const { profile } = useAuth()
  const Layout = profile?.role === 'user'
    ? UserLayout
    : profile?.role === 'fiduciario'
      ? FiduciarioLayout
      : profile?.role === 'progettista'
        ? ProgettistaLayout
        : AvvocatoLayout
  return <Layout>{children}</Layout>
}

// ─── Redirect con param lingua: /:lang/lex-ai → /:lang (Lex AI è fusa nella Home) ───
function RedirectLang({ to = '' }) {
  const { lang } = useParams()
  const lingua = LINGUE_SUPPORTATE.includes(lang) ? lang : LINGUA_DEFAULT
  return <Navigate to={`/${lingua}${to}`} replace />
}

// ─── Redirect dinamico per /user/assistenza/:id → /area/assistenza/:id ───
function UserRedirectAssistenza() {
  const path = window.location.pathname.replace('/user/', '/area/')
  return <Navigate to={path} replace />
}

// ─── Redirect ricerche/:id → etichette/:id (rinominato per chiarezza) ───
function RicercheToEtichetta() {
  const path = window.location.pathname.replace('/ricerche/', '/etichette/')
  return <Navigate to={path} replace />
}
function AreaRicercheToEtichetta() {
  const path = window.location.pathname.replace('/area/ricerche/', '/area/etichette/')
  return <Navigate to={path} replace />
}