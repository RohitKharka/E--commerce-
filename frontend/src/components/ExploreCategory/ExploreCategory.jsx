import React, { useContext } from 'react'
import './ExploreCategory.css'
import { StoreContext } from '../../Context/StoreContext'

const ExploreCategory = ({category,setCategory}) => {

  const {menu_list} = useContext(StoreContext);
  
  return (
    <div className='explore-category' id='explore-menu'>
      <h1>Explore our Category</h1>
      <p className='explore-category-text'>Choose from a diverse selection featuring a stunning array of footwear. Our mission is to fulfill your style needs and elevate your every step, one exceptional pair at a time.</p>
      <div className="explore-category-list">
        {menu_list.map((item,index)=>{
            return (
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className='explore-menu-list-item'>
                    <img src={item.menu_image} className={category===item.menu_name?"active":""} alt="" />
                    <p>{item.menu_name}</p>
                </div>
            )
        })}
      </div>
      <hr />
    </div>
  )
}

export default ExploreCategory
