export type Notification = {
  title: string;
  text: string;
  data: any;
};

export interface BlastContainerState {
  loading: {
    sendMessage: any;
    initializePayment: boolean;
    getPaymentProcesors: boolean;
    ProcessPayment: boolean;
    getCreditBalance: boolean;
  };
  error: {
    sendMessage: any;
    initializePayment: any;
    getPaymentProcesors: any;
    ProcessPayment: any;
    getCreditBalance: any;
  };
  services: any[];
  clients: any[];
  bundles: any[];
  initPayment: string;
  creditBalance: any[];
}
