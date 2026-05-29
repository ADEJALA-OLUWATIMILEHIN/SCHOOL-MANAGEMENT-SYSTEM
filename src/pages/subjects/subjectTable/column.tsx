type Subject = {
  id: number;
  name :string;
  code:string;
  description: string;
  department: string;
  createdAt: string;
}

export const subjects: Subject[] = [
  {
    id: "728ed52f",
    amount: 100,
    status: "pending",
    email: "m@example.com",
  },
  {
    id: "489e1d42",
    amount: 125,
    status: "processing",
    email: "example@gmail.com",
  },
  // ...
]