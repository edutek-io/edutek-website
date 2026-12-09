import React from 'react'
import Modal from './Modal'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ModalVideo({ open, toggle }) {

    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 0 },
            items: 1,
        },
    };

    const ButtonGroup = ({ next, previous }) => {
        return (
            <div className="absolute w-full top-1/2 left-0">
                <button aria-label="Left Prev" className="absolute -left-5 w-10 h-10 transform -translate-y-1/2 rounded-full bg-black text-white hover:bg-primary hover:border-0 transition-all ease-linear duration-200 flex items-center justify-center" onClick={() => previous()}>
                    <FaChevronLeft />
                </button>
                <button aria-label="Left Next" className="absolute -right-5 w-10 h-10 transform -translate-y-1/2 rounded-full bg-black text-white hover:bg-primary hover:border-0 transition-all ease-linear duration-200 flex items-center justify-center" onClick={() => next()}>
                    <FaChevronRight />
                </button>
            </div>
        );
    };


    return (
        <Modal open={open} onClose={toggle}>
            <div className="relative">
                <Carousel
                    swipeable
                    showDots={false}
                    responsive={responsive}
                    ssr={true}
                    infinite={true}
                    keyBoardControl={true}
                    minimumTouchDrag={80}
                    slidesToSlide={1}
                    containerClass="w-full"
                    itemClass='flex justify-center'
                    partialVisible
                    arrows={false}
                    customButtonGroup={<ButtonGroup />}
                    renderButtonGroupOutside={true}
                    shouldResetAutoplay={false}
                >
                    <div className="max-w-screen-lg w-full sm:h-[500px] h-96 z-2">
                        <iframe className="h-full w-full" src="https://www.youtube.com/embed/Y2eYi5v9SqQ" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                    </div>

                    <div className="max-w-screen-lg w-full sm:h-[500px] h-96 z-2">
                        <iframe className="h-full w-full" src="https://www.youtube.com/embed/DToTQ4BYcVk" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                    </div>
                    <div className="max-w-screen-lg w-full sm:h-[500px] h-96 z-2">
                        <iframe className="h-full w-full" src="https://www.youtube.com/embed/MIqcVv4YavI" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                    </div>

                </Carousel>
            </div>
        </Modal>
    )
}
