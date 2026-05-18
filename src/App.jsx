import { useState } from 'react'

import SearchBar from './components/SearchBar'
import FoodList from './components/FoodList'

function App() {

  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  // NEW STATE
  const [searched, setSearched] = useState(false)

  const handleSearch = async (query) => {

    setLoading(true)

    // user searched
    setSearched(true)

    try {

      const url =
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`

      const response = await fetch(url)

      const data = await response.json()

      const filteredProducts =
        data.products.filter(
          (p) =>
            p.product_name &&
            p.product_name.trim() !== ''
        )

      setResults(filteredProducts)

    } catch (error) {

      console.error(error)

    } finally {

      setLoading(false)

    }
  }

  return (

    <div className="container">

      <h1>🥗 FoodFacts</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading...</p>}

      {/* Before Search */}
      {!loading && !searched && (
        <p>
          Search for a food above
          to see its nutrition info.
        </p>
      )}

      {/* After Search */}
      {!loading && searched && (
        <FoodList products={results} />
      )}

    </div>

  )
}

export default App