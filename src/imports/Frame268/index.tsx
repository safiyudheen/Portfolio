import imgRectangle188 from "./98079918b8e855e81cddff02ad230c59fdacff85.png";
import imgRectangle190 from "./7ec109de0c88fd1ab29593323c61bc03abf78a8e.png";
import imgRectangle189 from "./15f638550876cb4816a406caa40c73f054461a1b.png";
import imgRectangle191 from "./0d7f78102c30975f31ab22c0c550e739477fde1f.png";
import imgRectangle192 from "./f5d45ee89b75f5c7d217735022809868c79b3dfc.png";
import imgRectangle193 from "./4406bbef3d9543290da3450ce2dc4bd0f26981a6.png";
import imgRectangle194 from "./8cf489d1e24ad9a792ae6bd31c63cfb9a0011fc1.png";
import imgRectangle195 from "./eb75636d3a4f4578a43ee531d08cb64839ffd899.png";

function Frame1() {
  return (
    <div className="bg-[#fffbfb] content-stretch flex items-start justify-center overflow-clip px-[10px] relative rounded-[50px] shrink-0">
      <p className="[word-break:break-word] font-['Playfair_Display:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#373737] text-[28px] text-center whitespace-nowrap">Key competitors</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0">
      <div className="h-[330px] pointer-events-none relative rounded-[10px] shrink-0 w-[150px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle188} />
        <div aria-hidden className="absolute border border-[#373737] border-solid inset-0 rounded-[10px]" />
      </div>
      <div className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#373737] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[normal] mb-0 whitespace-pre">{`Where’s the `}</p>
        <p className="leading-[normal] whitespace-pre">Foodtruck (WTF)</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0">
      <div className="h-[330px] pointer-events-none relative rounded-[10px] shrink-0 w-[150px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle190} />
        <div aria-hidden className="absolute border border-[#373737] border-solid inset-0 rounded-[10px]" />
      </div>
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[16px] text-center whitespace-nowrap">Truckster</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0">
      <div className="h-[330px] pointer-events-none relative rounded-[10px] shrink-0 w-[150px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle189} />
        <div aria-hidden className="absolute border border-[#373737] border-solid inset-0 rounded-[10px]" />
      </div>
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[16px] text-center whitespace-nowrap">Food Truck Pub</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0">
      <div className="h-[330px] pointer-events-none relative rounded-[10px] shrink-0 w-[150px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle191} />
        <div aria-hidden className="absolute border border-[#373737] border-solid inset-0 rounded-[10px]" />
      </div>
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#373737] text-[16px] text-center whitespace-nowrap">Swiggy</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[10px] items-start justify-center relative shrink-0">
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
    </div>
  );
}

function Frame() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[20px] items-center justify-center ml-0 mt-0 relative row-1">
      <Frame1 />
      <Frame3 />
    </div>
  );
}

