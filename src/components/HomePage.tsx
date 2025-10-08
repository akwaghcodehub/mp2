import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pokemonService } from '../services/pokemonApi';
import { Pokemon } from '../types/pokemon';
import './HomePage.css';

interface PokemonStats {
  totalPokemon: number;
  totalTypes: number;
  featuredPokemon: Pokemon[];
}

const HomePage: React.FC = () => {
  const [stats, setStats] = useState<PokemonStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);

        const listResponse = await pokemonService.getPokemonList(50, 0);
        
        const featuredIds = [1, 25, 150, 151, 6, 9];
        const featuredPokemon = await pokemonService.getMultiplePokemon(featuredIds);

        const uniqueTypes = new Set<string>();
        featuredPokemon.forEach(pokemon => {
          pokemon.types.forEach(type => {
            uniqueTypes.add(type.type.name);
          });
        });

        setStats({
          totalPokemon: listResponse.count,
          totalTypes: uniqueTypes.size,
          featuredPokemon
        });

      } catch (err) {
        setError('Failed to fetch Pokemon statistics');
        console.error('Error fetching stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const getTypeColor = (typeName: string): string => {
    const colors: { [key: string]: string } = {
      'normal': '#a8a878',
      'fire': '#f08030',
      'water': '#6890f0',
      'electric': '#f8d030',
      'grass': '#78c850',
      'ice': '#98d8d8',
      'fighting': '#c03028',
      'poison': '#a040a0',
      'ground': '#e0c068',
      'flying': '#a890f0',
      'psychic': '#f85888',
      'bug': '#a8b820',
      'rock': '#b8a038',
      'ghost': '#705898',
      'dragon': '#7038f8',
      'dark': '#705848',
      'steel': '#b8b8d0',
      'fairy': '#ee99ac'
    };
    return colors[typeName] || '#68a090';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading Pokemon World...</p>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error || 'Failed to load statistics'}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="homepage">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to the <span className="highlight">Pokemon World...</span>
          </h1>
          <p className="hero-subtitle">
            Discover, explore, and learn about your favorite Pokemon.
          </p>
          <div className="hero-actions">
            <Link to="/list" className="cta-button primary">
              Pokemon List
            </Link>
            <Link to="/gallery" className="cta-button secondary">
              Pokemon Gallery
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="pokemon-showcase">
            {stats.featuredPokemon.slice(0, 3).map((pokemon, index) => (
              <div key={pokemon.id} className="showcase-pokemon" style={{ animationDelay: `${index * 0.2}s` }}>
                <img
                  src={pokemon.sprites.front_default || '/placeholder-pokemon.svg'}
                  alt={pokemon.name}
                  className="showcase-sprite"
                />
                <span className="showcase-name">{pokemon.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <h2 className="section-title">Featured Pokémon</h2>
        <div className="featured-grid">
          {stats.featuredPokemon.map((pokemon) => (
            <Link key={pokemon.id} to={`/pokemon/${pokemon.id}`} className="featured-card">
              <div className="featured-image">
                <img
                  src={pokemon.sprites.front_default || '/placeholder-pokemon.svg'}
                  alt={pokemon.name}
                  className="featured-sprite"
                />
              </div>
              <div className="featured-info">
                <h3 className="featured-name">
                  #{pokemon.id.toString().padStart(3, '0')} {pokemon.name}
                </h3>
                <div className="featured-types">
                  {pokemon.types.map((type, index) => (
                    <span
                      key={index}
                      className="type-badge"
                      style={{ backgroundColor: getTypeColor(type.type.name) }}
                    >
                      {type.type.name}
                    </span>
                  ))}
                </div>
                <div className="featured-stats">
                  <span>Height: {pokemon.height / 10}m</span>
                  <span>Weight: {pokemon.weight / 10}kg</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
