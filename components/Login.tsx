"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface StudentFormData {
  firstName: string;
  lastName: string;
  email: string;
  imageUrl: string;
};

interface StudentFormProps {
  formData: StudentFormData;
  setFormData: React.Dispatch<React.SetStateAction<StudentFormData>>;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  onCancel: () => void;
  submitText?: string;
  fullPage?: boolean;
};

export default function StudentForm({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  submitText = "Save",
  fullPage = false,
}: StudentFormProps) {
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const router = useRouter();

  const handleChange = (field: keyof StudentFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((e) => ({ ...e, [field]: "" }));
  };

  const handleLocalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: { [k: string]: string } = {};
    if (!formData.firstName || formData.firstName.trim().length < 2) {
      nextErrors.firstName = "First name must be at least 2 characters";
    }
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email";
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    await onSubmit(e);
  };

  if (fullPage) {
    const { firstName, lastName, email, imageUrl } = formData;

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
          <div className="mb-8">
            <button
              className="rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-300"
              onClick={() => router.push("/students")}
            >
              See all students
            </button>

            <h1 className="mt-4 text-3xl font-bold text-slate-900">Add Student</h1>
            <p className="mt-2 text-slate-500">Create a new student profile.</p>
          </div>

          <form className="space-y-6" onSubmit={handleLocalSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="firstname"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  First Name *
                </label>
                <input
                  id="firstname"
                  type="text"
                  placeholder="John"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                  value={firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                />
                {errors.firstName && (
                  <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="lastname"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Last Name
                </label>
                <input
                  id="lastname"
                  type="text"
                  placeholder="Doe"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                  value={lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                placeholder="john@example.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                value={email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="imageUrl"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Profile Image URL *
              </label>
              <input
                id="imageUrl"
                type="url"
                placeholder="https://example.com/avatar.jpg"
                value={imageUrl}
                onChange={(e) => handleChange("imageUrl", e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                className="rounded-xl border border-slate-300 px-5 py-3 font-medium text-slate-700 hover:bg-slate-50"
                onClick={onCancel}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
              >
                {submitText || "Create Student"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleLocalSubmit}>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="mb-3 text-sm font-semibold text-slate-800">Edit Student</h3>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              First Name *
            </label>
            <input
              aria-label="First name"
              required
              placeholder="First name"
              value={formData.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            {errors.firstName && (
              <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Last Name
            </label>
            <input
              aria-label="Last name"
              placeholder="Last name"
              value={formData.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-3">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Email *
          </label>
          <input
            aria-label="Email"
            required
            placeholder="name@example.com"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div className="mt-3">
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Profile Image URL
          </label>
          <input
            aria-label="Profile image URL"
            placeholder="https://..."
            type="url"
            value={formData.imageUrl}
            onChange={(e) => handleChange("imageUrl", e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            {submitText}
          </button>
        </div>
      </div>
    </form>
  );
}