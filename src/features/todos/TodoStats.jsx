import { useTodos } from '../../contexts/TodoContext';

export default function TodoStats() {
  const { todos } = useTodos();
  
  const completed = todos.filter(todo => todo.completed).length;
  const pending = todos.filter(todo => !todo.completed).length;
  const total = todos.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Calculate gradient color based on completion percentage
  const getProgressColor = (percent) => {
    if (percent < 30) return 'from-red-500 to-yellow-500';
    if (percent < 70) return 'from-yellow-500 to-blue-500';
    return 'from-blue-500 to-green-500';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700/50 overflow-hidden transition-all duration-300 hover:shadow-md">
      <div className="p-5 pb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Your Progress</h2>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-200">
            {percentage}% Complete
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600 dark:text-gray-300">{completed} of {total} tasks</span>
            <span className="font-medium text-gray-900 dark:text-white">{percentage}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-700/80 rounded-full h-2.5 overflow-hidden">
            <div 
              className={`h-full rounded-full bg-gradient-to-r ${getProgressColor(percentage)} transition-all duration-1000 ease-out`} 
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg border border-gray-100 dark:border-gray-700/30 hover:border-primary-100 dark:hover:border-primary-500/30 transition-colors">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Total</p>
            <p className="text-xl font-semibold text-gray-900 dark:text-white">{total}</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-100 dark:border-green-500/20 hover:border-green-200 dark:hover:border-green-400/30 transition-colors">
            <p className="text-xs font-medium text-green-600 dark:text-green-400 mb-1">Completed</p>
            <p className="text-xl font-semibold text-green-600 dark:text-green-400">{completed}</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-100 dark:border-amber-500/20 hover:border-amber-200 dark:hover:border-amber-400/30 transition-colors">
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400 mb-1">Pending</p>
            <p className="text-xl font-semibold text-amber-600 dark:text-amber-400">{pending}</p>
          </div>
        </div>

        {/* Motivational Message */}
        {total > 0 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {percentage === 100 
                ? '🎉 Amazing! All tasks completed!' 
                : percentage > 70 
                  ? 'You\'re doing great! Keep it up! 👏' 
                  : percentage > 30 
                    ? 'Making good progress! 💪' 
                    : 'Every step counts! Keep going! 🚀'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
