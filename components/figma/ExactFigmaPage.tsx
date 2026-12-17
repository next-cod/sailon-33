/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { formatAmount, formatPlanPrice, plans } from "@/content/plans";
import { Globe2 } from "lucide-react";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { SignalLines } from "@/components/ui/SignalLines";
import { CanvasGroup } from "./CanvasLayout";

const assetPathPrefix = "/figma-exact";
const imgFreeIconSpreadsheetApp38846092 = `${assetPathPrefix}/7cef2.png`;
const imgFreeIconSpeechBubble38842562 = `${assetPathPrefix}/44b75.png`;
const imgFreeIconShortcutScriptApp38844652 = `${assetPathPrefix}/84b60.png`;
const imgTelegram1 = `${assetPathPrefix}/34359.png`;
const imgChatGptImage1920261915282 = `${assetPathPrefix}/907ac.png`;
const imgChannelVk = `${assetPathPrefix}/channel-vk.png`;
const imgChannelTelegram = `${assetPathPrefix}/channel-telegram.png`;
const imgChannelWhatsapp = `${assetPathPrefix}/channel-whatsapp.png`;
const imgVector30 = `${assetPathPrefix}/023a9.svg`;
const imgVector31 = `${assetPathPrefix}/04e3d.svg`;
const imgVector32 = `${assetPathPrefix}/6bc79.svg`;
const imgVector33 = `${assetPathPrefix}/de48d.svg`;
const imgVector49 = `${assetPathPrefix}/0c5d5.svg`;
const imgVector50 = `${assetPathPrefix}/28b3d.svg`;
const imgVector51 = `${assetPathPrefix}/ad663.svg`;
const imgRectangle1 = `${assetPathPrefix}/704d1.svg`;
const imgVector52 = `${assetPathPrefix}/eeb89.svg`;
const imgVector53 = `${assetPathPrefix}/935c8.svg`;
const imgVector54 = `${assetPathPrefix}/97170.svg`;
const imgVector57 = `${assetPathPrefix}/8477e.svg`;
const imgVector58 = `${assetPathPrefix}/a9307.svg`;
const imgVector60 = `${assetPathPrefix}/36134.svg`;

