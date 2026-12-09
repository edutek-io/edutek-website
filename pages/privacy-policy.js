import React from 'react';
import useI18n from "hook/useI18n";

const PrivacyPolicy = () => {
    const t = useI18n()

    return (
        <div className="container  mx-auto py-5 flex flex-col gap-4 px-2">
            <h1 className="text-4xl text-center font-bold">{t.policy.titlePolicy}</h1>
            <div>
                <h1 className="font-bold text-xl mb-2">{t.policy.policy1}</h1>
                <p className="mb-1">{t.policy.description1Policy1}</p>
                <p>{t.policy.description2Policy1}</p>
            </div>
            <div>
                <h1 className="font-bold text-xl mb-2">{t.policy.policy2}</h1>
                <p>
                    {t.policy.description1Policy2}
                 <ul>
                     <li>
                         - {t.policy.description2Policy2}
                     </li>
                     <li>
                         - {t.policy.description3Policy2}
                     </li>
                     <li>
                         - {t.policy.description4Policy2}
                     </li>
                     <li>
                         - {t.policy.description5Policy2}
                     </li>
                     <li>
                         - {t.policy.description6Policy2}</li>
                    <li>
                        - {t.policy.description7Policy2}</li>
                 </ul>
                </p>
            </div>
            <div>
                <h1 className="font-bold text-xl mb-2">
                    {t.policy.policy3}
                </h1>
                <p>{t.policy.description1Policy3}</p>
            </div>

            <div>
                <h1 className="font-bold text-xl mb-2">{t.policy.policy4}</h1>
                <p>
                    {t.policy.description1Policy4}
                   <ul>
                       <li>
                           + {t.policy.description2Policy4}
                       </li>
                       <li>
                           + {t.policy.description3Policy4}
                       </li>
                       <li>
                           + {t.policy.description4Policy4}
                       </li>
                   </ul>
                </p>
            </div>

            <div>
                <h1 className="font-bold text-xl mb-2">
                    {t.policy.policy5}
                </h1>
                <ul>
                   <li>- {t.policy.description1Policy5} </li>
                  <li>- {t.policy.description2Policy5}</li>
                </ul>
            </div>
            <div>
                <h1 className="font-bold text-xl mb-2">
                    {t.policy.policy6}
                </h1>
                <ul>
                    <li>
                        - {t.policy.description1Policy6}</li>
                    <li>
                        - {t.policy.description2Policy6}</li>
                    <li>
                        - {t.policy.description3Policy6} </li>
                    <li>
                        - {t.policy.description4Policy6}</li>
                    <li>
                        - {t.policy.description5Policy6}</li>
                </ul>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
