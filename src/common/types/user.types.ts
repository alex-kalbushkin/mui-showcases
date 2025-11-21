export interface IUserData extends Record<string, unknown> {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}
