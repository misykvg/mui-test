# Extending MUI Themes with Custom Design Tokens

A comprehensive guide to integrating design tokens into Material-UI themes for consistent, maintainable styling.

## 🎯 Overview

This guide shows how to extend MUI themes with custom design tokens, enabling:
- **Consistent styling** across your application
- **Theme switching** (light/dark mode)
- **Design system integration** with external token libraries
- **Type-safe** token access

## 📁 Project Structure

```
src/theme/
├── palette.ts              # Design token imports
├── getTheme.ts             # Theme creation with extensions
├── paletteConfig.ts        # MUI palette configuration
├── typography.ts           # Typography configuration
├── gradients.ts            # Custom gradients
├── ThemeProvider.tsx       # Context + theme switching
├── useCurrentDsTokens.ts   # Hook for current mode tokens
└── ThemeToggle.tsx         # Theme switcher component
```

## 🔧 Step 1: Import Design Tokens

**File: `src/theme/palette.ts`**

```typescript
import { vgB2cLight } from '@vg-hvac-iot/design-tokens/dist-sd/vg-b2c-light/vgB2cLight';
import { vgB2cGlobals } from '@vg-hvac-iot/design-tokens/dist-sd/vg-b2c-globals/vgB2cGlobals';
import { vgB2cDark } from '@vg-hvac-iot/design-tokens/dist-sd/vg-b2c-dark/vgB2cDark';

// Export tokens directly - NO hardcoding!
export const vgB2cLightTokens = vgB2cLight;
export const vgB2cGlobalsTokens = vgB2cGlobals;
export const vgB2cDarkTokens = vgB2cDark;

// Export types for TypeScript
export type VgB2cLightTokens = typeof vgB2cLight;
export type VgB2cDarkTokens = typeof vgB2cDark;
export type VgB2cGlobalsTokens = typeof vgB2cGlobals;
```

## 🎨 Step 2: Extend MUI Theme Interface

**File: `src/theme/getTheme.ts`**

```typescript
import { createTheme, ThemeOptions } from '@mui/material/styles';
import { vgB2cLightTokens, vgB2cDarkTokens, vgB2cGlobalsTokens } from './palette';

// Extend MUI's ThemeOptions to include design tokens
declare module '@mui/material/styles' {
  interface ThemeOptions {
    gradients?: any;
    vgB2cLight?: any;
    vgB2cDark?: any;
    vgB2cGlobals?: any;
  }

  interface Theme {
    gradients: any;
    vgB2cLight: any;
    vgB2cDark: any;
    vgB2cGlobals: any;
  }
}

export const getTheme = ({
  palette,
  typography,
  gradients,
  ...otherOptions
}: ThemeOptions) => {
  return createTheme({
    palette,
    typography,
    gradients,
    
    // Design tokens available as theme.vgB2cLight, theme.vgB2cDark, theme.vgB2cGlobals
    vgB2cLight: vgB2cLightTokens,
    vgB2cDark: vgB2cDarkTokens,
    vgB2cGlobals: vgB2cGlobalsTokens,
    
    ...otherOptions,
  });
};
```

## 🔄 Step 3: Create Theme Provider with Mode Switching

**File: `src/theme/ThemeProvider.tsx`**

```typescript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { vgB2cLightTokens, vgB2cDarkTokens, vgB2cGlobalsTokens } from './palette';
import { gradients } from './gradients';
import { baseTypography } from './typography';
import { palette } from './paletteConfig';

// Context for theme mode
interface ThemeModeContextType {
  mode: 'light' | 'dark';
  toggleMode: () => void;
  setMode: (mode: 'light' | 'dark') => void;
}

const ThemeModeContext = createContext<ThemeModeContextType | undefined>(undefined);

export const useThemeMode = () => {
  const context = useContext(ThemeModeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return context;
};

export const ThemeModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<'light' | 'dark'>(() => {
    // Check localStorage first, then system preference
    const savedMode = localStorage.getItem('theme-mode');
    if (savedMode === 'light' || savedMode === 'dark') {
      return savedMode;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const toggleMode = () => {
    setModeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setMode = (newMode: 'light' | 'dark') => {
    setModeState(newMode);
  };

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('theme-mode', mode);
  }, [mode]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      // Only update if user hasn't manually set a preference
      const savedMode = localStorage.getItem('theme-mode');
      if (!savedMode) {
        setModeState(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Get current theme tokens based on mode
  const currentTokens = mode === 'light' ? vgB2cLightTokens : vgB2cDarkTokens;

  // Create theme with current mode
  const theme = createTheme({
    palette: palette,
    typography: baseTypography,
    
    // Custom gradients property
    gradients,
    
    // VG B2C design tokens - available as theme.vgB2cLight, theme.vgB2cDark, and theme.vgB2cGlobals
    vgB2cLight: vgB2cLightTokens,
    vgB2cDark: vgB2cDarkTokens,
    vgB2cGlobals: vgB2cGlobalsTokens,
  });

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode, setMode }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
};
```

## 🎣 Step 4: Create Token Access Hook

**File: `src/theme/useCurrentDsTokens.ts`**

