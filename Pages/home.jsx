import React, { useState, useEffect } from "react";
import { Company, Review } from "@/entities/all";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Building2, Star, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

import SearchResults from "../Components/home/SearchResults";
import FeaturedCompanies from "../Components/home/FeaturedCompanies";
import StatsCards from "../Components/home/StatsCards";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [companiesData, reviewsData] = await Promise.all([
      Company.list("-created_date", 20),
      Review.list("-created_date", 10)
    ]);
    setCompanies(companiesData);
    setReviews(reviewsData);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setShowResults(true);

    try {
      const results = await Company.filter({ 
        name: { $regex: searchQuery, $options: "i" } 
      });
      setSearchResults(results);
    } catch (error) {
      setSearchResults([]);
    }
    setIsSearching(false);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5" />
        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              发现最佳
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> 工作体验</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              通过真实员工评价，找到最适合你的公司。分享你的职场经历，帮助他人做出更好的职业选择。
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-2xl mx-auto mb-16">
            <form onSubmit={handleSearch} className="relative">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="搜索公司名称..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-4 py-4 text-lg border-2 border-slate-200 focus:border-blue-500 rounded-2xl shadow-lg bg-white"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSearching}
                  className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-2xl shadow-lg"
                >
                  {isSearching ? "搜索中..." : "搜索"}
                </Button>
              </div>
            </form>
          </div>

          {/* Stats Cards */}
          <StatsCards companies={companies} reviews={reviews} />
        </div>
      </div>

      {/* Search Results or Featured Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {showResults ? (
          <SearchResults 
            searchQuery={searchQuery}
            searchResults={searchResults}
            isSearching={isSearching}
            onClearSearch={clearSearch}
          />
        ) : (
          <FeaturedCompanies companies={companies} reviews={reviews} />
        )}
      </div>
    </div>
  );
}