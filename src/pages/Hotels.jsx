import { useHotels } from "@/contexts/hotel-context";

import { useState } from "react";

import { HotelGridEnhanced } from "@/components/hotels/hotel-grid-enhanced";
import { CompareDrawer } from "@/components/hotels/compare-drawer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";


export default function Hotels() {
    const [view, setView] = useState("grid");
    const { searchHotels } = useHotels();

    return (
        <div className="py-6">
            {/* Page Header */}
            <div className="mb-8 space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Hotels</h1>
                <p className="text-muted-foreground">
                    Discover and compare hotels from around the world
                </p>
            </div>

            <div>
                {/* Hotel Grid */}
                <HotelGridEnhanced view={view} onViewChange={setView} />
            </div>

            {/* Compare Drawer */}
            <CompareDrawer />
        </div>
    );
}
