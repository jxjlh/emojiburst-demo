import EmojiBurst from "@/components/EmojiBurst";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-slate-800">
          🎉 Emoji Burst 演示
        </h1>
        <p className="text-center text-slate-600 mb-12">
          点击按钮自动触发 Emoji 爆炸动画
        </p>

        {/* 主要演示卡片 - 点击自动触发，带延时 */}
        <div className="flex justify-center mb-16">
          <EmojiBurst
            label="点击爆发 Emoji!"
            emojis="🎉,✨,😄,🔥,💥,⭐,💖,🤩,👍,🥳,🎊,😎,🚀,💫,🌟"
            burstCount={20}
            power={12}
            spread={55}
            gravity={4}
            emojiSize={24}
            autoBurst={true}
            autoBurstInterval={3}
            objectColor="#3b82f6"
            textColor="#ffffff"
            style={{ width: 280, height: 80 }}
          />
        </div>

        {/* 预设卡片展示 */}
        <h2 className="text-xl font-semibold text-center mb-6 text-slate-700">
          预设卡片
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="flex flex-col items-center gap-3">
            <EmojiBurst
              label="客户积分"
              emojis="📊,✨,💖,⭐,🎉"
              burstCount={12}
              power={10}
              objectColor="#3b82f6"
              textColor="#fff"
              autoBurst={true}
              autoBurstInterval={3}
              style={{ width: 120, height: 120 }}
            />
          </div>

          <div className="flex flex-col items-center gap-3">
            <EmojiBurst
              label="邮件生成"
              emojis="📧,✨,🚀,💫"
              burstCount={10}
              power={11}
              objectColor="#10b981"
              textColor="#fff"
              autoBurst={true}
              autoBurstInterval={3}
              style={{ width: 120, height: 120 }}
            />
          </div>

          <div className="flex flex-col items-center gap-3">
            <EmojiBurst
              label="发票登记"
              emojis="🧾,✨,💥,🎊"
              burstCount={10}
              power={11}
              objectColor="#f97316"
              textColor="#fff"
              autoBurst={true}
              autoBurstInterval={3}
              style={{ width: 120, height: 120 }}
            />
          </div>

          <div className="flex flex-col items-center gap-3">
            <EmojiBurst
              label="报价助手"
              emojis="💰,✨,💎,⭐"
              burstCount={10}
              power={11}
              objectColor="#8b5cf6"
              textColor="#fff"
              autoBurst={true}
              autoBurstInterval={3}
              style={{ width: 120, height: 120 }}
            />
          </div>
        </div>

        {/* 自动演示模式 */}
        <h2 className="text-xl font-semibold text-center mb-6 text-slate-700">
          自动演示模式
        </h2>
        <div className="flex justify-center">
          <EmojiBurst
            label="自动爆发中..."
            emojis="🎉,✨,😄,🔥,💥,⭐,💖,🤩,👍,🥳,🎊,😎"
            burstCount={16}
            power={12}
            autoBurst={true}
            autoBurstInterval={1.5}
            objectColor="#ec4899"
            textColor="#ffffff"
            style={{ width: 240, height: 70 }}
          />
        </div>
      </div>
    </div>
  );
}
