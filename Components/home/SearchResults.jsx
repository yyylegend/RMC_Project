import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, X } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function SearchResults({ searchQuery, searchResults, isSearching, onClearSearch }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">
          "{searchQuery}" 的搜索结果
        </h2>
        <Button variant="outline" onClick={onClearSearch} className="flex items-center gap-2">
          <X className="w-4 h-4" />
          清除搜索
        </Button>
      </div>

      {isSearching ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="space-y-3">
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
      ) : searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResults.map((company) => (
            <Link key={company.id} to={createPageUrl(`Company?id=${company.id}`)}>
              <Card className="hover:shadow-xl transition-all duration-300 group cursor-pointer border-slate-200 hover:border-blue-300">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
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
                    <div>
                      <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                        {company.name}
                      </CardTitle>
                      <p className="text-sm text-slate-500">{company.industry}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {company.location && (
                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      {company.location}
                    </div>
                  )}
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {company.description || "暂无公司简介"}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <CardContent>
            <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">未找到相关公司</h3>
            <p className="text-slate-500 mb-4">试试其他关键词，或者添加新的公司评价</p>
            <Link to={createPageUrl("AddReview")}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                添加公司评价
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}