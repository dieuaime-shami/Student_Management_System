import useSWR from "swr";
import axios from "axios";
import { toast } from "react-toastify";

export const useDeleteStudent  = (path:string) => {
    const {mutate} = useSWR(path);

    const deleteStudent = async (id: string) => {
        const response = await axios.delete(`${path}?id=${id}`);
        toast.success("Student deleted successfully");
        if(response.status !== 200){
            throw new Error("Failed to delete student");
        }
        mutate();
     }
    return deleteStudent;
};