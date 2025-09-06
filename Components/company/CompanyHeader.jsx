import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Star } from "lucide-react";

export default function CompanyHeader({ company, reviews }) {
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.overall_rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <Card className="border-slate-200 shadow-xl bg-gradient-to-r from-white to-blue-50">
      <CardContent className="p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {company.logo_url ? (
            <img 
              src={company.logo_url} 
              alt={company.name}
              className="w-24 h-24 rounded-2xl object-cover shadow-lg"
            />
          ) : (
            <div className="w-24 h-24 bg-gradient-to-r from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center shadow-lg">
              <Building2 className="w-12 h-12 text-blue-600" />
            </div>
          )}

          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                  {company.name}
                </h1>
                {company.industry && (
                  <Badge variant="secondary" className="text-sm">
                    {company.industry}
                  </Badge>
                )}
              </div>

              <div className="text-center md:text-right">
                <div className="flex items-center justify-center md:justify-end gap-2 mb-2">
                  <Star className="w-8 h-8 text-yellow-400 fill-current" />
                  <span className="text-3xl font-bold text-slate-900">
                    {averageRating}
                  </span>
                </div>
                <p className="text-slate-600 font-medium">
                  基于 {reviews.length} 条评价
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}