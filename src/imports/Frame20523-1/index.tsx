import svgPaths from "./svg-vcdag8li6j";
import imgRectangle1 from "./c97f77097cdd9bfd864e6f38e0c834340f8a942d.png";
import imgMobile2 from "./9ccdedbd261061dc8e174ee9f1de197123951953.png";
import imgRectangle2 from "./3cc8aed36a6859f524e1786e7798bb5128813dae.png";

function Group3() {
  return (
    <div className="[word-break:break-word] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 text-[#f0f6ff] text-[0px]">
      <div className="col-1 font-['Raleway:Medium',sans-serif] font-medium ml-0 mt-0 opacity-10 relative row-1 uppercase w-[600.904px]">
        <p className="font-['Raleway:ExtraBold',sans-serif] font-extrabold leading-[154.618px] mb-0 text-[224.9px]">Banking</p>
        <p className="font-['Raleway:Bold',sans-serif] font-bold leading-[154.618px] text-[224.9px]">{`App `}</p>
      </div>
      <p className="col-1 font-['Raleway:SemiBold',sans-serif] font-semibold ml-[13px] mt-[176px] relative row-1 w-[350px]">
        <span className="font-['Raleway:Medium',sans-serif] font-medium leading-[56.225px] text-[56.225px]">Mobile</span>
        <span className="leading-[56.225px] text-[56.225px]">{` `}</span>
        <span className="font-['Raleway:Bold',sans-serif] font-bold leading-[56.225px] text-[56.225px]">Banking App</span>
      </p>
    </div>
  );
}

function Group5() {
  return (
    <div className="h-[38.991px] relative shrink-0 w-[43.242px]">
      <svg className="absolute block inset-0 size-full" fill="none" height="38.9912" preserveAspectRatio="none" viewBox="0 0 43.2424 38.9912" width="43.2424">
        <g id="Group 52">
          <path d={svgPaths.p2b189300} fill="#F0F6FF" id="Subtract" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="[word-break:break-word] font-['Rounded_Elegance:Regular',sans-serif] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] not-italic place-items-start relative shrink-0 text-[#f0f6ff] text-center">
      <p className="col-1 h-[39.581px] leading-[normal] ml-[76.29px] mt-0 relative row-1 text-[38.539px] tracking-[-1.927px] w-[87.851px]">Bank</p>
      <p className="col-1 h-[37.696px] leading-[normal] ml-0 mt-[1.23px] relative row-1 text-[36.429px] w-[71.687px]">{`RUB `}</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[39.65px] content-stretch flex gap-[8px] items-center left-[calc(50%-0.18px)]">
      <Group5 />
      <Group2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#003e99] content-stretch flex flex-col h-[400px] items-start justify-center px-[100px] relative shrink-0 w-full">
      <Group3 />
      <Frame />
    </div>
  );
}

function Group() {
  return (
    <div className="-translate-y-1/2 absolute contents right-[237.09px] top-[calc(50%-15.65px)]">
      <div className="absolute h-[408.249px] left-[12.08px] rounded-[21.706px] top-[15.61px] w-[184.241px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[21.706px] size-full" src={imgRectangle1} />
      </div>
      <div className="absolute h-[434.707px] left-0 top-0 w-[208.907px]" data-name="Mobile 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMobile2} />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="-translate-y-1/2 absolute contents right-[119.76px] top-[calc(50%+14.27px)]">
      <div className="absolute h-[408.249px] left-[12.08px] rounded-[21.706px] top-[15.61px] w-[184.241px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[21.706px] size-full" src={imgRectangle2} />
      </div>
      <div className="absolute h-[434.707px] left-0 top-0 w-[208.907px]" data-name="Mobile 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMobile2} />
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="-translate-y-1/2 absolute contents right-[119.76px] top-[calc(50%-0.69px)]">
      <Group />
      <Group1 />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative size-full">
      <Frame2 />
      <Group4 />
    </div>
  );
}