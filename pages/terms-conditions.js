import React from 'react';
import useI18n from "hook/useI18n";

const TermsConditions = () => {
    const t = useI18n()

    return (
        <div className="container  mx-auto py-5 flex flex-col gap-4 px-2">
            <h1 className="text-4xl text-center font-bold">{t.policy.titleTerm}</h1>
            <p>{t.policy.term1}</p>
            <p>{t.policy.term2}</p>
            <p>{t.policy.term3}</p>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm1}</h2>
                <p>{t.policy.description1Term1}</p>
                <ul>
                    <li>{t.policy.description2Term1}</li>
                    <li>{t.policy.description3Term1}</li>
                    <li>{t.policy.description4Term1}</li>
                    <li>{t.policy.description5Term1}</li>
                    <li>{t.policy.description6Term1}</li>
                    <li>{t.policy.description7Term1}</li>
                </ul>
                <p>{t.policy.description8Term1}</p>
                <ul>
                    <li>{t.policy.description9Term1}</li>
                    <li>{t.policy.description10Term1}</li>
                    <li>{t.policy.description11Term1}</li>
                    <li>{t.policy.description12Term1}</li>
                    <li>{t.policy.description13Term1}</li>
                    <li>{t.policy.description14Term1}</li>
                </ul>
                <p>{t.policy.description15Term1}</p>
            </div>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm2}</h2>
                <p>{t.policy.description1Term2}</p>
                <ul>
                    <li>{t.policy.description2Term2}</li>
                    <li>{t.policy.description3Term2}</li>
                    <li>{t.policy.description4Term2}</li>
                    <li>{t.policy.description5Term2}</li>
                </ul>
                <p>{t.policy.description6Term2}</p>
            </div>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm3}</h2>
                <p>{t.policy.description1Term3}</p>
            </div>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm4}</h2>
                <p>{t.policy.description1Term4}</p>
                <p>{t.policy.description2Term4}</p>
                <p>{t.policy.description3Term4}</p>
            </div>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm5}</h2>
                <p>{t.policy.description1Term5}</p>
            </div>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm6}</h2>
                <p>{t.policy.description1Term6}</p>
            </div>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm7}</h2>
                <p>{t.policy.description1Term7}</p>
            </div>
            <div>
                <h2 className="font-bold text-xl mb-2">{t.policy.titleTerm8}</h2>
                <p>{t.policy.description1Term8}</p>
                <ul>
                    <li>{t.policy.description2Term8}</li>
                    <li>Website: <a href="https://edutek.io/">https://edutek.io/</a></li>
                    <li>Email: contact@example.com</li>
                    <li>Fanpage: <a href="https://www.facebook.com/Edutek.io">https://www.facebook.com/Edutek.io</a></li>
                </ul>
            </div>
        </div>
    );
};

export default TermsConditions;
