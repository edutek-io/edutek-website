import { axiosContact } from './axiosClient'

const contactApi = {
    regisNotifycation: (body) => {
        const url = '/tenant/send-contact'
        return axiosContact.post(url, body)
    }
}

export default contactApi
