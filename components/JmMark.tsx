// Mateusz's JM monogram, redrawn as clean paths over the original file (public/images/source).
// Decorative wherever it appears: the name always stands beside it as text.
export const JM_PATH =
  "M50 14H313L547 508L614 330V352L530 580Q523 595 516 580L278 62V440C284 562 322 625 380 625V632H214V625C241 625 259 612 264 588C269 563 271 545 271 520V150C271 108 269 76 263 55C255 31 240 20 212 20C172 22 158 58 158 182V590C158 684 92 761 24 761C15 761 8 760 2 758V752C70 758 106 690 106 595V182C106 60 96 20 50 20ZM763 0H770L960 512C988 588 1012 625 1049 625V631H848V625C916 622 936 584 911 512L743 74L590 505C566 578 592 625 657 625V631H484V625C524 622 548 580 571 518Z";

export function JmMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1050 761" aria-hidden="true" focusable="false">
      <path d={JM_PATH} />
    </svg>
  );
}
