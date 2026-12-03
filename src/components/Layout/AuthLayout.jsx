import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import authDashboard1 from "@/assets/image/webp/authDashboard1.webp";
import authDashboard2 from "@/assets/image/webp/authDashboard2.webp";
import authDashboard3 from "@/assets/image/webp/authDashboard3.webp";
import authDashboard4 from "@/assets/image/webp/authDashboard4.webp";

const carouselImages = [
  {
    src: authDashboard2,
    alt: "A volunteer folding clothes for donation",
  },
  {
    src: authDashboard4,
    alt: "A volunteer handing donated clothing to a community member",
  },
  {
    src: authDashboard3,
    alt: "A volunteer sorting clean clothes for donation",
  },
  {
    src: authDashboard1,
    alt: "Folded clothes packed for a clothing donation",
  },
];

function AuthLayout({ children }) {
  return (
    <main className="grid min-h-dvh w-full min-w-0 grid-cols-1 overflow-x-clip bg-[var(--color-surface)] text-[var(--color-text)] xl:grid-cols-[40fr_60fr]">
      <aside
        aria-label="Clothing donation stories"
        className="sticky top-0 hidden h-dvh min-h-[32rem] overflow-hidden xl:block"
      >
        <Swiper
          aria-label="Clothing donation image carousel"
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          pagination={{
            clickable: true,
            bulletClass:
              "swiper-pagination-bullet !mx-1.5 !size-1.5 !bg-[var(--color-primary)] !opacity-50 transition-all",
            bulletActiveClass:
              "swiper-pagination-bullet-active !w-7 !rounded-full !opacity-100",
          }}
          className="h-full w-full"
        >
          {carouselImages.map((image) => (
            <SwiperSlide key={image.src} className="h-full">
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover object-center"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </aside>

      <section className="relative flex h-auto min-h-dvh w-full min-w-0 items-start justify-center bg-[var(--color-surface)] px-6 py-12 sm:px-10 lg:px-14 xl:items-center xl:px-20">
        {/* Subtle background decoration */}
        <div className="pointer-events-none absolute -right-24  -top-24 size-72 rounded-full bg-[var(--color-primary)]/[0.04] blur-3xl" />

        <div className="relative h-auto w-full min-w-0 max-w-[32rem] rounded-2xl border border-[var(--border)] bg-[var(--color-surface)] p-5 shadow-sm sm:p-7">
          {children}
        </div>
      </section>
    </main>
  );
}

export default AuthLayout;
