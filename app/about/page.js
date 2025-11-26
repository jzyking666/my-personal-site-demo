export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏（和首页一样，直接复制） */}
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

      {/* 关于我内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">关于我</h2>
        <div className="bg-white rounded-xl shadow-md p-8 max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">个人信息</h3>
          <ul className="space-y-3 text-gray-600 mb-8">
            <li className="flex items-start">
              <span className="font-medium text-gray-900 mr-2">姓名：</span>
              <span>金政阳</span>
            </li>
            <li className="flex items-start">
              <span className="font-medium text-gray-900 mr-2">年龄：</span>
              <span>18</span>
            </li>
            <li className="flex items-start">
              <span className="font-medium text-gray-900 mr-2">学历：</span>
              <span>THU本科在读</span>
            </li>
            <li className="flex items-start">
              <span className="font-medium text-gray-900 mr-2">所在地：</span>
              <span>北京</span>
            </li>
          </ul>

          <h3 className="text-2xl font-semibold text-gray-800 mb-4">技能</h3>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">HTML/CSS</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">JavaScript</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">React</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">Next.js</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">Figma</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">C/C++</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">Python/PyTorch/Tensorflow</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">AI/TCS/QCS</span>
          </div>

          <h3 className="text-2xl font-semibold text-gray-800 mb-4">兴趣爱好</h3>
          <p className="text-gray-600">
            喜欢研究新技术、看科技类博客、爬山、摄影、玩游戏、做美食
          </p>
        </div>
      </main>
    </div>
  );
}