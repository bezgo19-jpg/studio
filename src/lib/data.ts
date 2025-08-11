// This file is now primarily for defining types and interfaces that are shared across the application.
// The mock data has been removed and the application now fetches live data from the Google Sheets service.
import type { Butcher } from './types';

// This function is now handled by the Google Sheets service.
// It remains here to avoid breaking imports in the AuthContext, but it will no longer be called.
export const checkCredentials = (username: string, pass: string): Butcher | null => {
    // This logic is now server-side in the sheetService.
    console.warn("checkCredentials in data.ts is deprecated. Authentication is handled by the backend.");
    return null;
}
