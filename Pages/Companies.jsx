import React, { useState, useEffect, useCallback } from "react";
import { Company, Review } from "@/entities/all";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, Search, Star, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [isLoading, setIsLoading] = useState(true);

  const getCompanyRating = useCallback((companyId) => {
    const companyReviews = reviews.filter(r => r.company_id === companyId);
    if (companyReviews.length === 0) return 0;
    return companyReviews.reduce((sum, r) => sum + r.overall_rating, 0) / companyReviews.length;
  }, [reviews]);

  const getReviewCount = useCallback((companyId) => {
    return reviews.filter(r => r.company_id === companyId).length;
  }, [reviews]);

  const filterAndSortCompanies = useCallback(() => {
    let filtered = companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           (company.industry && company.industry.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesIndustry = industryFilter === "all" || company.industry === industryFilter;
      return matchesSearch && matchesIndustry;
    });

    // Sort companies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return getCompanyRating(b.id) - getCompanyRating(a.id);
        case "reviews":
          return getReviewCount(b.id) - getReviewCount(a.id);
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredCompanies(filtered);
  }, [companies, reviews, searchQuery, industryFilter, sortBy, getCompanyRating, getReviewCount]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterAndSortCompanies();
  }, [filterAndSortCompanies]);

  const loadData = async () => {
    setIsLoading(true);
    const [companiesData, reviewsData] = await Promise.all([
      Company.list("-created_date"),
      Review.list("-created_date")
    ]);
    setCompanies(companiesData);
    setReviews(reviewsData);
    setIsLoading(false);
  };

  const getUniqueIndustries = () => {
    const industries = companies.map(c => c.industry).filter(Boolean);
    return [...new Set(industries)];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            所有公司
          </h1>
          <p className="text-lg text-slate-600">
            浏览所有公司的评价信息，找到最适合你的工作机会
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8 border-slate-200 shadow-lg bg-white">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="搜索公司或行业..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-slate-300 focus:border-blue-500"
                />
              </div>
              
              <Select value={industryFilter} onValueChange={setIndustryFilter}>
                <SelectTrigger className="border-slate-300">
                  <SelectValue placeholder="选择行业" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">所有行业</SelectItem>
                  {getUniqueIndustries().map(industry => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="border-slate-300">
                  <SelectValue placeholder="排序方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">按名称排序</SelectItem>
                  <SelectItem value="rating">按评分排序</SelectItem>
                  <SelectItem value="reviews">按评价数排序</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Building2 className="w-4 h-4" />
                <span>共 {filteredCompanies.length} 家公司</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Companies Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <Card key={i} className="animate-pulse border-slate-200">
                <CardHeader className="space-y-3">
                  <div className="h-12 w-12 bg-slate-200 rounded-lg"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-3 bg-slate-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCompanies.map((company) => (
              <Link key={company.id} to={createPageUrl(`Company?id=${company.id}`)}>
                <Card className="hover:shadow-xl transition-all duration-300 group cursor-pointer border-slate-200 hover:border-blue-300 bg-white">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3 mb-3">
                      {company.logo_url ? (
                        <img 
                          src={company.logo_url} 
                          alt={company.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg group-hover:text-blue-600 transition-colors truncate">
                          {company.name}
                        </CardTitle>
                        {company.industry && (
                          <Badge variant="secondary" className="mt-1">
                            {company.industry}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-semibold text-slate-700">
                          {getCompanyRating(company.id).toFixed(1)}
                        </span>
                      </div>
                      <span className="text-sm text-slate-500">
                        {getReviewCount(company.id)} 条评价
                      </span>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    {company.location && (
                      <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                        <MapPin className="w-4 h-4" />
                        {company.location}
                      </div>
                    )}
                    
                    {company.employee_count && (
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users className="w-4 h-4" />
                        {company.employee_count} 员工
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12 border-slate-200 bg-white">
            <CardContent>
              <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-700 mb-2">未找到匹配的公司</h3>
              <p className="text-slate-500">尝试调整搜索条件或筛选器</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}