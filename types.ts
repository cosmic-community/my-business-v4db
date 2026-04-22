export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Settings extends CosmicObject {
  type: 'settings';
  metadata: {
    paypal_account?: string;
    solana_wallet?: string;
    goal_amount?: number;
    current_progress?: number;
    status?: string;
    last_run?: string;
  };
}

export interface Transaction extends CosmicObject {
  type: 'transactions';
  metadata: {
    amount?: number;
    source_url?: string;
    payment_method?: string;
    transaction_date?: string;
    transaction_status?: string;
    notes?: string;
  };
}

export interface InformationPage extends CosmicObject {
  type: 'information-pages';
  metadata: {
    page_title?: string;
    content?: string;
    featured_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    customer_name?: string;
    quote?: string;
    rating?: number;
    avatar?: {
      url: string;
      imgix_url: string;
    };
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}