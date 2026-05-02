'use client';

import { useEffect, useState } from 'react';
import { fetchNotifications, Notification } from '@/utils/api';
import NotificationCard from '@/components/NotificationCard';
import { useViewedNotifications } from '@/hooks/useViewedNotifications';
import { Log } from 'logging_middleware';
import { Typography, CircularProgress, Box, Pagination, Alert, MenuItem, Select, FormControl, InputLabel, SelectChangeEvent, Stack } from '@mui/material';
import { useMemo } from 'react';

export default function AllNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isViewed, markAsViewed } = useViewedNotifications();
  
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const limit = 10;

  useEffect(() => {
    const loadNotifications = async () => {
      Log('frontend', 'info', 'page', `Loading All Notifications - Page ${page}`);
      setLoading(true);
      setError(null);
      try {
        const typeParam = typeFilter !== 'All' ? typeFilter : undefined;
        const data = await fetchNotifications(limit, page, typeParam);
        setNotifications(data.notifications || []);
        setTotalPages(data.notifications?.length === limit ? page + 1 : page);
      } catch (err: any) {
        setError('Failed to fetch notifications. Please check API connection and token.');
        Log('frontend', 'error', 'page', `UI failed to load notifications: ${err?.message || 'unknown error'}`);
      } finally {
        setLoading(false);
      }
    };
    loadNotifications();
  }, [page, typeFilter]);

  const sortedNotifications = useMemo(() => {
    // Filter out duplicates by ID to avoid React key warnings
    const uniqueNotifications = notifications.filter((notif, index, self) =>
      index === self.findIndex((t) => t.ID === notif.ID)
    );

    return [...uniqueNotifications].sort((a, b) => {
      const timeA = new Date(a.Timestamp.replace(' ', 'T')).getTime();
      const timeB = new Date(b.Timestamp.replace(' ', 'T')).getTime();
      return timeB - timeA;
    });
  }, [notifications]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleTypeChange = (event: SelectChangeEvent) => {
    setTypeFilter(event.target.value);
    setPage(1); // Reset to first page when filter changes
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        All Notifications
      </Typography>
      
      <Box sx={{ mb: 4 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="type-label">Filter by Type</InputLabel>
          <Select
            labelId="type-label"
            value={typeFilter}
            label="Filter by Type"
            onChange={handleTypeChange}
          >
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>
      
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Typography color="text.secondary">No notifications found.</Typography>
      ) : (
        <>
          {sortedNotifications.map((notif) => (
            <NotificationCard
              key={notif.ID}
              notification={notif}
              isViewed={isViewed(notif.ID)}
              onView={markAsViewed}
            />
          ))}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination 
              count={totalPages} 
              page={page} 
              onChange={handlePageChange} 
              color="primary" 
            />
          </Box>
        </>
      )}
    </Box>
  );
}
