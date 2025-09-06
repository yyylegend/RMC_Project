import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function FeaturedCompanies({ companies, reviews }) {
  const getCompanyRating = (companyId) => {
    const companyReviews = reviews.filter(r => r.company_id === companyId);
    if (companyReviews.length === 0) return 0;
    const average = companyReviews.reduce((sum, r) => sum + r.overall_rating, 0) / companyReviews.length;
    return average.toFixed(1);
  };

  const getReviewCount = (companyId) => {
    return reviews.filter(r => r.company_id === companyId).length;
  };

  return (
    <div className="space-y-8">
      {/* Recent Reviews Section */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-slate-900">最新评价</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((review) => {
            const company = companies.find(c => c.id === review.company_id);
            if (!company) return null;

            return (
              <Link key={review.id} to={createPageUrl(`Company?id=${company.id}`)}>
                <Card className="hover:shadow-xl transition-all duration-300 group cursor-pointer border-slate-200 hover:border-blue-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {company.logo_url ? (
                          <img 
                            src={company.logo_url} 
                            alt={company.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-blue-600" />
                          </div>
                        )}
                        <div>
                          <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                            {company.name}
                          </CardTitle>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-semibold text-slate-700">{review.overall_rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary" className="mb-3">
                      {review.position || "员工"}
                    </Badge>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {review.title || review.pros || "来自员工的真实评价"}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* All Companies Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Building2 className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900">所有公司</h2>
          </div>
          <Link to={createPageUrl("Companies")}>
            <span className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer">
              查看全部 →
            </span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companies.slice(0, 8).map((company) => (
            <Link key={company.id} to={createPageUrl(`Company?id=${company.id}`)}>
              <Card className="hover:shadow-lg transition-all duration-300 group cursor-pointer text-center border-slate-200 hover:border-blue-300">
                <CardHeader className="pb-3">
                  {company.logo_url ? (
                    <img 
                      src={company.logo_url} 
                      alt={company.name}
                      className="w-16 h-16 rounded-lg object-cover mx-auto mb-3"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Building2 className="w-8 h-8 text-blue-600" />
                    </div>
                  )}
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                    {company.name}
                  </CardTitle>
                  <p className="text-sm text-slate-500">{company.industry}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-semibold text-slate-700">
                        {getCompanyRating(company.id) || "暂无"}
                      </span>
                    </div>
                    <span className="text-slate-400">•</span>
                    <span className="text-sm text-slate-500">
                      {getReviewCount(company.id)} 条评价
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}