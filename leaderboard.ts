type Student = {
  id: number;
  name: string;
  grade: number;
  isActive: boolean;
  course: "Frontend" | "Backend" | "Fullstack";
};

function getTopStudents(
  students: Student[],
  minGrade: number
): Student[] {

  return students.filter(student => student.grade >= minGrade);

};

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
  }
];

console.log(getTopStudents(students, 80));
