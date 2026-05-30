import React from "react";
import { useDeleteStudent } from "../hooks/useDeleteStudent";
import { useUpdateStudent } from "../hooks/useUpdateStudent";
interface Student {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  imageUrl: string;
}

const StudentCard = ({ data }: { data: Student[] }) => {
  const deleteStudent = useDeleteStudent("/api/student");
  const updateStudent = useUpdateStudent("/api/student");

  const handleUpdate = async (student: Student) => {
    const firstname = window.prompt("Edit first name", student.firstname);
    if (firstname === null) return;

    const lastname = window.prompt("Edit last name", student.lastname);
    if (lastname === null) return;

    const email = window.prompt("Edit email", student.email);
    if (email === null) return;

    const imageUrl = window.prompt("Edit image URL", student.imageUrl);
    if (imageUrl === null) return;

    await updateStudent(student.id, { firstname, lastname, email, imageUrl });
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data?.map((student: Student) => (
        <div
          key={student.id}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex flex-col items-center">
            <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-slate-200 bg-slate-100">
              {student.imageUrl ? (
                <img
                  src={student.imageUrl}
                  alt={`${student.firstname} ${student.lastname}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl font-semibold text-slate-400">
                  {student.firstname.charAt(0)}
                </div>
              )}
            </div>

            <h2 className="text-xl font-semibold text-slate-900">
              {student.firstname} {student.lastname}
            </h2>

            <p className="mt-1 text-sm text-slate-500">{student.email}</p>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4 flex flex-col gap-3">
            <button
              onClick={() => handleUpdate(student)}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-200"
            >
              Update Student
            </button>

            <button
              onClick={() => deleteStudent(student.id)}
              className="w-full rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition hover:bg-red-700"
            >
              Delete Student
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentCard;
