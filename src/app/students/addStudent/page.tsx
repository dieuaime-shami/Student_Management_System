"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StudentFormData from "../../../../components/Login";
import { useAddStudent } from "../../../../hooks/useAddStudent";

export default function AddStudentPage() {
  const router = useRouter();
  const addStudent = useAddStudent("/api/student");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    imageUrl: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await addStudent(formData);

    router.push("/students");
  };

  return (
    <StudentFormData
      formData={formData}
      setFormData={setFormData}
      onSubmit={handleSubmit}
      onCancel={() => router.push("/students")}
      submitText="Create Student"
      fullPage={true}
    />
  );
}