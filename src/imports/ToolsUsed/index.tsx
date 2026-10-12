import imgRectangle173 from "./c08ca8976786667ab190bb7074a1a33056db5058.png";
import imgRectangle175 from "./8085f3f6ff115d29c2d158579b55691d85152eda.png";
import imgRectangle174 from "./ffa6ed5694b4d6143fb36945fb3c355dcf0c5f6f.png";
import imgRectangle172 from "./98c004cb5d7cef5620e155c19eb5985aaf9e2ef9.png";
import imgRectangle176 from "./b032f83b5f0e4d4044529d2d595fdd5a1e5257e6.png";

function Frame1() {
  return (
    <div className="bg-[#fffbfb] content-stretch flex items-start justify-center overflow-clip px-[10px] relative rounded-[50px] shrink-0">
      <p className="[word-break:break-word] font-['Playfair_Display:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#373737] text-[28px] text-center whitespace-nowrap">Tools used</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[17px] items-center justify-center pl-[2px] relative shrink-0">
      <div className="pointer-events-none relative rounded-[10px] shrink-0 size-[56px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[10px] size-full" src={imgRectangle173} />
        <div aria-hidden className="absolute border border-[#696969] border-solid inset-0 rounded-[10px]" />
      </div>
      <div className="relative rounded-[10px] shrink-0 size-[56px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle175} />
      </div>
      <div className="relative rounded-[10px] shrink-0 size-[56px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgRectangle174} />
      </div>
      <div className="pointer-events-none relative rounded-[10px] shrink-0 size-[56px]">
        <div className="absolute inset-0 overflow-hidden rounded-[10px]">
          <img alt="" className="absolute h-[78.88%] left-[21.88%] max-w-none top-[11.53%] w-[57.28%]" src={imgRectangle172} />
        </div>
        <div aria-hidden className="absolute border border-[#696969] border-solid inset-0 rounded-[10px]" />
      </div>
      <div className="relative rounded-[10px] shrink-0 size-[56px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
          <img alt="" className="absolute h-[116.89%] left-[-58.09%] max-w-none top-[-3.86%] w-[222.65%]" src={imgRectangle176} />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] h-[134px] items-center justify-center left-0 top-0 w-[393px]">
      <Frame1 />
      <Frame2 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-0 top-0">
      <div className="absolute border-5 border-[#b9121b] border-solid h-[125px] left-0 rounded-[25px] top-0 w-[393px]" />
      <Frame />
    </div>
  );
}

export default function ToolsUsed() {
  return (
    <div className="contents relative size-full" data-name="Tools used">
      <Group />
    </div>
  );
}