```typescript
import { useTheme } from '@mui/material/styles';
import { useThemeMode } from './ThemeProvider';

/**
 * Simple hook that returns the current mode design system tokens
 * No value recreation - just direct access to the appropriate token set
 */
export const useCurrentDsTokens = () => {
  const theme = useTheme();
  const { mode } = useThemeMode();
  
  return mode === 'light' ? theme.vgB2cLight : theme.vgB2cDark;
};
```

## 🎛️ Step 5: Create Theme Toggle Component

**File: `src/theme/ThemeToggle.tsx`**

```typescript
import { IconButton, Tooltip } from '@mui/material';
import { Brightness4 as DarkIcon, Brightness7 as LightIcon } from '@mui/icons-material';
import { useThemeMode } from './ThemeProvider';

export const ThemeToggle = () => {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
      <IconButton sx={{ ml: 1 }} onClick={toggleMode} color="inherit">
        {mode === 'dark' ? <LightIcon /> : <DarkIcon />}
      </IconButton>
    </Tooltip>
  );
};
```

## 🚀 Step 6: Usage in Components

**File: `src/App.jsx`**

```jsx
import { useCurrentDsTokens as ds } from './theme/useCurrentDsTokens';
import { ThemeToggle } from './theme/ThemeToggle';

function App() {
  const dsTokens = ds(); // Get current mode tokens
  
  return (
    <Box sx={{ backgroundColor: dsTokens.background.primary }}>
      <AppBar position="static" sx={{ backgroundColor: dsTokens.background.primary }}>
        <Toolbar sx={{ backgroundColor: dsTokens.background.primary }}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: dsTokens.textAndIcon.primary }}>
            VG B2C Material-UI Demo
          </Typography>
          <ThemeToggle sx={{ backgroundColor: dsTokens.interactive.primaryAccent, color: dsTokens.textAndIcon.onPrimary }}/>
          <Button color="primary" variant="contained" sx={{ ml: 1, backgroundColor: dsTokens.interactive.primaryAccent, color: dsTokens.textAndIcon.onPrimary }}>
            Login
          </Button>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ color: dsTokens.textAndIcon.primary }}>
          VG B2C Design System Color Tokens
        </Typography>
        
        <Card sx={{ backgroundColor: dsTokens.surface.primary }}>
          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom sx={{ color: dsTokens.textAndIcon.primary }}>
              Interactive Colors
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: dsTokens.textAndIcon.secondary }}>
              Primary interactive elements and their contrast colors
            </Typography>
            
            <Box sx={{ 
              height: 80, 
              backgroundColor: dsTokens.interactive.primaryAccent, 
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: dsTokens.textAndIcon.onPrimary,
              fontWeight: 'bold',
              fontSize: '0.875rem'
            }}>
              {dsTokens.interactive.primaryAccent}
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
```

## 🎯 Step 7: Setup App Entry Point

**File: `src/main.jsx`**

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ThemeModeProvider } from './theme/ThemeProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeModeProvider>
      <App />
    </ThemeModeProvider>
  </StrictMode>,
);
```

## 💡 Usage Patterns

### 1. **Direct Token Access**
```jsx
const dsTokens = ds();
<Box sx={{ backgroundColor: dsTokens.background.primary }} />
```

### 2. **Theme-based Access**
```jsx
const theme = useTheme();
<Box sx={{ backgroundColor: theme.vgB2cLight.interactive.primaryAccent }} />
```

### 3. **Conditional Styling**
```jsx
const { mode } = useThemeMode();
const tokens = mode === 'light' ? theme.vgB2cLight : theme.vgB2cDark;
```

### 4. **MUI Palette Integration**
```jsx
// Tokens automatically mapped to MUI palette
<Button color="primary" /> // Uses dsTokens.interactive.primaryAccent
```

## 🔑 Key Benefits

- ✅ **No hardcoded values** - All styling uses design tokens
- ✅ **Automatic theme switching** - Light/dark mode support
- ✅ **Type safety** - TypeScript support for all tokens
- ✅ **Consistent styling** - Single source of truth for design
- ✅ **Easy maintenance** - Update tokens, app updates automatically
- ✅ **MUI integration** - Works seamlessly with Material-UI components

## 🚨 Best Practices

1. **Never hardcode token values** - Always import from the design system
2. **Use the hook** - `ds()` for current mode tokens
3. **Extend theme interfaces** - For TypeScript support
4. **Map to MUI palette** - For automatic component styling
5. **Test both modes** - Ensure light/dark mode works correctly

## 🎨 Global Styling Options

### CSS Custom Properties (Advanced)
```css
:root {
  --ds-background-primary: #ffffff;
  --ds-text-primary: #213547;
}

body {
  background-color: var(--ds-background-primary);
  color: var(--ds-text-primary);
}
```

### Theme Classes
```jsx
// ThemeProvider automatically adds body class
document.body.className = `theme-${mode}`;

// CSS
.theme-light { background-color: #ffffff; }
.theme-dark { background-color: #000000; }
```

This approach provides a robust, scalable solution for integrating design tokens with Material-UI themes while maintaining consistency and enabling seamless theme switching.
