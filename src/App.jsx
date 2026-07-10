import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Movies from './pages/Movies/Movies'
import MovieDetail from './pages/MovieDetail/MovieDetail'
import Layout from './components/Layout/Layout'
import './App.css'

function App() {
 

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout/> }>
          <Route index element={<Home />} />
          <Route path="movies" element={<Movies />} />
          <Route path="movies/:movieId" element={<MovieDetail />} />
        </Route>
      </Routes>
    </>
  );
}

export default App
