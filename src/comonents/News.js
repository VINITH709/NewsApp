// import React, { useEffect, useState } from 'react'
// import { Badge } from 'react-bootstrap'
// import NewsList from './NewsList'

// const News = ({ categories }) => {
//     const [articles, setArticles] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         if (!categories) return;
        
//         setLoading(true);
//         setError(null);
        
//         let url = `https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;
        
//         fetch(url)
//             .then(response => {
//                 if (!response.ok) {
//                     throw new Error(`HTTP error! status: ${response.status}`);
//                 }
//                 return response.json();
//             })
//             .then(data => {
//                 setArticles(data.articles || []);
//                 setLoading(false);
//             })
//             .catch(err => {
//                 console.error("Error in Fetching:", err);
//                 setError(err.message);
//                 setLoading(false);
//             });

//     }, [categories]);

//     if (loading) {
//         return (
//             <div className="text-center mt-5">
//                 <div className="spinner-border text-primary" role="status">
//                     <span className="visually-hidden">Loading...</span>
//                 </div>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="text-center mt-5">
//                 <div className="alert alert-danger" role="alert">
//                     Error loading news: {error}
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div>
//             <h2 className='text-center mt-3'>Breaking <Badge bg='success'>News</Badge></h2>
            
//             {articles.length === 0 ? (
//                 <div className="text-center mt-5">
//                     <p>No articles found for this category.</p>
//                 </div>
//             ) : (
//                 articles.map((news, index) => (
//                     <NewsList 
//                         key={index}
//                         title={news.title}
//                         description={news.description}
//                         src={news.urlToImage}
//                         url={news.url}
//                     />
//                 ))
//             )}
//         </div>
//     );
// };

// export default News

import React, { useEffect, useState } from 'react'
import { Badge } from 'react-bootstrap'
import NewsList from './NewsList'

const News = ({ categories }) => {
  const [articles, setArticles] = useState([])

  useEffect(() => {
  
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`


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
