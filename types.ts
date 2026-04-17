// types.ts
import React from "react";

/* =====================================================
   TRIP CRITERIA
===================================================== */
export interface TripCriteria {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  landscape: string;
  duration?: number;
}

/* =====================================================
   TESTIMONIALS (MARKETING / LANDING)
===================================================== */
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

/* =====================================================
   TRAVEL TYPES
===================================================== */
export interface TravelType {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

/* =====================================================
   ENUMS
===================================================== */
export enum LandscapeType {
  ANY = "Any",
  BEACH = "Beach",
  MOUNTAIN = "Mountain",
  CITY = "City",
  COUNTRYSIDE = "Countryside",
}

/* =====================================================
   MOOD
===================================================== */
export interface DayMood {
  label: string;
  emoji?: string;
  color?: string;
}

/* =====================================================
   USER PREFERENCES (SINGLE SOURCE OF TRUTH)
===================================================== */
export interface UserPreferences {
  destination: string;

  startDate?: string;
  endDate?: string;
  duration?: number;

  travelers: "Solo" | "Couple" | "Family with Kids" | "Group of Friends";

  budget?: "Budget-Friendly" | "Moderate" | "Luxury";
  interests?: string[];
  additionalNotes?: string;

  /** Mood selected in Mood Planner */
  mood?: string;
}

/* =====================================================
   ITINERARY BUILDING BLOCKS
===================================================== */
export interface Activity {
  time: string;
  activity: string;
  description?: string;
  location?: string;
}

/* =====================================================
   DAY PLAN
===================================================== */
export interface DayPlan {
  id: string;
  dayNumber: number;
  date?: string;

  theme?: string;
  summary?: string;

  /** Mood per day */
  mood?: DayMood;

  activities: Activity[];

  distanceFromPrev?: number;
  travelTimeFromPrev?: number;
}

/* =====================================================
   HOTEL
===================================================== */
export interface Hotel {
  name: string;
  address: string;
  priceRange: string;
  rating?: number | string;
  description?: string;
  geoCoordinates?: string;
}

/* =====================================================
   PLACE
===================================================== */
export interface Place {
  name: string;
  type?: string;
  bestTimeToVisit?: string;
  description?: string;
  lat?: number;
  lng?: number;
  geoCoordinates?: string;
}

/* =====================================================
   ALERTS
===================================================== */
export interface EmergencyNumber {
  label: string;
  number: string;
}

export interface RegionAlerts {
  emergencyNumbers?: EmergencyNumber[];
  weatherAlert?: string;
}

/* =====================================================
   eSIM
===================================================== */
export interface ESimPlan {
  id: string;
  provider: string;
  providerUrl: string;
  purchaseUrl: string;
  country: string;
  dataAmount: string;
  dataRaw: number;
  duration: string;
  durationDays: number;
  price: number;
  currency: string;
  rating: number;
  network: string;
  tags: string[];
  features: string[];
}

/* =====================================================
   TRANSPORT
===================================================== */
export interface TransportOption {
  id: string;
  mode: "flight" | "train" | "bus" | "car" | "ferry";
  label: string;
  bookingUrl: string;
}

/* =====================================================
   WIKI / EXTERNAL REVIEWS
===================================================== */
export interface TripReview {
  place: string;
  summary: string;
  source?: "wikipedia";
}

/* =====================================================
   USER GENERATED DESTINATION REVIEWS (DATABASE)
===================================================== */
export interface DestinationReview {
  id: string;
  destination: string;
  rating: number; // 1–5
  review: string;

  reviewerName?: string;
  hideName?: boolean;

  userId?: string;
  createdAt: string;
}

/* =====================================================
   MAIN TRIP ITINERARY (FRONTEND MODEL)
===================================================== */
export interface TripItinerary {
  tripTitle: string;
  destination: string;

  travelers: "Solo" | "Couple" | "Family with Kids" | "Group of Friends";

  summary?: string;

  startDate?: string;
  endDate?: string;
  duration?: number;

  /** Keeps ALL planner inputs */
  userSelection?: UserPreferences;

  itinerary: DayPlan[];

  hotels?: Hotel[];
  placesToVisit?: Place[];
  alerts?: RegionAlerts;

  /** Reviews shown inside itinerary UI */
  reviews?: TripReview[];

  selectedEsim?: ESimPlan;
  selectedTransport?: TransportOption;

  banner_image?: string;

  // ADD THESE
  lat?: number;
  lng?: number;
}

/* =====================================================
   SAVED TRIP (DB / API SHAPE)
===================================================== */
export interface SavedTrip {
  id: string;

  tripTitle: string;
  title?: string;

  destination: string;
  summary?: string;

  travelers: number;
  duration: number;

  itinerary: DayPlan[];

  createdAt: string;

  userSelection?: UserPreferences;

  hotels?: Hotel[];
  placesToVisit?: Place[];
  alerts?: RegionAlerts;

  /** Wiki + curated reviews */
  reviews?: TripReview[];

  banner_image?: string | null;
  image?: string;

  members?: string[];

  origin?: string;
  transportMode?: string;
  isRoundTrip?: boolean;

  startDate?: string;
  endDate?: string;

  lat?: number | null;
  lng?: number | null;

  /** Optional denormalized fields */
  budget?: string;
  interests?: string[];
  additionalNotes?: string;
}

/* =====================================================
   NOTIFICATIONS
===================================================== */
export type NotificationType =
  | "flight"
  | "weather"
  | "safety"
  | "festival"
  | "reminder"
  | "trip"
  | "system";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: Date;
  isRead: boolean;
  actionUrl?: string;
}

/* =====================================================
   CALENDAR
===================================================== */
export interface CalendarEvent {
  date: Date;
  endDate?: Date;
  title: string;
  type:
    | "festival"
    | "trip"
    | "reminder"
    | "flight"
    | "weather"
    | "safety";
  tripId?: string;
}

/* =====================================================
   USER
===================================================== */
export interface User {
  id: number;
  username: string;
  email: string;
  nationality: string;
  joinedDate?: string;
  role?: "user" | "admin";
}

/* =====================================================
   CMS
===================================================== */
export type PageStatus = "draft" | "published";

export type PageTemplate =
  | "default"
  | "home"
  | "planner"
  | "blogs"
  | "contact"
  | "full-width";

export interface CMSPage {
  id: string;
  slug: string;
  title: string;
  content: string;
  template: PageTemplate;
  status: PageStatus;
  lastModified: string;
  metaDescription?: string;
  featuredImage?: string;
  includeHeader?: boolean;
  includeFooter?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  absoluteUrl?: string;
  order: number;
  isExternal?: boolean;
  isVisible?: boolean;
  openInNewTab?: boolean;
  parentId?: string;
}

export interface SiteSettings {
  siteName: string;
  logoUrl?: string;
  footerText: string;
  contactEmail: string;
  primaryColor: string;
  enableRegistration: boolean;
  navigation: NavItem[];
}
