'use client';

import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Notification } from '@/utils/api';
import { format } from 'date-fns';
import { Log } from 'logging_middleware';

interface NotificationCardProps {
  notification: Notification;
  isViewed: boolean;
  onView: (id: string) => void;
}

export default function NotificationCard({ notification, isViewed, onView }: NotificationCardProps) {
  const { ID, Type, Message, Timestamp } = notification;

  return (
    <Card 
      onClick={() => {
        Log('frontend', 'debug', 'component', `User clicked notification card ${ID}`);
        onView(ID);
      }}
      sx={{ 
        mb: 3, 
        cursor: 'pointer',
        border: '1px solid var(--glass-border)',
        borderLeft: isViewed ? '1px solid var(--glass-border)' : '4px solid var(--foreground)',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(16px) saturate(120%)',
        WebkitBackdropFilter: 'blur(16px) saturate(120%)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        color: 'var(--foreground)',
        opacity: isViewed ? 0.7 : 1,
        '&:hover': {
          background: 'rgba(255, 255, 255, 0.1)',
          transform: 'translateX(8px)',
          boxShadow: '20px 20px 60px rgba(0, 0, 0, 0.1)',
          opacity: 1,
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Chip 
              label={Type} 
              sx={{ 
                bgcolor: 'var(--foreground)', 
                color: 'var(--background)', 
                fontSize: '0.65rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase'
              }} 
              size="small" 
            />
            {!isViewed && (
              <Typography 
                variant="caption" 
                sx={{ 
                  fontWeight: 900, 
                  color: 'var(--foreground)',
                  borderBottom: '2px solid var(--foreground)',
                  px: 0.5
                }}
              >
                NEW
              </Typography>
            )}
          </Box>
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'var(--foreground)',
              fontStyle: 'italic',
              opacity: 0.5
            }}
          >
            {format(new Date(Timestamp.replace(' ', 'T')), 'MMM dd, HH:mm')}
          </Typography>
        </Box>
        <Typography 
          variant="body1" 
          sx={{ 
            fontSize: '1.1rem', 
            lineHeight: 1.6,
            color: 'var(--foreground)',
            fontWeight: 500
          }}
        >
          {Message}
        </Typography>
      </CardContent>
    </Card>
  );
}
