import React, { useState, useRef, useEffect } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';
import {useRouter} from "next/router";

export default function QARow({ index, question, answer, isLast }) {
    const router = useRouter()
    // const questionID = router.query?.question

    const innerAnswer = useRef();
    const [isShowAnswer, setIsShowAnswer] = useState(false);
    const [heightAnswer, setHeightAnswer] = useState();
    const [classIconAnswer, setClassIconAnswer] = useState('collapse-answer');

    const handleChangeShowAnswer = (e) => {
        e.preventDefault();
        setIsShowAnswer(!isShowAnswer);
    };

    useEffect(() => {
        if (isShowAnswer) {
            setClassIconAnswer('collapse-answer');
        } else {
            setClassIconAnswer('');
        }
        setHeightAnswer(innerAnswer.current.clientHeight + 1);
    }, [isShowAnswer]);

    // // HANDLE SCROLL TO QUESTION ID ACCORDING TO URL
    // useEffect(() => {
    //     document.body.scrollTo(0, document.getElementById(`question-${questionID}`)?.offsetTop - 100);
    // }, []);
    //
    // // HANDLE OPEN ANSWER WHEN PAGE LOAD
    // useEffect(() => {
    //     if (questionID === index) {
    //         setIsShowAnswer(true);
    //     }
    // }, [questionID]);

    const currentHeightAnswer = isShowAnswer ? heightAnswer : 0;

    return (
        <div className="overflow-hidden px-5" id={`question-${index}`}>
            <button
                className={`text-left text-primary w-full ${(!isLast || isLast && isShowAnswer) && 'border-b border-gray-300'}`}
                onClick={(e) => handleChangeShowAnswer(e)}
            >
                <div className="w-full py-5 flex items-center justify-between">
                    <p className="mr-14 whitespace-pre-line md:text-xl text-lg">{`${index}. ${question}`}</p>
                    <div className={`${classIconAnswer} icon-answer-container`}>
                        {isShowAnswer ? (
                            <FiMinus className="text-2xl text-primary" />
                        ) : (
                            <FiPlus className="text-2xl text-primary" />
                        )}
                    </div>
                </div>
            </button>

            <div style={{ height: currentHeightAnswer + 'px' }} className="ease-in duration-300 transition-all">
                <div className={`py-5 text-md w-full ${!isLast && 'border-b border-primary'}`} ref={innerAnswer}>
                    <p className="whitespace-pre-line text-gray1 md:text-lg text-sm-md text-justify">{answer}</p>
                </div>
            </div>
        </div>
    );
}
