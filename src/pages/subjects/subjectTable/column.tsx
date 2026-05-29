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
    id: 7,
    name: "Mathematics",
    code: "MATH101",
    description: "An introduction to mathematical concepts and techniques.",
    department: "Science",
    createdAt: "2024-06-01T10:00:00Z",
  },
  {
    id: 8,
    name: "Physics",
    code: "PHYS101",
    description: "An introduction to physical principles and laws.",
    department: "Science",
    createdAt: "2024-06-01T10:00:00Z",
  },
  // ...
]