import React, { useState } from 'react'
import classnames from 'classnames'
import { Lock, Unlock } from 'react-feather';
import classNames from 'classnames';
import PropTypes from 'prop-types';

const Input = ({ className, classNameContainer, border = 'white', label, id, size = 'md', color = 'white', type, invalid, messageError, ...rest }) => {
    const [typeInput, setTypeInput] = useState(type)
    return (
        <>
            {
                label && <label className="mb-1 text-gray1 text-sm-md" htmlFor={id}>{label}</label>
            }
            <div className={classnames("flex flex-col", classNameContainer)}>
                <div className={classNames({
                    "flex items-center flex-wrap": type === 'password'
                })}>
                    <input
                        {...rest}
                        id={id}
                        type={typeInput}
                        style={{
                            borderColor: invalid && "rgb(239, 68, 68)"
                        }}
                        className={classnames('w-full p-2 border bg-transparent outline-0 flex-6', {
                            "border-white": border === 'white',
                            "border-[#d8d6de]": border === 'gray',
                            "text-gray": color === 'gray',
                            "text-white": color === 'white',
                            "text-md": size === 'md',
                            'text-sm-md': size === 'sm-md',
                            'text-sm': size === 'sm',
                            "border-r-0 rounded-l-md": type === 'password',
                            "rounded-md": type !== 'password',
                            "bg-gray3": rest.disabled
                        }, className)}
                    />
                    {
                        type === 'password' ? (
                            <div className={classnames('cursor-pointer border border-l-0 rounded-r-md h-full flex justify-center items-center flex-1', {
                                "border-white": border === 'white',
                                "border-[#d8d6de]": border === 'gray',
                                "text-gray": color === 'gray',
                                "text-white": color === 'white',
                                "text-md": size === 'md',
                                'text-sm-md': size === 'sm-md',
                                'text-sm': size === 'sm'
                            })}
                                onClick={() => {
                                    if (typeInput === 'password') {
                                        setTypeInput('text')
                                    } else {
                                        setTypeInput('password')
                                    }
                                }}
                                style={{
                                    borderColor: invalid && "rgb(239, 68, 68)"
                                }}
                            >
                                {
                                    typeInput === 'password' ? <Lock className="text-gray1" size={18} style={{ color: invalid && "rgb(239, 68, 68)" }} /> : <Unlock className="text-gray1" size={18} style={{ color: invalid && "rgb(239, 68, 68)" }} />
                                }
                            </div>
                        ) : null
                    }
                </div>
                {
                    messageError && <p className="text-sm text-danger mt-0.5">{messageError}</p>
                }
            </div>
        </>
    )
}

export default Input

Input.propTypes = {
    className: PropTypes.string,
    classNameContainer: PropTypes.string,
    border: PropTypes.string,
    label: PropTypes.string,
    id: PropTypes.string,
    size: PropTypes.string,
    color: PropTypes.string,
    type: PropTypes.string,
    messageError: PropTypes.string,
    invalid: PropTypes.bool,
}
