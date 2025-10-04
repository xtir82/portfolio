import './App.css'
import Hero from './components/Hero'
import ContactForm from './components/Navbar/ContactForm'
import Navbar from './components/Navbar/Navbar'

function App() {
  return (
    <>
      <body>
        <header>
          <Navbar />
          <Hero />
        </header>

        <ContactForm />
      </body>
    </>
  )
}

export default App
