import svgPaths from "./svg-h10lehyemo";
import { imgPerson } from "./svg-joctp";
import imgRectangle40 from "./4e497d2527a03fa792717034adf1bcf4a1492103.png";
import imgEllipse24 from "./b0c44eb601e0d32be1870a116bc1161ecc502df8.png";
import imgRectangle41 from "./b9fa52a762451e57b01138193413f13b1550d75e.png";
import imgRectangle42 from "./700d76442193bd00ecea1fd6c1ec1cc37cdbef77.png";
type ArrowBackProps = {
  className?: string;
  property1?: "Variant2";
};

function ArrowBack({ className, property1 = "Variant2" }: ArrowBackProps) {
  return (
    <button className={className || "relative"}>
      <div className="content-stretch flex flex-col items-start p-[5px] relative size-full">
        <div className="h-[18.986px] relative shrink-0 w-[19.469px]" data-name="arrow_back">
          <svg className="absolute block inset-0 size-full" fill="none" height="18.9856" preserveAspectRatio="none" viewBox="0 0 19.4688 18.9856" width="19.4688">
            <path d={svgPaths.p6c8df00} fill={property1 === "Variant2" ? "#373737" : "#B9121B"} id="arrow_back" />
          </svg>
        </div>
      </div>
    </button>
  );
}
type PersonProps = {
  className?: string;
  property1?: "Default";
};

function Person({ className, property1 = "Default" }: PersonProps) {
  return (
    <div className={className || "relative size-[40px]"}>
      <div className="absolute inset-[18.65%_16.67%_16.67%_16.67%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-6.667px_-7.458px] mask-size-[40px_40px]" style={{ maskImage: `url("${imgPerson}")` }} data-name="person">
        <svg className="absolute block inset-0 size-full" fill="none" height="25.875" preserveAspectRatio="none" viewBox="0 0 26.6667 25.875" width="26.6667">
          <path d={svgPaths.p25490d00} fill="#373737" id="person" />
        </svg>
      </div>
    </div>
  );
}
type ListAltProps = {
  className?: string;
  property1?: "Default";
};

function ListAlt({ className, property1 = "Default" }: ListAltProps) {
  return (
    <div className={className || "relative size-[40px]"}>
      <div className="absolute inset-[12.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5px_-5px] mask-size-[40px_40px]" style={{ maskImage: `url("${imgPerson}")` }} data-name="list_alt">
        <svg className="absolute block inset-0 size-full" fill="none" height="30" preserveAspectRatio="none" viewBox="0 0 30 30" width="30">
          <path d={svgPaths.p3bd10900} fill="#373737" id="list_alt" />
        </svg>
      </div>
    </div>
  );
}
type NearMeProps = {
  className?: string;
  property1?: "Default";
};

function NearMe({ className, property1 = "Default" }: NearMeProps) {
  return (
    <div className={className || "relative size-[40px]"}>
      <div className="absolute inset-[14.64%_14.64%_12.5%_12.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5px_-5.856px] mask-size-[40px_40px]" style={{ maskImage: `url("${imgPerson}")` }} data-name="near_me">
        <svg className="absolute block inset-0 size-full" fill="none" height="29.1442" preserveAspectRatio="none" viewBox="0 0 29.1442 29.1442" width="29.1442">
          <path d={svgPaths.pe261a00} fill="#373737" id="near_me" />
        </svg>
      </div>
    </div>
  );
}
type HomeIconProps = {
  className?: string;
  property1?: "Default";
};

