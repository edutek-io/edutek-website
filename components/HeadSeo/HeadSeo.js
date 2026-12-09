/* eslint-disable react/require-default-props */
import React from 'react';
import Head from 'next/head';
import Proptypes from 'prop-types';
import {PATH_LOGO_DEFAULT} from "../../constants";

export default function HeadSeo({ title, urlImage, ogUrl, description }) {
    return (
        <Head>
            {title && (
                <>
                    <title>{title}</title>
                    <meta property="og:title" content={title} />
                    <meta property="twitter:title" content={title} />
                </>
            )}
            <meta property="og:url" content={ogUrl} />
            <meta property="twitter:url" content={ogUrl} />
            {description && (
                <>
                    <meta property="og:description" content={description} />
                    <meta property="twitter:description" content={description} />
                    <meta name="description" content={description} />
                </>
            )}
            <meta property="og:image" content={urlImage || PATH_LOGO_DEFAULT} />
            <meta property="twitter:image" content={urlImage || PATH_LOGO_DEFAULT} />
            <meta
                property="og:image:secure_url"
                content={urlImage || PATH_LOGO_DEFAULT}
            />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="628" />
        </Head>
    );
}

HeadSeo.propTypes = {
    title: Proptypes.string,
    urlImage: Proptypes.string,
    ogUrl: Proptypes.string,
    description: Proptypes.string,
};
