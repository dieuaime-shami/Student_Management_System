"use client";

import { useGetStudent } from "../../../hooks/useGetStudent";
import StudentCard from "../../../components/Student";
import {useRouter} from "next/navigation"
const StudentPage = () => {
  const { data, isLoading, error } = useGetStudent();
  const router = useRouter();
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-slate-500">Loading students...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-500">Error: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <button 
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
            onClick={() => router.push("/students/addStudent")}
          >
            Add Student
          </button>
          <h1 className="text-4xl font-bold text-slate-900">
            Students
          </h1>
          <p className="mt-2 text-slate-500">
            Manage and view all registered students.
          </p>
        </div>
        <StudentCard data={data ?? []} />
      </div>
    </div>
  );
};

export default StudentPage;