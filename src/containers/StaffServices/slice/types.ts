type StaffService = {
  checked: boolean;
  id: string;
  acl_id: string;
  name: string;
  duration: string;
  price: string;
  section_name: string;
  category_name: string | null;
};

export interface StaffServicesState {
  loading: boolean;
  error: any;
  staffServices: Array<StaffService>;
  staffServicesChecked: Array<StaffService>;
}
