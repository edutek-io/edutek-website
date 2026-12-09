/* This example requires Tailwind CSS v2.0+ */
import classnames from 'classnames'
import { Fragment, useRef } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { X } from 'react-feather'

export default function Modal({ open, onClose, children, size = 'xl', className, showButtonClose = true }) {
  const cancelButtonRef = useRef(null)

  return (
    <Transition.Root appear show={open} as={Fragment}>
      <Dialog
        as="div"
        static
        className="fixed inset-0 z-50 overflow-y-auto"
        initialFocus={cancelButtonRef}
        open={open}
        onClose={() => onClose && onClose()}
      >
        <div className="relative flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-[#6b7280] bg-opacity-75 transition-opacity" />
          </Transition.Child>

          {/* This element is to trick the browser into centering the modal contents. */}
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
            &#8203;
          </span>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <div
              className={classnames(
                'inline-block align-bottom rounded-lg text-left transform transition-all sm:align-middle  w-full',
                size === 'lg' && '!max-w-screen-xl',
                size === 'sm' && 'sm:max-w-md',
                size === 'md' && '!max-w-screen-lg',
                size === 'xl' && 'max-w-screen-lg 2xl:max-w-screen-xl',
                className,
              )}
            >
              <div>{children}</div>
              {
                showButtonClose && (
                  <button
                    className="absolute right-0 p-2 text-white bg-black bg-opacity-50 rounded outline-none -top-12"
                    onClick={() => onClose && onClose()}
                  >
                    <X />
                  </button>
                )
              }
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  )
}
