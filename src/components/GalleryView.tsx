import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Pokemon } from '../types/pokemon';
import { pokemonService } from '../services/pokemonApi';
import './GalleryView.css';

const GalleryView: React.FC = () => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [availableTypes, setAvailableTypes] = useState<string[]>([]);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pokemonService.getPokemonList(100, 0);
        const pokemonData = await pokemonService.getMultiplePokemon(
          response.results.map(p => p.name)
        );
        setPokemonList(pokemonData);

        const types = new Set<string>();
        pokemonData.forEach(pokemon => {
          pokemon.types.forEach(type => {
            types.add(type.type.name);
          });
        });
        setAvailableTypes(Array.from(types).sort());
      } catch (err) {
        setError('Failed to fetch Pokemon data. Please try again.');
        console.error('Error fetching Pokemon:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  const filteredPokemon = useMemo(() => {
    if (selectedTypes.length === 0) {
      return pokemonList;
    }

    return pokemonList.filter(pokemon =>
      pokemon.types.some(type => selectedTypes.includes(type.type.name))
    );
  }, [pokemonList, selectedTypes]);

  const handleTypeToggle = (type: string) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSelectedTypes([]);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading Pokemon Gallery...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="gallery-view">
      <div className="gallery-header">
        <h1>Pokemon Gallery</h1>
        <div className="filter-section">
          <h3>Filter by Type:</h3>
          <div className="type-filters">
            {availableTypes.map(type => (
              <button
                key={type}
                onClick={() => handleTypeToggle(type)}
                className={`type-filter-btn ${selectedTypes.includes(type) ? 'active' : ''}`}
              >
                {type}
              </button>
            ))}
          </div>
          {selectedTypes.length > 0 && (
            <button onClick={clearFilters} className="clear-filters-btn">
              Clear Filters
            </button>
          )}
        </div>
      </div>

      <div className="gallery-grid">
        {filteredPokemon.map((pokemon) => (
          <Link
            key={pokemon.id}
            to={`/pokemon/${pokemon.id}`}
            className="gallery-item"
          >
            <div className="gallery-image-container">
              <img
                src={pokemon.sprites.front_default || pokemon.sprites.front_shiny || '/placeholder-pokemon.svg'}
                alt={pokemon.name}
                className="gallery-image"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/placeholder-pokemon.svg';
                }}
              />
              <div className="gallery-overlay">
                <div className="pokemon-info">
                  <h3 className="pokemon-name">
                    #{pokemon.id.toString().padStart(3, '0')}
                  </h3>
                  <h4 className="pokemon-name">{pokemon.name}</h4>
                  <div className="pokemon-types">
                    {pokemon.types.map((type, index) => (
                      <span key={index} className={`type-badge type-${type.type.name}`}>
                        {type.type.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredPokemon.length === 0 && selectedTypes.length > 0 && (
        <div className="no-results">
          <p>No Pokemon found with the selected types</p>
          <button onClick={clearFilters} className="clear-filters-btn">
            Clear Filters
          </button>
        </div>
      )}

      <div className="gallery-stats">
        <p>
          Showing {filteredPokemon.length} of {pokemonList.length} Pokemon
          {selectedTypes.length > 0 && ` (filtered by: ${selectedTypes.join(', ')})`}
        </p>
      </div>
    </div>
  );
};

export default GalleryView;
