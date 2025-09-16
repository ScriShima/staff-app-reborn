export interface LeadsListState {
  loading: boolean;
  refreshing: boolean;
  error: any;
  leadsList: Array<any>;
  offset: any;
  search?: string;
  limit: any;
  selectedLead: any;
  searchResult: Array<any>;
  blastMessage: {
    text: string;
    service: any;
  };
}
