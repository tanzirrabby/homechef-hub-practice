export type Language = 'en' | 'bn' | 'es' | 'ar' | 'pt' | 'ur';

export type Role = 'chef' | 'customer' | 'admin';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  language: Language;
  avatar?: string;
  phone?: string;
  address?: string;
};

export type ChefProfile = {
  id: string;
  userId: string;
  businessName: string;
  cuisine: string;
  description: string;
  languages: Language[];
  address: string;
  serviceRadiusKm: number;
  targetMargin: number;
  licenseNumber?: string;
  licenseExpiry?: string;
  verified: boolean;
  verificationStatus: 'pending' | 'approved' | 'rejected' | 'changes_requested';
  verificationReason?: string;
  createdAt: string;
  updatedAt: string;
};

export type ComplianceDocument = {
  id: string;
  chefId: string;
  type: 'food_safety_cert' | 'business_license' | 'cottage_food_permit' | 'health_dept_approval' | 'allergen_training' | 'other';
  fileName: string;
  fileUrl: string;
  status: 'pending' | 'approved' | 'rejected' | 'changes_requested';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewReason?: string;
};

export type ChecklistItem = {
  id: string;
  chefId: string;
  regulationChunkId: string;
  question: string;
  answer: 'yes' | 'no' | 'partial' | 'unknown';
  notes?: string;
  completedAt?: string;
};

export type RegulationChunk = {
  id: string;
  jurisdiction: string;
  sourceUrl: string;
  section: string;
  title: string;
  content: string;
  retrievedAt: string;
  lastVerified: string;
  isSample: boolean;
};

export type Ingredient = {
  id: string;
  name: string;
  unit: string;
  costPerUnit: number;
  category: string;
  allergens: string[];
};

export type MenuItem = {
  id: string;
  chefId: string;
  name: string;
  description: string;
  nameBn?: string;
  descriptionBn?: string;
  price: number;
  costPerServing: number;
  suggestedPrice?: number;
  margin?: number;
  portions: number;
  ingredients: MenuItemIngredient[];
  dietaryTags: DietaryTag[];
  allergenFlags: AllergenFlag[];
  preorderCutoffHours: number;
  minOrderQuantity: number;
  maxOrderQuantity?: number;
  availableDays: number[];
  imageUrl?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type MenuItemIngredient = {
  ingredientId: string;
  quantity: number;
  unit: string;
};

export type DietaryTag =
  | 'halal'
  | 'vegetarian'
  | 'vegan'
  | 'gluten_free'
  | 'dairy_free'
  | 'nut_free'
  | 'egg_free'
  | 'soy_free'
  | 'pescatarian'
  | 'keto'
  | 'low_carb';

export type AllergenFlag = {
  allergen: string;
  level: 'contains' | 'may_contain' | 'free';
  note?: string;
};

export type Order = {
  id: string;
  customerId: string;
  chefId: string;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  deliveryAddress: string;
  deliveryFee: number;
  requestedAt: string;
  confirmedAt?: string;
  preparingAt?: string;
  readyAt?: string;
  outForDeliveryAt?: string;
  deliveredAt?: string;
  deliveryNotes?: string;
  paymentStatus: 'pending' | 'paid' | 'refunded' | 'failed';
  paymentMethod: 'cash' | 'card' | 'mock';
};

export type OrderItem = {
  menuItemId: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
};

export type OrderStatus =
  | 'requested'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type CateringRequest = {
  id: string;
  customerId: string;
  chefId?: string;
  eventName: string;
  eventDate: string;
  guestCount: number;
  dietaryRequirements: string[];
  budget?: number;
  status: 'requested' | 'quoted' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  quote?: CateringQuote;
  createdAt: string;
  updatedAt: string;
};

export type CateringQuote = {
  menuItems: CateringQuoteItem[];
  shoppingList: ShoppingListItem[];
  prepTimeline: PrepTimelineItem[];
  totalPrice: number;
  costBreakdown: CostBreakdownItem[];
  margin: number;
};

export type CateringQuoteItem = {
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
};

export type ShoppingListItem = {
  ingredientId: string;
  name: string;
  quantity: number;
  unit: string;
  estimatedCost: number;
};

export type PrepTimelineItem = {
  day: string;
  tasks: string[];
};

export type CostBreakdownItem = {
  category: string;
  amount: number;
};

export type Review = {
  id: string;
  customerId: string;
  chefId: string;
  orderId: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type PromoPost = {
  id: string;
  chefId: string;
  menuItemId: string;
  imageUrl: string;
  captionEn: string;
  captionBn: string;
  editedByChef: boolean;
  confirmed: boolean;
  createdAt: string;
  postedAt?: string;
};

export type AIUsageLog = {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: Role;
  action: string;
  targetType: string;
  targetId: string;
  model: string;
  promptVersion: string;
  prompt?: string;
  response?: string;
  sources?: string[];
  status: 'success' | 'fallback' | 'error';
  errorMessage?: string;
};

export type AdminActionLog = {
  id: string;
  timestamp: string;
  adminId: string;
  action: 'approve' | 'reject' | 'request_changes' | 'suspend' | 'unsuspend';
  targetType: 'chef_profile' | 'compliance_document' | 'menu_item' | 'order';
  targetId: string;
  reason?: string;
};

export type ChefMemory = {
  chefId: string;
  language: Language;
  cuisine: string;
  targetMargin: number;
  pastPrices: { menuItemId: string; price: number; confirmedAt: string }[];
  preferences: Record<string, unknown>;
};

export type PricingInput = {
  ingredients: { ingredientId: string; quantity: number; unit: string }[];
  portions: number;
  laborHours: number;
  laborRatePerHour: number;
  currentPrice?: number;
  targetMargin?: number;
};

export type PricingOutput = {
  costPerServing: number;
  suggestedPrice: number;
  margin: number;
  breakdown: {
    ingredients: { name: string; cost: number }[];
    labor: number;
    overhead: number;
  };
  comparison?: {
    currentPrice: number;
    suggestedPrice: number;
    difference: number;
    percentChange: number;
  };
};

export type ComplianceAnswer = {
  answer: string;
  citations: { chunkId: string; title: string; section: string; url: string }[];
  disclaimer: string;
  confidence: 'high' | 'medium' | 'low' | 'none';
};

export type AllergenAnalysis = {
  menuItemId: string;
  flags: AllergenFlag[];
  warnings: string[];
};

export type PromoOutput = {
  captionEn: string;
  captionBn: string;
  hashtags: string[];
};

export type CateringInput = {
  eventName: string;
  guestCount: number;
  dietaryRequirements: string[];
  budget?: number;
  cuisine?: string;
};

export type ReviewTriageSummary = {
  requestId: string;
  summary: string;
  riskFlags: string[];
  recommendedAction: 'approve' | 'reject' | 'request_changes';
  keyPoints: string[];
};

export type HealthCheck = {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  services: Record<string, 'up' | 'down'>;
  version: string;
};

export type SeedData = {
  users: User[];
  chefProfiles: ChefProfile[];
  complianceDocuments: ComplianceDocument[];
  checklistItems: ChecklistItem[];
  regulationChunks: RegulationChunk[];
  ingredients: Ingredient[];
  menuItems: MenuItem[];
  orders: Order[];
  cateringRequests: CateringRequest[];
  reviews: Review[];
  promoPosts: PromoPost[];
  aiAuditLog: AIUsageLog[];
  adminActionLog: AdminActionLog[];
  chefMemory: ChefMemory[];
};