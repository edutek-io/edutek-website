import React from 'react';
import Router from 'next/router'

const CategoryItem = ({ category, ...rest }) => {
    return (
        <li
            onClick={() => Router.push(`/${category?.slug || category?._id}`)}
            className={"my-1 p-3 uppercase md:text-md text-sm-md w-full bg-primary20 hover:bg-primary text-primary hover:text-white cursor-pointer transition-all duration-200 ease-linear"} {...rest}>
            {category?.name}
        </li>
    );
};

export default CategoryItem;
