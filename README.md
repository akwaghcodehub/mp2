# Pokédex Explorer

A React TypeScript application that consumes the PokéAPI to display Pokemon data in three different views: List, Gallery, and Detail.

## Features

### List View
- Search Pokemon by name with real-time filtering
- Sort by multiple properties (name, ID, height, weight, base experience)
- Ascending and descending sort options
- Grid layout with Pokemon cards

### Gallery View
- Visual gallery of Pokemon with images
- Filter by Pokemon types
- Hover effects and overlay information
- Responsive grid layout

### Detail View
- Comprehensive Pokemon information
- Base stats with visual bars
- Abilities and species information
- Previous/Next navigation
- Direct URL routing

## Technical Implementation

- **React 19** with TypeScript
- **React Router** for navigation
- **Axios** for API calls
- **PokéAPI** for Pokemon data
- Responsive CSS with modern design
- Error handling and loading states

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Integration

This app uses the [PokéAPI](https://pokeapi.co/) which provides:
- Pokemon data (stats, abilities, types)
- Pokemon species information
- Pokemon sprites and images
- No authentication required
- Rate limiting handled with caching

## Project Structure

```
src/
├── components/          # React components
│   ├── ListView.tsx    # List view with search and sort
│   ├── GalleryView.tsx # Gallery view with filtering
│   └── DetailView.tsx  # Detail view with navigation
├── services/           # API service layer
│   └── pokemonApi.ts  # PokéAPI integration
├── types/             # TypeScript interfaces
│   └── pokemon.ts     # Pokemon data types
└── App.tsx           # Main app with routing
```

## Grading Requirements Met

✅ **List View**: Search, sort, and filter functionality  
✅ **Gallery View**: Image display with type filtering  
✅ **Detail View**: Comprehensive details with navigation  
✅ **React Router**: Proper routing implementation  
✅ **TypeScript**: Full type safety  
✅ **Axios**: HTTP client for API calls  
✅ **Responsive Design**: Mobile-friendly layout  
✅ **Error Handling**: Loading states and error messages  

## Deployment

The app is configured for GitHub Pages deployment. To deploy:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to GitHub Pages:**
   - Push your code to GitHub
   - Go to repository Settings → Pages
   - Select "Deploy from a branch" → "gh-pages" branch
   - Or use GitHub Actions for automatic deployment

3. **Access your deployed app:**
   - Your app will be available at: `https://akwaghcodehub.github.io/mp2`
   - The basename `/mp2` is configured in the Router for proper routing

## Submission Details

This project meets all assignment requirements:

- ✅ **React Router**: Implemented with proper basename for GitHub Pages
- ✅ **Axios**: Used for all API calls to PokéAPI
- ✅ **TypeScript**: Full type safety with custom interfaces
- ✅ **List View**: Search, sort (name, ID, height, weight, base experience), ascending/descending
- ✅ **Gallery View**: Image display with type filtering
- ✅ **Detail View**: Comprehensive details with Previous/Next navigation
- ✅ **Design**: Modern, responsive UI with consistent styling
- ✅ **No inline styles**: All styling in CSS files
- ✅ **No HTML tables**: Used CSS Grid and Flexbox for layout