import React from 'react'
import Image from "next/image";

export default function FeatureCard({ item }) {
  return (
    <div className="rounded-md py-14 text-center card-shadow h-full">
        <div className="flex justify-center mb-3">
            <div className="relative w-[55px] h-[55px]">
                <Image src={item?.icon} alt="icon" objectFit="contain" layout="fill" loading="lazy" />
            </div>
        </div>
        <h5 className="text-secondary font-bold text-xl mb-4 whitespace-pre-line md:min-h-[60px]">
          {item?.title}
        </h5>
        <p className="text-gray1 sm:text-md text-sm-md sm:whitespace-normal whitespace-pre-line px-4">
          {item?.content}
        </p>
    </div>
  )
}
