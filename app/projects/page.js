export default function Projects() {
  // 项目数据（可以添加更多项目）
  const projects = [
    {
      id: 1,
      title: "艾玛",
      description: "doge",
      image: "/project1.jpg", // 对应 public 文件夹里的图片
    },
    {
      id: 2,
      title: "艾玛",
      description: "doge",
      image: "/project2.jpg",
    },
    {
      id: 3,
      title: "夏天心",
      description: "doge",
      image: "/project3.jpg",
    },
  ];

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

      {/* 项目展示内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">我的项目</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* 项目图片 */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* 项目信息 */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <a 
                  href="#" 
                  className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
                >
                  查看详情 →
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}