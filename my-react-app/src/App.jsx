import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Banner from './components/Banner'
import SearchBar from './components/SearchBar'
import Projects from './components/Projects'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <main className="portfolio container-fluid p-4 vh-100">
              {/*  */}
              <div className='row h-100'>
                <div className='p-2 h-100 bg-success-subtle col-3'>
                  {/* put a search bar component here */}
                  <SearchBar />
                  {/* this container will hold the results of the search s  */}
                </div>
                <div className='p-2 h-100 bg-body-secondary col-9 d-flex flex-column'>
                  {/* put a banner component here */}
                  <Banner />
                  {/* this will hold the banner and the project container */}
                  <Projects />
                </div>
              </div>
              
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App