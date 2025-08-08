import React, { useState } from 'react';
import Presentacion from "../components/Presentacion";
import Filtros from "../components/Filtros";
import Galeria from "../components/Galeria";
import { portfolioItems } from "../data/portfolioItems";

const Portfolio = () => {
  const [filters, setFilters] = useState({
    categoria: "Foto",
    subCategoria: null,
  });

  const filteredItems = portfolioItems.filter(item => {
    if (filters.categoria === "Foto") {
      if (item.type !== "foto") return false;
      if (filters.subCategoria && item.category !== filters.subCategoria) return false;
      return true;
    }
    if (filters.categoria === "Videos") {
      return item.type === "video";
    }
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      <Presentacion />
      <div className='bg-[#FFFFF1] pt-5'>
        <h2 className='text-center text-[30px]'>Galería</h2>
        <Filtros onFilterChange={setFilters} />
        <Galeria filteredItems={filteredItems} />
      </div>
    </div>
  );
};

export default Portfolio;
