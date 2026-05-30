import useSWR from "swr";
import { fetcher } from "../lib/fetcher";

export const useGetStudent = () => {
    const {data,isLoading,error} = useSWR('/api/student',fetcher,{
        revalidateOnFocus: false
    });
    return {
        data,
        isLoading,
        error
    }  
};