export type Difficulty = 'Easy' | 'Moderate' | 'Complex'

export type GuideStatus =
  | 'draft'
  | 'under_review'
  | 'published'
  | 'needs_reverification'
  | 'archived'

export type Category =
  | 'Business'
  | 'Transport'
  | 'Immigration'
  | 'Property'
  | 'Education'
  | 'Finance'
  | 'Utilities'
  | 'Other'

export interface Author {
  name: string
  username: string
  avatarUrl?: string
  reputation?: number
}

export interface GuideStep {
  number: number
  title: string
  description: string
  warning?: string
  proTip?: string
}

export interface Document {
  id: string
  name: string
  note?: string
}

export interface Fee {
  id: string
  name: string
  amount: string
  currency: string
  whereToPay: string
  isUnofficial?: boolean
}

export interface Location {
  id: string
  name: string
  address: string
  hours?: string
}

export interface Evidence {
  id: string
  fileUrl: string
  caption: string
  uploadedBy: Author
  uploadedAt: string
}

export interface Review {
  id: string
  author: Author
  vote: 'approve' | 'reject'
  comment?: string
  createdAt: string
}

export interface Comment {
  id: string
  author: Author
  body: string
  createdAt: string
  replies?: Comment[]
}

export interface CommunityTip {
  id: string
  author: Author
  text: string
  createdAt: string
}

export interface ActivityItem {
  id: string
  type: 'verified' | 'updated' | 'flagged' | 'submitted' | 'published'
  actor: string
  description: string
  timestamp: string
}

export interface Guide {
  id: string
  slug: string
  country: string
  countryCode: string
  city: string
  category: Category
  title: string
  description: string
  estimatedTime: string
  estimatedCost: string
  difficulty: Difficulty
  officeName: string
  officeAddress: string
  status: GuideStatus
  steps: GuideStep[]
  documents: Document[]
  fees: Fee[]
  locations: Location[]
  evidence: Evidence[]
  reviews: Review[]
  comments: Comment[]
  tips: CommunityTip[]
  activity: ActivityItem[]
  author: Author
  lastVerifiedAt: string
  verificationCount: number
  viewCount: number
  createdAt: string
  updatedAt: string
}

export interface GuideCardData {
  id: string
  slug: string
  country: string
  countryCode: string
  city: string
  category: Category
  title: string
  description: string
  estimatedTime: string
  estimatedCost: string
  difficulty: Difficulty
  status: GuideStatus
  lastVerifiedAt: string
  verificationCount: number
  viewCount: number
}
