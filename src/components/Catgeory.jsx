import React from 'react'
import Wraper from './wraper'
import { useNewsContex } from './contex/NewsContext.jsx';

const Catgeory = () => {

  const { fetchNews } = useNewsContex();

  const categories = [
    'business',
    'entertainment',
    'general',
    'health',
    'science',
    'sports',
    'technology'
  ];

  const handleClick = (category) => {
    fetchNews(`/everything?q=${category}`);
  };

  return (
    <Wraper>
      <div className='m-auto flex justify-center gap-3 my-4 flex-wrap'>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleClick(category)}
            className="btn btn-primary"
          >
            {category}
          </button>
        ))}
      </div>
    </Wraper>
  )
}

export default Catgeory
