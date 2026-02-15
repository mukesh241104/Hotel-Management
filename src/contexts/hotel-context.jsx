import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
// import type { HotelbedsHotel } from '@/lib/hotelbeds'; // Removed for JS

const HotelContext = createContext(undefined);

const STORAGE_KEY = 'hospitality_selected_hotels';
const MAX_COMPARE = 4;

export function HotelProvider({ children }) {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(false);
    const [from, setFrom] = useState(1);
    const [to, setTo] = useState(20);
    const [total, setTotal] = useState(0);
    const [selectedHotels, setSelectedHotels] = useState([]);

    // Load selected hotels from localStorage on mount
    useEffect(() => {
        // Check window for SSR safety, though mostly client-side in Vite
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                try {
                    setSelectedHotels(JSON.parse(saved));
                } catch (e) {
                    console.error('Failed to parse saved hotels:', e);
                }
            }
        }
    }, []);

    // Save selected hotels to localStorage
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedHotels));
        }
    }, [selectedHotels]);

    const setPagination = useCallback((newFrom, newTo, newTotal) => {
        setFrom(newFrom);
        setTo(newTo);
        setTotal(newTotal);
    }, []);

    const searchHotels = useCallback(async (append = false) => {
        setLoading(true);
        try {
            const searchFrom = append ? to + 1 : 1;
            const searchTo = append ? to + 20 : 20;

            const params = new URLSearchParams({
                from: searchFrom.toString(),
                to: searchTo.toString(),
            });

            const response = await fetch(`/api/hotels?${params.toString()}`);
            const data = await response.json();

            if (append) {
                setHotels(prev => [...prev, ...(data.hotels || [])]);
            } else {
                setHotels(data.hotels || []);
            }

            setPagination(data.from || 1, data.to || 20, data.total || 0);
        } catch (error) {
            console.error('Failed to search hotels:', error);
        } finally {
            setLoading(false);
        }
    }, [to, setPagination]);

    const addToCompare = useCallback((hotel) => {
        setSelectedHotels(prev => {
            if (prev.length >= MAX_COMPARE) {
                return prev;
            }
            if (prev.some(h => h.code === hotel.code)) {
                return prev;
            }
            return [...prev, hotel];
        });
    }, []);

    const removeFromCompare = useCallback((hotelCode) => {
        setSelectedHotels(prev => prev.filter(h => h.code !== hotelCode));
    }, []);

    const isSelected = useCallback((hotelCode) => {
        return selectedHotels.some(h => h.code === hotelCode);
    }, [selectedHotels]);

    const clearComparison = useCallback(() => {
        setSelectedHotels([]);
    }, []);

    return (
        <HotelContext.Provider
            value={{
                hotels,
                setHotels,
                loading,
                setLoading,
                from,
                to,
                total,
                setPagination,
                selectedHotels,
                addToCompare,
                removeFromCompare,
                isSelected,
                clearComparison,
                searchHotels,
            }}
        >
            {children}
        </HotelContext.Provider>
    );
}

export function useHotels() {
    const context = useContext(HotelContext);
    if (context === undefined) {
        throw new Error('useHotels must be used within a HotelProvider');
    }
    return context;
}
