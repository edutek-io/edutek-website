import { toast } from 'react-toastify'
import { CheckCircle, XCircle } from 'react-feather'
import useI18n from '../../hook/useI18n'

export const SuccessToast = ({ title, message }) => {
    const t = useI18n();
    return (
        <>
            <div>
                <div className="flex items-center">
                    <CheckCircle color="#28a745" size={20} />
                    <span className="ml-2">{title || t.success}</span>
                </div>
            </div>
            <div className="mt-2">
                <span>{message}</span>
            </div>
        </>
    )
}

const ErrorToast = ({ title, message }) => {
    const t = useI18n();
    return (
        <>
            <div>
                <div className="flex items-center">
                    <XCircle size={20} color="#dc3545" />
                    <span className="ml-2">{title || t.error.error}</span>
                </div>
            </div>
            <div className="mt-2">
                <span>{message}</span>
            </div>
        </>
    )
}

export function showToastSuccess(message, title) {
    toast.dark(<SuccessToast title={title} message={message} />, {
        hideProgressBar: true,
    })
}

export function showToastError(message, title) {
    toast.dark(<ErrorToast title={title} message={message} />, {
      hideProgressBar: true,
    })
  }
  