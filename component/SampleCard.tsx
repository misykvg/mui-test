import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { useThemeMode } from '../src/theme/ThemeProvider';

export const SampleCard = ({ title, description }: { title: string, description: string }) => {
  const { tokens } = useThemeMode();
  
  return (
    <Card sx={{ backgroundColor: tokens.surface.primary, border: `1px solid ${tokens.border.default}` }}>
      <CardContent>
        <Typography variant="h5" component="h2" sx={{ color: tokens.textAndIcon.primary }}>{title}</Typography>
        <Typography variant="body2" sx={{ color: tokens.textAndIcon.secondary }}>{description}</Typography>
      </CardContent>
    </Card>
  );
};