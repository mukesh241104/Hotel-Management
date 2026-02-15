"use client";

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ImageSlider } from "@/components/ui/image-slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    ArrowLeft,
    MapPin,
    Star,
    Phone,
    Mail,
    Globe,
    Check,
    Building2,
    Loader2
} from "lucide-react";

const facilityIcons = {
    550: <Badge variant="secondary" className="gap-1"><Check className="h-3.5 w-3.5" /> Wifi</Badge>,
    363: <Badge variant="secondary" className="gap-1"><Check className="h-3.5 w-3.5" /> Pool</Badge>,
    200: <Badge variant="secondary" className="gap-1"><Check className="h-3.5 w-3.5" /> Parking</Badge>,
    470: <Badge variant="secondary" className="gap-1"><Check className="h-3.5 w-3.5" /> Restaurant</Badge>,
};

function getStarRating(category) {
    if (!category?.code) return 0;
    const match = category.code.match(/(\d)/);
    return match ? parseInt(match[1]) : 0;
}

export default function HotelDetails() {
    const { hotelCode } = useParams();
    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchDetails() {
            setLoading(true);
            try {
                const response = await fetch(`/api/hotels/${hotelCode}?language=ENG&useSecondaryLanguage=false`);
                if (!response.ok) throw new Error("Failed to fetch hotel details");
                const data = await response.json();
                // The backend returns the hotel object directly, not wrapped in { hotel: ... }
                setHotel(data);
            } catch (err) {
                console.error("Error fetching hotel details:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchDetails();
    }, [hotelCode]);

    if (loading) {
        return (
            <div className="flex h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error || !hotel) {
        return (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <Building2 className="h-12 w-12 text-muted-foreground/50" />
                <h2 className="text-xl font-semibold">Hotel Not Found</h2>
                <p className="text-muted-foreground">The hotel you're looking for could not be found or there was an error.</p>
                <Button asChild>
                    <Link to="/hotels">Back to Hotels</Link>
                </Button>
            </div>
        );
    }

    const stars = getStarRating(hotel.category);
    const images = hotel.images?.slice(0, 12) || [];

    return (
        <div className="space-y-8 py-6">
            {/* Back Button */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" asChild>
                    <Link to="/hotels">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Hotels
                    </Link>
                </Button>
            </div>

            {/* Hero Section */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Main Image Slider */}
                <div className="group relative">
                    <ImageSlider images={images} name={hotel.name?.content || "Hotel"} />
                </div>

                {/* Hotel Info */}
                <div className="flex flex-col justify-center space-y-6">
                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            {stars > 0 && (
                                <Badge className="gap-1">
                                    <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                    {stars} Star Hotel
                                </Badge>
                            )}
                            {hotel.categoryGroup?.description?.content && (
                                <Badge variant="secondary">
                                    {hotel.categoryGroup.description.content}
                                </Badge>
                            )}
                            {hotel.accommodationType?.typeDescription && (
                                <Badge variant="outline">
                                    {hotel.accommodationType.typeDescription}
                                </Badge>
                            )}
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
                            {hotel.name?.content || `Hotel ${hotel.code}`}
                        </h1>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-5 w-5" />
                            <span className="text-lg">
                                {hotel.city?.content && `${hotel.city.content}, `}
                                {hotel.destinationCode}, {hotel.countryCode}
                            </span>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-wrap gap-4">
                        {hotel.phones?.[0] && (
                            <div className="flex items-center gap-2 text-sm">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span>{hotel.phones[0].phoneNumber}</span>
                            </div>
                        )}
                        {hotel.email && (
                            <div className="flex items-center gap-2 text-sm">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <a href={`mailto:${hotel.email}`} className="hover:underline">
                                    {hotel.email}
                                </a>
                            </div>
                        )}
                        {hotel.web && (
                            <div className="flex items-center gap-2 text-sm">
                                <Globe className="h-4 w-4 text-muted-foreground" />
                                <a
                                    href={hotel.web.startsWith("http") ? hotel.web : `https://${hotel.web}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:underline"
                                >
                                    Website
                                </a>
                            </div>
                        )}
                    </div>

                    {/* Address */}
                    {hotel.address?.content && (
                        <Card>
                            <CardContent className="flex gap-3 p-4">
                                <MapPin className="h-5 w-5 flex-shrink-0 text-primary" />
                                <p className="text-sm">{hotel.address.content}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            {/* Tabs Content */}
            <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 gap-6">
                    <TabsTrigger
                        value="overview"
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent pb-2 px-0 font-semibold"
                    >
                        Overview
                    </TabsTrigger>
                    <TabsTrigger
                        value="facilities"
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent pb-2 px-0 font-semibold"
                    >
                        Facilities
                    </TabsTrigger>
                    <TabsTrigger
                        value="location"
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent pb-2 px-0 font-semibold"
                    >
                        Location
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-8 space-y-6">
                    {/* Description */}
                    {hotel.description?.content && (
                        <Card>
                            <CardHeader>
                                <CardTitle>About this hotel</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                                    {hotel.description.content}
                                </p>
                            </CardContent>
                        </Card>
                    )}

                    {/* Quick Facilities */}
                    {hotel.facilities && hotel.facilities.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Popular Amenities</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {hotel.facilities.slice(0, 9).map((facility, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <Check className="h-4 w-4" />
                                            </div>
                                            <span className="text-sm">
                                                {facility.description?.content || `Facility ${facility.facilityCode}`}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>

                <TabsContent value="facilities" className="mt-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>All Facilities & Amenities</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {hotel.facilities && hotel.facilities.length > 0 ? (
                                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {hotel.facilities.map((facility, idx) => (
                                        <div key={idx} className="flex items-center gap-3 rounded-lg border p-3 bg-card">
                                            <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                                            <span className="text-sm">
                                                {facility.description?.content || `Facility ${facility.facilityCode}`}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    No facility information available.
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="location" className="mt-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Location Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Address</p>
                                    <p className="font-medium">
                                        {hotel.address?.content || "Not available"}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">City</p>
                                    <p className="font-medium">
                                        {hotel.city?.content || hotel.destinationCode}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Country</p>
                                    <p className="font-medium">{hotel.countryCode}</p>
                                </div>
                                {hotel.coordinates && (
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Coordinates</p>
                                        <p className="font-medium font-mono text-xs">
                                            {hotel.coordinates.latitude}, {hotel.coordinates.longitude}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {hotel.coordinates && (
                                <>
                                    <Separator />
                                    <Button variant="outline" asChild className="w-full sm:w-auto">
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${hotel.coordinates.latitude},${hotel.coordinates.longitude}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <MapPin className="mr-2 h-4 w-4" />
                                            View on Google Maps
                                        </a>
                                    </Button>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