function HomeIcon({ className, property1 = "Default" }: HomeIconProps) {
  return (
    <div className={className || "relative size-[40px]"}>
      <div className="absolute inset-[14.06%_16.67%_12.5%_16.67%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-6.667px_-5.625px] mask-size-[40px_40px]" style={{ maskImage: `url("${imgPerson}")` }} data-name="home">
        <svg className="absolute block inset-0 size-full" fill="none" height="29.375" preserveAspectRatio="none" viewBox="0 0 26.6667 29.375" width="26.6667">
          <path d={svgPaths.p39d8b580} fill="#373737" id="home" />
        </svg>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[30px] items-start leading-[normal] relative shrink-0 text-center">
      <p className="font-['Playfair_Display:SemiBold',sans-serif] font-semibold relative shrink-0 text-[#b9121b] text-[36px] w-[1120px]">Design Guide</p>
      <p className="font-['Lato:Regular',sans-serif] not-italic relative shrink-0 text-[#373737] text-[24px] w-[1120px]">While designing the interface, we have knowingly tried to be consistent and predictable in your choice of interface elements. It is done to achieve maximum efficiency in task completion and satisfaction. We have also tried to maintain consistency in visual elements like Typography, Iconography, Colour, Images etc..</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0">
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[96px] w-[166px]">
        <p className="leading-[60px]">Aa</p>
      </div>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex flex-col font-['Playfair_Display:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[24px] whitespace-nowrap">
        <p className="leading-[60px]">Playfair Display</p>
      </div>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[24px] whitespace-nowrap">
        <p className="leading-[60px]">Semi Bold</p>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[23px] items-center relative shrink-0">
      <Frame24 />
      <div className="flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold h-[143px] justify-center relative shrink-0 text-[48px] w-[676px]">
        <p className="leading-[normal]">abcdefghijklmnopqrstuvwxyz</p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0">
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex flex-col font-['Lato:Regular',sans-serif] justify-center relative shrink-0 text-[96px] w-[166px]">
        <p className="leading-[60px]">Aa</p>
      </div>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex flex-col font-['Lato:Bold',sans-serif] justify-center relative shrink-0 text-[24px] whitespace-nowrap">
        <p className="leading-[60px]">Lato</p>
      </div>
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex flex-col font-['Lato:Regular',sans-serif] justify-center relative shrink-0 text-[24px] whitespace-nowrap">
        <p className="leading-[60px]">Regular</p>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex gap-[20px] items-center not-italic relative shrink-0">
      <Frame23 />
      <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] flex flex-col font-['Lato:Regular',sans-serif] h-[143px] justify-center relative shrink-0 text-[48px] w-[676px]">
        <p className="leading-[60px]">abcdefghijklmnopqrstuvwxyz 0123456789</p>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[40px] items-center justify-center leading-[0] relative shrink-0 text-[#373737] text-center">
      <Frame25 />
      <Frame26 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center justify-center px-[100px] py-[40px] relative rounded-[50px] shrink-0 w-[1180px]">
      <div aria-hidden className="absolute border-3 border-[#373737] border-solid inset-0 pointer-events-none rounded-[50px]" />
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold justify-center leading-[0] min-w-full relative shrink-0 text-[#373737] text-[36px] text-center w-[min-content]">
        <p className="leading-[normal]">Typography</p>
      </div>
      <Frame27 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-center justify-center leading-[0] min-h-px not-italic relative text-[#b9121b] text-center w-full">
      <div className="flex flex-col font-['Lato:Bold',sans-serif] justify-center relative shrink-0 text-[20px] w-full">
        <p className="leading-[20px]">B9121B</p>
      </div>
      <div className="flex flex-col font-['Lato:Regular',sans-serif] justify-center relative shrink-0 text-[15px] w-full">
        <p className="leading-[20px]">Primary colors</p>
      </div>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-start relative self-stretch shrink-0">
      <div className="bg-[#b9121b] relative rounded-[25px] shrink-0 size-[150px]">
        <div aria-hidden className="absolute border-2 border-[#696969] border-solid inset-0 pointer-events-none rounded-[25px]" />
      </div>
      <Frame34 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-center justify-center leading-[0] min-h-px not-italic relative text-[#373737] text-center w-[150px]">
      <div className="flex flex-col font-['Lato:Bold',sans-serif] justify-center relative shrink-0 text-[20px] w-full">
        <p className="leading-[20px]">373737</p>
      </div>
      <div className="flex flex-col font-['Lato:Regular',sans-serif] justify-center relative shrink-0 text-[15px] w-full">
        <p className="leading-[20px]">Secondary colour</p>
      </div>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] h-full items-start relative shrink-0">
      <div className="bg-[#373737] relative rounded-[25px] shrink-0 size-[150px]">
        <div aria-hidden className="absolute border border-[#696969] border-solid inset-0 pointer-events-none rounded-[25px]" />
      </div>
      <Frame36 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex items-start relative self-stretch shrink-0">
      <Frame35 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-center justify-center leading-[0] min-h-px not-italic relative text-[#373737] text-center w-[150px]">
      <div className="flex flex-col font-['Lato:Bold',sans-serif] justify-center relative shrink-0 text-[20px] w-full">
        <p className="leading-[20px]">373737</p>
      </div>
      <div className="flex flex-col font-['Lato:Regular',sans-serif] justify-center relative shrink-0 text-[15px] w-full">
        <p className="leading-[20px]">Tertiary colour</p>
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative self-stretch shrink-0">
      <div className="bg-[#696969] relative rounded-[25px] shrink-0 size-[150px]">
        <div aria-hidden className="absolute border border-[#696969] border-solid inset-0 pointer-events-none rounded-[25px]" />
      </div>
      <Frame38 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[0] not-italic relative shrink-0 text-[#373737] text-center w-[150px]">
      <div className="flex flex-col font-['Lato:Bold',sans-serif] justify-center relative shrink-0 text-[20px] w-full">
        <p className="leading-[20px]">373737</p>
      </div>
      <div className="flex flex-col font-['Lato:Regular',sans-serif] justify-center relative shrink-0 text-[15px] w-full whitespace-pre-wrap">
        <p className="leading-[18px] mb-0">{`Primary  `}</p>
        <p className="leading-[18px]">Background colour</p>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0">
      <div className="bg-[#f3e0d1] relative rounded-[25px] shrink-0 size-[150px]">
        <div aria-hidden className="absolute border-2 border-[#696969] border-solid inset-0 pointer-events-none rounded-[25px]" />
      </div>
      <Frame40 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col items-start leading-[0] not-italic relative shrink-0 text-[#373737] text-center w-[150px]">
      <div className="flex flex-col font-['Lato:Bold',sans-serif] justify-center relative shrink-0 text-[20px] w-full">
        <p className="leading-[20px]">373737</p>
      </div>
      <div className="flex flex-col font-['Lato:Regular',sans-serif] justify-center relative shrink-0 text-[15px] w-full whitespace-pre-wrap">
        <p className="leading-[18px] mb-0">{`Secondary  `}</p>
        <p className="leading-[18px]">Background colour</p>
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0">
      <div className="bg-[#fff7f1] relative rounded-[25px] shrink-0 size-[150px]">
        <div aria-hidden className="absolute border-2 border-[#696969] border-solid inset-0 pointer-events-none rounded-[25px]" />
      </div>
      <Frame42 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[50px] items-start relative shrink-0">
      <Frame33 />
      <Frame30 />
      <Frame37 />
      <Frame39 />
      <Frame41 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame29 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center justify-center px-[100px] py-[40px] relative rounded-[50px] shrink-0 w-[1180px]">
      <div aria-hidden className="absolute border-3 border-[#373737] border-solid inset-0 pointer-events-none rounded-[50px]" />
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold justify-center leading-[0] min-w-full relative shrink-0 text-[#373737] text-[36px] text-center w-[min-content]">
        <p className="leading-[normal]">Colour pallet</p>
      </div>
      <Frame31 />
    </div>
  );
}

function LocatonDetails() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col h-[47px] items-start justify-center leading-[normal] min-w-px not-italic relative text-[#373737] whitespace-nowrap" data-name="Locaton details">
      <p className="font-['Lato:SemiBold',sans-serif] h-[24px] mb-[-5px] overflow-hidden relative shrink-0 text-[16px] text-ellipsis w-full">{`HOME `}</p>
      <p className="font-['Lato:Light',sans-serif] h-[19px] overflow-hidden relative shrink-0 text-[12px] text-ellipsis w-full">9, 4th cross, 36th Main Dollar scheme colony</p>
    </div>
  );
}

function LocationBar() {
  return (
    <div className="bg-[#fff7f1] flex-[1_0_0] h-[45px] min-w-px relative rounded-[10px]" data-name="location Bar">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] relative size-full">
          <div className="h-[33.333px] relative shrink-0 w-[26.667px]" data-name="location_icon">
            <svg className="absolute block inset-0 size-full" fill="none" height="33.3333" preserveAspectRatio="none" viewBox="0 0 26.6667 33.3333" width="26.6667">
              <path d={svgPaths.p22fc7880} fill="#B9121B" id="location_icon" />
            </svg>
          </div>
          <LocatonDetails />
        </div>
      </div>
    </div>
  );
}

function Translate() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="translate">
      <svg className="absolute block inset-0 size-full" fill="none" height="25" preserveAspectRatio="none" viewBox="0 0 25 25" width="25">
        <g id="translate">
          <path d={svgPaths.p16135f80} fill="#B9121B" id="translate_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame43() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <div className="bg-[#f3e0d1] relative shrink-0 w-[360px]" data-name="Card/Top Bar">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center pt-[10px] px-[20px] relative size-full">
            <LocationBar />
            <div className="bg-[#fff7f1] h-[45px] relative rounded-[10px] shrink-0" data-name="Card">
              <div aria-hidden className="absolute border-2 border-[#b9121b] border-solid inset-0 pointer-events-none rounded-[10px]" />
              <div className="flex flex-row items-center justify-end size-full">
                <div className="content-stretch flex items-center justify-end p-[10px] relative size-full">
                  <Translate />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Location Bar</p>
      <Frame43 />
    </div>
  );
}

function Home() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Home">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <HomeIcon className="relative shrink-0 size-[32px]" />
        <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] h-[15px] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center w-[38px]">Home</p>
      </div>
    </div>
  );
}

function NearMe1() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Near me">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <NearMe className="relative shrink-0 size-[32px]" />
        <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] h-[15px] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center w-[54px]">Near me</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="flex-[1_0_0] min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <ListAlt className="relative shrink-0 size-[32px]" />
        <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] h-[15px] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center w-[46px]">Order</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="flex-[1_0_0] min-w-px relative">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Person className="relative shrink-0 size-[32px]" />
        <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] h-[15px] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center w-[60px]">Account</p>
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <div className="bg-[#fff7f1] drop-shadow-[0px_-2px_2px_rgba(0,0,0,0.25)] relative shrink-0 w-[360px]" data-name="Bottom Bar">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center pb-[20px] pt-[10px] px-[20px] relative size-full">
            <Home />
            <NearMe1 />
            <Frame4 />
            <Frame5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Navigation Bar</p>
      <Frame44 />
    </div>
  );
}

