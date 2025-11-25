export interface IUserData extends Record<string, unknown> {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

export enum EUserRole {
  Admin = 'Admin',
  Moderator = 'Moderator',
  User = 'User',
}

export enum EUserStatus {
  Active = 'Active',
  Inactive = 'Inactive',
}
