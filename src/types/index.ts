import { Request } from "express";
import { Document, PopulatedDoc } from "mongoose";

export type UserRole = "MANAGER" | "TEAMLEADER" | "FLOORSTAFF";
export type MovieRating = "G" | "PG" | "M" | "MA" | "R";

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IMovie extends Document {
  title: string;
  yearReleased: number;
  rating: MovieRating;
  createdBy: PopulatedDoc<IUser & Document> | string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: UserRole;
  };
}

export interface PaginationQuery {
  page?: string;
  limit?: string;
  search?: string;
  rating?: MovieRating;
}
