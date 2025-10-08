import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Pokemon, SortOption } from '../types/pokemon';
import { pokemonService } from '../services/pokemonApi';
import styles from './ListView.module.css';

const ListView: React.FC = () => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<SortOption>({
    property: 'name',
    direction: 'asc'
  });

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pokemonService.getPokemonList(50, 0);
        const pokemonData = await pokemonService.getMultiplePokemon(
          response.results.map(p => p.name)
        );
        setPokemonList(pokemonData);
      } catch (err) {
        setError('Failed to fetch Pokemon data. Please try again.');
        console.error('Error fetching Pokemon:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  const filteredAndSortedPokemon = useMemo(() => {
    let filtered = pokemonList.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      let aValue: any = a[sortOption.property];
      let bValue: any = b[sortOption.property];

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOption.direction === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [pokemonList, searchQuery, sortOption]);

  const handleSortChange = (property: keyof Pokemon) => {
    setSortOption(prev => ({
      property,
      direction: prev.property === property && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading Pokemon...</p>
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
    <div className={styles.listView}>
      <div className={styles.listHeader}>
        <h1>Pokemon List</h1>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search Pokemon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.sortContainer}>
          <label htmlFor="sort-select">Sort by:</label>
          <select
            id="sort-select"
            value={sortOption.property}
            onChange={(e) => handleSortChange(e.target.value as keyof Pokemon)}
            className={styles.sortSelect}
          >
            <option value="name">Name</option>
            <option value="id">ID</option>
            <option value="height">Height</option>
            <option value="weight">Weight</option>
            <option value="base_experience">Base Experience</option>
          </select>
          <button
            onClick={() => setSortOption(prev => ({
              ...prev,
              direction: prev.direction === 'asc' ? 'desc' : 'asc'
            }))}
            className={styles.sortDirectionBtn}
          >
            {sortOption.direction === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className={styles.pokemonGrid}>
        {filteredAndSortedPokemon.map((pokemon) => (
          <Link
            key={pokemon.id}
            to={`/pokemon/${pokemon.id}`}
            className={styles.pokemonCard}
          >
            <div className={styles.pokemonImage}>
              <img
                src={pokemon.sprites.front_default || '/placeholder-pokemon.svg'}
                alt={pokemon.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/placeholder-pokemon.svg';
                }}
              />
            </div>
            <div className={styles.pokemonInfo}>
              <h3 className={styles.pokemonName}>
                #{pokemon.id.toString().padStart(3, '0')} {pokemon.name}
              </h3>
              <div className={styles.pokemonTypes}>
                {pokemon.types.map((type, index) => (
                  <span key={index} className={`${styles.typeBadge} ${styles[`type${type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}`]}`}>
                    {type.type.name}
                  </span>
                ))}
              </div>
              <div className={styles.pokemonStats}>
                <span>Height: {pokemon.height / 10}m</span>
                <span>Weight: {pokemon.weight / 10}kg</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredAndSortedPokemon.length === 0 && searchQuery && (
        <div className={styles.noResults}>
          <p>No Pokemon found matching "{searchQuery}"</p>
        </div>
      )}
    </div>
  );
};

export default ListView;
