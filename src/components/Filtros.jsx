import React, { useState } from "react";

const Filtros = ({ onFilterChange }) => {
  const categorias = ["Foto", "Videos"];
  const subCategoriasFoto = ["Naturaleza", "Retrato", "Eventos"];

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Foto");
  const [subCategoriaSeleccionada, setSubCategoriaSeleccionada] = useState(null);

  const actualizarFiltros = (categoria, subCategoria = null) => {
    setCategoriaSeleccionada(categoria);
    setSubCategoriaSeleccionada(subCategoria);
    onFilterChange({ categoria, subCategoria });
  };

  const buttonStyle = (active) =>
    `px-4 py-2 rounded-full border transition-all duration-200 ${
      active ? "bg-black text-white" : "bg-white text-black hover:bg-gray-200"
    }`;

  return (
    <div className="flex flex-col gap-4 items-center py-4">
      <div className="flex flex-wrap gap-3">
        {categorias.map(cat => (
          <button
            key={cat}
            className={buttonStyle(categoriaSeleccionada === cat)}
            onClick={() => actualizarFiltros(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {categoriaSeleccionada === "Foto" && (
        <div className="flex flex-wrap gap-3">
          <button
            className={buttonStyle(subCategoriaSeleccionada === null)}
            onClick={() => actualizarFiltros("Foto", null)}
          >
            Todas
          </button>
          {subCategoriasFoto.map(cat => (
            <button
              key={cat}
              className={buttonStyle(subCategoriaSeleccionada === cat)}
              onClick={() => actualizarFiltros("Foto", cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Filtros;
