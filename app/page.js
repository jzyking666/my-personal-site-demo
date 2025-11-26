export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-blue-600">我的个人网站</span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">首页</a>
              <a href="/about" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">关于我</a>
              <a href="/projects" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">项目展示</a>
              <a href="/contact" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium">联系方式</a>
            </div>
          </div>
        </div>
      </nav>

      {/* 首页内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* 头像 */}
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg">
            <img src="/avatar.jpg" alt="我的头像" className="w-full h-full object-cover" />
          </div>
          {/* 自我介绍 */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">你好，我是 金政阳</h1>
            <p className="text-xl text-gray-600 mb-6">
              前端开发 / 设计爱好者 / 大学生
            </p>
            <p className="text-gray-500 max-w-lg mb-8">
              喜欢折腾技术，正在学习 React 和 Next.js，这个网站是我的第一个 demo～ 平时喜欢coding,AI等
            </p>
            <a 
              href="/projects" 
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              查看我的项目
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}