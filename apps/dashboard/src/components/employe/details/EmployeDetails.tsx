'use client'
import React, { useState } from 'react'
import DetailForm from './DetailForm'
import EmployeDocumentsDetail from './EmployeDocumentsDetail'

const EmployeDetails = () => {
  const [isSelected, setIsSelected] = useState<'general' | 'document'>(
    'general'
  )
  return (
    <div className="w-full lg:w-3/4 flex flex-col rounded-2xl bg-white py-8 px-6 gap-8">
      <div className="flex items-center gap-4  ">
        <span
          className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
            isSelected === 'general'
              ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
              : 'font-semibold text-sm font-Nunito text-grey-scale-600'
          } `}
          onClick={() => setIsSelected('general')}
        >
          Général
        </span>
        <span
          className={`cursor-pointer py-3 transition-all duration-300 ease-in-out ${
            isSelected === 'document'
              ? 'font-bold text-sm font-Nunito border-b-2 border-primary-500 text-primary-500'
              : 'font-semibold text-sm font-Nunito text-grey-scale-600'
          } `}
          onClick={() => setIsSelected('document')}
        >
          Documents
        </span>
      </div>
      {isSelected === 'general' ? <DetailForm /> : <EmployeDocumentsDetail />}
    </div>
  )
}

export default EmployeDetails
