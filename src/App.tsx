import './App.css'
import Footer from '@/components/Footer'

function App() {
  return (
    <div className="app">
      <header className="app__hero">
        <p className="app__eyebrow">Chit Fund Management</p>
        <h1 className="app__title">Frontend scaffold ready.</h1>
        <p className="app__subtitle">
          We will now layer authentication, role-aware dashboards, and full CRUD flows against the Spring APIs.
        </p>
      </header>
      <Footer />
    </div>
  )
}

export default App
