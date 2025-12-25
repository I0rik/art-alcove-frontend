export type userRole = "user" | "administrator";

interface BaseUserData {
  username: string;
  email: string;
  birthdate?: string;
  phone?: string;
}

export interface RegistrateUserData extends BaseUserData {
  password: string;
  password_confirmation: string;
}

export interface User extends BaseUserData {
  id: number;
  creationDate: Date;
  isVerified: boolean;
  isEmailVerified: boolean;
  rating: number;
}
