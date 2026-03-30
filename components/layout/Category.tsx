import React from 'react'
import category from '@/data/category/category.json'

const Category = () => {
  return (
    <section className="my-6 pt-[3rem] flex flex-col items-center px-4 sm:px-6 md:px-12">
    <div className='w-full max-w-[1364px] mx-auto'>
      <div className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full">
          {category.map(product => (
            <a key={product.id} 
              href={`/${product.category}`}
              className="block">
              <div className="
                flex flex-col items-center cursor-pointer 
                py-8 
                bg-white 
                rounded-2xl 
                shadow 
                hover:shadow-lg 
                transition">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="
                    w-28 h-28              
                    sm:w-36 sm:h-36        
                    md:w-44 md:h-44        
                    lg:w-52 lg:h-52        
                    xl:w-60 xl:h-60  
                    object-contain"/>
              </div>
            </a>
          ))}
        </div>
    </div>
    </section>
  )
}

export default Category