function Search() {
  return (
    <div className="h-[24.75px] relative shrink-0 w-[18.75px]" data-name="search">
      <svg className="absolute block inset-0 size-full" fill="none" height="24.75" preserveAspectRatio="none" viewBox="0 0 18.75 24.75" width="18.75">
        <g id="search">
          <path d={svgPaths.p23b08f00} fill="#373737" id="search_2" />
        </g>
      </svg>
    </div>
  );
}

function VAssist() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="V assist">
      <svg className="absolute block inset-0 size-full" fill="none" height="30" preserveAspectRatio="none" viewBox="0 0 30 30" width="30">
        <g id="V assist">
          <mask height="30" id="mask0_0_291" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
            <rect fill="#D9D9D9" height="30" id="Bounding box" width="30" />
          </mask>
          <g mask="url(#mask0_0_291)">
            <path d={svgPaths.p128a7f80} fill="#373737" id="keyboard_voice" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function SearchBar() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center justify-center py-[15px] relative shrink-0 w-[360px]" data-name="Search Bar">
      <div className="bg-[#fff7f1] relative rounded-[10px] shrink-0 w-full" data-name="Search Bar">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[5px] relative size-full">
            <Search />
            <p className="[word-break:break-word] flex-[1_0_0] font-['Lato:Regular',sans-serif] h-[24px] leading-[normal] min-w-px not-italic overflow-hidden relative text-[#696969] text-[20px] text-ellipsis whitespace-nowrap">Search</p>
            <div className="flex h-[30px] items-center justify-center relative shrink-0 w-0">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[30px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 30 1" width="30">
                      <line id="Line 12" stroke="#373737" x2="30" y1="0.5" y2="0.5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <VAssist />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[10px] relative shrink-0">
      <SearchBar />
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Search Bar</p>
      <Frame45 />
    </div>
  );
}