function ToolsUsed() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Tools used">
      <Frame />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center px-[60px] relative shrink-0 w-[1240px]">
      <p className="[word-break:break-word] font-['Playfair_Display:SemiBold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#b9121b] text-[36px] text-center w-[min-content]">Competitive audit</p>
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#373737] text-[24px] text-center w-[min-content]">{`A competitive audit is conducted to compare the user experience in competitors' applications. (All the competitors are indirect, as there is no food truck application currently operating in India)`}</p>
      <ToolsUsed />
      <p className="[word-break:break-word] font-['Lato:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#373737] text-[24px] text-center w-[min-content]">The first three are operating in the USA, a different location from our operational location, but used for similar functions and targeting a similar audience. The fourth competitor identified is operating in the same target locations but has slightly different operational goals.</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-start justify-between pb-[10px] px-[95px] relative shrink-0 w-[1195px]">
      <div className="pointer-events-none relative rounded-[10px] shrink-0 size-[100px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle192} />
        <div aria-hidden className="absolute border border-black border-solid inset-0 rounded-[10px]" />
      </div>
      <div className="pointer-events-none relative rounded-[10px] shrink-0 size-[100px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle193} />
        <div aria-hidden className="absolute border border-black border-solid inset-0 rounded-[10px]" />
      </div>
      <div className="relative rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 size-[100px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle194} />
      </div>
      <div className="pointer-events-none relative rounded-[10px] shrink-0 size-[100px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle195} />
        <div aria-hidden className="absolute border border-black border-solid inset-0 rounded-[10px]" />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[#d3f1e0] relative rounded-[10px] self-stretch shrink-0">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative size-full">
          <div className="flex h-[91px] items-center justify-center relative shrink-0 w-[29px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative text-[#373737] text-[24px] text-center whitespace-nowrap">Strength</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="bg-[#d3f1e0] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">{`Useful features to locate and preorder food. `}</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">{`Book truck for events Different search options (Nearby, By cuisine, Browse) Special deals `}</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Merchandise store.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="bg-[#d3f1e0] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Useful features to locate and preorder food.</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Option to select different cities</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Different search options (Nearby, Explore, Featured)</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Rewards and credits to attract more customers.</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Review systems and photo-sharing platforms to make users engaging.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-[#d3f1e0] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Useful features to locate and preorder food.</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Notification when food is ready for pickup.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#d3f1e0] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Many restaurants available</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Personalized options and recommendations</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Clean and easy-to-use UI</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Branding and visually appealing</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[15px] items-start relative shrink-0 w-[1240px]">
      <Frame11 />
      <Frame12 />
      <Frame13 />
      <Frame14 />
      <Frame15 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="bg-[#f6dddd] relative rounded-[10px] self-stretch shrink-0">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative size-full">
          <div className="flex h-[127px] items-center justify-center relative shrink-0 w-[29px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative text-[24px] text-black text-center whitespace-nowrap">weaknesses</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#f6dddd] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Slow response</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Small list of food trucks available</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">User flow and navigation not user-friendly.</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Accessibility not considered.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-[#f6dddd] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Small list of food trucks available</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Not very engaging.</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Accessibility not properly considered.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-[#f6dddd] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Too much text, not visually appealing.</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Small list of food trucks available.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="bg-[#f6dddd] flex-[1_0_0] min-w-px relative rounded-[10px] self-stretch">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[15px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="list-disc ms-[33px]">
              <span className="leading-[24px]">{`List doesn't include food trucks.`}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[15px] items-start relative shrink-0 w-[1240px]">
      <Frame17 />
      <Frame18 />
      <Frame19 />
      <Frame20 />
      <Frame21 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#efefef] h-full relative rounded-[10px] shrink-0">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative size-full">
          <div className="flex h-[54px] items-center justify-center relative shrink-0 w-[29px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative text-[24px] text-black text-center whitespace-nowrap">Gaps</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] h-full min-w-px relative rounded-[10px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[20px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">{`Don't include health conscious options.`}</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">{`Food truck apps don't have user-friendly UI.`}</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Competitor products provide a limited amount of accessibility features</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Payment option is often confusing.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-start min-w-px relative self-stretch">
      <Frame25 />
      <Frame26 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="bg-[#efefef] relative rounded-[10px] self-stretch shrink-0">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[10px] relative size-full">
          <div className="flex h-[149px] items-center justify-center relative shrink-0 w-[29px]">
            <div className="-rotate-90 flex-none">
              <p className="[word-break:break-word] font-['Lato:SemiBold',sans-serif] leading-[normal] not-italic relative text-[24px] text-black text-center whitespace-nowrap">Opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-[#efefef] flex-[1_0_0] min-w-px relative rounded-[10px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[20px] relative size-full">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Lato:Regular',sans-serif] leading-[0] list-disc min-w-px not-italic relative text-[#373737] text-[22px]">
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">No direct competitors in the target location.</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Offer customization options that emphasize healthy ingredients and dietary alternatives</span>
            </li>
            <li className="mb-[4px] ms-[33px]">
              <span className="leading-[24px]">Integrate our app with voice assistive technology and other accessibility features</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[24px]">Create a straightforward process for order, checkout, and delivery tracking.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-start min-w-px relative">
      <Frame28 />
      <Frame29 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[15px] items-start pl-[65px] relative shrink-0 w-[1240px]">
      <Frame24 />
      <Frame27 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[15px] items-end relative shrink-0">
      <Frame8 />
      <Frame9 />
      <Frame10 />
      <Frame23 />
    </div>
  );
}

export default function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center justify-center relative size-full">
      <Frame2 />
      <Frame16 />
    </div>
  );
}