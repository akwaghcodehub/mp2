import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Pokemon, PokemonSpecies } from '../types/pokemon';
import { pokemonService } from '../services/pokemonApi';
import './DetailView.css';

const DetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [species, setSpecies] = useState<PokemonSpecies | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchPokemonData = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);

        const pokemonData = await pokemonService.getPokemon(id);
        setPokemon(pokemonData);

        const speciesData = await pokemonService.getPokemonSpecies(id);
        setSpecies(speciesData);

        const listResponse = await pokemonService.getPokemonList(50, 0);
        const pokemonListData = await pokemonService.getMultiplePokemon(
          listResponse.results.map(p => p.name)
        );
        setPokemonList(pokemonListData);

        const index = pokemonListData.findIndex(p => p.id === pokemonData.id);
        setCurrentIndex(index >= 0 ? index : 0);

      } catch (err) {
        setError('Failed to fetch Pokemon data. Please try again.');
        console.error('Error fetching Pokemon:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonData();
  }, [id]);

  const navigateToPokemon = (direction: 'prev' | 'next') => {
    if (pokemonList.length === 0) return;

    let newIndex = currentIndex;
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : pokemonList.length - 1;
    } else {
      newIndex = currentIndex < pokemonList.length - 1 ? currentIndex + 1 : 0;
    }

    const targetPokemon = pokemonList[newIndex];
    if (targetPokemon) {
      navigate(`/pokemon/${targetPokemon.id}`);
    }
  };

  const getStatColor = (statName: string): string => {
    const colors: { [key: string]: string } = {
      'hp': '#ff6b6b',
      'attack': '#ffa726',
      'defense': '#66bb6a',
      'special-attack': '#42a5f5',
      'special-defense': '#ab47bc',
      'speed': '#26c6da'
    };
    return colors[statName] || '#78909c';
  };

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
        <p>Loading Pokemon details...</p>
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error || 'Pokemon not found'}</p>
        <Link to="/" className="back-link">Back to List</Link>
      </div>
    );
  }

  return (
    <div className="detail-view">
      <div className="detail-header">
        <Link to="/" className="back-link">← Back to List</Link>
        <div className="navigation-controls">
          <button
            onClick={() => navigateToPokemon('prev')}
            className="nav-button prev-button"
            disabled={pokemonList.length === 0}
          >
            ← Previous
          </button>
          <button
            onClick={() => navigateToPokemon('next')}
            className="nav-button next-button"
            disabled={pokemonList.length === 0}
          >
            Next →
          </button>
        </div>
      </div>

      <div className="pokemon-detail">
        <div className="pokemon-main-info">
          <div className="pokemon-images">
            <div className="main-image">
              <img
                src={pokemon.sprites.front_default || '/placeholder-pokemon.svg'}
                alt={pokemon.name}
                className="pokemon-main-sprite"
              />
            </div>
            <div className="additional-images">
              {pokemon.sprites.front_shiny && (
                <div className="shiny-image">
                  <img
                    src={pokemon.sprites.front_shiny}
                    alt={`${pokemon.name} shiny`}
                    className="pokemon-shiny-sprite"
                  />
                  <span>Shiny</span>
                </div>
              )}
            </div>
          </div>

          <div className="pokemon-basic-info">
            <h1 className="pokemon-name">
              #{pokemon.id.toString().padStart(3, '0')} {pokemon.name}
            </h1>
            
            <div className="pokemon-types">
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

            <div className="pokemon-stats-grid">
              <div className="stat-item">
                <span className="stat-label">Height:</span>
                <span className="stat-value">{pokemon.height / 10}m</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Weight:</span>
                <span className="stat-value">{pokemon.weight / 10}kg</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Base Experience:</span>
                <span className="stat-value">{pokemon.base_experience}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Order:</span>
                <span className="stat-value">{pokemon.order}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pokemon-detailed-stats">
          <h2>Base Stats</h2>
          <div className="stats-container">
            {pokemon.stats.map((stat, index) => (
              <div key={index} className="stat-bar-container">
                <div className="stat-info">
                  <span className="stat-name">{stat.stat.name.replace('-', ' ')}</span>
                  <span className="stat-value">{stat.base_stat}</span>
                </div>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${(stat.base_stat / 255) * 100}%`,
                      backgroundColor: getStatColor(stat.stat.name)
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pokemon-abilities">
          <h2>Abilities</h2>
          <div className="abilities-list">
            {pokemon.abilities.map((ability, index) => (
              <div key={index} className="ability-item">
                <span className="ability-name">{ability.ability.name}</span>
                {ability.is_hidden && <span className="hidden-ability">(Hidden)</span>}
              </div>
            ))}
          </div>
        </div>

        {species && (
          <div className="pokemon-species-info">
            <h2>Species Information</h2>
            <div className="species-details">
              <div className="species-item">
                <span className="species-label">Capture Rate:</span>
                <span className="species-value">{species.capture_rate}</span>
              </div>
              <div className="species-item">
                <span className="species-label">Base Happiness:</span>
                <span className="species-value">{species.base_happiness}</span>
              </div>
              <div className="species-item">
                <span className="species-label">Hatch Counter:</span>
                <span className="species-value">{species.hatch_counter}</span>
              </div>
              <div className="species-item">
                <span className="species-label">Legendary:</span>
                <span className="species-value">{species.is_legendary ? 'Yes' : 'No'}</span>
              </div>
              <div className="species-item">
                <span className="species-label">Mythical:</span>
                <span className="species-value">{species.is_mythical ? 'Yes' : 'No'}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailView;