function Translate1() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="translate">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="translate">
          <path d={svgPaths.p14ec9680} fill="#B9121B" id="translate_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <div className="bg-[#fffbfb] relative shrink-0 w-[360px]" data-name="arrow bar">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-between px-[20px] py-[10px] relative size-full">
            <ArrowBack className="cursor-pointer relative shrink-0" />
            <div className="bg-[#fff7f1] relative rounded-[7.5px] shrink-0 size-[30px]" data-name="Card">
              <div aria-hidden className="absolute border-2 border-[#b9121b] border-solid inset-0 pointer-events-none rounded-[7.5px]" />
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex items-center justify-center p-[5px] relative size-full">
                  <Translate1 />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Top Bar</p>
      <Frame46 />
    </div>
  );
}

function Line() {
  return (
    <div className="h-[2px] relative shrink-0 w-full" data-name="Line">
      <svg className="absolute block inset-0 size-full" fill="none" height="2" preserveAspectRatio="none" viewBox="0 0 360 2" width="360">
        <g id="Line">
          <line id="Line 13" stroke="#6D6B6B" strokeOpacity="0.5" x1="20" x2="340" y1="0.5" y2="0.5" />
        </g>
      </svg>
    </div>
  );
}

function FilterList() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FilterList1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FilterList2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FilterList3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FilterList4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FilterList5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FilterList6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FilterList7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter_list">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="filter_list">
          <mask height="14" id="mask0_0_303" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="14" x="0" y="0">
            <rect fill="#D9D9D9" height="14" id="Bounding box" width="14" />
          </mask>
          <g mask="url(#mask0_0_303)">
            <path d={svgPaths.pd287200} fill="#373737" id="filter_list_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[20px] relative shrink-0">
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Opened">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList7 />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">Ordered before</p>
          </div>
        </div>
      </button>
    </div>
  );
}

function Filter() {
  return (
    <div className="content-stretch drop-shadow-[0px_2px_0.5px_rgba(0,0,0,0.25)] flex gap-[10px] items-center pb-[5px] pt-[3px] px-[20px] relative shrink-0 w-[360px]" data-name="Filter">
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Filter">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">Sort</p>
          </div>
        </div>
      </button>
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Nearest">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList1 />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">Nearest</p>
          </div>
        </div>
      </button>
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Top Rated">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList2 />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">Top Rated</p>
          </div>
        </div>
      </button>
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Pure veg">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList3 />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">Pure Veg</p>
          </div>
        </div>
      </button>
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Top offers">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList4 />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">Top offers</p>
          </div>
        </div>
      </button>
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Opened">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList5 />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">Opened</p>
          </div>
        </div>
      </button>
      <button className="bg-[#fff7f1] cursor-pointer relative rounded-[10px] shrink-0" data-name="Opened">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[4px] relative size-full">
            <FilterList6 />
            <p className="[word-break:break-word] capitalize font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">New arrivals</p>
          </div>
        </div>
      </button>
      <Frame11 />
    </div>
  );
}

