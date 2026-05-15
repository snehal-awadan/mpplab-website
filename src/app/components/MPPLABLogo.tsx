// import { Sigma } from "lucide-react";
// import { cn } from "./ui/utils";

// interface MPPLABLogoProps {
//   className?: string;
//   iconClassName?: string;
//   textClassName?: string;
//   showSubtitle?: boolean;
// }

// export function MPPLABLogo({
//   className,
//   iconClassName,
//   textClassName,
//   showSubtitle = false,
// }: MPPLABLogoProps) {
//   return (
//     <div className={cn("flex items-center gap-3", className)}>
//       <div
//         className={cn(
//           "relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-purple-600 shadow-lg shadow-blue-500/20",
//           iconClassName,
//         )}
//       >
//         <div className="absolute inset-[3px] rounded-[10px] border border-white/25 bg-slate-950/10" />
//         <Sigma className="relative h-6 w-6 text-white" strokeWidth={2.5} />
//       </div>

//       <div className={cn("min-w-0", textClassName)}>
//         <div className="font-black uppercase tracking-[0.2em] text-slate-900">
//           MPPLAB
//         </div>
//         {showSubtitle && (
//           <div className="text-xs font-medium text-slate-500 sm:text-sm">
//             Mathematical Parallel Programming Lab
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



// Replace mpplab logo with cdac logo:

import { cn } from "./ui/utils";

interface MPPLABLogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showSubtitle?: boolean;
}

export function MPPLABLogo({
  className,
  iconClassName,
  textClassName,
  showSubtitle = false,
}: MPPLABLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <img
        src="/images/cdac-logo.png"
        alt="MPPLAB Logo"
        className={cn("h-11 w-11 object-contain", iconClassName)}
      />

      <div className={cn("min-w-0", textClassName)}>
        <div className="font-black uppercase tracking-[0.2em] text-slate-900">
          MPPLAB
        </div>
        {showSubtitle && (
          <div className="text-xs font-medium text-slate-500 sm:text-sm">
            Mathematical Parallel Programming Lab
          </div>
        )}
      </div>
    </div>
  );
}

