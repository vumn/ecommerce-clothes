import { Link } from "react-router-dom"
import { assets } from "../assets/assets"

const Hero = () => {
  return (
    <div
      id="hero-section"
      className="relative w-full overflow-hidden bg-white sm:min-h-[540px] lg:min-h-[620px] flex flex-col sm:flex-row items-stretch border-b border-gray-100"
    >
      {/* Asymmetric Split Background: 60% Crisp White Left / 40% Dusty Rose-Mauve Right */}
      <div className="hidden sm:flex absolute inset-0 pointer-events-none">
        <div className="w-[60%] h-full bg-white"></div>
        <div className="w-[40%] h-full bg-[#E3CBD8]"></div>
      </div>

      {/* Left Editorial Column */}
      <div className="relative z-20 w-full sm:w-[54%] flex flex-col justify-between py-10 sm:py-14 lg:py-16 sm:pr-6">
        <div className="my-auto pt-2 sm:pt-6">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#B36A8E] mb-3">
            SẢN PHẨM BÁN CHẠY
          </p>
          <h1
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-4xl sm:text-5xl lg:text-[64px] font-normal text-[#1E1E1E] leading-[1.28] tracking-[-0.01em]"
          >
            Bộ Sưu Tập <br />
            Mới Nhất
          </h1>
          <div className="mt-8 sm:mt-10">
            <Link
              id="hero-shop-now-btn"
              to="/collection"
              className="inline-block border-[1.5px] border-[#272727] px-9 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#272727] hover:bg-[#272727] hover:text-white transition-colors duration-300"
            >
              MUA NGAY
            </Link>
          </div>
        </div>

        <p className="mt-10 sm:mt-16 text-xs sm:text-[13px] text-gray-500 leading-relaxed max-w-[340px]">
          Từng đường nét thiết kế và chất liệu vải tại Unikclo đều được chăm chút tỉ mỉ nhằm tôn vinh trọn vẹn dấu ấn cá nhân và vẻ thanh lịch cuốn hút riêng của bạn.
        </p>
      </div>

      {/* Model Cutout Straddling the 60/40 Split Seam */}
      <div className="relative sm:static w-full sm:w-auto flex justify-center items-end bg-[#E3CBD8]/45 sm:bg-transparent pt-6 sm:pt-0">
        <img
          id="hero-image"
          className="relative sm:absolute sm:bottom-0 sm:left-[60%] sm:-translate-x-[46%] z-10 h-[390px] sm:h-[510px] lg:h-[595px] w-auto object-contain object-bottom select-none pointer-events-none"
          src={assets.hero_img}
          alt="Bộ sưu tập thời trang Unikclo"
        />
      </div>

      {/* Far-Right Minimalist Editorial Index Indicator (01 / 02 / 03) */}
      <div className="hidden lg:flex items-stretch gap-2.5 absolute right-6 top-1/2 -translate-y-1/2 z-20 select-none">
        <div className="flex flex-col justify-between py-1 text-[10px] font-medium tracking-wider text-[#272727]/75 text-right">
          <span>01</span>
          <span>02</span>
          <span className="text-[#272727] font-bold">03</span>
        </div>
        <div className="w-[2px] h-28 bg-[#272727]/25 relative">
          <div className="w-[2.5px] h-9 bg-[#272727] absolute bottom-0 -left-[0.25px]"></div>
        </div>
      </div>
    </div>
  )
}

export default Hero
