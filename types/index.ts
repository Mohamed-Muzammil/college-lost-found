export type ItemStatus = 'lost' | 'returned';

export interface Item {
  id: number;
  created_at: string;
  title: string;
  description: string;
  location: string;
  date_found: string;
  image_url: string;
  status: ItemStatus;
}

export interface Handover {
  id: number;
  created_at: string;
  item_id: number;
  student_name: string;
  roll_number: string;
  contact_info: string;
  verification_method: string;
}
