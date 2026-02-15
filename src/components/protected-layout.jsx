import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Navbar } from "@/components/navbar";
import { HotelProvider } from "@/contexts/hotel-context";
import { TooltipProvider } from "@/components/ui/tooltip";
import { createClient } from "@/lib/supabase/client";
export default function ProtectedLayout() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/auth/login" replace />;
    }

    return (
        <TooltipProvider>
            <HotelProvider>
                <div className="min-h-screen flex flex-col">
                    <Navbar user={user} />

                    <main className="flex-1">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6">
                            <Outlet />
                        </div>
                    </main>

                    <footer className="border-t py-6">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
                            <p className="text-sm text-muted-foreground">
                                © 2026 Hospitality. All rights reserved.
                            </p>
                        </div>
                    </footer>
                </div>
            </HotelProvider>
        </TooltipProvider>
    );
}
