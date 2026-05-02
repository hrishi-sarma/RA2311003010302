export type LogStack = 'frontend' | 'backend';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
export type LogPackage = 
  | 'cache' | 'controller' | 'cron_job' | 'db' | 'domain' | 'handler' | 'repository' | 'route' | 'service'
  | 'api' | 'component' | 'hook' | 'page' | 'state' | 'style'
  | 'auth' | 'config' | 'middleware' | 'utils';

export async function Log(stack: LogStack, level: LogLevel, pkg: LogPackage, message: string): Promise<void> {
  // Support both frontend (Next.js) and backend environment variables
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || 'http://20.207.122.201/evaluation-service';
  const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || process.env.API_TOKEN;

  if (!API_TOKEN) {
    console.warn('[Logger] No API token available to send log:', { stack, level, package: pkg, message });
    return;
  }

  // API limit: message has to be at most 48 characters
  const truncatedMessage = message.length > 48 ? message.substring(0, 45) + '...' : message;

  try {
    const url = `${API_BASE_URL}/logs`;
    
    // Support running in both browser (fetch) and Node.js environments (fetch available in Node 18+)
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message: truncatedMessage,
      }),
      cache: 'no-store',
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => 'unknown error text');
      console.error('[Logger] Failed to send log to server:', response.status, errText);
    }
  } catch (error) {
    console.error('[Logger] Network error while sending log:', error);
  }
}
