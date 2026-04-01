import { useId } from 'react'
import './Filters.css'
import { useFilters } from '../../hooks/useFilter';

export default function Filters (){
    
    const minPriceFilterId = useId();
    const categoryFilterId = useId();

    const { filters,setFilters} = useFilters();

    const handleCHangeMinPrice = (event)=>{
        
        setFilters(prevsState => ({
            ...prevsState,
            minPrice: event.target.value
        }))
    }

    const handleChangeCategory = (event) =>{
         setFilters(prevsState => ({
            ...prevsState,
            category: event.target.value
        }))
    }

    return <section className="filters">
        <div>
            <label htmlFor={minPriceFilterId}>precio a aprtir de: </label>
            <input type="range" id={minPriceFilterId} min='0' max='1000' onChange={handleCHangeMinPrice} value={filters.minPrice}/> <span>${filters.minPrice}</span>
        </div>

        <div>
            <label htmlFor={categoryFilterId}>categoria</label>
            <select  id={categoryFilterId} onChange={handleChangeCategory}>
                <option value="all">todas</option>
                <option value="beauty">belleza</option>
                <option value="fragrances">fragancias</option>
                <option value="groceries">comestibles</option>
            </select>
        </div>
    </section>
}