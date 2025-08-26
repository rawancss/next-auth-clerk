'use client';
import React from 'react';
import { BsFillLightningFill, BsPlus } from 'react-icons/bs';
import { FaFire, FaPoo } from 'react-icons/fa';
import { ModeToggle } from './darkmode';

interface SidbarIconProps {
  icon: React.ReactElement; // The icon prop is a React element
  text?: string; // The text prop is an optional string
}

const Sidbaricon = ({ icon, text = '' }: SidbarIconProps) => (
  <div className='sidebar group '>
    {icon}
    <span className='sidbar-tooltip group-hover:scale-100'>
      {text}
    </span>
  </div>
);

//عشان كل ممريت على ايكون ينعرض لي كلام وهالكلام مابغاه يثبت الحل اسوي قروب ومايطبق قروب بداخل css 
export default function SideBar() {

  return (
    <div className='fixed top-0 left-0 h-screen w-16 m-0 flex flex-col bg-gray-900 shadow-lg dark:bg-green-900 dark:text-white '>
 
 
       <div className='relative flex items-center justify-center h-12 w-12 mt-28 mb-2 mx-auto  transition-all duration-300 ease-linear cursor-pointer' ><ModeToggle  /></div>
      <Sidbaricon icon={<FaFire size="32" />} text="tooltips"  />
      <Sidbaricon icon={<BsPlus size="28" />} text="add" />
      <Sidbaricon icon={<BsFillLightningFill size="28" />} text="build" />
      <Sidbaricon icon={<FaPoo size="28" />} text="delete" />
    </div>
  );
}