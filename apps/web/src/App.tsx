import ContactForm from './components/ContactForm'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-2">
          Get in Touch
        </h1>
        <p className="text-center text-slate-500 mb-8">
          We'd love to hear from you. Fill out the form below and we'll get back to you soon.
        </p>
        <ContactForm />
      </div>
    </div>
  )
}

export default App