function Line1() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Line">
      <svg className="absolute block inset-0 size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 360 1" width="360">
        <g id="Line">
          <line id="Line 15" stroke="#6D6B6B" strokeOpacity="0.5" x1="20" x2="340" y1="0.5" y2="0.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <div aria-hidden className="absolute border border-[#f3e0d1] border-solid inset-0 pointer-events-none" />
      <div className="relative shrink-0 w-[360px]" data-name="Filter">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-start relative size-full">
            <Line />
            <Filter />
            <Line1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Filter Bar</p>
      <Frame47 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <div className="bg-[#b9121b] drop-shadow-[0px_2px_2px_rgba(0,0,0,0.25)] h-[40px] relative rounded-[20px] shrink-0 w-[320px]">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="[word-break:break-word] content-stretch flex font-['Lato:Regular',sans-serif] items-center justify-between leading-[normal] not-italic px-[20px] py-[7.5px] relative size-full text-[#fff7f1] text-[24px] whitespace-nowrap">
            <p className="relative shrink-0">Checkout</p>
            <p className="relative shrink-0">₹ 296</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-[420px]">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Floating buttons</p>
      <Frame49 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start relative shrink-0">
      <Frame57 />
      <Frame58 />
      <Frame54 />
      <Frame56 />
      <Frame59 />
      <Frame53 />
    </div>
  );
}

function Grade() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="grade">
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 15 15" width="15">
        <g id="grade">
          <mask height="15" id="mask0_0_298" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="15" x="0" y="0">
            <rect fill="#D9D9D9" height="15" id="Bounding box" width="15" />
          </mask>
          <g mask="url(#mask0_0_298)">
            <path d={svgPaths.p1eda1a00} fill="#373737" id="grade_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Rating() {
  return (
    <div className="bg-[#fff7f1] content-stretch flex gap-[5px] items-end justify-center px-[7.5px] py-[2px] relative rounded-[10px] shrink-0" data-name="Rating">
      <Grade />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">4.1</p>
    </div>
  );
}

function Review() {
  return (
    <div className="content-stretch flex flex-col items-start px-[10px] py-[6px] relative rounded-[10px] shrink-0" data-name="Review">
      <div className="relative rounded-[10px] shrink-0" data-name="Review">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center relative size-full">
            <Rating />
          </div>
        </div>
      </div>
    </div>
  );
}

function ResturerntName() {
  return (
    <div className="content-stretch flex gap-[10px] items-end relative shrink-0 w-full" data-name="Resturernt Name">
      <div className="[word-break:break-word] flex flex-col font-['Lato:SemiBold',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#373737] text-[28px] whitespace-nowrap">
        <p className="leading-[normal]">InStock</p>
      </div>
      <Review />
    </div>
  );
}

function MainHead() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center mr-[-12px] relative shrink-0 w-[227px]" data-name="Main Head">
      <ResturerntName />
      <div className="[word-break:break-word] flex flex-col font-['Lato:Light',sans-serif] h-[19px] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#373737] text-[16px] text-ellipsis w-full whitespace-nowrap">
        <p className="leading-[normal] overflow-hidden text-ellipsis">Quick bites • Burger • Italian</p>
      </div>
    </div>
  );
}

function LocationOn() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="location_on">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="location_on">
          <mask height="20" id="mask0_0_288" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="#D9D9D9" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_0_288)">
            <path d={svgPaths.p2a603000} fill="#373737" id="location_on_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Distance1() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Distance">
      <LocationOn />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[16px] text-center whitespace-nowrap">0.4 km</p>
    </div>
  );
}

function Distance() {
  return (
    <div className="content-stretch flex items-end justify-center relative shrink-0" data-name="Distance">
      <Distance1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] h-[41px] items-end justify-end pl-[20px] relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-right whitespace-nowrap">₹ 280 for two</p>
      <Distance />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start pb-[20px] px-[30px] relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#373737] text-[24px] text-center w-[min-content]">Food Truck Banner</p>
      <div className="bg-[#f3e0d1] relative shrink-0 w-[360px]" data-name="Name Bar">
        <div className="flex flex-row items-end justify-center size-full">
          <div className="content-stretch flex items-end justify-between pb-[15px] pt-[17px] px-[20px] relative size-full">
            <MainHead />
            <Frame8 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Cuisine sort Cards</p>
    </div>
  );
}

