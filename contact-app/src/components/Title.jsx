import React from 'react'

export const Title = ({word1, word2}) => {
  return (
    <div>
      <h1 className=' dark:text-darkText  text-lightText font-bold  text-[30px]  '>{word1} <span className='font-medium text-green-700 '>{word2} </span> </h1>
    </div>
  )
}

