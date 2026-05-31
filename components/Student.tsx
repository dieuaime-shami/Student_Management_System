import React, { useState } from "react";
import { useDeleteStudent } from "../hooks/useDeleteStudent";
import { useUpdateStudent } from "../hooks/useUpdateStudent";
import StudentForm from "./Login";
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

    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        imageUrl: "",
    });

    const handleUpdate = (student: Student) => {
        setFormData({
            firstName: student.firstname || "",
            lastName: student.lastname || "",
            email: student.email || "",
            imageUrl: student.imageUrl || "",
        });
        setEditingStudent(student);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingStudent) return;

        await updateStudent(editingStudent.id, {
            firstname: formData.firstName,
            lastname: formData.lastName,
            email: formData.email,
            imageUrl: formData.imageUrl,
        });

        setEditingStudent(null);
    };

    const handleCancel = () => {
        setEditingStudent(null);
    };

    return (
        <>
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
            {editingStudent && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4">
                    <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Edit Student
                                </h2>
                                <p className="text-sm text-slate-500">
                                    Update the student details and save.
                                </p>
                            </div>
                            <button
                                onClick={handleCancel}
                                className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
                            >
                                Close
                            </button>
                        </div>
                        <StudentForm
                            formData={formData}
                            setFormData={setFormData}
                            onSubmit={handleSubmit}
                            onCancel={handleCancel}
                            submitText="Save"
                        />
                    </div>
                </div>
            )}
        </>
    );
};

export default StudentCard;
