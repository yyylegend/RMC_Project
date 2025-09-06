import React, { useState, useEffect } from "react";
import { Company, Review } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

import CompanySelector from "../Components/addreview/CompanySelector";
import ReviewForm from "../Components/addreview/ReviewForm";

export default function AddReview() {
  const navigate = useNavigate();
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadCompanies();
    checkPreselectedCompany();
  }, []);

  const loadCompanies = async () => {
    const companiesData = await Company.list("-created_date");
    setCompanies(companiesData);
  };

  const checkPreselectedCompany = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const companyId = urlParams.get('company');
    
    if (companyId) {
      const companiesData = await Company.list();
      const company = companiesData.find(c => c.id === companyId);
      if (company) {
        setSelectedCompany(company);
      }
    }
  };

  const handleSubmitReview = async (reviewData) => {
    if (!selectedCompany) return;

    setIsSubmitting(true);
    try {
      await Review.create({
        ...reviewData,
        company_id: selectedCompany.id
      });
      
      navigate(createPageUrl(`Company?id=${selectedCompany.id}`));
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("提交失败，请重试");
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(-1)}
            className="shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
              添加公司评价
            </h1>
            <p className="text-lg text-slate-600 mt-2">
              分享你的工作体验，帮助他人做出更好的职业选择
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Company Selection */}
          <Card className="border-slate-200 shadow-xl bg-white">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                选择公司
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CompanySelector
                companies={companies}
                selectedCompany={selectedCompany}
                onSelectCompany={setSelectedCompany}
              />
            </CardContent>
          </Card>

          {/* Review Form */}
          {selectedCompany && (
            <Card className="border-slate-200 shadow-xl bg-white">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-bold">2</span>
                  </div>
                  评价 {selectedCompany.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ReviewForm
                  onSubmit={handleSubmitReview}
                  isSubmitting={isSubmitting}
                />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}