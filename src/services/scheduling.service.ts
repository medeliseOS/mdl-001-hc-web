/**
 * ═══════════════════════════════════════════════════════════════
 * MEDELISE — Scheduling Service Adapter
 * ═══════════════════════════════════════════════════════════════
 *
 * Abstracts cart persistence (localStorage → API).
 */

import type { CartItem } from '@features/scheduling/context/CartContext';
// import { apiClient } from './api/client';
// import { ENDPOINTS } from './api/endpoints';

const STORAGE_KEY = 'medelise_cart';

/**
 * Load cart items from persistence layer.
 * Phase 1: localStorage.
 * Phase 2: `return apiClient.get<CartItem[]>(ENDPOINTS.SCHEDULING.SLOTS);`
 */
export function loadCart(): CartItem[] {
    if (typeof window === 'undefined') return [];
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

/**
 * Persist cart items.
 * Phase 1: localStorage.
 * Phase 2: `return apiClient.put(ENDPOINTS.SCHEDULING.SLOTS, items);`
 */
export function saveCart(items: CartItem[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

let bookingAbortController: AbortController | null = null;
let isBookingInProgress = false;

/**
 * Book an appointment.
 * Phase 2: `return apiClient.post(ENDPOINTS.SCHEDULING.BOOK, data);`
 */
export async function bookAppointment(data: {
    items: CartItem[];
    date: string;
    time: string;
    notes?: string;
}): Promise<{ success: boolean; bookingId?: string; error?: string }> {
    // 1. Race Condition Prevention: Mutex-like lock for double-clicks
    if (isBookingInProgress) {
        return { success: false, error: "O cerere de programare este deja în curs." };
    }

    // 2. Cancellation of previous request
    if (bookingAbortController) {
        bookingAbortController.abort();
    }
    
    bookingAbortController = new AbortController();
    isBookingInProgress = true;

    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/appointments/book/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            signal: bookingAbortController.signal
        });

        if (!response.ok) throw new Error("A apărut o problemă la procesare.");
        
        const result = await response.json();
        return { success: true, bookingId: result.booking_id };
        
    } catch (error: any) {
        if (error.name === 'AbortError') {
            console.log("Cererea a fost anulată.");
            return { success: false, error: "Cerere anulată" };
        }
        return { success: false, error: error.message };
    } finally {
        isBookingInProgress = false;
        bookingAbortController = null;
    }
}
