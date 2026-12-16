import { ReactNode, useEffect } from "react";

import XLogo from "../assets/X_logo.png";
import InstagramLogo from "../assets/Instagram_Glyph_Gradient.png";
import ThreadsLogo from "../assets/threads-logo-black-01.png";
import FacebookLogo from "../assets/facebook.svg";
import SubstackLogo from "../assets/substack.png";
import christmasDivider from "../assets/christmas-divider.png";
import cluster from "../assets/cluster.jpeg";
import magnificon from "../assets/magnificon.avif";


const DiscordIcon = () => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
    <path fill="#7289DA" d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
  </svg>
);

type ScheduleStop = {
  date: string;
  weekday: string;
  time: string;
  title: string;
  src?: string;
  place?: string;
  description?: ReactNode;
  img?: string;
  active: boolean;
};

const SCHEDULE: ScheduleStop[] = [
  {
    active: false,
    date: "12月12日",
    weekday: "土",
    time: "20時",
    img: magnificon,
    title: "海外オタクイベントに突入！Magnificon@ポーランド ",
    place: "配信先: YouTube Live",
    src: "https://www.youtube.com/live/qkNDxRjpmCg?si=ZyhUXx4QXeKt-M2U",
    description: (
      <>
        <a
          href="https://example.com/magnificon"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0072ce] underline hover:text-[#005ea2]"
        >
          Magnificon
        </a>
        は、ポーランドのクラクフで開催されている同国最大級の日本ポップカルチャー・フェスティバル（アニメコンベンション）です。現在居住地が定まらずシェンゲン内外で忙しく移住を繰り返す同人オタクRoua/Maria代表と、エストニア在住のJPEE+メンバーが参加します。会場の通信状況が良ければ、様子を映した生配信を予定しています！
      </>
    ),
  },
  {
    active: true,
    date: "12月19日",
    weekday: "土",
    time: "20時",
    img: cluster,
    title: "バーチャルで祝う！JPEE+代表Roua/Maria誕生日イブ",
    src: "https://cluster.mu/e/533a6fb5-4490-4da3-b5ce-096d0fa1bac9",
    place: "配信先: JPEE+クリスマスワールド@Cluster",
    description:
      <>
        JPEE+オリジナルのVRワールドで、世界からJPEE+代表Roua/Mariaの誕生日を祝います！<br />
        <span className="font-bold text-black">会場となる<a
          href="https://cluster.mu/home"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0072ce] underline hover:text-[#005ea2]"
        >Cluster</a>への参加はPCやスマホからも可能ですが、専用アプリのダウンロードが必要</span>です。<span className="font-bold text-black">使用が初めての方は、イベント前に参加テストしておくことを強くおすすめ</span>します！<br />
        イベント会場は時間にならないと入場できませんが、同じ形状のワールドである<a
          href="https://cluster.mu/w/932cdbbf-bcf3-4077-9233-e39799ab5ee2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0072ce] underline hover:text-[#005ea2]"
        >JPEE+クリスマスワールド</a>はイベント時間外もオープンしていますので、お気軽に遊びに来てください。
      </>,
  },
  {
    active: true,
    date: "12月26日",
    weekday: "土",
    time: "20時",
    title: "クリスマス・アフターパーティ",
    src: "https://x.com/i/spaces/1vyQjKoyWXyvrW?s=20",
    place: "配信先: JPEE+ Xスペース",
    description: (
      <>
        パーティの後は、年末年始に備えてのんびりトーク。
        <a
          href="https://x.com/jpee_plus"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0072ce] underline hover:text-[#005ea2]"
        >
          JPEE+のX
        </a>スペースで気軽に交流しましょう！
      </>
    ),
  },
  {
    active: true,
    date: "1月2日",
    weekday: "土",
    time: "20時",
    title: "お正月・新年お祝い",
    place: "JPEE+クリスマスワールド - Cluster",
    description: "",
  },
];

