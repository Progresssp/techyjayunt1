//1 Create student object
// QUESTION 1: Create Student Objects

const students = [
    {
      id: 1,
      name: "Alice Johnson",
      age: 20,
      grades: [85, 92, 78]
    },
    {
      id: 2,
      name: "Bob Smith",
      age: 21,
      grades: [65, 70, 68]
    },
    {
      id: 3,
      name: "Daniel",
      age: 19,
      grades: [95, 90, 98]
    },
    {
      id: 4,
      name: "David",
      age: 22,
      grades: [50, 55, 58]
    },
    {
      id: 5,
      name: "Victor",
      age: 20,
      grades: [75, 80, 72]
    }
  ];
  
  console.log(students[1].name)
  
  // QUESTION 2:
  
  function calculateAverage(grades) {
    const total = grades.reduce((sum, grade) => sum + grade, 0);
    return Number((total / grades.length).toFixed(2));
  }
  
  const studentsWithAverage = students.map(student => {
    return {
      ...student,
      average: calculateAverage(student.grades)
    };
  });
  
  console.log("Students with Average:");
  console.log(studentsWithAverage);
  
  
  // QUESTION 3:
  
  function getPassingStudents(students) {
    return students.filter(student => student.average >= 60);
  }
  
  const passing = getPassingStudents(studentsWithAverage);
  
  console.log("Passing Students:");
  console.log(passing);
  
  
  // QUESTION 4: 
  
  function processStudents(students, callback) {
    return students.map(callback);
  }
  
  function addLetterGrade(student) {
    let letterGrade;
  
    if (student.average >= 90) {
      letterGrade = "A";
    } else if (student.average >= 80) {
      letterGrade = "B";
    } else if (student.average >= 70) {
      letterGrade = "C";
    } else if (student.average >= 60) {
      letterGrade = "D";
    } else {
      letterGrade = "F";
    }
  
    return {
      ...student,
      letterGrade
    };
  }
  
  function addStatus(student) {
    return {
      ...student,
      status: student.average >= 60 ? "Pass" : "Fail"
    };
  }
  
  const studentsWithGrades = processStudents(
    studentsWithAverage,
    addLetterGrade
  );
  
  console.log("Students with Letter Grades:");
  console.log(studentsWithGrades);
  
  const studentsWithStatus = processStudents(
    studentsWithAverage,
    addStatus
  );
  
  console.log("Students with Status:");
  console.log(studentsWithStatus);
  
  
  // QUESTION 5: 
  
  function findStudentById(students, id) {
    const student = students.find(student => student.id === id);
    return student || null;
  }
  
  const student = findStudentById(studentsWithAverage, 3);
  
  console.log("Student with ID 3:");
  console.log(student);






















