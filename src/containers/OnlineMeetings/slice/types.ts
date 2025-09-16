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
};

export interface CurrentClientState {
  loading: { meetingGenerate: boolean };
  error: { meetingGenerate: boolean };
}
