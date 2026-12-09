import React from 'react'
import Image from "next/image";

export default function IntroCard({icon, title, content}) {
  return (
    <div className="card-shadow rounded-lg py-14 px-16 text-ceter h-full">
        <div className="mb-6 flex justify-center">
            <div className="relative w-[85px] h-[55px]">
                <Image src={icon} alt="icon" objectFit="contain" layout="fill" loading={"lazy"} />
            </div>
        </div>

        <h5 className="text-secondary font-bold text-3xl mb-6 uppercase whitespace-pre-line">
            {title}
        </h5>

        <p className="text-gray1 sm:text-md text-sm-md">
            {content}
        </p>
    </div>
  )
}
