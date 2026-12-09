import React from 'react';
import Link from "next/link";
import Image from "next/image";
import Router from 'next/router';

const SidebarNewsItem = ({ news, rest }) => {

    return (
        <li className={"my-1 p-3 w-full bg-white border-b border-gray4"} {...rest}>
            <div className="flex h-full">
               <div className={"min-w-[60px] max-w-[60px] min-h-[50px] relative cursor-pointer brightness-75 hover:brightness-100 transition-all ease-linear duration-200"} onClick={() => Router.push(`/news/${news?.slug || news?._id}`)}>
                   <Image
                       src={news?.thumbnail?.path || '/images/home/banner.webp'}
                       layout='fill'
                       objectFit='cover'
                   />
               </div>
                <div className="ml-4">
                    <div className={"overflow-hidden text-ellipsis blog-title"}>
                        <Link href={`/news/${news?.slug || news?._id}`} passHref>
                            <a className="text-gray1 cursor-pointer font-bold text-sm-md">
                                {news?.name}
                            </a>
                        </Link>
                    </div>
                    <div className={"overflow-hidden text-ellipsis blog-short-description"}>
                        <p className="text-gray1 text-sm-md cursor-pointer">
                            {news?.shortDescription}
                        </p>
                    </div>
                </div>
            </div>
        </li>
    );
};

export default SidebarNewsItem;
