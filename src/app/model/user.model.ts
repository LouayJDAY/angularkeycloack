export class User {
  username!: string;
  password!: string;
  roles?: string[];
  // Pas besoin de roles côté login
}
