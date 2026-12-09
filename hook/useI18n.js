import { en } from "../locale/en"
import { vi } from '../locale/vi'
import { useRouter } from 'next/router'

export default function useI18n() {

    const router = useRouter()
    const locale = router?.locale
    const t = locale === "vi" ? vi : en;
    return t;
    
}
