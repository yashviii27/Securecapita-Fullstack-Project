export interface Customer {
  id?: number;   // ✅ optional again
  name: string;
  email: string;
  address: string;
  phone: string;
  type: 'INDIVIDUAL' | 'INSTITUTION';
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'BANNED';
  imageUrl: string;
}