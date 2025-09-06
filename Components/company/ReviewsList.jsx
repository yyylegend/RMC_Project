import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ThumbsUp, ThumbsDown, User, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function ReviewsList({ reviews }) {
  const [visibleReviews, setVisibleReviews] = useState(5);

  const loadMoreReviews = () => {
    setVisibleReviews(prev => Math.min(prev + 5, reviews.length));
  };

  if (reviews.length === 0) {
    return (
      <Card className="border-slate-200 shadow-lg bg-white">
        <CardContent className="text-center py-12">
          <User className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-2">暂无评价</h3>
          <p className="text-slate-500">成为第一个评价这家公司的人</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">
        员工评价 ({reviews.length})
      </h2>

      <div className="space-y-4">
        {reviews.slice(0, visibleReviews).map((review) => (
          <Card key={review.id} className="border-slate-200 shadow-lg bg-white">
            <CardHeader className="pb-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {review.position && (
                        <Badge variant="secondary">
                          {review.position}
                        </Badge>
                      )}
                      {review.employment_status && (
                        <Badge variant={review.employment_status === 'current' ? 'default' : 'outline'}>
                          {review.employment_status === 'current' ? '在职' : '离职'}
                        </Badge>
                      )}
                      {review.work_duration && (
                        <span className="text-xs text-slate-500">
                          工作 {review.work_duration.replace(/_/g, ' ')}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500">
                        {format(new Date(review.created_date), "yyyy年MM月dd日")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-xl font-bold text-slate-900">
                    {review.overall_rating}
                  </span>
                </div>
              </div>

              {review.title && (
                <CardTitle className="text-lg text-slate-900 mt-3">
                  {review.title}
                </CardTitle>
              )}
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Detailed Ratings */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {[
                  { key: 'salary_rating', name: '薪资' },
                  { key: 'culture_rating', name: '文化' },
                  { key: 'work_life_balance_rating', name: '平衡' },
                  { key: 'growth_rating', name: '成长' },
                  { key: 'management_rating', name: '管理' }
                ].map(category => (
                  review[category.key] && (
                    <div key={category.key} className="text-center bg-slate-50 rounded-lg p-2">
                      <p className="text-xs text-slate-600 mb-1">{category.name}</p>
                      <div className="flex items-center justify-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">
                          {review[category.key]}
                        </span>
                      </div>
                    </div>
                  )
                ))}
              </div>

              {/* Pros and Cons */}
              <div className="space-y-3">
                {review.pros && (
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <ThumbsUp className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-green-700 mb-1">优点</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {review.pros}
                      </p>
                    </div>
                  </div>
                )}

                {review.cons && (
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <ThumbsDown className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-red-700 mb-1">缺点</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {review.cons}
                      </p>
                    </div>
                  </div>
                )}

                {review.advice && (
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-blue-700 mb-1">
                      给管理层的建议
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {review.advice}
                    </p>
                  </div>
                )}
              </div>

              {/* Recommendation */}
              {review.would_recommend !== undefined && (
                <div className="pt-3 border-t border-slate-200">
                  <p className="text-sm">
                    <span className="text-slate-600">推荐给朋友：</span>
                    <span className={`font-semibold ml-2 ${
                      review.would_recommend ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {review.would_recommend ? '是' : '否'}
                    </span>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {visibleReviews < reviews.length && (
        <div className="text-center">
          <Button
            onClick={loadMoreReviews}
            variant="outline"
            className="px-8 py-2"
          >
            加载更多评价 ({reviews.length - visibleReviews} 条剩余)
          </Button>
        </div>
      )}
    </div>
  );
}