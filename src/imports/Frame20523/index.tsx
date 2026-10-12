import svgPaths from "./svg-bosb3a721x";
import imgRectangle1 from "./c97f77097cdd9bfd864e6f38e0c834340f8a942d.png";
import imgMobile2 from "./9ccdedbd261061dc8e174ee9f1de197123951953.png";
import imgRectangle2 from "./3cc8aed36a6859f524e1786e7798bb5128813dae.png";

function Group4() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute bg-[#003e99] h-[594px] left-0 right-0 top-[28px]" />
      <div className="[word-break:break-word] absolute font-['Raleway:Medium',sans-serif] font-medium leading-[0] left-[173px] opacity-10 text-[#f0f6ff] text-[0px] top-0 uppercase w-[855px]">
        <p className="font-['Raleway:ExtraBold',sans-serif] font-extrabold leading-[220px] mb-0 text-[320px]">Banking</p>
        <p className="font-['Raleway:Bold',sans-serif] font-bold leading-[220px] text-[320px]">{`App `}</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%+396.05px)] top-[-66px]">
      <div className="-translate-x-1/2 absolute h-[695.899px] left-[calc(50%+395.62px)] rounded-[37px] top-[-39.4px] w-[314.056px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[37px] size-full" src={imgRectangle1} />
      </div>
      <div className="-translate-x-1/2 absolute h-[741px] left-[calc(50%+396.05px)] top-[-66px] w-[356.101px]" data-name="Mobile 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMobile2} />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%+596.05px)] top-[-15px]">
      <div className="-translate-x-1/2 absolute h-[695.899px] left-[calc(50%+595.62px)] rounded-[37px] top-[11.6px] w-[314.056px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[37px] size-full" src={imgRectangle2} />
      </div>
      <div className="-translate-x-1/2 absolute h-[741px] left-[calc(50%+596.05px)] top-[-15px] w-[356.101px]" data-name="Mobile 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMobile2} />
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%+496.05px)] top-[-66px]">
      <Group />
      <Group1 />
    </div>
  );
}

function Group2() {
  return (
    <div className="[word-break:break-word] absolute contents font-['Rounded_Elegance:Regular',sans-serif] leading-[normal] left-[916.26px] not-italic text-[#f0f6ff] text-center top-[510.52px] whitespace-nowrap">
      <p className="-translate-x-1/2 absolute left-[1087.32px] text-[54.836px] top-[510.52px] tracking-[-2.7418px]">Bank</p>
      <p className="-translate-x-1/2 absolute left-[967.26px] text-[51.834px] top-[512.48px]">{`RUB `}</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[843px] top-[509px]">
      <div className="absolute h-[55.479px] left-[843px] top-[509px] w-[61.528px]" data-name="Subtract">
        <svg className="absolute block inset-0 size-full" fill="none" height="55.4787" preserveAspectRatio="none" viewBox="0 0 61.5277 55.4787" width="61.5277">
          <path d={svgPaths.p2e52a00} fill="#F0F6FF" id="Subtract" />
        </svg>
      </div>
      <Group2 />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <Group4 />
      <Group5 />
      <p className="[word-break:break-word] absolute font-['Raleway:SemiBold',sans-serif] font-semibold leading-[0] left-[189px] text-[#f0f6ff] text-[0px] top-[223px] w-[517px]">
        <span className="font-['Raleway:Medium',sans-serif] font-medium leading-[80px] text-[80px]">Mobile</span>
        <span className="leading-[80px] text-[80px]">{` `}</span>
        <span className="font-['Raleway:Bold',sans-serif] font-bold leading-[80px] text-[80px]">Banking App</span>
      </p>
      <Group3 />
    </div>
  );
}