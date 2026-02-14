import React, { useEffect, useState } from 'react';
import Wraper from './wraper';
import { useNewsContex } from './contex/NewsContext.jsx';

function Navbar() {

  const [searchValue, setSearchValue] = useState("");
  const { fetchNews } = useNewsContex();

  useEffect(() => {
 

    const delayDebounce = setTimeout(() => {
      fetchNews(`/everything?q=${searchValue}`);
    }, 3000); // debounce 500ms

    return () => clearTimeout(delayDebounce);

  }, [searchValue]);

  return (
    <div className='bg-base-200'>
      <Wraper>
        <div className="navbar bg-base-200 shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl color-primary">News Station</a>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search news..."
              className="input input-bordered w-24 md:w-auto"
            />
          </div>

        </div>
      </Wraper>
    </div>
  );
}

export default Navbar;
