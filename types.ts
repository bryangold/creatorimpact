
export interface InstagramPost {
  id: string;
  thumbnail: string;
  caption: string;
  isSponsored: boolean;
  likes: number;
  comments_count: number;
  shares: number;
  saves: number;
  views: number;
  reach: number;
  impressions: number;
  timestamp: string;
  category: string;
}

export interface GoldenComment {
  text: string;
  user: string;
  intentType: 'Purchase' | 'Brand Love' | 'Inquiry';
}

export interface SentimentData {
  positive: number;
  neutral: number;
  negative: number;
  overallScore: number;
}

export interface ComparativeMetrics {
  vsCreatorAvg: number;
  vsSimilarCreators: number;
  vsCompetitorAvg: number;
  percentile: number;
}

export interface BrandLiftScores {
  purchaseIntent: number;
  consideration: number;
  brandAffinity: number;
}

export interface CompetitorShift {
  featuredBrandMentions: number;
  competitorBrandMentions: number;
  topCompetitorName: string;
  shiftPercentage: number;
}

export interface AnalysisReport {
  postId: string;
  sentiment: SentimentData;
  goldenComments: GoldenComment[];
  brandLift: BrandLiftScores;
  comparisons: ComparativeMetrics;
  competitorShift: CompetitorShift;
  engagementRate: number;
}

export interface UserProfile {
  username: string;
  profilePic: string;
  followerCount: number;
}