function Frame72() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex gap-[28px] items-center px-[30px] py-[20px] relative shrink-0">
      <div className="relative shrink-0" data-name="Biriyani">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[5px] items-start justify-center px-[10px] relative size-full">
            <div className="pointer-events-none relative rounded-[10px] shrink-0 size-[60px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle40} />
              <div aria-hidden className="absolute border border-[#696969] border-solid inset-0 rounded-[10px]" />
            </div>
            <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] h-[13px] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[12px] text-center w-[60px]">Biriyani</p>
          </div>
        </div>
      </div>
      <Frame64 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0">
      <div className="relative shrink-0 size-[100px]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="100" src={imgEllipse24} width="100" />
      </div>
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] h-[17px] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#373737] text-[14px] text-center text-ellipsis w-[100px] whitespace-nowrap">InStock</p>
      <p className="[word-break:break-word] font-['Lato:Light',sans-serif] h-[28px] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[12px] text-center w-[100px]">Quick bites • Burger • Italian</p>
    </div>
  );
}

function Grade1() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="grade">
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 15 15" width="15">
        <g id="grade">
          <mask height="15" id="mask0_0_285" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="15" x="0" y="0">
            <rect fill="#D9D9D9" height="15" id="Bounding box" width="15" />
          </mask>
          <g mask="url(#mask0_0_285)">
            <path d={svgPaths.p35186c00} fill="#373737" id="grade_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative">
      <Grade1 />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[12px] text-center whitespace-nowrap">4.1</p>
    </div>
  );
}

function LocationOn1() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="location_on">
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 15 15" width="15">
        <g id="location_on">
          <mask height="15" id="mask0_0_279" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="15" x="0" y="0">
            <rect fill="#D9D9D9" height="15" id="Bounding box" width="15" />
          </mask>
          <g mask="url(#mask0_0_279)">
            <path d={svgPaths.p24f70bf0} fill="#373737" id="location_on_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-end min-w-px relative">
      <LocationOn1 />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[12px] text-center whitespace-nowrap">0.4 km</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[10px] items-end justify-center relative shrink-0 w-full">
      <Frame />
      <Frame1 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[5px] items-start justify-center not-italic relative shrink-0 text-[#373737] w-full">
      <p className="font-['Lato:SemiBold',sans-serif] h-[17px] leading-[normal] min-w-full overflow-hidden relative shrink-0 text-[20px] text-ellipsis w-[min-content]">InStock</p>
      <p className="font-['Lato:Light',sans-serif] leading-[normal] relative shrink-0 text-[14px] w-[140px]">Quick bites • Burger • Italian</p>
      <p className="font-['Lato:Regular',sans-serif] leading-[0] relative shrink-0 text-[12px] w-[185px]">
        <span className="leading-[normal]">₹</span>
        <span className="leading-[normal]">{` 280 for two`}</span>
      </p>
    </div>
  );
}

function Grade2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="grade">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="grade">
          <mask height="20" id="mask0_0_318" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="#D9D9D9" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_0_318)">
            <path d={svgPaths.p9f7d080} fill="#373737" id="grade_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] items-center min-w-px relative">
      <Grade2 />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">4.1</p>
    </div>
  );
}

function LocationOn2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="location_on">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="location_on">
          <mask height="20" id="mask0_0_288" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="#D9D9D9" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_0_288)">
            <path d={svgPaths.p2a603000} fill="#373737" id="location_on_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] items-center justify-end min-w-px relative">
      <LocationOn2 />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">0.4 km</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[20px] items-start justify-center py-[5px] relative shrink-0 w-full">
      <Frame6 />
      <Frame10 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start justify-center min-w-px py-[10px] relative">
      <Frame7 />
      <Frame3 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[60px] items-center relative shrink-0">
      <div className="bg-[#fff7f1] drop-shadow-[1px_2px_2px_rgba(0,0,0,0.25)] relative rounded-[10px] shrink-0 w-[120px]" data-name="HP_Card">
        <div className="flex flex-col items-center size-full">
          <div className="content-stretch flex flex-col gap-[2px] items-center p-[10px] relative size-full">
            <Frame21 />
            <Frame2 />
          </div>
        </div>
      </div>
      <div className="bg-[#fff7f1] drop-shadow-[1px_2px_2px_rgba(0,0,0,0.25)] relative rounded-[10px] shrink-0 w-[320px]" data-name="FoodTruck Card">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center p-[10px] relative size-full">
            <div className="flex-[1_0_0] h-[120px] min-w-px pointer-events-none relative rounded-[10px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle41} />
              <div aria-hidden className="absolute border-[#696969] border-[0.5px] border-solid inset-0 rounded-[10px]" />
            </div>
            <Frame9 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <Frame51 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center w-[360px]">Food Truck Cards</p>
      <Frame48 />
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center w-[360px]">Menu Item Cards</p>
    </div>
  );
}

