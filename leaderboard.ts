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
