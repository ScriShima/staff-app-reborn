type Location = {
  id: string;
  wd1_is_open: string;
  wd1_time_from: string;
  wd1_time_to: string;
  wd2_is_open: string;
  wd2_time_from: string;
  wd2_time_to: string;
  wd3_is_open: string;
  wd3_time_from: string;
  wd3_time_to: string;
  wd4_is_open: string;
  wd4_time_from: string;
  wd4_time_to: string;
  wd5_is_open: string;
  wd5_time_from: string;
  wd5_time_to: string;
  wd6_is_open: string;
  wd6_time_from: string;
  wd6_time_to: string;
  wd7_is_open: string;
  wd7_time_from: string;
  wd7_time_to: string;
};

export interface LocationState {
  loading: boolean;
  error: any;
  locations: Array<Location>;
}
