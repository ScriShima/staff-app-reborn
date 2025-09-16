export interface ClientsListState {
  loading: boolean;
  refreshing: boolean;
  error: any;
  clientsList: Array<any>;
  clientNotes: Array<any>;
  offset: any;
  limit: any;
  selectedClient: any;
  searchResult: Array<any>;
  blastMessage: {
    text: string;
    service: any;
  };
}
