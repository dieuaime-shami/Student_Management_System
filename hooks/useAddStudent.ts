import useSWR from "swr";
import axios from "axios";
import { toast } from "react-toastify";

interface StudentData {
  email: string;
  firstName: string;
  lastName: string;
  imageUrl: string;
}

export const useAddStudent = (path:string) => {
    const {mutate} = useSWR(path);

    const addStudent = async (studentData: StudentData) => {
        const response = await axios.post(path, studentData);
        toast.success("Student added successfully");
        if(response.status !== 201){
            toast.error("Failed to add student");
        }
        mutate();
         
     }
    return addStudent;
};