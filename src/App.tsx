import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Certification from './components/Certification'
import Contact from './components/Contact'
import ThreadDivider from './components/ThreadDivider'

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <ThreadDivider tone="onDark" />
      <About />
      <Skills />
      <Certification />
      <Contact />
    </>
  )
}

export default App