function FoodImage() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="FoodImage">
      <div className="mb-[-15px] relative shrink-0 size-[90px]">
        <div className="absolute inset-0 pointer-events-none rounded-[10px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle42} />
          <div aria-hidden className="absolute border-[#696969] border-[0.5px] border-solid inset-0 rounded-[10px]" />
        </div>
      </div>
      <div className="bg-[#fffbfb] relative rounded-[10px] shrink-0 w-[72px]">
        <div aria-hidden className="absolute border-[#373737] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="content-stretch flex items-start px-[10px] py-[3px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#373737] text-[16px] text-center">Add</p>
        </div>
      </div>
    </div>
  );
}

function Grade3() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="grade">
      <svg className="absolute block inset-0 size-full" fill="none" height="15" preserveAspectRatio="none" viewBox="0 0 15 15" width="15">
        <g id="grade">
          <mask height="15" id="mask0_0_298" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="15" x="0" y="0">
            <rect fill="#D9D9D9" height="15" id="Bounding box" width="15" />
          </mask>
          <g mask="url(#mask0_0_298)">
            <path d={svgPaths.p1eda1a00} fill="#373737" id="grade_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Rating1() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex gap-[5px] items-end justify-center px-[7.5px] py-[2px] relative rounded-[10px] shrink-0" data-name="Rating">
      <Grade3 />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[14px] text-center whitespace-nowrap">4.1</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Lato:SemiBold',sans-serif] h-[38px] leading-[normal] min-w-px not-italic overflow-hidden relative text-[#373737] text-[16px] text-ellipsis">Chicken Fillet Burger</p>
      <div className="relative rounded-[10px] shrink-0" data-name="Review">
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col items-start justify-center relative size-full">
            <Rating1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row justify-center size-full">
        <div className="[word-break:break-word] content-stretch flex font-['Lato:Regular',sans-serif] items-start justify-between not-italic pr-[10px] relative size-full text-[#373737] text-[12px] whitespace-nowrap">
          <p className="leading-[normal] relative shrink-0">290 Cal</p>
          <p className="leading-[0] relative shrink-0">
            <span className="leading-[normal]">₹</span>
            <span className="leading-[normal]">{` 140`}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start justify-center min-w-px relative self-stretch">
      <Frame14 />
      <p className="[word-break:break-word] font-['Lato:Light',sans-serif] h-[29px] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#373737] text-[12px] text-ellipsis w-full">Big, thick crunchy and juicy fried chicken fillet, lettuce, signature sauce on tosted burger bun</p>
      <Frame15 />
    </div>
  );
}

function Frame63() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-start px-[30px] py-[20px] relative shrink-0">
      <div className="bg-[#fff7f1] drop-shadow-[1px_2px_2px_rgba(0,0,0,0.25)] relative rounded-[10px] shrink-0 w-[320px]" data-name="Food Card / Menu">
        <div className="flex flex-row justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-start justify-center p-[10px] relative size-full">
            <FoodImage />
            <Frame12 />
          </div>
        </div>
      </div>
    </div>
  );
}

function FoodImage1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="FoodImage">
      <div className="relative shrink-0 size-[50px]">
        <div className="absolute inset-0 pointer-events-none rounded-[10px]">
          <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle42} />
          <div aria-hidden className="absolute border-[#696969] border-[0.5px] border-solid inset-0 rounded-[10px]" />
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex h-[33px] items-center justify-center relative shrink-0 w-full">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Lato:SemiBold',sans-serif] leading-[normal] min-w-px not-italic relative text-[#373737] text-[16px]">Chicken Fillet Burger</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between pr-[10px] relative size-full">
          <div className="bg-[#fffbfb] relative rounded-[10px] shrink-0 w-[62px]">
            <div aria-hidden className="absolute border-[#373737] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[10px]" />
            <div className="content-stretch flex items-start px-[10px] py-[3px] relative size-full">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[normal] min-w-px not-italic relative text-[#373737] text-[16px] text-center">Add</p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[15px] whitespace-nowrap">₹ 140</p>
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] h-full items-start justify-center min-w-px relative">
        <Frame16 />
        <Frame17 />
      </div>
    </div>
  );
}

