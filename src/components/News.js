import React, { useEffect, useState } from 'react'
import { Badge } from 'react-bootstrap'
import NewsList from './NewsList'

const News = ({ categories }) => {
  const [articles, setArticles] = useState([])

  useEffect(() => {
    // ✅ FIXED: corrected 'categories' to 'category' (API uses 'category', not 'categories')
    // ✅ FIXED: replaced '$apiKey=' with '&apiKey='
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;

    // ✅ FIXED: error handling - changed bad .then() to .catch()
    fetch(url)
      .then(response => response.json())
      .then(data => setArticles(data.articles || []))
      .catch(err => console.error("Error in Fetching:", err))
  }, [categories])

  return (
    <div>
      <h2 className='text-center mt-3'>
        Breaking <Badge bg='success'>News</Badge>
      </h2>

      {articles?.map((news, index) => {
        return (
          <NewsList
            key={index}
            title={news.title}
            description={news.description}
            src={news.urlToImage}
            url={news.url}
          />
        )
      })}
    </div>
  )
}

export default News