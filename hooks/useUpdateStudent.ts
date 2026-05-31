import useSWR from "swr";
import axios from "axios";
import { toast } from "react-toastify";
import { fetcher } from "../lib/fetcher";

interface StudentData {
  email: string;
  firstname: string;
  lastname: string;
  imageUrl: string;
}

export const useUpdateStudent = (path: string) => {
  const { mutate } = useSWR(path, fetcher);

  const updateStudent = async (id: string, studentData: StudentData) => {
    const response = await axios.put(path, { id, ...studentData });
    if (response.status !== 200) {
      toast.error("Failed to update student");
      throw new Error("Failed to update student");
    }

    toast.success("Student updated successfully");
    await mutate();
    return response.data;
  };

  return updateStudent;
};
