import { Button } from '../ui/button';
import { Icons } from '../ui/icons';
import { Input } from '../ui/input';
import logoImg from '@/assets/logo 1.png';
import { Instagram, Linkedin, Youtube, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-[#E2ED85]">
      <div className="max-w-[1440px] mx-auto px-6 py-10">
        <div className="grid grid-cols-12 gap-x-8 gap-y-6 items-start">
          {/* Left: logo, description, subscribe */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="stay on" className="h-12 w-auto" />
              <div>
                <h3 className="text-[20px] font-bold">Stay On</h3>
              </div>
            </div>

            <p className="text-sm text-[#555555] max-w-sm">
              Stay On - website đầu tiên được thiết kế dành riêng cho người mắc
              chứng ADHD tại Việt Nam.
            </p>

            <div className="flex items-center gap-3">
              <Input
                className="h-10 w-[260px] rounded-full bg-white px-4 text-sm"
                placeholder="Nhập email của bạn vào đây"
              />
              <Button className="h-10 rounded-full bg-[#7A91F7] text-black px-4">
                Đăng ký
              </Button>
            </div>
          </div>

          {/* Middle: VỀ STAY ON & TÍNH NĂNG */}
          <div className="col-span-12 lg:col-span-4 flex justify-between">
            <div className="pr-4">
              <h4 className="text-[18px] font-bold text-[#484848] mb-4">
                VỀ STAY ON
              </h4>
              <ul className="flex flex-col gap-2 text-sm text-[#484848]">
                <li>
                  <Link to="/about" className="hover:underline">
                    Giới thiệu
                  </Link>
                </li>
                <li>
                  <Link to="/values" className="hover:underline">
                    Giá trị của Stay On
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="hover:underline">
                    Đội ngũ của Stay On
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pl-4">
              <h4 className="text-[18px] font-bold text-[#484848] mb-4">TÍNH NĂNG</h4>
              <ul className="flex flex-col gap-2 text-sm text-[#484848]">
                <li>
                  <Link to="/virtual-room" className="hover:underline">
                    Phòng tập trung
                  </Link>
                </li>
                <li>
                  <Link to="/tests" className="hover:underline">
                    Bài kiểm tra
                  </Link>
                </li>
                <li>
                  <Link to="/articles" className="hover:underline">
                    Bài viết học thuật
                  </Link>
                </li>
                <li>
                  <Link to="/articles" className="hover:underline">
                    Bài viết học thuật
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Contact & social */}
          <div className="col-span-12 lg:col-span-4 flex flex-col items-start gap-4">
            <h4 className="text-[18px] font-bold text-[#484848]">THÔNG TIN LIÊN HỆ</h4>
            <div className="flex flex-col gap-2 text-sm text-[#484848]">
              <div>Phone: 1234567890</div>
              <div>Email: support@stayon.com</div>
              <div>Địa chỉ: Thành phố Thủ Đức, thành phố Hồ Chí Minh</div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex gap-3">
                  <a
                    href="https://facebook.com/stayon"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="h-9 w-9 rounded-md bg-white flex items-center justify-center"
                  >
                    <Facebook className="h-4 w-4 text-black" />
                  </a>
                  <a
                    href="https://twitter.com/stayon"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="h-9 w-9 rounded-md bg-white flex items-center justify-center"
                  >
                    <Icons.twitter className="size-4 text-black" />
                  </a>
                  <a
                    href="https://instagram.com/stayon"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="h-9 w-9 rounded-md bg-white flex items-center justify-center"
                  >
                    <Instagram className="h-4 w-4 text-black" />
                  </a>
                  <a
                    href="https://linkedin.com/company/stayon"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="h-9 w-9 rounded-md bg-white flex items-center justify-center"
                  >
                    <Linkedin className="h-4 w-4 text-black" />
                  </a>
                  <a
                    href="https://youtube.com/@stayon"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="h-9 w-9 rounded-md bg-white flex items-center justify-center"
                  >
                    <Youtube className="h-4 w-4 text-black" />
                  </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-[#606060]" />

        {/* Bottom copyright */}
        <div className="mt-4 pb-3 text-center text-[#606060] text-base">
          Copyright © {new Date().getFullYear()} Stay On | All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
