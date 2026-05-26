export interface DocumentFormData {
  assignorName: string;
  assigneeName: string;
  assignorAddress: string;
  assigneeAddress: string;
  landPlots: string;
  landDimensions: string;
  amountNaira: number;
  landState: string;
  landLga: string;
  landSpecificArea: string;
  dateDay: string;
  dateMonth: string;
  dateYear: string;
}

export interface AuthPayload {
  sub: string;
  iat: number;
  exp: number;
}
