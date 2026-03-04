import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Cars from './components/Car.jsx';
import Cars from './components/Cars.jsx';

function App() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  const fetchCars = async () => {
    setLoading(true);

    try{
      const url = query ? `https://github.com/DanielSikora/APICars` : 'https://rickandmortyapi.com/api/character';

      const response = await fetch(url);
      const data = await response.json();

      if(data.results)
      {
        setCars(data.results);
      }
      else
      {
        setCars([]);
      }
    }
    catch(error)
    {
      console.error("Błąd podczas pobierania danych:", error);
    }
    finally
    {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchCars();
    }, 500);
    
    return () => clearTimeout(timeoutId);
  }, [query]);

  const deleteCar = async (id) => {
    await fetch(`${url}/${id}`, { method: "DELETE" });
    fetchCars();
  };

  return (
    
      <div className="container">
        
        
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold">Samochody</h1>
            <Cars
                      cars={cars}
                      loading={loading}
                      onDelete={deleteCar}
            />
          </div>
        </div>
        </div>
    
  )
}

export default App
