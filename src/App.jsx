import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Grid,
  Box,
  Button
} from '@mui/material'
import { SampleCard } from '../component/SampleCard'
import { ThemeToggle } from './theme/ThemeToggle'
import { useThemeMode } from './theme/ThemeProvider'

  function App() {
  const { tokens } = useThemeMode();
  
  return (
    <Box sx={{ flexGrow: 1, backgroundColor: tokens.background.primary }}>
      <AppBar position="static" sx={{ backgroundColor: tokens.background.primary }}>
      <SampleCard title="VG B2C Material-UI Demo" description="Showcasing color tokens from your custom palette extension" />

        <Toolbar sx={{ backgroundColor: tokens.background.primary }}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: tokens.textAndIcon.primary }}>
            VG B2C Material-UI Demo
          </Typography>
          <ThemeToggle sx={{ backgroundColor: tokens.interactive.primaryAccent, color: tokens.textAndIcon.onPrimary }}/>
          <Button color="primary" variant="contained" sx={{ ml: 1, backgroundColor: tokens.interactive.primaryAccent, color: tokens.textAndIcon.onPrimary }}>Login</Button>
        </Toolbar>
      </AppBar>
        
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ color: tokens.textAndIcon.primary }}>
            VG B2C Design System Color Tokens
          </Typography>
          <Typography variant="body1" align="center" sx={{ mb: 4, color: tokens.textAndIcon.secondary }}>
            Showcasing color tokens from your custom palette extension
          </Typography>
          
          {/* Interactive Colors */}
          <Grid container spacing={3} sx={{ mt: 2, backgroundColor: tokens.background.primary }}>
            <Grid item xs={12}>
              <Card sx={{ backgroundColor: tokens.surface.primary }}>
                <CardContent>
                  <Typography variant="h5" component="h2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                    Interactive Colors
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 3, color: tokens.textAndIcon.secondary }}>
                    Primary interactive elements and their contrast colors
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Primary Accent
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 80, 
                            backgroundColor: tokens.interactive.primaryAccent, 
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onPrimary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.interactive.primaryAccent}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Secondary
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 80, 
                            backgroundColor: tokens.interactive.secondary, 
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onSecondary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.interactive.secondary}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Destructive
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 80, 
                            backgroundColor: tokens.interactive.primaryDestructive, 
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onPrimary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                            {tokens.interactive.primaryDestructive}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2, backgroundColor: tokens.surface.primary }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Accent
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 80, 
                            backgroundColor: tokens.textAndIcon.accent, 
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onPrimary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.textAndIcon.accent}
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          
          {/* Text & Icon Colors */}
          <Grid container spacing={3} sx={{ mt: 4, backgroundColor: tokens.background.primary }}>
            <Grid item xs={12}>
              <Card sx={{ backgroundColor: tokens.surface.primary }}>
                <CardContent>
                  <Typography variant="h5" component="h2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                    Text & Icon Colors
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 3, color: tokens.textAndIcon.secondary }}>
                    Text colors and their usage contexts
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={4}>
                      <Box sx={{ mb: 2, backgroundColor: tokens.surface.primary }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Primary Text
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.textAndIcon.primary,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.background.primary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.textAndIcon.primary}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={4}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Secondary Text
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.textAndIcon.secondary,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.background.primary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.textAndIcon.secondary}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={4}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          On Primary
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.textAndIcon.onPrimary,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.interactive.primaryAccent,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.textAndIcon.onPrimary}
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          
          {/* Background & Surface Colors */}
          <Grid container spacing={3} sx={{ mt: 4, backgroundColor: tokens.background.primary }}>
            <Grid item xs={12}>
              <Card sx={{ backgroundColor: tokens.surface.primary }}>
                <CardContent>
                  <Typography variant="h5" component="h2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                    Background & Surface Colors
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 3, color: tokens.textAndIcon.secondary }}>
                    Background and surface colors for different contexts
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={4}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Background Primary
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.background.primary,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.primary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem',
                            border: `1px solid ${tokens.border.default}`
                          }}
                        >
                          {tokens.background.primary}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={4}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Surface Primary
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.surface.primary,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.primary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem',
                            border: `1px solid ${tokens.border.default}`
                          }}
                        >
                          {tokens.surface.primary}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={4}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          On Secondary
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.textAndIcon.onSecondary,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.interactive.secondary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.textAndIcon.onSecondary}
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          
          {/* Border Colors */}
          <Grid container spacing={3} sx={{ mt: 4, backgroundColor: tokens.background.primary }}>
            <Grid item xs={12}>
              <Card sx={{ backgroundColor: tokens.surface.primary }}>
                <CardContent>
                  <Typography variant="h5" component="h2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                    Border Colors
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 3, color: tokens.textAndIcon.secondary }}>
                    Border colors for different states and contexts
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Default Border
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.border.default,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onPrimary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.border.default}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Active Border
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.border.active,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onPrimary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.border.active}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Focus Border
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.border.focus,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onPrimary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.border.focus}
                        </Box>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ color: tokens.textAndIcon.primary }}>
                          Accent Border
                        </Typography>
                        <Box 
                          sx={{ 
                            height: 60, 
                            backgroundColor: tokens.border.accent,
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: tokens.textAndIcon.onPrimary,
                            fontWeight: 'bold',
                            fontSize: '0.875rem'
                          }}
                        >
                          {tokens.border.accent}
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
  )
}

export default App
