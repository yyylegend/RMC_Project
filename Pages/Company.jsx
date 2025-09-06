import React, { useState, useEffect } from "react";
import { Company, Review } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Star, MapPin, Users, Globe, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

import CompanyHeader from "../Components/company/CompanyHeader";
import RatingsSummary from "../Components/company/RatingsSummary";
import ReviewsList from "../Components/company/ReviewsList";

export default function CompanyPage() {
  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCompanyData();
  }, []);

  const loadCompanyData = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const companyId = urlParams.get('id');

    if (!companyId) {
      setIsLoading(false);
      return;
    }

    try {
      const [companyData, reviewsData] = await Promise.all([
        Company.list().then(companies => companies.find(c => c.id === companyId)),
        Review.filter({ company_id: companyId }, "-created_date")
      ]);

      setCompany(companyData);
      setReviews(reviewsData);
    } catch (error) {
      console.error("Error loading company data:", error);
    }

    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-48 bg-slate-200 rounded-xl"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-32 bg-slate-200 rounded-xl"></div>
                <div className="h-64 bg-slate-200 rounded-xl"></div>
              </div>
              <div className="h-96 bg-slate-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
        <div className="max-w-6xl mx-auto">
          <Card className="text-center py-16 border-slate-200 bg-white">
            <CardContent>
              <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-700 mb-2">公司未找到</h3>
              <p className="text-slate-500 mb-6">请检查链接是否正确</p>
              <Link to={createPageUrl("Companies")}>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  浏览所有公司
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <CompanyHeader company={company} reviews={reviews} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <RatingsSummary reviews={reviews} />
            <ReviewsList reviews={reviews} />
          </div>
          
          <div className="space-y-6">
            {/* Add Review Button */}
            <Link to={createPageUrl(`AddReview?company=${company.id}`)}>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 py-3 text-lg font-semibold shadow-lg">
                <Plus className="w-5 h-5 mr-2" />
                添加评价
              </Button>
            </Link>

            {/* Company Info */}
            <Card className="border-slate-200 shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-lg">公司信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {company.industry && (
                  <div>
                    <p className="text-sm font-medium text-slate-600">行业</p>
                    <Badge variant="secondary" className="mt-1">
                      {company.industry}
                    </Badge>
                  </div>
                )}
                
                {company.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-500" />
                    <span className="text-slate-700">{company.location}</span>
                  </div>
                )}
                
                {company.employee_count && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span className="text-slate-700">{company.employee_count} 员工</span>
                  </div>
                )}
                
                {company.website && (
                  <div>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                      <span>公司官网</span>
                    </a>
                  </div>
                )}
                
                {company.description && (
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-2">公司简介</p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {company.description}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}