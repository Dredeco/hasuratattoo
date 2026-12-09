import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Studio from './components/Studio.jsx'
import Styles from './components/Styles.jsx'
import Artist from './components/Artist.jsx'
import Reviews from './components/Reviews.jsx'
import ProjectForm from './components/ProjectForm.jsx'
import Aftercare from './components/Aftercare.jsx'
import Visit from './components/Visit.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Studio />
        <Styles />
        <Artist />
        <Reviews />
        <ProjectForm />
        <Aftercare />
        <Visit />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
