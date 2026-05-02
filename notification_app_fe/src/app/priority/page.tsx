'use client';

import { useEffect, useState, useMemo } from 'react';
import { fetchNotifications, Notification } from '@/utils/api';
import NotificationCard from '@/components/NotificationCard';
import { useViewedNotifications } from '@/hooks/useViewedNotifications';
import { Log } from 'logging_middleware';
import { Typography, CircularProgress, Box, Alert, MenuItem, Select, FormControl, InputLabel, SelectChangeEvent, Stack } from '@mui/material';

export default function PriorityInboxPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isViewed, markAsViewed } = useViewedNotifications();

  const [limit, setLimit] = useState<string>('10');
  const [typeFilter, setTypeFilter] = useState<string>('All');

  useEffect(() => {
    const loadNotifications = async () => {
      Log('frontend', 'info', 'page', `Loading Priority Inbox with limit ${limit}`);
      setLoading(true);
      setError(null);
      try {
        const typeParam = typeFilter !== 'All' ? typeFilter : undefined;
        // Fetch a larger pool (50) to ensure we find high-priority items even if they are pushed down by other types
        const fetchLimit = Math.max(50, parseInt(limit));
        const data = await fetchNotifications(fetchLimit, 1, typeParam);
        setNotifications(data.notifications || []);
      } catch (err: any) {
        setError('Failed to fetch priority notifications.');
        Log('frontend', 'error', 'page', `UI failed to fetch priority notifications: ${err?.message || 'unknown error'}`);
      } finally {
        setLoading(false);
      }
    };
    loadNotifications();
  }, [limit, typeFilter]);

  // Frontend Sorting Logic (Placement > Result > Event, then Recency)
  const sortedNotifications = useMemo(() => {
    const priorityWeight: Record<string, number> = {
      placement: 3,
      result: 2,
      event: 1,
    };

    // Filter out duplicates by ID to avoid React key warnings
    const uniqueNotifications = notifications.filter((notif, index, self) =>
      index === self.findIndex((t) => t.ID === notif.ID)
    );

    return [...uniqueNotifications].sort((a, b) => {
      const weightA = priorityWeight[a.Type.toLowerCase()] || 0;
      const weightB = priorityWeight[b.Type.toLowerCase()] || 0;

      if (weightA !== weightB) {
        return weightB - weightA;
      }

      const timeA = new Date(a.Timestamp.replace(' ', 'T')).getTime();
      const timeB = new Date(b.Timestamp.replace(' ', 'T')).getTime();
      return timeB - timeA;
    });
  }, [notifications]);

  const handleLimitChange = (event: SelectChangeEvent) => {
    setLimit(event.target.value);
  };

  const handleTypeChange = (event: SelectChangeEvent) => {
    setTypeFilter(event.target.value);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Priority Inbox
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel id="limit-label">Top N</InputLabel>
          <Select
            labelId="limit-label"
            value={limit}
            label="Top N"
            onChange={handleLimitChange}
          >
            <MenuItem value={'5'}>5</MenuItem>
            <MenuItem value={'10'}>10</MenuItem>
            <MenuItem value={'20'}>20</MenuItem>
            <MenuItem value={'50'}>50</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel id="type-label">Notification Type</InputLabel>
          <Select
            labelId="type-label"
            value={typeFilter}
            label="Notification Type"
            onChange={handleTypeChange}
          >
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      ) : sortedNotifications.length === 0 ? (
        <Typography color="text.secondary">No notifications found.</Typography>
      ) : (
        sortedNotifications.slice(0, parseInt(limit)).map((notif) => (
          <NotificationCard
            key={notif.ID}
            notification={notif}
            isViewed={isViewed(notif.ID)}
            onView={markAsViewed}
          />
        ))
      )}
    </Box>
  );
}
