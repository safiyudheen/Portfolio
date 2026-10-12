function Frame2() {
  return (
    <div className="content-stretch flex items-center pb-[10px] relative shrink-0 w-full">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Lato:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] leading-[normal] min-w-px relative text-[#373737] text-[24px] text-center" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>{`The product is an app for food trucks in Bengaluru, India `}</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Lato:Regular','Noto_Sans:Regular','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] gap-[80px] items-start leading-[0] relative shrink-0 text-[#373737] text-[0px] w-full whitespace-pre-wrap">
      <div className="relative shrink-0 w-[545px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
        <p className="font-['Lato:SemiBold','Noto_Sans:Regular','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] leading-[normal] mb-0 text-[24px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>{`Features of the app include, `}</p>
        <p className="leading-[normal] mb-0 text-[24px]">{`1. Options to locate different food trucks nearby. `}</p>
        <p className="leading-[normal] mb-0 text-[24px]">{`2. View the Menu of the food truck, and know the ingredients and calorie value of food. `}</p>
        <p className="leading-[normal] mb-0 text-[24px]">{`3. Review and comment on the food truck and menu `}</p>
        <p className="leading-[normal] mb-0 text-[24px]">{`4. Advance ordering options `}</p>
        <p className="leading-[normal] mb-0 text-[24px]">{`5. Tracking the status of placed order `}</p>
        <p className="leading-[normal] text-[24px]">{`6. Online bill payment. `}</p>
      </div>
      <div className="relative shrink-0 w-[455px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
        <p className="font-['Lato:SemiBold','Noto_Sans:Regular','Noto_Sans:SemiBold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols:SemiBold','Noto_Sans_Symbols2:Regular',sans-serif] leading-[normal] mb-0 text-[24px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>{`The app is designed with specific features to ease it for the users. It includes, `}</p>
        <p className="leading-[normal] mb-0 text-[24px]">{`1. Easy-to-use UI, with images along with the text. `}</p>
        <p className="leading-[normal] mb-0 text-[24px]">{`2. Alt texts and screen reading compatibility. `}</p>
        <p className="leading-[normal] text-[24px]">​</p>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#efefef] content-stretch flex flex-col gap-[15px] items-start px-[80px] py-[30px] relative rounded-[50px] size-full">
      <p className="[word-break:break-word] font-['Playfair_Display:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#b9121b] text-[36px] text-center w-full">Value proposition</p>
      <Frame2 />
      <Frame1 />
    </div>
  );
}