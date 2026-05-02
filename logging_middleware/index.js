"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Log = Log;
function Log(stack, level, pkg, message) {
    return __awaiter(this, void 0, void 0, function* () {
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
            const response = yield fetch(url, {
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
                const errText = yield response.text().catch(() => 'unknown error text');
                console.error('[Logger] Failed to send log to server:', response.status, errText);
            }
        }
        catch (error) {
            console.error('[Logger] Network error while sending log:', error);
        }
    });
}
