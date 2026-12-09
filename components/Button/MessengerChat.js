import React from 'react';
import Image from "next/image";
import Link from "next/link";
import { MESSENGER_URL } from '../../config';

const MessengerChat = () => {
    if (!MESSENGER_URL) return null;
    return (
        <div className={"fixed bottom-8 right-[24px] z-5"}>
            <Link href={MESSENGER_URL}>
                <a target="_blank" rel="noreferrer" className="outline-none">
                    <div className={"relative w-[55px] h-[55px]"}>
                        <Image src={`/images/icon/messenger.svg`} layout="fill" objectFit="cover" alt={"messenger-icon"}/>
                    </div>
                </a>
            </Link>
        </div>
    );
};

export default MessengerChat;
