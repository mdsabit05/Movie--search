import React from 'react'

const searchBar = ({ query, setQuery, search }) => {
 
  return (
      <div className="search-box">
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              search();
            }
          }}
          type="text"
          placeholder="Search movie..."
        />
        <button onClick={search}>Search</button>
      </div>
  )
}

export default searchBar