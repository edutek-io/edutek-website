import React, {useEffect, useState} from 'react'
import {useRouter} from "next/router"
import {LIST_QUESTIONS} from "../../resource/faq";
import Container from "../../components/Container/Container";
import Input from "../../components/Input/Input";
import QARow from "./components/QARow";
import useI18n from "../../hook/useI18n";
import useDebounce from "../../hook/useDebounce";

const FAQ = () => {
    const router = useRouter()
    const { locale } = router
    const t = useI18n()
    const [listQuestion, setListQuestion] = useState([])
    const [input, setInput] = useState('')
    const inputDebounce = useDebounce(input, 1000)

    useEffect(() => {
        setListQuestion(LIST_QUESTIONS?.[locale])
    }, [locale])

    const handleSearch = () => {
        if (inputDebounce) {
            const inputToLowerCase = inputDebounce.toLowerCase();
            const result = listQuestion.filter(
                (question) =>
                    question.question?.toLowerCase().includes(inputToLowerCase) ||
                    question.answer?.toLowerCase().includes(inputToLowerCase)
            );
            setListQuestion(result);
        }
    };


    useEffect(() => {
        handleSearch()
    }, [inputDebounce])

    useEffect(() => {
        if (!input) {
            setListQuestion(LIST_QUESTIONS?.[locale])
        }
    }, [input])

    return (
        <Container className={'py-10'}>
            <div className="flex md:flex-row flex-col justify-between md:items-center mb-5">
                <h1 className="md:text-3xl text-2xl font-bold text-gray1 mb-2.5">
                    {t["Frequent Questions"]}
                </h1>
                <div className="flex md:flex-row flex-col md:items-center">
                    <Input onChange={(e) => setInput(e.target.value)} classNameContainer={'md:mb-0 mb-5'} className={"w-full h-12 lg:w-96"} placeholder={t["Search by keyword"]} border="gray" color="gray" />
                </div>
            </div>
            {
                listQuestion?.length ? (
                    <div className={"card-shadow-without-effect rounded-lg"}>
                        {
                            listQuestion.map((item, index) => {
                                const isLast = index === listQuestion.length - 1
                                return (
                                    <QARow key={index} index={item.id} question={item.question} answer={item.answer} isLast={isLast} />
                                )
                            })
                        }
                    </div>
                ) : (
                    <p className={"text-center sm:mt-10"}>
                        {t["No results were found"]}
                    </p>
                )
            }
        </Container>
    );
};

export default FAQ;
