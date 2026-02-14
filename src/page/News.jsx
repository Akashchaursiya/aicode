import React, { useEffect } from 'react'
import Wraper from '../components/wraper'
import { useNewsContex } from '../components/contex/NewsContext.jsx';

const News = () => {

  const { news, fetchNews } = useNewsContex();

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <Wraper>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3'>
        {news
          .filter((item) => item.urlToImage)
          .map((newsDetails) => (
            <NewsCard key={newsDetails.url} Details={newsDetails} />
          ))}
      </div>
    </Wraper>
  );
}

const NewsCard = ({ Details }) => {
  return (
    <div className="card bg-base-200 shadow-sm">
      <figure>
        <img
          className='w-full aspect-video object-cover'
          src={Details?.urlToImage}
          alt="news"
        />
      </figure>
      <div className="card-body">  
        <h2 className="card-title line-clamp-2">
          {Details?.title}
        </h2>
        <p className='line-clamp-3'>
          {Details?.description}
        </p>
        <div className="card-actions justify-end">
          <button
            onClick={() => window.open(Details?.url, '_blank')}
            className="badge badge-outline cursor-pointer m-3"
          >
            Read More
          </button>
        </div>
      </div>
    </div>
  )
}

export default News;
