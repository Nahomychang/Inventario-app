export interface CreateUserDto {
  nombre: string;
  email: string;
  password: string;
  estado?: string;
}

export interface UpdateUserDto {
  nombre?: string;
  email?: string;
  password?: string;
  estado?: string;
}