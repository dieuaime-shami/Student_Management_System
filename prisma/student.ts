
import { prisma } from "../lib/prisma";

interface StudentData {
  email: string;
  firstname: string;
  lastname: string;
  imageUrl: string;
};

export const createStudent = async (studentData: StudentData) => {
  const student = await prisma.student.create({ data: studentData });
  return student;
}

export const getAllStudents = async ()=>{
    const students = await prisma.student.findMany();
    return students;
}

export const deleteStudent = async (id: string) => {
  const deletedStudent = await prisma.student.delete({where: {id}});
  return deletedStudent;
};

export const updateStudent = async (id: string,studentData: StudentData) => {
  const updatedStudent = await prisma.student.update({where:{id},data: studentData});
  return updatedStudent;
};