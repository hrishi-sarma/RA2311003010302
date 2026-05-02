import { Log } from 'logging_middleware';

export interface Notification {
  ID: string;
  Type: string;
  Message: string;
  Timestamp: string;
}

export interface NotificationsResponse {
  notifications: Notification[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://20.207.122.201/evaluation-service';
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;

export async function fetchNotifications(
  limit?: number,
  page?: number,
  notification_type?: string
): Promise<NotificationsResponse> {
  const maxLimitPerRequest = 10;
  
  if (limit && limit > maxLimitPerRequest) {
    let allNotifications: Notification[] = [];
    let currentPage = page || 1;
    let remaining = limit;

    Log('frontend', 'info', 'api', `Fetching notifications up to limit ${limit}`);

    while (remaining > 0) {
      const currentLimit = Math.min(remaining, maxLimitPerRequest);
      const queryParams = new URLSearchParams();
      queryParams.append('limit', currentLimit.toString());
      queryParams.append('page', currentPage.toString());
      if (notification_type) queryParams.append('notification_type', notification_type);

      const url = `${API_BASE_URL}/notifications?${queryParams.toString()}`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => 'No response text');
        const errorMsg = `API Error: ${response.status} ${response.statusText} - ${errorText}`;
        Log('frontend', 'error', 'api', errorMsg);
        throw new Error(`Failed to fetch notifications: ${response.status} ${response.statusText}`);
      }

      const data: NotificationsResponse = await response.json();
      const newNotifs = data.notifications || [];
      allNotifications = [...allNotifications, ...newNotifs];

      if (newNotifs.length < currentLimit) {
        break;
      }

      remaining -= currentLimit;
      currentPage++;
    }

    return { notifications: allNotifications };
  }

  const queryParams = new URLSearchParams();
  if (limit) queryParams.append('limit', limit.toString());
  if (page) queryParams.append('page', page.toString());
  if (notification_type) queryParams.append('notification_type', notification_type);

  const url = `${API_BASE_URL}/notifications?${queryParams.toString()}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'No response text');
    const errorMsg = `API Error: ${response.status} ${response.statusText} - ${errorText}`;
    Log('frontend', 'error', 'api', errorMsg);
    throw new Error(`Failed to fetch notifications: ${response.status} ${response.statusText}`);
  }

  Log('frontend', 'info', 'api', `Successfully fetched notifications page ${page || 1}`);
  return response.json();
}
