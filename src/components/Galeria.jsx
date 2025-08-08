import React, { useState } from 'react';
import Masonry from 'react-masonry-css';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import 'yet-another-react-lightbox/plugins/captions.css';

import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Captions from 'yet-another-react-lightbox/plugins/captions';

const Galeria = ({ filteredItems }) => {
  const [index, setIndex] = useState(-1); // -1 cierra el lightbox

  const images = filteredItems.map((item) => ({
    src: item.full,
    title: item.category,
    description: item.category,
  }));

  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1,
  };

  return (
    <div className="px-6">
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {filteredItems.map((item, i) => (
          <img
            key={item.id}
            src={item.thumb}
            alt={item.category}
            className="rounded-lg w-full object-cover cursor-pointer"
            onClick={() => setIndex(i)}
          />
        ))}
      </Masonry>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={images}
        plugins={[Thumbnails, Captions]}
      />
    </div>
  );
};

export default Galeria;
