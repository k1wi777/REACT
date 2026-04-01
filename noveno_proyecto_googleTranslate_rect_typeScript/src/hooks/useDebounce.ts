import { useEffect, useState } from "react"

export function useDebounce<T> (value: T, delay = 500){
    const [debouncedValue, setDebouncedValue]= useState(value)
    
    useEffect(()=>{
        const timer = setTimeout(()=>{
            setDebouncedValue(value)
        },delay)

        //el clear se ejecuta cuando el componente se desmonta o antes de la siguiente ejecucion del useEffect
        return ()=> clearTimeout(timer)
    },[value,delay])

    return debouncedValue;
}