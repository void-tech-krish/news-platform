import { Link } from 'react-router-dom';

export default function SidebarWidget({ title, items }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm mb-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
        <span className="w-2 h-6 bg-blue-600 rounded-full mr-3"></span>
        {title}
      </h3>
      <div className="space-y-6">
        {items.map((item, index) => (
          <Link key={index} to={`/news/${item.id}`} className="group flex space-x-4 items-start">
            <span className="text-3xl font-black text-gray-200 dark:text-slate-800 group-hover:text-blue-100 dark:group-hover:text-slate-700 transition-colors">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h4 className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-tight mb-1">
                {item.title}
              </h4>
              <span className="text-xs text-gray-500 font-medium">{item.category}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
