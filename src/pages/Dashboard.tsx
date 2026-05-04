import { BarChart3, TrendingUp, Users, Activity, Calendar, Award } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const CHART_DATA = [
  { month: "Jan", rides: 12 },
  { month: "Feb", rides: 19 },
  { month: "Mar", rides: 15 },
  { month: "Apr", rides: 28 },
  { month: "May", rides: 35 },
  { month: "Jun", rides: 42 },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome back! Here's your riding summary
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Activity className="w-8 h-8" />}
            label="Total Rides"
            value="156"
            change="+12%"
          />
          <StatCard
            icon={<TrendingUp className="w-8 h-8" />}
            label="This Month"
            value="42"
            change="+8%"
          />
          <StatCard
            icon={<Users className="w-8 h-8" />}
            label="Community"
            value="1.2K"
            change="+5%"
          />
          <StatCard
            icon={<Award className="w-8 h-8" />}
            label="Achievements"
            value="23"
            change="+3"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Riding Activity
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1f2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rides"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ fill: "#2563eb", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Upcoming Rides */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Upcoming Rides
            </h2>
            <div className="space-y-4">
              {[
                { title: "Mountain Trail", date: "Today", time: "4:00 PM" },
                { title: "Urban Commute", date: "Tomorrow", time: "7:30 AM" },
                { title: "Weekend Adventure", date: "Saturday", time: "9:00 AM" },
              ].map((ride, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {ride.title}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mt-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {ride.date}
                    </span>
                    <span>{ride.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {[
              {
                activity: "Completed Mountain Trail",
                distance: "12.5 km",
                time: "2 hours ago",
              },
              {
                activity: "Reached 100 total miles",
                distance: "Milestone",
                time: "1 day ago",
              },
              {
                activity: "Joined Urban Riders Group",
                distance: "Community",
                time: "3 days ago",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 last:border-0"
              >
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {item.activity}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.time}
                  </p>
                </div>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {item.distance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  change,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
          {label}
        </p>
        <div className="text-blue-600 dark:text-blue-400">{icon}</div>
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {value}
      </p>
      <p className="text-sm text-green-600 dark:text-green-400 font-medium">
        {change}
      </p>
    </div>
  );
}