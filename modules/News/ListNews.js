import React, {useEffect, useState} from 'react';
import Container from "../../components/Container/Container";
import BlogCard from "../../components/Card/BlogCard";
import SidebarRight from "../../modules/News/SidebarRight";
import TablePagination from "../../components/Pagination/TablePagination";
import {useRouter} from "next/router";
import useI18n from "../../hook/useI18n";
import {LIMIT_GET_NEWS_NEWEST, LIMIT_ROW_PER_PAGE} from "../../constants";
import blogApi from "../../api/blogApi";
import categoryApi from "../../api/categoryApi";
import LoadingComponent from "../../components/Loading/LoadingComponent";
import CategoryDropdown from "../../modules/News/CategoryDropdown";


const ListNews = ({ isCategoryPage }) => {

    const router = useRouter();
    const t = useI18n();
    const [listNews, setListNews] = useState(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState(undefined);
    const [listNewest, setListNewest] = useState(undefined);

    const getApiData = async () => {
        setIsLoading(true)
        try {
            const params = {
                ...router?.query,
                page: router.query?.page || 1,
                rowPerPage: LIMIT_ROW_PER_PAGE,
            };
            const res = isCategoryPage ? await blogApi.getByCategoryId(router.query?.slug, params) : await blogApi.get(params);
            setListNews(res)
            setIsLoading(false)
        } catch (e) {
            console.log(e);
            setIsLoading(false);
        }
    }

    const fetchListNewest = async () => {
        setIsLoading(true);
        try {
            const params = {
                rowPerPage: LIMIT_GET_NEWS_NEWEST,
            };
            const res = await blogApi.get(params);
            setListNewest(res)
            setIsLoading(false)
        } catch (e) {
            console.log(e);
            setIsLoading(false);
        }
    }

    const fetchCategory = async () => {
        setIsLoading(true)
        try {
            const res = await categoryApi.getAll();
            setCategory(res)
            setIsLoading(false)
        } catch (e) {
            console.log(e);
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getApiData();
        fetchCategory();
        fetchListNewest();
        return () => {
            setListNews(undefined)
            setIsLoading(true)
            setCategory(undefined)
            setListNews(undefined)
        }
    }, [router.query])

    if (isLoading || category === undefined || listNewest === undefined || listNews === undefined) {
        return <LoadingComponent color="primary" />
    }

    const handleChangePage = (page) => {
        router.replace({
            query: {
                ...router.query,
                page: page
            }
        })
    }

    return (
        <Container className="sm:pt-8 pt-0">
            <CategoryDropdown listCategory={category} className="sm:hidden block my-5" />
            <h1 className={"text-left mb-5 md:text-3xl text-2xl font-bold text-gray1"}>
                {
                    isCategoryPage ? category?.find((item) => item?._id === router.query?.slug || item?.slug === router.query?.slug)?.name : t.menu.news
                }
            </h1>
            <div className="flex lg:flex-row flex-col justify-between">
                <div className={"w-full"}>
                    {
                        listNews?.data?.length ? (
                            <>
                                <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 w-full mb-5">
                                    {
                                        listNews?.data?.map((blog) => (
                                            <div key={blog?._id}>
                                                <BlogCard
                                                    title={blog?.name}
                                                    item={blog}
                                                />
                                            </div>
                                        ))
                                    }
                                </div>
                                {
                                    listNews?.totalPage > 1 && (
                                        <TablePagination
                                            pageCount={listNews?.totalPage}
                                            onChangePage={handleChangePage}
                                            currentPage={listNews?.currentPage}
                                            totalItems={listNews?.totalItems}
                                            showDetail={false}
                                        />
                                    )
                                }
                            </>
                        ) : (
                            <p className={"text-center sm:mt-10"}>{t.noDataNews}</p>
                        )
                    }
                </div>
                <SidebarRight listNews={listNewest} category={category} className="lg:ml-10 lg:mt-0 mt-5" />
            </div>


        </Container>
    );
};

export default ListNews;
