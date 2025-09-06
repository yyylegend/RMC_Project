import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Star, Users, TrendingUp } from "lucide-react";

export default function StatsCards({ companies, reviews }) {
  const avgRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.overall_rating, 0) / reviews.length).toFixed(1)
    : "0";

  const stats = [
    {
      icon: Building2,
      label: "合作公司",
      value: companies.length.toString(),
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Star,
      label: "平均评分",
      value: avgRating,
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Users,
      label: "用户评价",
      value: reviews.length.toString(),
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: TrendingUp,
      label: "活跃度",
      value: "98%",
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="relative overflow-hidden border-slate-200 shadow-lg bg-white">
          <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-l ${stat.color} opacity-10 rounded-full transform translate-x-8 -translate-y-8`} />
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} bg-opacity-90 shadow-lg`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}