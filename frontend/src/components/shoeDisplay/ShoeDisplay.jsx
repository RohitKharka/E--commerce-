import React, { useContext } from 'react'
import './ShoeDisplay.css'
import ShoeItem from '../ShoeItem/ShoeItem'
import { StoreContext } from '../../Context/StoreContext'

const ShoeDisplay = ({category}) => {

  const {shoe_list} = useContext(StoreContext);

  return (
    <div className='shoe-display' id='shoe-display'>
      <h2>Best-selling shoes around you</h2>
      <div className='shoe-display-list'>
        {shoe_list.map((item)=>{
          if (category==="All" || category===item.category) {
            return <ShoeItem key={item._id} image={item.image} name={item.name} desc={item.description} price={item.price} id={item._id}/>
          }
        })}
      </div>
    </div>
  )
}

export default ShoeDisplay
