# MS Home - Professional Home Services Platform

A responsive web application built with Next.js, TypeScript, Tailwind CSS, and Redux Toolkit for home service management.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Component-Based Architecture**: Reusable components for better maintainability
- **Redux Toolkit Integration**: State management with async API calls
- **API Integration**: External API integration with error handling
- **Modern UI/UX**: Clean and professional design with smooth animations
- **TypeScript**: Full type safety throughout the application
- **SEO Optimized**: Meta tags and semantic HTML structure

## 🛠 Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4.0
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Font**: Inter (Google Fonts)

## 📁 Project Structure

```
src/
├── api/                 # API client and service calls
│   ├── client.ts       # Axios configuration and interceptors
│   ├── services.ts     # API endpoint functions
│   └── index.ts        # API exports
├── components/         # Reusable components
│   ├── ui/            # UI components (Button, Card, etc.)
│   ├── sections/      # Page sections (Header, Services, etc.)
│   └── ReduxProvider.tsx
├── store/             # Redux store configuration
│   ├── photosSlice.ts # Photos state management
│   ├── commentsSlice.ts # Comments state management
│   ├── hooks.ts       # Typed Redux hooks
│   └── index.ts       # Store configuration
├── types/             # TypeScript type definitions
├── routes/            # Route configuration and permissions
└── app/              # Next.js app directory
    ├── layout.tsx    # Root layout
    ├── page.tsx      # Home page
    └── globals.css   # Global styles
```

## 🏗 API Integration

The application integrates with two external APIs:

### Photos API
- **Endpoint**: `https://jsonplaceholder.typicode.com/photos`
- **Usage**: Displays service images in the carousel
- **Redux Slice**: `photosSlice.ts`

### Comments API
- **Endpoint**: `https://jsonplaceholder.typicode.com/comments`
- **Usage**: Available for future testimonials/reviews
- **Redux Slice**: `commentsSlice.ts`

## 🎨 UI Components

### Sections
1. **Header Section**: Navigation, hero content, and service highlights
2. **Services Section**: Grid of available services with icons
3. **Booked Services**: Interactive carousel showing popular services

### Reusable Components
- **Button**: Multiple variants (primary, secondary, outline, ghost)
- **Card**: Flexible card component with hover effects
- **LoadingSpinner**: Loading states for async operations

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com
NEXT_PUBLIC_PHOTOS_ENDPOINT=/photos
NEXT_PUBLIC_COMMENTS_ENDPOINT=/comments
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column)
- **Tablet**: 640px - 1024px (2-3 columns)
- **Desktop**: > 1024px (4-5 columns)
- **Large Desktop**: > 1280px (optimized spacing)

## 🎯 Key Features

### Carousel Implementation
- **Auto-sliding**: Automatic progression every 3 seconds
- **Manual Navigation**: Previous/Next arrows and dot indicators
- **Responsive**: Adjusts items per view based on screen size
- **Touch-friendly**: Optimized for mobile interactions

### State Management
- **Redux Toolkit**: Modern Redux with reduced boilerplate
- **Async Thunks**: Handles API calls with loading and error states
- **Type Safety**: Fully typed Redux hooks and selectors

### Error Handling
- **API Interceptors**: Centralized error handling
- **User Feedback**: Clear error messages to users
- **Retry Logic**: Built-in retry mechanisms for failed requests

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd productdesign
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

### Build Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Type checking
npx tsc --noEmit

# Lint code
npx eslint src/
```

## 🎨 Customization

### Tailwind Configuration
Modify `tailwind.config.ts` to customize:
- Color palette
- Typography scales
- Spacing system
- Animation timings

### Component Styling
All components use Tailwind CSS classes and support:
- Custom className props
- Variant-based styling
- Responsive modifiers
- State-based styling (hover, focus, etc.)

## 🔍 Performance Optimizations

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting by Next.js
- **CSS Optimization**: Tailwind CSS purging unused styles
- **Bundle Analysis**: Built-in bundle analyzer support

## 🧪 Development Guidelines

### Component Development
1. Use TypeScript for all components
2. Implement proper error boundaries
3. Follow accessibility guidelines (WCAG 2.1)
4. Write responsive designs mobile-first
5. Use semantic HTML elements

### State Management
1. Use Redux Toolkit for complex state
2. Keep API calls in async thunks
3. Implement proper error handling
4. Use typed hooks throughout

### Styling Guidelines
1. Use Tailwind CSS utility classes
2. Create reusable component variants
3. Implement consistent spacing
4. Follow design system principles

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**
   - Check TypeScript errors: `npx tsc --noEmit`
   - Verify all imports are correct
   - Ensure environment variables are set

2. **API Connection Issues**
   - Verify API endpoints in `.env.local`
   - Check network connectivity
   - Review API response format

3. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check for conflicting CSS rules
   - Verify responsive breakpoints

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Email: support@mshome.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
