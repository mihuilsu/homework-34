![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Webpack](https://img.shields.io/badge/Webpack-8DD6F9?style=for-the-badge&logo=webpack&logoColor=black)
![Babel](https://img.shields.io/badge/Babel-F9DC3E?style=for-the-badge&logo=babel&logoColor=black)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)


# Webpack Advanced Configuration Project

A production-ready Webpack configuration demonstrating best practices for modern web development.

## Features

- ✅ **File name hashing** - Automatic cache busting with contenthash
- ✅ **Local font support** - Custom fonts with proper loading
- ✅ **Image optimization** - Automatic inline/external handling based on size
- ✅ **CSS integration** - CSS extraction in production, hot reload in development
- ✅ **Vendor splitting** - Optimized external library bundling

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build with optimizations
- `npm run watch` - Watch mode for development

## Project Structure

- `src/` - Source files
  - `index.js` - Main application entry point
  - `styles/` - CSS files
  - `fonts/` - Local font files
  - `images/` - Image assets
- `public/` - Static files

## Technologies

- Webpack 5
- CSS Loader & Mini CSS Extract Plugin
- HTML Webpack Plugin
- Lodash (external library example)

## Configuration Highlights

### File Hashing
All output files include content hash for cache busting:
- JavaScript: `[name].[contenthash:8].js`
- CSS: `[name].[contenthash:8].css`
- Assets: `[name].[hash:8][ext]`

### Image Optimization
- Images < 8kb are inlined as data URLs
- Larger images are emitted as separate files with hashing

### Vendor Splitting
External libraries (node_modules) are automatically split into a separate `vendors` bundle for better caching.
```

## Key Features Explained

### 1. **File Hashing**
- Uses `[contenthash:8]` for JavaScript and CSS files
- Ensures browser cache invalidation when files change

### 2. **Font Support**
- Configured with `asset/resource` type
- Fonts are copied to `dist/fonts/` with hash

### 3. **Image Handling**
- Uses `asset` type for smart handling
- Small images (< 8kb) are inlined
- Large images are separate files

### 4. **CSS Integration**
- Development: style-loader for hot reload
- Production: MiniCssExtractPlugin for extraction

### 5. **Vendor Optimization**
- Automatic code splitting for node_modules
- Separate vendor bundle for better caching