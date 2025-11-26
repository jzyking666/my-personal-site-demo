export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏（复制首页的导航栏代码） */}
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

      {/* 联系方式内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">联系我</h2>
        <div className="bg-white rounded-xl shadow-md p-8 max-w-2xl mx-auto">
          <p className="text-gray-600 mb-8 text-center">
            如果你想和我交流技术、合作项目，或者有任何问题，欢迎通过以下方式联系我～
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xl">📧</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">邮箱</h3>
                <a href="mailto:[你的邮箱地址]" className="text-gray-600 hover:text-blue-600 transition-colors">
                  1348488756@qq.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xl">💬</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">微信</h3>
                <p className="text-gray-600">king1348488756</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xl">🐙</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">GitHub</h3>
                <a href="[你的GitHub地址]" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600 transition-colors">
                  github.com/jzyking666
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}