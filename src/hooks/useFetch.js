import { useState,useEffect } from "react";
import axios from "axios";

function useFetch(url)
{
    const [data,setData]= useState([]);
    const [loading, setLoading]= useState(true);
    const [error, setError]= useState(false);

    const fetchData=()=>{
        setLoading(true);
        setError(false);
        axios.get(url).then((res)=>{
            setData(res.data);
            setLoading(false);
        })
        .catch((err)=>{
            console.log(err);
            setError(true);
            setLoading(false);
            });
        };
        useEffect(()=>{
            fetchData();
        },[url]);
        return {data,loading,error,refetch:fetchData}
        }
export default useFetch;