import dayjs from 'dayjs';

export const validateEmailRegex = (mail) => {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
      return (true)
    }
    return (false)
  }

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  export const formatDDMMMHHmm = (time) => {
    const date = new Date(time)
    const days = date.getUTCDate()
    const month = date.getUTCMonth()
    const year = date.getUTCFullYear()
    const hours = date.getUTCHours()
    const minutes = date.getUTCMinutes()
  
    return `${days < 10 ? `0${days}` : days} ${monthNames[month]} ${year} ${hours}:${minutes < 10 ? `0${minutes}` : minutes} ${
      hours >= 12 ? 'PM' : 'AM'
    }`
  }

  export const formatHHmmDDMMYYYY = (string) =>
  dayjs(string).format('HH:mm - DD/MM/YYYY');
  