import { Logo } from "@/components/app/Logo";
import { SplashBackdrop } from "@/components/app/SplashBackdrop";

/** Runs before paint: show the splash only on the first page of a visit */
export const splashScript = `try{if(sessionStorage.getItem("imx-splash"))document.documentElement.classList.add("splash-seen");sessionStorage.setItem("imx-splash","1")}catch(e){}`;

export default function Splash() {
  return (
    <div aria-hidden="true" className="splash pointer-events-none fixed inset-0 z-[400] items-center justify-center bg-bg">
      <SplashBackdrop />
      <Logo className="relative h-24 w-auto" priority />
    </div>
  );
}