export function DesktopIntro({ language = "ru" }: { language?: "ru" | "en" }) {
  return (
    <div className="relative size-full" data-node-id="2003:2">
      <h1 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[250px] justify-center leading-[0] left-[206px] not-italic text-[#151917] text-[0px] top-[362px] tracking-[-3px] w-[755px]" data-node-id="2007:3">
        <span className="block leading-[64px] mb-0 text-[76px]">{language === "ru" ? "AI-бот для продаж, " : "An AI sales bot, "}</span>
        <span className="block text-[76px]">
          <span className="leading-[64px]">{language === "ru" ? "от первого сообщения до " : "from the first message "}</span>
          <span className="leading-[64px] text-[#26775e] tracking-[-3px]">{language === "ru" ? "заявки" : "to a qualified lead"}</span>
        </span>
      </h1>
      <div className="absolute flex h-[70.548px] items-center justify-center left-[368px] top-[231.08px] w-[197.217px]" data-node-id="2070:23">
        <div className="flex-none rotate-[-5.89deg]">
          <div className="bg-white h-[51px] relative rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.12)] w-[193px]" data-name="Link · фон" />
        </div>
      </div>
      <div className="-translate-y-1/2 absolute flex h-[66.986px] items-center justify-center left-[383.92px] top-[263.49px] w-[172.246px]" data-node-id="2070:22">
        <div className="flex-none rotate-[-5.89deg]">
          <div className="[word-break:break-word] flex flex-col font-figma font-bold h-[50px] justify-center leading-[0] not-italic relative text-[#26775e] text-[26px] tracking-[-1px] w-[168px]">
            <p className="leading-[64px]">{language === "ru" ? "с характером*" : "with personality*"}</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[58px] justify-center leading-[0] left-[206px] not-italic text-[#151917] text-[76px] top-[298.11px] tracking-[-3px] w-[210px]" data-node-id="2071:24">
        <p className="leading-[64px]">{`AI-бот `}</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[87px] justify-center leading-[0] left-[209px] not-italic text-[#626d68] text-[20px] top-[516.47px] w-[552.523px]" data-node-id="2007:4">
        <p className="leading-[28px]">Отвечает клиентам 24/7 по базе вашего бизнеса, помогает разобраться и переводит к следующему шагу</p>
      </div>
      <div className="hero-ribbon"><SignalLines /></div>
      <div className="absolute bg-white left-[986px] rounded-[24px] shadow-[0px_11px_14.6px_0px_rgba(0,0,0,0.11)] size-[487px] top-[199px]" data-node-id="2013:5" data-name="Background · фон" />
      <div className="absolute border-[#dce3df] border-b border-solid h-[54px] left-[1005px] top-[218px] w-[447px]" data-node-id="2013:6" data-name="HorizontalBorder · фон" />
      <div className="absolute bg-[#edf2ee] left-[1005px] rounded-[33554400px] size-[36px] top-[219.46px]" data-node-id="2013:7" data-name="Background · фон" />
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-[1023.16px] not-italic text-[#151917] text-[14px] text-center top-[237.46px] w-[10.444px]" data-node-id="2007:20">
        <p className="leading-[20px]">К</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[20px] justify-center leading-[0] left-[1053px] not-italic text-[#151917] text-[16px] top-[229px] w-[106px]" data-node-id="2007:21">
        <p className="leading-[20px]">Клиент</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[17px] justify-center leading-[0] left-[1053px] not-italic text-[#626d68] text-[12px] top-[247.5px] w-[106px]" data-node-id="2007:22">
        <p className="leading-[17.05px]">- выбирает формат</p>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[17px] justify-center leading-[0] left-[1351px] not-italic text-[#26775e] text-[14px] top-[247.5px] w-[113px]" data-node-id="2075:4">
        <p className="leading-[17.05px]">Отвечает Ai-бот</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[45px] justify-center leading-[0] left-[1251.5px] not-italic text-[#26775e] text-[18px] text-center top-[728.5px] w-[255px]" data-node-id="2007:29">
        <p className="leading-[16px] mb-0">Нешаблонные ответы</p>
        <p className="leading-[16px]">на основе вашего бизнеса</p>
      </div>
      <div className="absolute h-[26px] left-[1137px] top-[695px] w-[21px]" data-node-id="2070:2">
        <div className="absolute inset-[-0.91%_-0.3%_-3.85%_-4.76%]">
          <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector60} />
        </div>
      </div>
      <div className="absolute bg-[#77d65b] left-[1030px] rounded-[33554400px] size-[8px] top-[246.97px]" data-node-id="2003:33" data-name="Background" />
      <div className="absolute grid grid-cols-2 gap-[10px] left-[848px] pointer-events-none top-[260px] z-10" aria-label="Каналы, куда можно подключить AI-бота" data-name="Каналы подключения">
        <div className="flex size-[30px] items-center justify-center rounded-full bg-[#3273f5] shadow-[0_1px_2px_rgba(10,36,29,0.08)]">
          <div className="relative size-[24px] overflow-hidden rounded-full">
            <Image alt="ВКонтакте" fill quality={90} sizes="24px" className="object-cover" src={imgChannelVk} />
          </div>
        </div>
        <div className="flex size-[30px] items-center justify-center rounded-full bg-[#27a7e8] shadow-[0_1px_2px_rgba(10,36,29,0.08)]">
          <div className="relative size-[24px] overflow-hidden rounded-full">
            <Image alt="Telegram" fill quality={90} sizes="24px" className="object-cover" src={imgChannelTelegram} />
          </div>
        </div>
        <div className="flex size-[30px] items-center justify-center rounded-full bg-[#1cd740] shadow-[0_1px_2px_rgba(10,36,29,0.08)]">
          <div className="relative size-[24px] overflow-hidden rounded-full">
            <Image alt="WhatsApp" fill quality={90} sizes="24px" className="object-cover" src={imgChannelWhatsapp} />
          </div>
        </div>
        <div className="flex size-[30px] items-center justify-center overflow-hidden rounded-full bg-[#dce3df] text-[#123a30] shadow-[0_1px_2px_rgba(10,36,29,0.08)]" role="img" aria-label="Сайт">
          <Globe2 aria-hidden="true" className="size-[16px]" strokeWidth={1.9} />
        </div>
      </div>
      <div className="-translate-y-1/2 absolute flex h-[117.199px] items-center justify-center left-[231.07px] top-[905.5px] w-[594.857px]" data-node-id="2143:46">
        <div className="flex-none rotate-[4.11deg]">
          <h2 className="[word-break:break-word] flex flex-col font-figma font-bold h-[75px] justify-center leading-[0] not-italic relative text-[72px] text-white tracking-[-1px] w-[591px]">
            <span className="leading-[65.28px]">14 дней бесплатного теста</span>
          </h2>
        </div>
      </div>
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-semibold h-[132px] justify-center leading-[0] left-[950px] not-italic text-[28px] text-white top-[968.5px] tracking-[-1px] w-[513px]" data-node-id="2143:49">
        <p className="leading-[32px]">После регистрации вы получите бесплатные 10 000 кредитов на 14 дней для проверки AI-бота на реальных обращениях</p>
      </div>
    </div>
  );
}

export function DesktopSetup() {
  return (
    <>
      <CanvasGroup name="journey">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[137px] justify-center leading-[0] left-[210px] not-italic text-[#151917] text-[64px] top-[32.53px] tracking-[-2.88px] w-[1521px]" data-node-id="2007:62">
          <span className="leading-[65.28px]">На каждом этапе своя цель разговора</span>
        </h2>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[79px] justify-center leading-[0] left-[210px] not-italic text-[#626d68] text-[22px] top-[135.53px] w-[928px]" data-node-id="2007:63">
          <p className="leading-[29.25px] mb-0">Человек только заинтересовался, сравнивает варианты, сомневается или готов</p>
          <p className="leading-[29.25px] mb-0">действовать - для каждого состояния можно задать отдельную задачу, знания, follow-up и</p>
          <p className="leading-[29.25px]">условие передачи сотруднику</p>
        </div>
        <div className="absolute bg-white h-[468.48px] left-[210px] rounded-[30px] shadow-[0px_24px_80px_0px_rgba(18,58,48,0.12)] top-[228.28px] w-[1280px]" data-node-id="2013:38" data-name="Background+Border+Shadow · фон" />
        <div className="absolute border-[#dce3df] border-b border-solid h-[93.3px] left-[211px] top-[229.28px] w-[1278px]" data-node-id="2013:39" data-name="Tablist - Этапы пути клиента · фон" />
        <div className="absolute bg-[#edf2ee] h-[373.19px] left-[881.94px] rounded-br-[29px] top-[322.58px] w-[607.05px]" data-node-id="2013:45" data-name="Background · фон" />
        <div className="absolute bg-white h-[255px] left-[961px] rounded-[24px] top-[359.03px] w-[448px]" data-node-id="2013:46" data-name="Background · фон" />
        <div className="absolute bg-[rgba(255,255,255,0)] h-[255px] left-[961px] rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[359.03px] w-[448px]" data-node-id="2003:254" data-name="Overlay+Shadow" />
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-[981.45px] not-italic text-[#626d68] text-[14px] top-[392.58px] w-[329.458px]" data-node-id="2007:81">
          <p className="leading-[16px]">Диалог меняет задачу вместе с этапом</p>
        </div>
      </CanvasGroup>
      <CanvasGroup name="character">
        <div className="absolute flex h-[63.589px] items-center justify-center left-[832.57px] top-[78.59px] w-[417.753px]" data-node-id="2115:2">
          <div className="flex-none rotate-[1.74deg]">
            <div className="bg-white h-[51px] relative rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.12)] w-[416.399px]" data-name="Link · фон" />
          </div>
        </div>
        <div className="-translate-y-1/2 absolute flex h-[48.846px] items-center justify-center left-[849.06px] top-[109.32px] w-[412.845px]" data-node-id="2115:3">
          <div className="flex-none rotate-[1.74deg]">
            <div className="[word-break:break-word] flex flex-col font-figma font-bold h-[36.386px] justify-center leading-[0] not-italic relative text-[#26775e] text-[26px] tracking-[-1px] w-[411.932px]">
              <p className="leading-[64px]">настройте характер у вашего бота</p>
            </div>
          </div>
        </div>
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[137.26px] justify-center leading-[0] left-[210px] not-italic text-[#151917] text-[64px] top-[65.66px] tracking-[-2.88px] w-[691.21px]" data-node-id="2007:85">
          <span className="leading-[65.28px] mb-0">Пусть бот разговаривает{" "}</span>
          <span className="leading-[65.28px]">так, как принято у вас</span>
        </h2>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[49.25px] justify-center leading-[0] left-[210px] not-italic text-[#626d68] text-[18px] top-[184.19px] w-[764.886px]" data-node-id="2007:86">
          <p className="leading-[29.25px] mb-0">Один и тот же вопрос не должен звучать одинаково в цветочном магазине, фитнес-клубе и</p>
          <p className="leading-[29.25px]">автосервисе - вы задаёте тон, формальность, живость и манеру ответа</p>
        </div>
        <div className="absolute bg-[#0a241d] h-[405.67px] left-[210px] rounded-[30px] top-[262.06px] w-[491.39px]" data-node-id="2013:49" data-name="Background · фон" />
        <div className="absolute h-0 left-[244px] top-[299.39px] w-[4.667px]" data-node-id="2003:267" data-name="Vector">
          <div className="absolute inset-[-0.67px_-14.29%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector30} />
          </div>
        </div>
        <div className="absolute h-0 left-[244px] top-[308.73px] w-[6px]" data-node-id="2003:268" data-name="Vector">
          <div className="absolute inset-[-0.67px_-11.11%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector31} />
          </div>
        </div>
        <div className="absolute h-[2.667px] left-[251.33px] top-[298.06px] w-0" data-node-id="2003:269" data-name="Vector">
          <div className="absolute inset-[-25%_-0.67px]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector32} />
          </div>
        </div>
        <div className="absolute h-[2.667px] left-[252.67px] top-[307.39px] w-0" data-node-id="2003:270" data-name="Vector">
          <div className="absolute inset-[-25%_-0.67px]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector32} />
          </div>
        </div>
        <div className="absolute h-0 left-[250px] top-[304.06px] w-[6px]" data-node-id="2003:271" data-name="Vector">
          <div className="absolute inset-[-0.67px_-11.11%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector31} />
          </div>
        </div>
        <div className="absolute h-0 left-[252.67px] top-[308.73px] w-[3.333px]" data-node-id="2003:272" data-name="Vector">
          <div className="absolute inset-[-0.67px_-20%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector33} />
          </div>
        </div>
        <div className="absolute h-0 left-[251.33px] top-[299.39px] w-[4.667px]" data-node-id="2003:273" data-name="Vector">
          <div className="absolute inset-[-0.67px_-14.29%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector30} />
          </div>
        </div>
        <div className="absolute h-[2.667px] left-[247.33px] top-[302.73px] w-0" data-node-id="2003:274" data-name="Vector">
          <div className="absolute inset-[-25%_-0.67px]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector32} />
          </div>
        </div>
        <div className="absolute h-0 left-[244px] top-[304.06px] w-[3.333px]" data-node-id="2003:275" data-name="Vector">
          <div className="absolute inset-[-0.67px_-20%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector33} />
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[20px] justify-center leading-[0] left-[266px] not-italic text-[14px] text-[rgba(255,255,255,0.7)] top-[304.06px] w-[137.436px]" data-node-id="2007:87">
          <p className="leading-[20px]">Характер ассистента</p>
        </div>
        <div className="absolute bg-white h-[406px] left-[722px] rounded-[30px] shadow-[0px_4px_18px_0px_rgba(0,0,0,0.08)] top-[261.03px] w-[761px]" data-node-id="2013:51" data-name="Background+Border · фон" />
        <div className="absolute bg-[#eef0eb] h-[84px] left-[767px] rounded-bl-[7px] rounded-br-[24px] rounded-tl-[24px] rounded-tr-[24px] top-[312.03px] w-[515px]" data-node-id="2077:37" data-name="Paragraph+Background · фон" />
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[76px] justify-center leading-[0] left-[794px] not-italic text-[#151917] text-[22px] top-[355.03px] w-[461px]" data-node-id="2077:38">
          <p className="leading-[21px]">Хочу попробовать. С чего начать?</p>
        </div>
      </CanvasGroup>
      <CanvasGroup name="control">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[137.26px] justify-center leading-[0] left-[210px] not-italic text-[#151917] text-[64px] top-[65.26px] tracking-[-2.88px] w-[886.879px]" data-node-id="2007:103">
          <span className="leading-[65.28px] mb-0">Не верь AI на слово —{" "}</span>
          <span className="leading-[65.28px]">настрой, за что он отвечает</span>
        </h2>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[79px] justify-center leading-[0] left-[210px] not-italic text-[#626d68] text-[22px] top-[198.53px] w-[977px]" data-node-id="2007:104">
          <p className="leading-[29.25px] mb-0">Сэйлон использует знания компании, понимает этап клиента, следует инструкции</p>
          <p className="leading-[29.25px] mb-0">и сохраняет заданный характер. Если ситуация выходит за рамки, диалог можно</p>
          <p className="leading-[29.25px]">передать менеджеру</p>
        </div>
        <div className="absolute bg-[#26775e] h-[90px] left-[210px] rounded-[16px] shadow-[4px_6px_6.3px_0px_rgba(0,0,0,0.07)] top-[304.91px] w-[609px]" data-node-id="2013:57" data-name="Overlay+Border · фон" />
        <div className="absolute grid place-items-center text-[#26775e] bg-[#edf2ee] h-[50px] left-[229px] rounded-[12px] top-[324.91px] w-[51px]" data-node-id="2013:58">
          <ProductIcon name="book" />
        </div>
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[29px] justify-center leading-[0] left-[298px] not-italic text-[20px] text-white top-[338.53px] w-[178px]" data-node-id="2007:105">
          <span className="leading-[24.8px]">Знания компании</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[22px] justify-center leading-[0] left-[298px] not-italic text-[16px] text-white top-[363.91px] w-[178px]" data-node-id="2007:106">
          <p className="leading-[20px]">условия, цены, правила</p>
        </div>
        <div className="absolute bg-[#26775e] h-[90px] left-[298px] rounded-[16px] shadow-[4px_6px_6.3px_0px_rgba(0,0,0,0.07)] top-[404.91px] w-[608px]" data-node-id="2013:59" data-name="Overlay+Border · фон" />
        <div className="absolute grid place-items-center text-[#26775e] bg-[#edf2ee] left-[317px] rounded-[12px] size-[50px] top-[424.91px]" data-node-id="2013:60">
          <ProductIcon name="route" />
        </div>
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[28px] justify-center leading-[0] left-[386px] not-italic text-[20px] text-white top-[439.03px] w-[195px]" data-node-id="2007:107">
          <span className="leading-[24.8px]">Этап клиента</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[386px] not-italic text-[16px] text-white top-[461.03px] w-[158px]" data-node-id="2007:108">
          <p className="leading-[20px]">- сейчас сомневается</p>
        </div>
        <div className="absolute bg-[#26775e] h-[89px] left-[387px] rounded-[16px] shadow-[4px_6px_6.3px_0px_rgba(0,0,0,0.07)] top-[505.91px] w-[608px]" data-node-id="2013:61" data-name="Overlay+Border · фон" />
        <div className="absolute grid place-items-center text-[#26775e] bg-[#edf2ee] h-[51px] left-[406px] rounded-[12px] top-[524.91px] w-[50px]" data-node-id="2013:62">
          <ProductIcon name="rules" />
        </div>
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[28px] justify-center leading-[0] left-[474px] not-italic text-[20px] text-white top-[539.03px] w-[172px]" data-node-id="2007:109">
          <span className="leading-[24.8px]">Инструкция</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[23px] justify-center leading-[0] left-[474px] not-italic text-[16px] text-white top-[564.41px] w-[154px]" data-node-id="2007:110">
          <p className="leading-[20px]">не обещать лишнего</p>
        </div>
        <div className="absolute bg-[#26775e] h-[90px] left-[474px] rounded-[16px] shadow-[4px_6px_6.3px_0px_rgba(0,0,0,0.07)] top-[614.91px] w-[609px]" data-node-id="2013:63" data-name="Overlay+Border · фон" />
        <div className="absolute grid place-items-center text-[#26775e] bg-[#edf2ee] left-[494px] rounded-[12px] size-[50px] top-[634.91px]" data-node-id="2013:64">
          <ProductIcon name="voice" />
        </div>
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[28px] justify-center leading-[0] left-[562px] not-italic text-[20px] text-white top-[649.03px] w-[153px]" data-node-id="2007:111">
          <span className="leading-[24.8px]">Характер</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[23px] justify-center leading-[0] left-[562px] not-italic text-[16px] text-white top-[674.41px] w-[144px]" data-node-id="2007:112">
          <p className="leading-[20px]">спокойно и по делу</p>
        </div>
        <div className="-translate-x-full -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-semibold h-[210px] justify-center leading-[0] left-[1489px] not-italic text-[#23483e] text-[40px] text-right top-[371.03px] w-[690px]" data-node-id="2083:5">
          <p className="leading-[34px] mb-0">Вы сами задаёте,</p>
          <p className="leading-[34px] mb-0">в каких ситуациях бот</p>
          <p className="leading-[34px] mb-0">подключает менеджера,</p>
          <p className="leading-[34px]">если это нужно</p>
        </div>
      </CanvasGroup>
    </>
  );
}

export function DesktopExamples({ language }: { language: "ru" | "en" }) {
  return (
    <>
      <CanvasGroup name="demo">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[137px] justify-center leading-[0] left-[210px] not-italic text-[#151917] text-[64px] top-[65.53px] tracking-[-2.88px] w-[1165px]" data-node-id="2007:135">
          <span className="leading-[65.28px] mb-0">Логика разговора{" "}</span>
          <span className="leading-[65.28px]">меняется вместе с задачей бизнеса</span>
        </h2>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[49px] justify-center leading-[0] left-[210px] not-italic text-[#626d68] text-[22px] top-[166.53px] w-[1389px]" data-node-id="2007:136">
          <p className="leading-[29.25px]">Бот понимает этап клиента, выбирает цель диалога и ведёт к нужному действию - брони, записи, заказу или передаче менеджеру</p>
        </div>
        <div className="absolute bg-[#0a241d] h-[558.44px] left-[210px] rounded-[30px] shadow-[0px_8px_31.7px_0px_rgba(18,58,48,0.16)] top-[241.58px] w-[1280px]" data-node-id="2013:80" data-name="Background+Shadow · фон" />
      </CanvasGroup>
      <CanvasGroup name="benefits">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[203px] justify-center leading-[0] left-[205px] not-italic text-[#151917] text-[64px] top-[65.53px] tracking-[-2.88px] w-[1305px]" data-node-id="2007:156">
          <span className="leading-[65.28px] mb-0">Сэйлон забирает рутину.{" "}</span>
          <span className="leading-[65.28px]">Менеджер подключается к важному</span>
        </h2>
        <div className="absolute border-[#dce3df] border-solid border-t-2 h-[245px] left-[210px] top-[174.89px] w-[615px]" data-node-id="2013:96" data-name="HorizontalBorder · фон" />
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[38px] justify-center leading-[0] left-[210px] not-italic text-[#151917] text-[32px] top-[254.89px] w-[517px]" data-node-id="2007:157">
          <span className="leading-[25px]">Возвращает клиента в разговор</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[65px] justify-center leading-[0] left-[210px] not-italic text-[#626d68] text-[22px] top-[330.53px] w-[517px]" data-node-id="2007:158">
          <p className="leading-[26px]">Если человек взял паузу, Сэйлон вовремя напомнит о себе и продолжит диалог по заданному сценарию</p>
        </div>
        <div className="absolute left-[1322px] opacity-40 size-[145px] top-[478.03px]" data-node-id="2092:38" data-name="free-icon-spreadsheet-app-3884609 2">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFreeIconSpreadsheetApp38846092} />
        </div>
        <div className="absolute left-[1325px] opacity-40 size-[145px] top-[221.03px]" data-node-id="2092:39" data-name="free-icon-speech-bubble-3884256 2">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFreeIconSpeechBubble38842562} />
        </div>
        <div className="absolute left-[675px] opacity-40 size-[145px] top-[473.03px]" data-node-id="2092:40" data-name="free-icon-shortcut-script-app-3884465 2">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFreeIconShortcutScriptApp38844652} />
        </div>
        <div className="absolute left-[663px] opacity-40 size-[145px] top-[218.03px]" data-node-id="2092:41" data-name="telegram 1">
          <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgTelegram1} />
        </div>
        <div className="absolute border-[#dce3df] border-solid border-t-2 h-[245px] left-[874px] top-[174.89px] w-[615px]" data-node-id="2013:97" data-name="HorizontalBorder · фон" />
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[38px] justify-center leading-[0] left-[874px] not-italic text-[#151917] text-[32px] top-[255.03px] w-[521px]" data-node-id="2007:159">
          <span className="leading-[25px]">Отвечает на типовые вопросы</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[65px] justify-center leading-[0] left-[874px] not-italic text-[#626d68] text-[22px] top-[330.53px] w-[502px]" data-node-id="2007:160">
          <p className="leading-[26px]">Все частые вопросы бот закрывает - менеджеру не приходится десятки раз писать одно и то же</p>
        </div>
        <div className="absolute border-[#dce3df] border-solid border-t-2 h-[211px] left-[210px] top-[432.89px] w-[615px]" data-node-id="2013:99" data-name="HorizontalBorder · фон" />
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[38px] justify-center leading-[0] left-[210px] not-italic text-[#151917] text-[32px] top-[508.03px] w-[548px]" data-node-id="2007:163">
          <span className="leading-[25px]">Собирает контекст для менеджера</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[65px] justify-center leading-[0] left-[210px] not-italic text-[#626d68] text-[22px] top-[583.53px] w-[489px]" data-node-id="2007:164">
          <p className="leading-[26px]">Уточняет задачу, фиксирует важные детали и передаёт сотруднику уже подготовленный диалог</p>
        </div>
        <div className="absolute border-[#dce3df] border-solid border-t-2 h-[211px] left-[874px] top-[432.89px] w-[615px]" data-node-id="2013:100" data-name="HorizontalBorder · фон" />
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[38px] justify-center leading-[0] left-[874px] not-italic text-[#151917] text-[32px] top-[508.03px] w-[585px]" data-node-id="2007:165">
          <span className="leading-[25px]">Оставляет людям сложные решения</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[65px] justify-center leading-[0] left-[874px] not-italic text-[#626d68] text-[22px] top-[578.53px] w-[441px]" data-node-id="2007:166">
          <p className="leading-[26px]">Менеджер подключается, когда нужны опыт, ответственность или нестандартный подход</p>
        </div>
      </CanvasGroup>
      <CanvasGroup name="channels">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold justify-center leading-[0] left-[210px] not-italic text-[#151917] text-[64px] top-[33.03px] tracking-[-2.88px] w-[1253px]" data-node-id="2007:171">
          <span className="leading-[65.28px]">Все подключённые диалоги в одном окне</span>
        </h2>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[78px] justify-center leading-[0] left-[210px] not-italic text-[#626d68] text-[22px] top-[99.03px] w-[1249px]" data-node-id="2007:172">
          <p className="leading-[29.25px]">{`Все диалоги в одном окне. Сразу видно, откуда пришёл клиент, о чём он спрашивал и чем закончился разговор `}</p>
        </div>
        <div className="absolute bg-white h-[431px] left-[210px] rounded-[30px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.11)] top-[171.03px] w-[1280px]" data-node-id="2013:113" data-name="Background+Border · фон" />
        <div className="absolute border-[#dce3df] border-b border-solid h-[58px] left-[210px] top-[172.08px] w-[1280px]" data-node-id="2013:114" data-name="HorizontalBorder · фон" />
        <div className="absolute h-[15px] left-[249px] top-[193.08px] w-[18px]" data-node-id="2003:529" data-name="Vector">
          <div className="absolute inset-[-5%_-4.17%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector49} />
          </div>
        </div>
        <div className="absolute h-0 left-[249px] top-[198.08px] w-[18px]" data-node-id="2003:530" data-name="Vector">
          <div className="absolute inset-[-0.75px_-4.17%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector50} />
          </div>
        </div>
        <div className="absolute h-[10px] left-[255px] top-[198.08px] w-0" data-node-id="2003:531" data-name="Vector">
          <div className="absolute inset-[-7.5%_-0.75px]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector51} />
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[25px] justify-center leading-[0] left-[285px] not-italic text-[#151917] text-[22px] top-[200.58px] w-[161px]" data-node-id="2007:181">
          <p className="leading-[24.8px]">Чаты</p>
        </div>
        <div className="absolute border-[#dce3df] border-b border-solid h-[73px] left-[210px] top-[230.08px] w-[1280px]" data-node-id="2013:115" data-name="HorizontalBorder · фон" />
        <div className="absolute bg-[#edf2ee] left-[247px] rounded-[33554400px] size-[40px] top-[246.03px]" data-node-id="2013:116" data-name="Background · фон" />
        <div className="absolute h-[20px] left-[309px] top-[246.08px] w-[72px]" data-node-id="2003:538" data-name="Container">
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-0 not-italic text-[#151917] text-[18px] top-[9.96px] w-[66px]" data-node-id="2007:183">
            <p className="leading-[20px]">Мария</p>
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[11px] justify-center leading-[0] left-[376px] not-italic text-[#626d68] text-[14px] top-[257.58px] w-[66px]" data-node-id="2007:184">
          <p className="leading-[15.5px]">Telegram</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[309px] not-italic text-[#626d68] text-[16px] top-[278.03px] w-[398px]" data-node-id="2007:185">
          <p className="leading-[20px]">Спасибо большое за быструю запись! Завтра в 19 буду</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[1385px] not-italic text-[#626d68] text-[14px] top-[264.03px] w-[66px]" data-node-id="2007:186">
          <p className="leading-[15.5px]">Только что</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[1385px] not-italic text-[#626d68] text-[14px] top-[336.03px] w-[66px]" data-node-id="2092:53">
          <p className="leading-[15.5px]">Только что</p>
        </div>
        <div className="absolute border-[#dce3df] border-b border-solid h-[73px] left-[210px] top-[303.08px] w-[1280px]" data-node-id="2013:117" data-name="HorizontalBorder · фон" />
        <div className="absolute bg-[#edf2ee] left-[247px] rounded-[33554400px] size-[40px] top-[319.03px]" data-node-id="2013:118" data-name="Background · фон" />
        <div className="[word-break:break-word] absolute h-[20px] leading-[0] left-[309px] not-italic top-[319.08px] w-[56px]" data-node-id="2003:548" data-name="Container">
          <div className="-translate-y-1/2 absolute flex flex-col font-figma font-bold h-[16px] justify-center left-0 text-[#151917] text-[18px] top-[9.96px] w-[47px]" data-node-id="2007:187">
            <p className="leading-[20px]">Иван</p>
          </div>
          <div className="-translate-y-1/2 absolute flex flex-col font-figma font-medium h-[11px] justify-center left-[55px] text-[#626d68] text-[14px] top-[11.5px] w-[22px]" data-node-id="2007:188">
            <p className="leading-[15.5px]">VK</p>
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[309px] not-italic text-[#626d68] text-[16px] top-[351.08px] w-[256px]" data-node-id="2007:189">
          <p className="leading-[20px]">Хорошо, я подумаю</p>
        </div>
        <div className="absolute border-[#dce3df] border-b border-solid h-[73px] left-[210px] top-[376.08px] w-[1280px]" data-node-id="2013:119" data-name="HorizontalBorder · фон" />
        <div className="absolute bg-[#edf2ee] left-[247px] rounded-[33554400px] size-[40px] top-[392.03px]" data-node-id="2013:120" data-name="Background · фон" />
        <div className="[word-break:break-word] absolute h-[20px] leading-[0] left-[309px] not-italic top-[392.08px] w-[210px]" data-node-id="2003:558" data-name="Container">
          <div className="-translate-y-1/2 absolute flex flex-col font-figma font-bold h-[16px] justify-center left-0 text-[#151917] text-[18px] top-[9.96px] w-[172px]" data-node-id="2007:191">
            <p className="leading-[20px]">Новый посетитель</p>
          </div>
          <div className="-translate-y-1/2 absolute flex flex-col font-figma font-medium h-[11px] justify-center left-[161px] text-[#626d68] text-[14px] top-[11.5px] w-[37px]" data-node-id="2007:192">
            <p className="leading-[15.5px]">Сайт</p>
          </div>
        </div>
        <div className="absolute h-[28px] left-[1020px] top-[325.03px] w-[297px]" data-node-id="2092:55">
          <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle1} />
        </div>
        <div className="absolute h-[28px] left-[1020px] top-[399.03px] w-[297px]" data-node-id="2092:58">
          <img loading="lazy" decoding="async" alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle1} />
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[309px] not-italic text-[#626d68] text-[16px] top-[424.08px] w-[266px]" data-node-id="2007:193">
          <p className="leading-[20px]">Спасибо, посоветуюсь с коллегами</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[16px] justify-center leading-[0] left-[1034px] not-italic text-[16px] text-white top-[339.03px] w-[276px]" data-node-id="2092:57">
          <p className="leading-[15.5px]">Бот напомнит клиенту через 12 часов</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[16px] justify-center leading-[0] left-[1034px] not-italic text-[16px] text-white top-[413.03px] w-[288px]" data-node-id="2092:59">
          <p className="leading-[15.5px]">Бот напомнит клиенту через 12 часов</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[1351px] not-italic text-[#626d68] text-[14px] top-[412.03px] w-[97px]" data-node-id="2007:194">
          <p className="leading-[15.5px]">2 минуты назад</p>
        </div>
        <div className="absolute bg-[#edf2ee] left-[247px] rounded-[33554400px] size-[40px] top-[465.03px]" data-node-id="2013:121" data-name="Background · фон" />
        <div className="[word-break:break-word] absolute h-[20px] leading-[0] left-[329px] not-italic top-[465.08px] w-[53px]" data-node-id="2003:567" data-name="Container">
          <div className="-translate-y-1/2 absolute flex flex-col font-figma font-bold h-[16px] justify-center left-[-20px] text-[#151917] text-[18px] top-[9.96px] w-[61px]" data-node-id="2007:195">
            <p className="leading-[20px]">Олег</p>
          </div>
          <div className="-translate-y-1/2 absolute flex flex-col font-figma font-medium h-[11px] justify-center left-[30px] text-[#626d68] text-[14px] top-[11.5px] w-[35px]" data-node-id="2007:196">
            <p className="leading-[15.5px]">MAX</p>
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[309px] not-italic text-[#626d68] text-[16px] top-[497.08px] w-[240px]" data-node-id="2007:197">
          <p className="leading-[20px]">Понял, в субботу буду</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-[259px] not-italic opacity-80 text-[#151917] text-[18px] top-[267.03px] w-[18px]" data-node-id="2092:46">
          <p className="leading-[20px]">М</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-[260px] not-italic opacity-80 text-[#151917] text-[18px] top-[413.03px] w-[18px]" data-node-id="2092:49">
          <p className="leading-[20px]">Н</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-[260px] not-italic opacity-80 text-[#151917] text-[18px] top-[340.03px] w-[18px]" data-node-id="2092:48">
          <p className="leading-[20px]">И</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-[260px] not-italic opacity-80 text-[#151917] text-[18px] top-[486.03px] w-[18px]" data-node-id="2092:50">
          <p className="leading-[20px]">О</p>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[16px] justify-center leading-[0] left-[1360px] not-italic text-[#626d68] text-[14px] top-[485.03px] w-[88px]" data-node-id="2007:198">
          <p className="leading-[15.5px]">5 минут назад</p>
        </div>
        <div className="absolute bg-[#26775e] h-[58px] left-[213px] rounded-[29px] top-[540.03px] w-[1273px]" data-node-id="2013:122" data-name="Background · фон" />
        <div className="absolute left-[263px] size-[11px] top-[560.08px]" data-node-id="2003:575" data-name="Vector">
          <div className="absolute inset-[-9.09%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector52} />
          </div>
        </div>
        <div className="absolute h-[8px] left-[260px] top-[571.08px] w-[17px]" data-node-id="2003:576" data-name="Vector">
          <div className="absolute inset-[-12.5%_-5.88%]">
            <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector53} />
          </div>
        </div>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[16px] justify-center leading-[0] left-[310px] not-italic text-[0px] text-white top-[569.08px] w-[865px]" data-node-id="2007:199">
          <p className="text-[22px]">
            <span className="leading-[20px]">{language === "en" ? "A team member can join" : "Сотрудник может подключиться"}</span>
            <span className="[word-break:break-word] font-figma font-normal leading-[20px] not-italic text-white">
              {language === "en" ? " the conversation at the right moment" : " к диалогу в нужный момент"}
            </span>
          </p>
        </div>
      </CanvasGroup>
    </>
  );
}

export function DesktopPricing() {
  return (
    <>
      <CanvasGroup name="pricing">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[203px] justify-center leading-[0] left-[209px] not-italic text-[#151917] text-[64px] top-[65.53px] tracking-[-2.88px] w-[1000px]" data-node-id="2007:244">
          <span className="leading-[65.28px]">14 дней бесплатно. Затем выберите пакет под ваш поток обращений</span>
        </h2>
        <div className="absolute flex h-[95.019px] items-center justify-center left-[1193px] top-[18px] w-[296.186px]" data-node-id="2132:11">
          <div className="flex-none rotate-[1.74deg]">
            <div className="bg-white h-[86.162px] relative rounded-[12px] shadow-[0px_4px_5px_0px_rgba(0,0,0,0.1)] w-[293.711px]" data-name="Link · фон" />
          </div>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[158.306px] items-center justify-center left-[1341px] top-[66px] w-[476.676px]" data-node-id="2132:12">
          <div className="flex-none rotate-[1.74deg]">
            <div className="[word-break:break-word] flex flex-col font-figma font-bold h-[144.061px] justify-center leading-[0] not-italic relative text-[#26775e] text-[0px] text-center tracking-[-1px] w-[472.53px]">
              <p className="leading-[23px] mb-0 text-[24px]">10 000 кредитов</p>
              <p className="leading-[23px] text-[#4ea288] text-[24px]">уже на вашем аккаунте</p>
            </div>
          </div>
        </div>
        <div role="group" aria-labelledby="plan-start">
          <div className="absolute bg-white h-[320px] left-[209px] rounded-[28px] top-[226.03px] w-[416px]" data-node-id="2013:150" data-name="Background+Border · фон" />
          <h3 id="plan-start" className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[20px] justify-center leading-[0] left-[242px] not-italic text-[#626d68] text-[18px] top-[276.32px] w-[102.168px]" data-node-id="2007:246">
            <span className="leading-[20px]">{plans[0].name}</span>
          </h3>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[40px] justify-center leading-[0] left-[242px] not-italic text-[#151917] text-[54px] top-[338.03px] tracking-[-3px] w-[224px]" data-node-id="2007:247">
            <p className="leading-[40px]">{formatPlanPrice(plans[0].price)}</p>
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[20px] justify-center leading-[0] left-[431px] not-italic text-[#626d68] text-[14px] top-[352.03px] w-[164px]" data-node-id="2007:248">
            <p className="leading-[20px]">в месяц</p>
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[17px] justify-center leading-[0] left-[242px] not-italic text-[#626d68] text-[16px] top-[379.53px] w-[324px]" data-node-id="2136:16">
            <p className="leading-[24.8px]">{formatAmount(plans[0].volume)} ответов бота / месяц</p>
          </div>
          <div className="absolute border-[#dce3df] border-solid border-t h-[45.8px] left-[243px] top-[417.03px] w-[350px]" data-node-id="2013:151" data-name="HorizontalBorder · фон" />
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[17px] justify-center leading-[0] left-[242px] not-italic text-[#626d68] text-[18px] top-[439.53px] w-[324px]" data-node-id="2007:249">
            <p className="leading-[24.8px]">{plans[0].note}</p>
          </div>
          <div className="absolute bg-[#77d65b] h-[48px] left-[242px] rounded-[33554400px] shadow-[0px_12px_36px_0px_rgba(95,198,70,0.24)] top-[472.03px] w-[350px]" data-node-id="2013:152" data-name="Link · фон" />
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[17px] justify-center leading-[0] left-[417px] not-italic text-[#151917] text-[17px] text-center top-[495.44px] w-[264px]" data-node-id="2007:253">
            <p className="leading-[23.25px]">Начать бесплатный тест</p>
          </div>
        </div>
        <div role="group" aria-labelledby="plan-sales">
          <div className="absolute bg-[#123a30] border border-[#123a30] border-solid h-[332px] left-[641px] rounded-[28px] top-[203.32px] w-[416px]" data-node-id="2013:153" data-name="Background+Border · фон" />
          <h3 id="plan-sales" className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[20px] justify-center leading-[0] left-[674px] not-italic text-[18px] text-white top-[246.03px] w-[118px]" data-node-id="2007:254">
            <span className="leading-[20px]">{plans[1].name}</span>
          </h3>
          <div className="absolute grid place-items-center bg-[#77d65b] h-[39px] left-[863px] rounded-full top-[183px] w-[194px] text-[#0a241d] font-figma font-bold text-[16px] shadow-[0px_4px_5.9px_0px_rgba(0,0,0,0.09)]" data-node-id="2013:156">
            БЕРУТ ЧАЩЕ ВСЕГО
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[40px] justify-center leading-[0] left-[674px] not-italic text-[54px] text-white top-[308.03px] tracking-[-3px] w-[237px]" data-node-id="2007:255">
            <p className="leading-[40px]">{formatPlanPrice(plans[1].price)}</p>
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[20px] justify-center leading-[0] left-[873px] not-italic text-[13px] text-[rgba(255,255,255,0.5)] top-[322.03px] w-[150px]" data-node-id="2007:256">
            <p className="leading-[20px]">в месяц</p>
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[17px] justify-center leading-[0] left-[672px] not-italic text-[16px] text-white top-[350.53px] w-[324px]" data-node-id="2136:36">
            <p className="leading-[24.8px]">{formatAmount(plans[1].volume)} ответов бота / месяц</p>
          </div>
          <div className="absolute border-[rgba(220,227,223,0.6)] border-solid border-t h-[45.8px] left-[673px] top-[405.03px] w-[350px]" data-node-id="2136:34" data-name="HorizontalBorder · фон" />
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[17px] justify-center leading-[0] left-[672px] not-italic text-[18px] text-[rgba(255,255,255,0.8)] top-[427.53px] w-[324px]" data-node-id="2136:35">
            <p className="leading-[24.8px]">{plans[1].note}</p>
          </div>
          <div className="absolute bg-[#f8f5ed] h-[48px] left-[674px] rounded-[33554400px] top-[461.03px] w-[350px]" data-node-id="2013:155" data-name="Link · фон" />
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[17px] justify-center leading-[0] left-[849px] not-italic text-[#0d2c27] text-[17px] text-center top-[484.44px] w-[290px]" data-node-id="2007:261">
            <p className="leading-[23.25px]">Начать бесплатный тест</p>
          </div>
        </div>
        <div role="group" aria-labelledby="plan-team">
          <div className="absolute bg-white h-[320px] left-[1073px] rounded-[28px] top-[226.03px] w-[416px]" data-node-id="2136:17" data-name="Background+Border · фон" />
          <h3 id="plan-team" className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[20px] justify-center leading-[0] left-[1106px] not-italic text-[#626d68] text-[18px] top-[276.32px] w-[102.168px]" data-node-id="2136:18">
            <span className="leading-[20px]">{plans[2].name}</span>
          </h3>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[40px] justify-center leading-[0] left-[1106px] not-italic text-[#151917] text-[54px] top-[338.03px] tracking-[-3px] w-[224px]" data-node-id="2136:19">
            <p className="leading-[40px]">{formatPlanPrice(plans[2].price)}</p>
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[20px] justify-center leading-[0] left-[1305px] not-italic text-[#626d68] text-[14px] top-[352.03px] w-[164px]" data-node-id="2136:20">
            <p className="leading-[20px]">в месяц</p>
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[17px] justify-center leading-[0] left-[1106px] not-italic text-[#626d68] text-[16px] top-[379.53px] w-[324px]" data-node-id="2136:23">
            <p className="leading-[24.8px]">{formatAmount(plans[2].volume)} ответов бота / месяц</p>
          </div>
          <div className="absolute border-[#dce3df] border-solid border-t h-[45.8px] left-[1107px] top-[417.03px] w-[350px]" data-node-id="2136:21" data-name="HorizontalBorder · фон" />
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[17px] justify-center leading-[0] left-[1106px] not-italic text-[#626d68] text-[18px] top-[439.53px] w-[324px]" data-node-id="2136:22">
            <p className="leading-[24.8px]">{plans[2].note}</p>
          </div>
          <div className="absolute bg-[#77d65b] h-[48px] left-[1106px] rounded-[33554400px] shadow-[0px_12px_36px_0px_rgba(95,198,70,0.24)] top-[472.03px] w-[350px]" data-node-id="2136:24" data-name="Link · фон" />
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[17px] justify-center leading-[0] left-[1281px] not-italic text-[#151917] text-[17px] text-center top-[495.44px] w-[264px]" data-node-id="2136:25">
            <p className="leading-[23.25px]">Начать бесплатный тест</p>
          </div>
        </div>
        <div className="absolute left-[400px] top-[560px] w-[900px] text-center font-figma text-[16px] leading-[20px] text-[#626d68]">
          10 000 кредитов уже на аккаунте для проверки Сэйлона на реальных диалогах
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.9)] h-[103px] left-[209px] rounded-[22px] top-[594.03px] w-[632px]" data-node-id="2013:160" data-name="Paragraph+Overlay+Border · фон" />
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[25px] justify-center leading-[0] left-[240px] not-italic text-[#151917] text-[20px] top-[633.53px] w-[450px]" data-node-id="2007:271">
          <span className="leading-[24.8px]">Более 10 000 ответов в месяц</span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[20px] justify-center leading-[0] left-[240px] not-italic text-[#626d68] text-[18px] top-[664.03px] w-[459px]" data-node-id="2007:272">
          <p className="leading-[20px]">Индивидуальные условия — согласуем заранее.</p>
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.9)] h-[103px] left-[857px] rounded-[22px] top-[594.03px] w-[632px]" data-node-id="2013:161" data-name="Paragraph+Overlay+Border · фон" />
        <h3 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[25px] justify-center leading-[0] left-[888px] not-italic text-[#151917] text-[22px] top-[633.53px] w-[520px]" data-node-id="2007:273">
          <span className="leading-[24.8px]">Настройка нашей командой — <span className="whitespace-nowrap">40 000 ₽</span></span>
        </h3>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-normal h-[20px] justify-center leading-[0] left-[888px] not-italic text-[#626d68] text-[18px] top-[664.03px] w-[635px]" data-node-id="2007:274">
          <p className="leading-[20px]">Настройте сами бесплатно или поручите настройку нашей команде</p>
        </div>
      </CanvasGroup>
      <CanvasGroup name="custom">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[268px] justify-center leading-[0] left-[275px] not-italic text-[#f7f5ee] text-[64px] top-[65.03px] tracking-[-2.88px] w-[854px]" data-node-id="2007:222">
          <span className="leading-[65.28px]">{`Не нашли нужную функцию? Добавим под ваш бизнес `}</span>
        </h2>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[78.5px] justify-center leading-[0] left-[275px] not-italic text-[22px] text-[rgba(255,255,255,0.65)] top-[196.28px] w-[590.21px]" data-node-id="2007:223">
          <p className="leading-[29.25px]">Расскажите о задаче - обсудим решение и разработаем нужный сценарий, интеграцию или отдельную функцию</p>
        </div>
        <div className="absolute bg-[#f8f5ed] h-[50px] left-[864px] rounded-[33554400px] top-[159.03px] w-[256px]" data-node-id="2013:138" data-name="Link · фон" />
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[17px] justify-center leading-[0] left-[977.5px] not-italic text-[#0d2c27] text-[18px] text-center top-[183.53px] w-[193px]" data-node-id="2007:224">
          <p className="leading-[23.25px]">Обсудить доработку</p>
        </div>
        <div className="absolute flex items-center justify-center left-[1085px] size-[10.607px] top-[178.73px]" data-node-id="2003:660">
          <div className="flex-none rotate-45">
            <div className="relative size-[7.5px]" data-name="Vector">
              <div className="absolute inset-[-10%]">
                <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector54} />
              </div>
            </div>
          </div>
        </div>
      </CanvasGroup>
      <CanvasGroup name="team">
        <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[76px] justify-center leading-[0] left-[210px] not-italic text-[#26775e] text-[96px] top-[84.03px] tracking-[-2.88px] w-[1065px]" data-node-id="2016:992">
          <span className="leading-[84px] mb-0">Кто стоит{" "}</span>
          <span className="leading-[84px]">за Сэйлоном?</span>
        </h2>
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-semibold justify-center leading-[0] right-[210px] not-italic opacity-80 text-[#151917] text-[24px] top-[162.53px] text-right" data-node-id="2016:993">
          <p className="leading-[24.8px]">Четыре разных взгляда, один Сэйлон</p>
        </div>
      </CanvasGroup>
      <CanvasGroup name="faq">
        <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[267.79px] justify-center leading-[0] left-[209.5px] not-italic text-[#151917] text-[64px] top-[176.01px] tracking-[-2.88px] w-[355.081px]" aria-hidden="true" data-node-id="2007:276">
          <p className="leading-[65.28px] mb-0">Что обычно</p>
          <p className="leading-[65.28px] mb-0">важно</p>
          <p className="leading-[65.28px] mb-0">уточнить</p>
          <p className="leading-[65.28px]">до теста</p>
        </div>
        <div className="-translate-y-1/2 absolute flex h-[64.802px] items-center justify-center left-[514.1px] top-[195.03px] w-[41.828px]" aria-hidden="true" data-node-id="2136:37">
          <div className="flex-none rotate-[12.27deg]">
            <div className="[word-break:break-word] flex flex-col font-figma font-bold h-[59.837px] justify-center leading-[0] not-italic opacity-20 relative text-[#151917] text-[64px] tracking-[-2.88px] w-[29.789px]">
              <p className="leading-[65.28px]">?</p>
            </div>
          </div>
        </div>
        <div className="-translate-y-1/2 absolute flex h-[65.298px] items-center justify-center left-[447.17px] top-[379.43px] w-[43.491px]" aria-hidden="true" data-node-id="2136:38">
          <div className="flex-none rotate-[-14.13deg]">
            <div className="[word-break:break-word] flex flex-col font-figma font-bold h-[59.837px] justify-center leading-[0] not-italic opacity-20 relative text-[#151917] text-[80px] tracking-[-2.88px] w-[29.789px]">
              <p className="leading-[65.28px]">?</p>
            </div>
          </div>
        </div>
        <div className="-translate-y-1/2 absolute flex h-[66.744px] items-center justify-center left-[127.21px] top-[365.68px] w-[51.071px]" aria-hidden="true" data-node-id="2136:39">
          <div className="flex-none rotate-[23.36deg]">
            <div className="[word-break:break-word] flex flex-col font-figma font-bold h-[59.837px] justify-center leading-[0] not-italic opacity-20 relative text-[#151917] text-[46px] tracking-[-2.88px] w-[29.789px]">
              <p className="leading-[65.28px]">?</p>
            </div>
          </div>
        </div>
      </CanvasGroup>
      <CanvasGroup name="final">
        <div className="absolute bg-[#77d65b] drop-shadow-[0px_24px_35px_rgba(95,198,70,0.24)] h-[442px] left-0 rounded-[78px] top-[0px] w-[1700px]" data-node-id="2003:874" data-name="Section">
          <h2 className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[202px] justify-center leading-[0] left-[212px] not-italic text-[#0a241d] text-[64px] top-[139px] tracking-[-2.88px] w-[1279px]" data-node-id="2007:286">
            <span className="leading-[65.28px] mb-0">Посмотрите, как Сэйлон будет{" "}</span>
            <span className="leading-[65.28px]">работать именно с вашими клиентами</span>
          </h2>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-medium h-[49px] justify-center leading-[0] left-[212px] not-italic text-[22px] text-[rgba(10,36,29,0.7)] top-[264.5px] w-[760px]" data-node-id="2007:287">
            <p className="leading-[29.25px] mb-0">14 дней, чтобы собрать настройки, подключить первый канал и проверить</p>
            <p className="leading-[29.25px]">реальные диалоги - без обязательства сразу менять весь процесс</p>
          </div>
          <div className="absolute bg-[#0a241d] h-[54px] left-[212px] rounded-[33554400px] top-[328px] w-[290px]" data-node-id="2013:10" data-name="Link · фон" />
          <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[19px] justify-center leading-[0] left-[340px] not-italic text-[18px] text-center text-white top-[354.5px] w-[270px]" data-node-id="2007:288">
            <p className="leading-[23.25px]">Попробовать бесплатно</p>
          </div>
          <div className="absolute h-[12px] left-[469px] top-[349px] w-[6px]" data-node-id="2003:883" data-name="Vector">
            <div className="absolute inset-[-6.25%_-12.5%]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector57} />
            </div>
          </div>
          <div className="absolute h-[9px] left-[529px] top-[350px] w-[12px]" data-node-id="2003:885" data-name="Vector">
            <div className="absolute inset-[-11.11%_-8.33%]">
              <img loading="lazy" decoding="async" alt="" className="block max-w-none size-full" src={imgVector58} />
            </div>
          </div>
          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-figma font-bold h-[22px] justify-center leading-[0] left-[553px] not-italic text-[#0a241d] text-[18px] top-[355px] w-[279px]" data-node-id="2007:289">
            <p className="leading-[20px]">10 000 кредитов уже на аккаунте</p>
          </div>
          <div className="absolute flex items-center justify-center left-[1323px] size-[319.604px] top-[97.97px]" data-node-id="2147:58">
            <div className="flex-none rotate-[4.92deg]">
              <div className="opacity-25 relative size-[295.361px]" data-name="ChatGPT Image 19 сент. 2026 г., 19_15_28 2">
                <Image alt="" fill sizes="296px" className="object-cover pointer-events-none" src={imgChatGptImage1920261915282} />
              </div>
            </div>
          </div>
        </div>
      </CanvasGroup>
    </>
  );
}
