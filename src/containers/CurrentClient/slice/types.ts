export type IClient = {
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
  sex: string;
};

export interface CurrentClientState {
  loading: {
    client: boolean;
    clientActivity: boolean;
    clientBills: boolean;
    updateClient: boolean;
    clientForms: boolean;
    clientInstallments: boolean;
    clientSessions: boolean;
    uploadClientFile: boolean;
  };
  error: {
    client: boolean;
    clientActivity: boolean;
    clientBills: boolean;
    updateClient: boolean;
    clientForms: boolean;
    clientInstallments: boolean;
    clientSessions: boolean;
    uploadClientFile: boolean;
  };
  client: IClient | null;
  clientActivity: any[];
  clientBills: any[];
  clientForms: any[];
  clientInstallments: { installments: any[]; payment_history: any[] };
  clientSessions: { active_courses: any[]; courses_history: any[] };
  uploadClientFile: any;
}
