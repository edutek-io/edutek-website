import React, { useState, useEffect } from 'react';
import blogApi from "../../../api/blogApi";
import useI18n from "../../../hook/useI18n";
import { useRouter } from 'next/router';
import LoadingComponent from "../../../components/Loading/LoadingComponent";
import {API_BASE_URL, NEXT_PUBLIC_WEBSITE_URL} from "../../../config";
import HeadSeo from "../../../components/HeadSeo/HeadSeo";
import Container from "../../../components/Container/Container";
import {parseHtml} from "../../../helpers";
import SidebarRight from "../../../modules/News/SidebarRight";
import BlogCard from "../../../components/Card/BlogCard";
import categoryApi from "../../../api/categoryApi";
import {LIMIT_GET_NEWS_NEWEST} from "../../../constants";
import localizedFormat from 'dayjs/plugin/localizedFormat'
import vi from 'dayjs/locale/vi'
import en from 'dayjs/locale/en'
import dayjs from "dayjs";
import ListShare from "../../../modules/News/ListShare";
import Link from "next/link";
import { ChevronRight} from "react-feather";
import classNames from "classnames";
import CategoryDropdown from "../../../modules/News/CategoryDropdown";

const BlogDetail = ({ blogProps }) => {
    const t = useI18n();
    const router = useRouter();
    const [blog, setBlog] = useState(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState(undefined);
    const [listNews, setListNews] = useState(undefined);

    const getApiData = async () => {
        setIsLoading(true)
        try {
            const res = await blogApi.getById(router.query.id)
            setBlog(res);
            setIsLoading(false)
        } catch (e) {
            setBlog(null)
            setIsLoading(false)
            console.log(e);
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

    const fetchListNews = async () => {
        setIsLoading(true)
        try {
            const params = {
                rowPerPage: LIMIT_GET_NEWS_NEWEST,
            };
            const res = await blogApi.get(params);
            setListNews(res)
            setIsLoading(false)
        } catch (e) {
            console.log(e);
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getApiData()
        fetchCategory();
        fetchListNews();
        return () => {
            setListNews(undefined)
            setIsLoading(true)
            setCategory(undefined)
            setListNews(undefined)
        }
    }, [router.query.id])

    return (
        <>
            <HeadSeo
                title={blogProps?.diary?.name}
                urlImage={blogProps?.diary?.thumbnail?.path}
                ogUrl={`${NEXT_PUBLIC_WEBSITE_URL}/news/${blogProps?.diary?._id}`}
                description={blogProps?.diary?.shortDescription}
            />
            {
                !isLoading && category !== undefined && blog !== undefined && listNews !== undefined ? (
                    <Container className="sm:pt-8 pt-0">
                        <CategoryDropdown listCategory={category} className="sm:hidden block my-5" />
                        <div className="flex lg:flex-row flex-col justify-between">
                            {
                                blog ? (
                                    <div className={"w-full"}>
                                        <div className={classNames("mb-3 sm:flex-row flex-col flex justify-between", { "sm:flex hidden": !blog?.diary?.category?.name })}>
                                            {
                                                blog?.diary?.category?.name ? (
                                                    <div className="flex items-center sm:mb-0 mb-2">
                                                        <Link href={`/news`} passHref>
                                                            <a className={"sm:text-sm-md text-sm font-medium"}>
                                                                {t.menu.news}
                                                            </a>
                                                        </Link>
                                                        <ChevronRight size={16} className="text-gray1 font-light"/>
                                                        <Link href={`/${blog?.diary?.category?.slug || blog?.diary?.category?._id}`} passHref>
                                                            <a className={"sm:text-sm-md text-sm font-medium text-primary"}>
                                                                {blog?.diary?.category?.name}
                                                            </a>
                                                        </Link>
                                                    </div>
                                                ) : <div></div>
                                            }
                                           <span className={"capitalize sm:text-sm-md text-sm font-medium text-black50"}>
                                              {dayjs.extend(localizedFormat)(blog?.diary?.createdAt).locale(router?.locale).format('LLLL')}
                                           </span>
                                        </div>
                                        <h1 className={"lg:text-4xl md:text-3xl text-2xl font-bold text-gray1 text-left mb-5"}>{blog?.diary?.name}</h1>
                                        {
                                            parseHtml(blog?.diary?.content)
                                        }
                                        <ListShare className="mt-5 w-full sm:justify-end justify-center" shareUrl={`${NEXT_PUBLIC_WEBSITE_URL}/news/${blog?.diary?.slug || blog?.diary?._id}`} />
                                        {
                                            blog?.listSameCategory?.length ? (
                                                <div className="mt-10 w-full">
                                                    <div className={"flex items-center justify-between"}>
                                                        <h2 className={"mb-5 md:text-2xl text-lg font-bold text-gray1"}>
                                                            {t.label.relatedNews}
                                                        </h2>
                                                    </div>
                                                    <div className={"grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5"}>
                                                        {
                                                            blog?.listSameCategory?.map((item) => {
                                                                return (
                                                                    <BlogCard
                                                                        key={item?._id}
                                                                        item={item}
                                                                    />
                                                                )
                                                            })
                                                        }
                                                    </div>
                                                </div>
                                            ) : null
                                        }
                                    </div>
                                ) : (
                                    <div
                                        style={{
                                            height: 'calc(100vh - 80px)'
                                        }}
                                        className="flex flex-col justify-center w-full">
                                        <p className={"text-center"}>{t.message.notFoundNews}</p>
                                    </div>
                                )
                            }
                            <SidebarRight category={category} listNews={listNews} className="lg:ml-10 lg:mt-16 mt-5"/>
                        </div>
                    </Container>
                ) : (
                    <LoadingComponent color="primary" />
                )
            }
        </>
    );
};

export default BlogDetail;

export async function getServerSideProps({ params, req }) {
    const host = req?.headers?.host; // will give you localhost:3000
    const header = new Headers();

    header.set('origin', host);
    try {
        const res = await fetch(`${API_BASE_URL}/diary/${params.id}`, {
            headers: header,
        });
        const data = await res.json();
        return {
            props: {
                blogProps: data.payload ?? null,
            },
        };
    } catch (error) {
        return {
            props: {
                blogProps: null,
            },
        };
    }
}
