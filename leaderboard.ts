
// Step 1: Define Student Type
type Student = {
  id: number;
  name: string;
  grade: number;
  isActive: boolean;
  course: "Frontend" | "Backend" | "Fullstack";
};

// Step 2: Create getTopStudents Function
function getTopStudents(
  students: Student[],
  minGrade: number
): Student[] {
  return students.filter(student => student.grade >= minGrade);
}

// Step 3: Create Sample Students
const students: Student[] = [
  {
    id: 1,
    name: "Arzu",
    grade: 95,
    isActive: true,
    course: "Frontend"
  },
  {
    id: 2,
    name: "Sara",
    grade: 70,
    isActive: true,
    course: "Backend"
  },
  {
    id: 3,
    name: "Mina",
    grade: 85,
    isActive: false,
    course: "Fullstack"
  },
  {
    id: 4,
    name: "Zahra",
    grade: 90,
    isActive: true,
    course: "Frontend"
  }
];

// Step 4: Test Function
const topStudents = getTopStudents(students, 80);

console.log("Top Students:");
console.log(topStudents);
