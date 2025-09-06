import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Star } from "lucide-react";

export default function RatingsSummary({ reviews }) {
  const getRatingBreakdown = () => {
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      const rating = Math.round(review.overall_rating);
      if (breakdown[rating] !== undefined) {
        breakdown[rating]++;
      }
    });
    return breakdown;
  };

  const getAverageRatings = () => {
    if (reviews.length === 0) return [];
    
    const categories = [
      { key: 'salary_rating', name: '薪资待遇' },
      { key: 'culture_rating', name: '企业文化' },
      { key: 'work_life_balance_rating', name: '工作生活平衡' },
      { key: 'growth_rating', name: '成长机会' },
      { key: 'management_rating', name: '管理层' }
    ];

    return categories.map(category => {
      const validReviews = reviews.filter(r => r[category.key]);
      const average = validReviews.length > 0 
        ? validReviews.reduce((sum, r) => sum + r[category.key], 0) / validReviews.length
        : 0;
      
      return {
        name: category.name,
        rating: average.toFixed(1),
        count: validReviews.length
      };
    });
  };

  const ratingBreakdown = getRatingBreakdown();
  const averageRatings = getAverageRatings();
  const totalReviews = reviews.length;

  return (
    <Card className="border-slate-200 shadow-lg bg-white">
      <CardHeader>
        <CardTitle className="text-xl">评分详情</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Rating Breakdown */}
        <div>
          <h3 className="font-semibold mb-4">评分分布</h3>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map(rating => (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-12">
                  <span className="text-sm font-medium">{rating}</span>
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                </div>
                <Progress 
                  value={totalReviews > 0 ? (ratingBreakdown[rating] / totalReviews) * 100 : 0}
                  className="flex-1 h-2"
                />
                <span className="text-sm text-slate-600 w-8 text-right">
                  {ratingBreakdown[rating]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Ratings */}
        <div>
          <h3 className="font-semibold mb-4">各项评分</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {averageRatings.map((category, index) => (
              <div key={index} className="bg-slate-50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-medium text-slate-700">
                    {category.name}
                  </p>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-semibold text-slate-900">
                      {category.rating}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  基于 {category.count} 条评价
                </p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}