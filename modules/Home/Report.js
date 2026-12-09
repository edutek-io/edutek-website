import React, { useState } from 'react'
import Container from '../../components/Container/Container'
import Button from '../../components/Button/Button'
import useI18n from '../../hook/useI18n'
import scrollToFooter from '../../utils/scrollToFooter'
import { Play } from 'react-feather'
import ModalVideo from '../../components/Modal/ModalVideo'
import Image from "next/image";

function ReportCard({ item }) {

    return (
        <div
            className="text-center border rounded-md border-primary py-6 lg:px-12 z-1"
        >
            <p className="text-gradient text-40 font-bold mb-2">
                +{item?.value?.toLocaleString('vi')}
            </p>
            <p className="text-gradient text-md">
                {item?.label}
            </p>
        </div>
    )
}

export default function Report() {
    const t = useI18n()

    const [openModal, setOpenModal] = useState(false)

    const data = [
        {
            label: t.report.report1.label,
            value: 100,
        },
        {
            label: t.report.report2.label,
            value: 2342,
        },
        {
            label: t.report.report3.label,
            value: 24223,
        },
        {
            label: t.report.report4.label,
            value: 52594,
        },
    ]

    return (
        <div
            className="relative"
        >
            <div className={"sm:block hidden"}>
                <Image src={'/images/home/report-background.webp'} layout="fill" objectFit="cover" objectPosition="top" quality={100} alt={"edutek-report-background"} />
            </div>
            <div className={"sm:hidden block"}>
                <Image src={'/images/home/report-background-mobile.webp'} layout="fill" objectFit="cover" objectPosition="top" quality={100} alt={"edutek-report-background"} />
            </div>
            <Container className="py-24">
                <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-7 mb-20">
                    {
                        data.map((item, index) => (
                            <ReportCard item={item} key={index} />
                        ))
                    }
                </div>

                <div className="flex md:flex-row md:items-center flex-col">
                    <div className="md:w-1/2 w-full md:pr-7 md:mb-0 mb-8 text-white z-1">
                        <h2 className="font-bold text-2xl mb-6">
                            {t.report.title}
                        </h2>

                        <h3 className="text-sm-md mb-5 text-justify">
                            {t.report.content}
                        </h3>

                        <p className="text-sm-md text-justify">
                            {t.report.subContent}
                        </p>

                        <div className="md:text-left text-center">
                            <Button
                                onClick={() => scrollToFooter()}
                                className="h-12 w-60 mt-6">
                                 {t["Start Free Now"]}
                            </Button>
                        </div>
                    </div>

                    <div className="md:w-1/2 w-full h-96 rounded-xl overflow-hidden relative">
                        <Image src={'/images/home/thumbnail_video.webp'} layout="fill" objectFit="cover" objectPosition="left" quality={100} className="z-1" alt={"thumbnail-video"} />
                        <div className="w-full h-full flex items-center justify-center bg-black50 z-2 absolute">
                            <div
                                onClick={() => setOpenModal(true)}
                                className="w-20 h-20 relative rounded-full flex items-center justify-center bg-white cursor-pointer">
                                <Play className="text-primary z-5" />
                                <div className="w-40 h-40 rounded-full float-left absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <div className="wave-1" />
                                    <div className="wave-2" />
                                    <div className="wave-3" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>

            {
                openModal && (
                    <ModalVideo
                        open={openModal}
                        toggle={() => setOpenModal(!openModal)}
                    />
                )
            }
        </div>
    )
}
