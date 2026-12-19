import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey)
  : null;

/** Map a Supabase `destinations` row (snake_case) to our UI model (camelCase). */
export function mapDestinationRow(row) {
  return {
    id: row.id,
    name: row.name,
    state: row.state,
    elevation: row.elevation,
    bestSeason: row.best_season,
    startingPrice: row.starting_price,
    toursCount: row.tours_count,
    tagline: row.tagline,
    image: row.image,
    highlights: row.highlights || [],
    span: row.span || 'lg:col-span-1 lg:row-span-1',
  };
}

/** Map a Supabase `tours` row (snake_case) to our UI model (camelCase). */
export function mapTourRow(row) {
  return {
    id: row.id,
    title: row.title,
    destinationId: row.destination_id,
    location: row.location,
    state: row.state,
    category: row.category,
    duration: row.duration,
    days: row.days,
    nights: row.nights,
    price: row.price,
    originalPrice: row.original_price,
    rating: Number(row.rating),
    reviewsCount: row.reviews_count,
    difficulty: row.difficulty,
    altitude: row.altitude,
    groupSize: row.group_size,
    bestMonths: row.best_months,
    pickupHub: row.pickup_hub,
    badge: row.badge,
    image: row.image,
    summary: row.summary,
    highlights: row.highlights || [],
    inclusions: row.inclusions || [],
    exclusions: row.exclusions || [],
    itinerary: Array.isArray(row.itinerary) ? row.itinerary : [],
  };
}
