export interface MusicProduct {
  id: number;
  title: string;
  subtitle: string;
  coverArtUrl: string | null;
  audioPreviewUrl: string | null;
  audioFileUrl: string | null;
  priceDisplay: string;
  minPrice: number;
  isActive: boolean;
  stripePriceId: string | null;
  createdAt: string;
}

export interface SubscriptionTier {
  id: number;
  label: string;
  weeklyAmount: number;
  monthlyAmount: number;
  description: string;
  benefits: string[];
  isFeatured: boolean;
  tierType: string;
  stripePriceId: string | null;
  isActive: boolean;
}

export interface SiteContent {
  heroHeadline: string;
  heroSubheadline: string;
  aboutBio: string;
  aboutMission: string;
  bookingHeadline: string;
  bookingSubheadline: string;
  spotifyUrl: string;
  appleMusicUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
}

export interface Purchase {
  id: number;
  musicProductId: number;
  title: string;
  subtitle: string;
  coverArtUrl: string | null;
  amountPaid: number;
  downloadToken: string | null;
  downloadTokenExpiresAt: string | null;
  createdAt: string;
}

export interface Subscription {
  tierLabel: string;
  status: string;
  currentPeriodEnd: string | null;
}

export interface Library {
  purchases: Purchase[];
  subscription: Subscription | null;
}

export interface BookingInquiry {
  name: string;
  organization: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate?: string;
  cityState: string;
  budget?: string;
  message?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  profileImageUrl: string | null;
}

export interface CheckoutResponse {
  url: string;
  sessionId: string;
}