function Frame55() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <div className="bg-[#fffbfb] relative rounded-[10px] shrink-0 w-[320px]" data-name="Food Card / Cart">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] items-center justify-center p-[10px] relative size-full">
            <FoodImage1 />
            <Frame13 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Frame63 />
      <Frame55 />
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <Frame65 />
      <Frame66 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col font-['Lato:SemiBold',sans-serif] items-center relative shrink-0">
      <p className="h-[40px] relative shrink-0 text-[36px] w-[71px]">50%</p>
      <p className="relative shrink-0 text-[14px] whitespace-nowrap">off upto 120</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 text-[14px] whitespace-nowrap">
      <p className="font-['Lato:Light',sans-serif] relative shrink-0">{`Use code `}</p>
      <p className="font-['Lato:Regular',sans-serif] relative shrink-0">‘NEWBIE’</p>
    </div>
  );
}

function Frame60() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex items-start px-[30px] py-[20px] relative shrink-0">
      <button className="bg-[#fffbfb] cursor-pointer drop-shadow-[0px_4px_2px_rgba(0,0,0,0.25)] h-[130px] relative rounded-[10px] shrink-0 w-[100px]">
        <div aria-hidden className="absolute border-2 border-[#b9121b] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="flex flex-col items-center justify-center size-full">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-center justify-center leading-[normal] not-italic px-[10px] py-[15px] relative size-full text-[#b9121b] text-center">
            <Frame19 />
            <Frame20 />
          </div>
        </div>
      </button>
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Offer Card</p>
      <Frame60 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#b9121b] content-stretch flex items-start px-[20px] py-[7.5px] relative rounded-[25px] shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#fff7f1] text-[16px] whitespace-nowrap">Track order</p>
    </div>
  );
}

function Frame76() {
  return (
    <div className="bg-[#f3e0d1] content-stretch flex flex-col items-center px-[30px] py-[20px] relative shrink-0">
      <Frame18 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0">
      <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[24px] text-center whitespace-nowrap">Buttons</p>
      <Frame76 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center relative shrink-0">
      <Frame61 />
      <Frame62 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex gap-[30px] items-center relative shrink-0">
      <Frame67 />
      <Frame69 />
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center relative shrink-0">
      <Frame50 />
      <Frame72 />
      <Frame52 />
      <Frame70 />
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex gap-[60px] items-start justify-center relative shrink-0">
      <Frame68 />
      <Frame71 />
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center px-[60px] py-[40px] relative rounded-[50px] shrink-0 w-[1180px]">
      <div aria-hidden className="absolute border-3 border-[#373737] border-solid inset-0 pointer-events-none rounded-[50px]" />
      <div className="[word-break:break-word] flex flex-col font-['Playfair_Display:SemiBold',sans-serif] font-semibold justify-center leading-[0] min-w-full relative shrink-0 text-[#373737] text-[36px] text-center w-[min-content]">
        <p className="leading-[normal]">Components</p>
      </div>
      <Frame73 />
    </div>
  );
}

function Frame80() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative rounded-[25px] self-stretch">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[10px] py-[50px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Lato:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#373737] text-[24px] text-center">
            <p className="leading-[normal]">Provided access to users who are vision impaired through adding alt text to images for screen readers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame79() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative rounded-[25px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[10px] py-[50px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Lato:Regular',sans-serif] justify-center leading-[0] min-w-px not-italic relative text-[#373737] text-[24px] text-center whitespace-pre-wrap">
            <p className="leading-[normal] mb-0">Used icons to help make navigation easier.</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal]">Used detailed imagery to help all users better understand the designs.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame81() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative rounded-[25px] self-stretch">
      <div className="flex flex-row items-end justify-center size-full">
        <div className="content-stretch flex items-end justify-center px-[10px] py-[50px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Lato:Regular',sans-serif] h-full justify-center leading-[0] min-w-px not-italic relative text-[#373737] text-[24px] text-center">
            <p className="leading-[normal]">Use of 60-30-10 colour scheme with colour contrast meeting Web Content Accessibility Guidelines</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame82() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative rounded-[25px] self-stretch">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[10px] py-[50px] relative size-full">
          <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Lato:Regular',sans-serif] h-full justify-center leading-[0] min-w-px not-italic relative text-[#373737] text-[24px] text-center">
            <p className="leading-[normal]">Easy button to change the language at all pages.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex gap-[30px] items-start relative shrink-0 w-[1240px]">
      <Frame80 />
      <Frame79 />
      <Frame81 />
      <Frame82 />
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center pb-[40px] relative shrink-0">
      <p className="[word-break:break-word] font-['Playfair_Display:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#b9121b] text-[36px] text-center w-[1120px]">Accessibility considerations</p>
      <Frame77 />
    </div>
  );
}

function Frame75() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[60px] items-center left-[100px] pt-[40px] top-0 w-[1240px]">
      <Frame22 />
      <Frame28 />
      <Frame32 />
      <Frame74 />
      <Frame78 />
    </div>
  );
}

export default function DesignSystem() {
  return (
    <div className="bg-[#fffbfb] relative size-full" data-name="Design System">
      <Frame75 />
    </div>
  );
}