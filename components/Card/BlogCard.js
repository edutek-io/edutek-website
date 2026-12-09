import React, { useState } from 'react';
import Image from 'next/image';
import { Clock } from 'react-feather';
import {formatHHmmDDMMYYYY} from "../../utils";
import { useRouter } from 'next/router';
import useI18n from "../../hook/useI18n";
import Link from "next/link";
import MenuShare from "../Menu/MenuShare";
import {NEXT_PUBLIC_WEBSITE_URL} from "../../config";
import { IoMdShareAlt } from "react-icons/io";

const BlogCard = ({ item }) => {
    const router = useRouter();
    const t = useI18n();
    const [openMenu, setOpenMenu] = useState(false);

    return (
        <div className="rounded-lg overflow-hidden bg-white card-shadow transition-all duration-200 ease-linear transform h-full">
            <div className="h-[200px] w-full relative cursor-pointer" onClick={() => router.push(`/news/${item?.slug || item?._id}`)}>
                <Image
                    src={item?.thumbnail?.path || '/images/home/banner.webp'}
                    layout='fill'
                    objectFit='cover'
                />
            </div>
            <div
                style={{
                    height: 'calc(100% - 200px)'
                }}
                className={"px-5 py-3 flex flex-col justify-between"}>
                    <div className="mb-3">
                        <Link href={`/news/${item?.slug || item?._id}`} passHref>
                            <a className={"text-gray1 font-bold text-lg cursor-pointer hover:underline overflow-hidden text-ellipsis blog-description"}>
                                {item?.name}
                            </a>
                        </Link>
                    </div>
                    <div>
                        <div className={"overflow-hidden text-ellipsis blog-description text-sm-md text-black opacity-80 min-h-[63px]"}>
                            <p>
                                {item?.shortDescription}
                            </p>
                        </div>
                        <div className="flex items-center justify-between mt-5">
                            <div className={"flex items-center text-sm text-black50"}>
                                <Clock size={14}/>
                                <span className={"ml-1"}>
                                    {formatHHmmDDMMYYYY(item?.createdAt)}
                                </span>
                            </div>

                            <MenuShare open={openMenu} shareUrl={`${NEXT_PUBLIC_WEBSITE_URL}/news/${item?.slug || item?._id}`} onClick={() => setOpenMenu(!openMenu)}>
                                <div
                                    className="text-black50 rounded-lg flex items-center justify-center px-4 py-1 hover:bg-primary20 cursor-pointer"
                                >
                                    {/*<i className='bx bx-share bx-flip-horizontal text-xl mr-1'></i>*/}
                                    <IoMdShareAlt className="mr-1" size={22}  />
                                    <span className="whitespace-nowrap text-sm-md">
                                {t.button.share}
                            </span>
                                </div>
                            </MenuShare>
                        </div>
                    </div>
            </div>
        </div>
    );
};

export default BlogCard;
