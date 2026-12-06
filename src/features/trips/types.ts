export type Status = "on-time" | "late" | "cancelled";

export type Bus = {
  id: string;
  line: string;
  from: string;
  to: string;
  dep: string;
  eta: number;
  delay: number;
  status: Status;
  seats: number;
  operator: string;
  issue?: string;
};

export type Alternative = {
  title: string;
  detail: string;
  tag: string;
};