export default function AdventStream() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "JPEE+アドベント配信 | JPEE+";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="text-center">
      <section >
        <div className="px-4 pt-30 text-center">
          <h2 className="text-[#000000]">
            🎄クリスマス特別企画!
          </h2>
          <h1>
            JPEE+アドベント配信
          </h1>
          <p>
            12月は通常の動画更新をお休みして、代わりに年末年始アドベント企画として、
            毎週土曜に<span className="whitespace-nowrap">JPEE+代表Roua/Maria</span>が欧州各国からノマドな配信＆オンライントークを行います！
          </p>
        </div>
      </section>

      <img src={christmasDivider} alt="divider" className="block mx-auto h-10 m-5" />

      <div className="p-4 flex flex-col gap-2">

        <section>
          <h2 className="font-bold text-2xl" >配信スケジュール</h2>
          <p className="p-2 leading-relaxed">
            正確な開始時間や配信先リンクなどは準備中ですので、今後のアップデートをご確認ください。情報はFacebookグループやDiscordサーバーのイベントなどで配信します。JPEE+の各種SNSのフォローをお忘れなく！
          </p>
          <div className="justify-center flex flex-wrap items-center gap-4 pb-6">
            <a href="https://discord.gg/mFhrJtusyK" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <DiscordIcon /></a>
            <a href="https://www.facebook.com/jpee.plus" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src={FacebookLogo} alt="Facebook" className="w-6 h-6 object-contain" />
            </a>
            <a href="https://x.com/jpee_plus" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src={XLogo} alt="X" className="w-6 h-6 object-contain" />
            </a>
            <a href="https://www.instagram.com/jpee.plus/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src={InstagramLogo} alt="Instagram" className="w-6 h-6 object-contain" />
            </a>
            <a href="https://www.threads.net/@jpee.plus" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src={ThreadsLogo} alt="Threads" className="w-6 h-6 object-contain" />
            </a>
            <a href="https://substack.com/@jpeeplus?utm_campaign=profile&utm_medium=profile-page" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img src={SubstackLogo} alt="Substack" className="w-8 h-8 object-contain" />
            </a>
          </div>

          <ol className="flex flex-col gap-4">
            {SCHEDULE.map((item, index) => (
              <li
                key={item.date}
                className="relative overflow-hidden bg-white rounded-2xl border border-[#0072ce]/15 p-5 shadow-sm"
              >

{/* 【変更】アーカイブ（item.src）の有無でオーバーレイ内の案内文言とクリック可否を分岐（カード内のボタンは元のまま） */}
{!item.active && (
                  item.src ? (
                    // 【変更】pointer-events-none を削除し、オーバーレイをクリック可能にする
                    <a
                      href={item.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 z-10 flex items-center justify-center bg-gray-600/60"
                    >
                      <div className="rounded-lg border-4 border-red-600 bg-white/90 px-6 py-2 text-center font-black text-red-600 shadow-md">
                        <span className="text-3xl tracking-widest">配信終了</span>
                        <br />
                        <span className="text-sm font-bold tracking-normal">クリックして配信アーカイブを確認</span>
                      </div>
                    </a>
                  ) : (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-600/60">
                      <div className="rounded-lg border-4 border-red-600 bg-white/90 px-6 py-2 text-center font-black text-red-600 shadow-md">
                        <span className="text-3xl tracking-widest">配信終了</span>
                        <br />
                        <span className="text-sm font-bold tracking-normal">アーカイブ準備中</span>
                      </div>
                    </div>
                  )
                )}

                <div className="justify-center flex flex-wrap items-baseline">
                  <p className="text-lg mb-2 font-black text-[#0072ce]">
                    {item.date}
                    <span className="ml-2 mr-2 mb-0 font-bold inline-block -translate-y-0.4">({item.weekday})</span>
                    -
                    <span className="ml-2 font-bold">日本時間{item.time}</span>
                  </p>
                </div>
                <h3 className="text-lg font-bold text-black">{item.title}</h3>

                {item.img && (
                  <img
                    src={item.img}
                    alt={item.title}
                    className="m-3 rounded-lg max-h-60 object-cover mx-auto"
                  />
                )}

                <div className="text-gray-600 mb-2">
                  {item.description}
                </div>

                {item.src ? (
                  <a
                    href={item.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block rounded-full bg-[#0072ce] px-5 py-2 text-xl font-semibold text-[#FFFFFF] hover:bg-[#005498] transition-colors"
                  >
                    {item.place}
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="mt-3 inline-block rounded-full bg-gray-400 px-5 py-2 text-xl font-semibold text-[#FFFFFF] cursor-not-allowed"
                  >
                    準備中！
                  </span>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div >
  );
}
