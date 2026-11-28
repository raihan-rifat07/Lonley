"use client";

import Image from "next/image";
import Link from "next/link";
import { Disc, Music } from "lucide-react";
import Logo from "@/components/Logo";
import { usePlayer } from "@/context/PlayerContext";

export default function Home() {
  const { currentTimeStr, listenersCount } = usePlayer();

  const handleScrollToAbout = () => {
    const aboutElem = document.getElementById("about-section");
    if (aboutElem) {
      aboutElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative w-full bg-black font-sans">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO MUSIC PLAYER SCREEN */}
      {/* ========================================================================= */}
      <section
        id="hero-section"
        className="relative w-full h-[100dvh] min-h-[580px] overflow-hidden flex flex-col justify-between select-none"
      >
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/bg.png"
            alt="Bluetooth Era Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 pointer-events-none" />
        </div>

        {/* Top Header Navigation (Mobile-Optimized Responsive Layout) */}
        <header className="relative z-20 w-full px-4 sm:px-8 md:px-10 pt-4 sm:pt-6 pb-2 text-white">
          {/* Top Row: Clock (Left) + Listeners Badge (Right on mobile, Center on desktop) */}
          <div className="flex items-center justify-between w-full">
            {/* Clock */}
            <div className="text-xs sm:text-sm font-semibold tracking-wider text-white/95 font-mono">
              {currentTimeStr}
            </div>

            {/* Listeners Badge */}
            <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-extrabold text-white tracking-wider">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#5ce668] shrink-0 shadow-[0_0_8px_#5ce668]" />
              <span className="truncate">({listenersCount}) LISTENERS TUNED IN</span>
            </div>

            {/* Desktop-only spacer */}
            <div className="hidden sm:block w-12" />
          </div>

          {/* Navigation Links Bar (Cleanly centered & spaced on mobile & desktop) */}
          <nav className="flex items-center justify-center sm:justify-end gap-5 sm:gap-8 text-[11px] sm:text-xs font-bold tracking-widest uppercase mt-3 sm:mt-0 sm:absolute sm:top-6 sm:right-8 md:right-10">
            <Link
              href="/songs"
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              SPOTIFY
            </Link>

            <Link
              href="/songs"
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              SONGS
            </Link>

            <Link
              href="/request"
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              REQUEST A SONG
            </Link>

            <button
              onClick={handleScrollToAbout}
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              ABOUT
            </button>
          </nav>
        </header>

        {/* Main Center Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center -mt-6 sm:-mt-10 text-center px-4 pointer-events-none">
          <div className="flex flex-col items-center justify-center max-w-[190px] xs:max-w-[220px] sm:max-w-[280px] md:max-w-[330px] lg:max-w-[360px] w-full px-2">
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 443 307"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto max-h-[22vh] sm:max-h-[26vh] object-contain drop-shadow-md"
            >
              <path
                d="M344.481 304.989H317.661V202.749H344.481V304.989ZM360.591 209.499H302.991L301.551 189.609H359.151L360.591 209.499Z"
                fill="#FDFFDF"
              />
              <path
                d="M310.95 209.499H226.35L224.91 189.609H309.51L310.95 209.499ZM298.71 304.989H266.22L243.72 266.739L234 265.929V243.969L261.81 253.419V260.799C265.17 262.839 268.08 264.909 270.54 267.009C273.06 269.049 275.4 271.359 277.56 273.939C279.78 276.459 282.12 279.519 284.58 283.119L298.71 303.999V304.989ZM288.18 204.999C291.36 207.879 293.67 211.329 295.11 215.349C296.61 219.309 297.36 223.869 297.36 229.029V230.649C297.36 241.329 294.12 249.549 287.64 255.309C281.22 261.009 270.84 264.159 256.5 264.759L247.95 265.029L234 243.969H246.15C254.85 243.969 260.97 242.529 264.51 239.649C268.11 236.709 269.91 232.269 269.91 226.329V224.979C269.91 220.659 269.16 216.909 267.66 213.729C266.22 210.489 263.79 207.579 260.37 204.999H288.18Z"
                fill="#FDFFDF"
              />
              <path
                d="M120.53 209.499L119 189.609H231.95L233.39 209.499H120.53ZM160.76 250.629C160.76 259.149 161.99 265.899 164.45 270.879C166.91 275.799 170.63 279.339 175.61 281.499C180.59 283.599 186.8 284.649 194.24 284.649C197.9 284.649 201.56 284.409 205.22 283.929C208.94 283.449 212.42 282.789 215.66 281.949L213.14 303.729C210.08 304.749 206.66 305.469 202.88 305.889C199.16 306.369 195.05 306.609 190.55 306.609C178.37 306.609 168.05 304.659 159.59 300.759C151.19 296.859 144.83 290.799 140.51 282.579C136.19 274.359 134.03 263.829 134.03 250.989V203.019H160.76V250.629ZM219.35 232.089C219.35 244.869 216.68 254.049 211.34 259.629C206.06 265.209 198.05 267.999 187.31 267.999C185.87 267.999 184.37 267.939 182.81 267.819C181.25 267.639 179.84 267.429 178.58 267.189V246.309C178.82 246.309 179.06 246.309 179.3 246.309C179.6 246.309 179.87 246.309 180.11 246.309C184.67 246.309 187.91 245.259 189.83 243.159C191.75 241.059 192.71 237.249 192.71 231.729V203.829H219.35V232.089Z"
                fill="#FDFFDF"
              />
              <path
                d="M426.334 15.75V117.99H399.604V15.75H426.334ZM394.114 22.5L392.674 2.61H441.094L442.534 22.5H394.114ZM390.874 2.61H432.004L433.534 22.5H392.314L390.874 2.61ZM319.684 41.04C318.964 38.88 318.394 36.6 317.974 34.2C317.614 31.8 317.434 29.49 317.434 27.27C317.434 18.45 320.314 11.7 326.074 7.02001C331.834 2.34 340.294 0 351.454 0C362.854 0 371.434 2.73 377.194 8.19001C382.954 13.59 385.834 21.81 385.834 32.85V36.54C385.834 48.18 382.264 56.82 375.124 62.46C368.044 68.04 356.944 70.83 341.824 70.83H327.424L316.894 52.02L333.544 52.11C340.384 52.11 345.784 51.51 349.744 50.31C353.704 49.11 356.494 47.25 358.114 44.73C359.794 42.21 360.634 39 360.634 35.1V32.58C360.634 28.2 359.884 25.11 358.384 23.31C356.944 21.51 354.634 20.61 351.454 20.61C348.094 20.61 345.694 21.51 344.254 23.31C342.814 25.11 342.094 27.99 342.094 31.95V41.04H319.684ZM315.994 65.97C315.994 63.87 316.054 61.68 316.174 59.4C316.354 57.12 316.594 54.66 316.894 52.02L341.914 58.14V69.3C341.914 74.88 344.104 78.9 348.484 81.36C352.864 83.82 359.704 85.05 369.004 85.05C377.884 85.05 384.904 83.7 390.064 81C395.224 78.3 398.554 74.37 400.054 69.21L401.494 87.03H398.614C397.294 91.17 395.194 94.77 392.314 97.83C389.434 100.83 385.534 103.14 380.614 104.76C375.694 106.38 369.484 107.19 361.984 107.19C346.924 107.19 335.494 103.83 327.694 97.11C319.894 90.33 315.994 80.13 315.994 66.51V65.97Z"
                fill="#FDFFDF"
              />
              <path
                d="M272.275 174.63C270.355 175.47 268.165 176.1 265.705 176.52C263.245 176.94 260.425 177.15 257.245 177.15C250.825 177.15 245.215 176.04 240.415 173.82C235.615 171.6 231.925 168.36 229.345 164.1C226.705 159.9 225.385 154.74 225.385 148.62V147.36C225.385 138.3 228.505 131.13 234.745 125.85C240.925 120.57 249.835 117.93 261.475 117.93C272.635 117.93 281.725 120.18 288.745 124.68C295.765 129.24 301.435 135.9 305.755 144.66C310.135 153.48 313.795 164.25 316.735 176.97H290.455C288.295 167.37 286.015 159.69 283.615 153.93C281.215 148.17 278.365 144.03 275.065 141.51C271.705 138.99 267.565 137.73 262.645 137.73C258.325 137.73 255.085 138.57 252.925 140.25C250.765 141.93 249.685 144.3 249.685 147.36V147.99C249.685 151.17 250.705 153.51 252.745 155.01C254.785 156.51 257.845 157.26 261.925 157.26C264.145 157.26 266.305 157.08 268.405 156.72C270.445 156.36 272.425 155.79 274.345 155.01L272.275 174.63Z"
                fill="#FDFFDF"
              />
              <path
                d="M263.141 22.4994L261.701 2.60938H310.031L311.471 22.4994H263.141ZM295.991 15.7494V33.8394H270.161V15.7494H295.991ZM209.141 22.4994L207.611 2.60938H311.831L313.271 22.4994H209.141ZM270.071 52.9194V15.3894H295.991V59.9394L270.071 52.9194ZM298.421 114.209C294.521 116.309 289.871 117.899 284.471 118.979C279.131 120.119 273.161 120.689 266.561 120.689C250.901 120.689 239.021 117.419 230.921 110.879C222.821 104.339 218.771 93.9894 218.771 79.8294V77.3994C218.771 63.4794 222.491 53.4894 229.931 47.4294C237.371 41.3094 248.651 38.2494 263.771 38.2494C269.171 38.2494 274.421 38.4594 279.521 38.8794C284.681 39.2994 290.171 39.9894 295.991 40.9494V60.7494C292.691 60.2694 289.631 59.9094 286.811 59.6694C283.991 59.4294 281.261 59.2494 278.621 59.1294C275.981 59.0094 273.251 58.9494 270.431 58.9494C261.791 58.9494 255.611 60.4494 251.891 63.4494C248.171 66.4494 246.311 71.2794 246.311 77.9394V79.6494C246.311 86.1294 248.171 90.8994 251.891 93.9594C255.611 96.9594 261.551 98.4594 269.711 98.4594C275.171 98.4594 280.541 97.7994 285.821 96.4794C291.101 95.1594 295.811 93.4194 299.951 91.2594L298.421 114.209Z"
                fill="#FDFFDF"
              />
              <path
                d="M191.591 171.63C189.671 172.47 187.481 173.1 185.021 173.52C182.561 173.94 179.741 174.15 176.561 174.15C170.141 174.15 164.531 173.04 159.731 170.82C154.931 168.6 151.241 165.36 148.661 161.1C146.021 156.9 144.701 151.74 144.701 145.62V144.36C144.701 135.3 147.821 128.13 154.061 122.85C160.241 117.57 169.151 114.93 180.791 114.93C191.951 114.93 201.041 117.18 208.061 121.68C215.081 126.24 220.751 132.9 225.071 141.66C229.451 150.48 233.111 161.25 236.051 173.97H209.771C207.611 164.37 205.331 156.69 202.931 150.93C200.531 145.17 197.681 141.03 194.381 138.51C191.021 135.99 186.881 134.73 181.961 134.73C177.641 134.73 174.401 135.57 172.241 137.25C170.081 138.93 169.001 141.3 169.001 144.36V144.99C169.001 148.17 170.021 150.51 172.061 152.01C174.101 153.51 177.161 154.26 181.241 154.26C183.461 154.26 185.621 154.08 187.721 153.72C189.761 153.36 191.741 152.79 193.661 152.01L191.591 171.63Z"
                fill="#FDFFDF"
              />
              <path
                d="M1.44 22.4994L0 2.60938H95.31L96.75 22.4994H1.44ZM35.55 53.9994L46.98 46.1694L82.62 85.0494L72.99 94.3194L35.55 53.9994ZM11.34 72.1794V70.5594C11.34 58.4394 14.76 49.2594 21.6 43.0194C28.5 36.7794 38.49 33.6594 51.57 33.6594C55.35 33.6594 58.89 33.8694 62.19 34.2894C65.49 34.6494 68.7 35.2194 71.82 35.9994L73.71 54.8094C71.07 54.2694 68.4 53.8494 65.7 53.5494C63 53.2494 60.18 53.0994 57.24 53.0994C50.4 53.0994 45.33 54.5394 42.03 57.4194C38.79 60.2394 37.17 64.5594 37.17 70.3794V71.5494C37.17 77.4894 38.88 81.8694 42.3 84.6894C45.72 87.4494 50.82 88.8294 57.6 88.8294C64.74 88.8294 70.35 87.5394 74.43 84.9594C78.51 82.3794 81.15 78.9594 82.35 74.6994L83.97 92.1594H81.27C80.13 95.3394 78.33 98.1894 75.87 100.709C73.41 103.229 70.11 105.239 65.97 106.739C61.89 108.179 56.79 108.899 50.67 108.899C38.25 108.899 28.59 105.869 21.69 99.8094C14.79 93.6894 11.34 84.4794 11.34 72.1794ZM199.26 15.7494V117.989H172.53V15.7494H199.26ZM166.95 22.4994L165.6 2.60938H214.02L215.46 22.4994H166.95ZM69.48 22.4994L67.95 2.60938H204.84L206.37 22.4994H69.48ZM114.66 38.3394C122.1 38.3394 127.86 39.6594 131.94 42.2994C136.02 44.9394 138.81 48.6894 140.31 53.5494H141.12C142.26 48.7494 144.63 45.0594 148.23 42.4794C151.89 39.8394 156.27 38.5194 161.37 38.5194C164.55 38.5194 167.22 38.9394 169.38 39.7794C171.6 40.6194 173.4 41.8794 174.78 43.5594L173.34 67.4994C172.68 65.2794 171.6 63.5694 170.1 62.3694C168.6 61.1094 166.59 60.4794 164.07 60.4794C161.01 60.4794 158.61 61.4994 156.87 63.5394C155.13 65.5794 154.2 69.0894 154.08 74.0694L153.36 94.3194H129.24L128.52 74.0694C128.34 69.2694 127.47 65.7894 125.91 63.6294C124.35 61.4694 121.83 60.3894 118.35 60.3894C114.63 60.3894 111.84 61.6494 109.98 64.1694C108.12 66.6894 107.19 70.2894 107.19 74.9694C107.19 81.9294 108.81 88.7694 112.05 95.4894C115.35 102.149 119.79 109.529 125.37 117.629V117.989H95.4C90.42 110.789 86.52 103.649 83.7 96.5694C80.94 89.4894 79.56 81.8094 79.56 73.5294C79.56 62.1294 82.62 53.4294 88.74 47.4294C94.92 41.3694 103.56 38.3394 114.66 38.3394Z"
                fill="#FDFFDF"
              />
            </svg>
          </div>

          <p className="text-[9px] xs:text-[10px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.25em] text-white/95 uppercase mt-2 sm:mt-3 font-sans max-w-[280px] sm:max-w-none">
            WHEN SHARING A SONG MEANT BLUETOOTH
          </p>
        </div>

        {/* Hero Bottom Spacer for Mobile Player clearance */}
        <div className="h-20 sm:h-24 w-full pointer-events-none" />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: ABOUT / CREDITS / RIGHTS PAGE */}
      {/* ========================================================================= */}
      <section
        id="about-section"
        className="relative w-full min-h-screen bg-[#faf8db] text-black px-4 sm:px-12 md:px-20 pt-8 sm:pt-14 pb-32 sm:pb-36 font-sans border-t border-black/10"
      >
        {/* Sticky Top Left Brand Logo (Hidden on mobile, visible on tablet/desktop) */}
        <div className="hidden sm:block absolute top-6 left-4 sm:top-10 sm:left-10 md:left-12 bottom-24 pointer-events-none">
          <div className="sticky top-8 sm:top-10 pointer-events-auto">
            <button
              onClick={handleScrollToTop}
              title="Return to Top"
              className="w-7 h-7 sm:w-8.5 sm:h-8.5 rounded-full overflow-hidden flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer block select-none"
            >
              <Logo className="w-full h-full" />
            </button>
          </div>
        </div>

        {/* Centered Editorial Content Container */}
        <div className="max-w-[560px] sm:max-w-[590px] mx-auto text-left space-y-4 sm:space-y-6 pt-1 sm:pt-2">
          {/* Main Title & Subtitle */}
          <div>
            <h1 className="text-xs sm:text-[15px] font-black tracking-tight text-black uppercase">
              ब्लूटूथ एरा | BLUETOOTH ERA
            </h1>
            <h2 className="text-[11px] sm:text-[13px] font-extrabold tracking-wider text-black uppercase mt-0.5">
              THE WIRELESS YEARS
            </h2>
          </div>

          {/* Intro Description */}
          <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
            <p>
              A collection of songs, memories, ringtones and moments from the years when sharing music meant finding a phone nearby and hitting “Send via Bluetooth.”
            </p>
            <p>
              This website is a fan-made nostalgia project celebrating the music culture of the 2000s and early 2010s. We do not claim ownership of any music, artwork, photographs, artist names or other copyrighted material featured on the site.
            </p>
          </div>

          {/* Section: MUSIC & RIGHTS */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              MUSIC & RIGHTS
            </h3>
            <div className="space-y-2 text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              <p>
                All songs, recordings, lyrics and related rights belong to their respective artists, composers, labels, publishers and copyright holders.
              </p>
              <p>
                Music featured on this website is used for reference, archival and nostalgic purposes. No music is hosted or distributed directly by this website where possible; playback is provided through third-party platforms.
              </p>
            </div>
          </div>

          {/* Section: ARTISTS & CREDITS */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              ARTISTS & CREDITS
            </h3>
            <p className="text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              We try our best to credit the artists, composers, singers, labels and original sources behind the music featured here. If you notice a missing or incorrect credit, let us know and we&apos;ll be happy to correct it.
            </p>
          </div>

          {/* Section: SOMETHING BELONGS TO YOU? */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              SOMETHING BELONGS TO YOU?
            </h3>
            <div className="space-y-2 text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              <p>
                If you are a copyright owner or representative and believe that your work has been used here without appropriate credit or permission, please contact us.
              </p>
              <p>
                Send us the relevant details and the specific material you&apos;d like reviewed. We will look into the request and, where appropriate, remove or update the material.
              </p>
            </div>
            <div className="pt-1">
              <span className="block text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
                CONTACT
              </span>
              <a
                href="mailto:vivekfr28@gmail.com"
                className="text-xs sm:text-[13px] text-[#111111] hover:text-black hover:underline inline-block mt-0.5"
              >
                vivekfr28@gmail.com
              </a>
            </div>
          </div>

          {/* Section: NOT A MUSIC SERVICE */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              NOT A MUSIC SERVICE
            </h3>
            <p className="text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              Bluetooth Era is a nostalgia project, not a music streaming or download service. We don&apos;t sell, distribute or claim ownership of the music featured on this website.
            </p>
          </div>

          {/* Copyright notice & Admin Studio Link */}
          <div className="pt-4 sm:pt-6 flex items-center justify-between text-xs sm:text-[13px] font-bold tracking-wider uppercase text-black">
            <span>© 2026 BLUETOOTH ERA. ALL RIGHTS RESERVED.</span>
            <Link
              href="/admin"
              className="text-black/40 hover:text-black transition-colors lowercase tracking-normal font-medium text-xs"
            >
              admin cms ⚙
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
