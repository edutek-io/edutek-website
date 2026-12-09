import React from 'react';
import Link from 'next/link';
import Container from '../../components/Container/Container';
import { useRouter } from 'next/router';
import FullPageLayout from "../../components/LandingLayout/FullPageLayout";

const COMPANY_EN = 'Edutek Technology Joint Stock Company';
const ADDRESS_EN = 'No. 57 Ho Tung Mau, Sai Gon Ward, Ho Chi Minh City, Vietnam';
const COMPANY_VI = 'Công ty Cổ phần Công nghệ Edutek';
const ADDRESS_VI = 'Số 57 Hồ Tùng Mậu, Phường Sài Gòn, TP. Hồ Chí Minh';

const DATA_EN = [
  {
    title: 'Terms of use',
    content: 'The terms that apply to using this website are set out on the Terms and Conditions and Privacy Policy pages. Terms for using Edutek services are agreed in the service agreement between Edutek and each customer.',
    links: [
      { href: '/terms-conditions', label: 'Terms and Conditions' },
      { href: '/privacy-policy', label: 'Privacy Policy' },
    ],
  },
  {
    title: 'Copyright notice',
    content: `If you believe that content on this website or on a service operated by Edutek infringes your copyright or other intellectual property rights, please send a written notice to ${COMPANY_EN}, ${ADDRESS_EN}, through the contact channel on edutek.io. The notice should identify the work you claim is infringed, the location of the material you want removed, and your contact details. We will review the notice and respond as soon as reasonably possible.`,
  },
];

const DATA_VI = [
  {
    title: 'Điều khoản sử dụng',
    content: 'Các điều khoản áp dụng khi sử dụng website này được nêu tại trang Điều khoản và điều kiện và Chính sách bảo mật. Điều khoản sử dụng dịch vụ của Edutek được thỏa thuận trong hợp đồng dịch vụ giữa Edutek và từng khách hàng.',
    links: [
      { href: '/terms-conditions', label: 'Điều khoản và điều kiện' },
      { href: '/privacy-policy', label: 'Chính sách bảo mật' },
    ],
  },
  {
    title: 'Thông báo bản quyền',
    content: `Nếu bạn cho rằng nội dung trên website này hoặc trên dịch vụ do Edutek vận hành xâm phạm bản quyền hoặc quyền sở hữu trí tuệ của bạn, vui lòng gửi thông báo bằng văn bản đến ${COMPANY_VI}, ${ADDRESS_VI}, thông qua kênh liên hệ trên edutek.io. Thông báo nên nêu rõ tác phẩm bị cho là bị xâm phạm, vị trí của nội dung cần gỡ bỏ và thông tin liên hệ của bạn. Chúng tôi sẽ xem xét và phản hồi trong thời gian sớm nhất có thể.`,
  },
];

const TermsOfService = () => {
  const { locale } = useRouter();
  const data = locale === 'en' ? DATA_EN : DATA_VI;
  return (
    <FullPageLayout>
      <Container className="leading-8">
        <h1 className="text-center py-12 text-4xl font-bold text-gray1">
          {locale === 'en' ? 'Terms of Service' : 'Điều khoản dịch vụ'}
        </h1>
        <div className="mb-8">
          {data.map((item) => (
            <div key={item.title} className="mt-10">
              <h5 className="text-4xl font-bold mb-8">{item.title}</h5>
              <p style={{ marginTop: -20 }}>{item.content}</p>
              {item.links && (
                <ul className="mt-4 list-disc pl-6">
                  {item.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}><a className="text-primary underline">{l.label}</a></Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Container>
    </FullPageLayout>
  );
};

export default TermsOfService;
