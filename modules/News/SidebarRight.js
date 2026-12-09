import React from 'react';
import useI18n from "../../hook/useI18n";
import CategoryItem from "./CategoryItem";
import SidebarNewsItem from "./SidebarNewsItem";
import classnames from "classnames";

const LIMIT_NEWS_SIDEBAR_RIGHT = 5

const SidebarRight = ({ category, listNews, className, ...rest }) => {
    const t = useI18n();

    if (!category?.length && !listNews?.data?.length) {
        return null;
    }

    return (
        <div className={classnames("lg:w-1/3 w-full", className)} {...rest}>
            {
                category ? (
                    <>
                        <h2 className={"md:text-2xl text-lg text-gray1 font-bold mb-2 sm:block hidden"}>
                            {t.label.category}
                        </h2>
                        <ul className={"mb-10 sm:block hidden"}>
                            {
                                category?.map((item) => {
                                    return (
                                        <CategoryItem category={item} key={item?._id} />
                                    )
                                })
                            }
                        </ul>
                    </>
                ) : null
            }
            {
                listNews?.data?.length ? (
                    <>
                        <h2 className={"md:text-2xl text-lg text-gray1 font-bold mb-2"}>
                            {t.label.latestNews}
                        </h2>
                        <ul className={"mb-10 card-shadow-without-effect rounded-lg"}>
                            {
                                listNews?.data?.map((item, index) => {
                                    if (index >= LIMIT_NEWS_SIDEBAR_RIGHT) return;
                                    return (
                                        <SidebarNewsItem news={item} key={item?._id}/>
                                    )
                                })
                            }
                        </ul>
                    </>
                ) : null
            }
        </div>
    );
};

export default SidebarRight;
