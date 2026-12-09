import React, {Fragment, useEffect, useState} from 'react';
import classNames from "classnames";
import Select from 'react-select';
import useI18n from "../../hook/useI18n";
import { useRouter } from 'next/router';
import { Menu, Transition } from '@headlessui/react'
import {ChevronDown} from "react-feather";

const CategoryDropdown = ({ listCategory, className, onClick }) => {
    const t = useI18n();
    const router = useRouter();
    const [label, setLabel] = useState("")

    useEffect(() => {
        const labelActive = listCategory?.find((item) => item?.slug === router?.query?.slug || item?._id === router?.query?.slug)?.name
        setLabel(labelActive);
    }, [listCategory])

    return (
        <div className={classNames(className)}>
            <Menu as="div" className="z-5 w-full relative inline-block text-left container-shadow rounded-md">
                <div>
                    <Menu.Button onClick={onClick} className="overflow-hidden rounded-md text-gray1 flex items-center justify-between w-full text-sm-md px-3 py-1.5">
                        {label || t.label.category}
                        <ChevronDown size={16} className="text-gray1" />
                    </Menu.Button>
                </div>
                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                >
                    <Menu.Items className="max-h-[250px] overflow-y-auto w-full absolute right-0 top-10 rounded-md bg-white dropdown-shadow overflow-hidden focus:outline-none">
                        <div className="overflow-hidden">
                            {
                                listCategory?.map((item) => (
                                    <Menu.Item key={item?._id} onClick={() => router.push(`/${item?.slug || item?._id}`)}>
                                        <div className={classNames("py-2 px-3 text-sm-md", { "bg-primary text-white": label === item?.name })}>
                                            {item?.name}
                                        </div>
                                    </Menu.Item>
                                ))
                            }
                        </div>
                    </Menu.Items>
                </Transition>
            </Menu>
        </div>
    );
};

export default CategoryDropdown;
