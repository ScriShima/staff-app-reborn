export type ILead = {
  name: string;
  surname: string;
  phone: string;
  email: string;
  avatar: string;
  notes: string;
  warning_notes: string;
  behaviour_notes: string;
  address: string;
  id: string;
};

export interface CurrentLeadState {
  loading: {
    lead: boolean;
    leadActivity: boolean;
    updateLead: boolean;
    leadInterests: boolean;
    leadQuotes: boolean;
    leadsStatus: boolean;
    addLead: boolean;
    MarketingSources: boolean;
  };
  error: {
    lead: boolean;
    leadActivity: boolean;
    updateLead: boolean;
    leadInterests: boolean;
    leadQuotes: boolean;
    leadsStatus: boolean;
    addLead: boolean;
    MarketingSources: boolean;
  };
  lead: ILead | null;
  leadActivity: any[];
  leadInterests: any[];
  leadQuotes: any[];
  leadsStatus: any[];
  addlead: any[];
  MarketingSources: any[];
}
