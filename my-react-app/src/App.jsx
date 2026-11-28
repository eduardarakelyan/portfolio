import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <main className="portfolio">
              {/*  */}
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App