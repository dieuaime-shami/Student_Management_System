import { NextRequest, NextResponse } from "next/server";
import {createStudent,getAllStudents,deleteStudent,updateStudent} from "../../../../prisma/student";

export async function POST(req: NextRequest) {
  try {
    const student = await req.json();
    const createdStudent = await createStudent({
        email: student.email,firstname: student.firstName,
        lastname: student.lastName, imageUrl: student.imageUrl
    });
    return NextResponse.json(createdStudent, {status: 201});
  } catch (error) {
    console.error(error);
    return NextResponse.json({error: "Failed to create student"},{ status: 500});
  }
}

export async function GET() {
  try {
    const students = await getAllStudents();
    return NextResponse.json(students,{status:200});
  } catch (error) {
    console.error(error);
    return NextResponse.json({error: "Failed to fetch students"},{status: 500});
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "ID is required" },
        { status: 400 });
    }
    const deletedStudent = await deleteStudent(id);
    return NextResponse.json(deletedStudent,{status: 200});
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to delete student" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id, ...studentData } = await req.json();
    const updatedStudent = await updateStudent(id,studentData);
    return NextResponse.json(updatedStudent, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({error: "Failed to update student"},{status: 500});
  }
}