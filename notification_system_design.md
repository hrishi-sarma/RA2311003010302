# Stage 1

To effectively maintain the priority notifications, the following are implementd:

- Instead of fetching only 10 items, we internally fetch a larger buffer (50 items) from the server which creates a sufficient margin to capture high-priority notifications early.

- A strict priority hierarchy on the client side is applied as requested, with weights as Placement (3) > Result (2) > Event (1), and then sorted the entire 50-item buffer first by these weights, and then by the timestamp to ensure the most recent items within each priority tier are at the top.

- Used useMemo hook to calculate the sorted list only when the raw data actually changes, then sliced the sorted result to present top 10

