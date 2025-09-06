import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Building2, Plus, Check } from "lucide-react";

export default function CompanySelector({ companies, selectedCompany, onSelectCompany }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCompanyData, setNewCompanyData] = useState({
    name: "",
    industry: "",
    location: ""
  });

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (company.industry && company.industry.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleCreateCompany = () => {
    if (newCompanyData.name.trim()) {
      const newCompany = {
        id: `temp-${Date.now()}`,
        ...newCompanyData,
        isNew: true
      };
      onSelectCompany(newCompany);
      setShowCreateForm(false);
      setNewCompanyData({ name: "", industry: "", location: "" });
    }
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
        <Input
          placeholder="搜索公司名称..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 border-slate-300 focus:border-blue-500"
        />
      </div>

      {/* Selected Company */}
      {selectedCompany && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {selectedCompany.name}
                    {selectedCompany.isNew && (
                      <Badge variant="secondary" className="ml-2">
                        新公司
                      </Badge>
                    )}
                  </h3>
                  {selectedCompany.industry && (
                    <p className="text-sm text-slate-600">
                      {selectedCompany.industry}
                    </p>
                  )}
                </div>
              </div>
              <Check className="w-6 h-6 text-green-600" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Company List */}
      {!selectedCompany && (
        <div className="space-y-3">
          {filteredCompanies.length > 0 ? (
            <div className="grid gap-3 max-h-64 overflow-y-auto">
              {filteredCompanies.map((company) => (
                <Card
                  key={company.id}
                  className="cursor-pointer hover:shadow-md transition-all duration-200 border-slate-200 hover:border-blue-300"
                  onClick={() => onSelectCompany(company)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-slate-900">
                          {company.name}
                        </h3>
                        {company.industry && (
                          <p className="text-sm text-slate-500">
                            {company.industry}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : searchQuery && (
            <div className="text-center py-8">
              <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 mb-4">
                未找到 "{searchQuery}" 相关的公司
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setShowCreateForm(true);
                  setNewCompanyData(prev => ({ ...prev, name: searchQuery }));
                }}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                添加新公司
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Create New Company Form */}
      {showCreateForm && (
        <Card className="border-slate-300">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">添加新公司</h3>
            <div className="space-y-4">
              <Input
                placeholder="公司名称 *"
                value={newCompanyData.name}
                onChange={(e) => setNewCompanyData(prev => ({ ...prev, name: e.target.value }))}
              />
              <Input
                placeholder="所属行业"
                value={newCompanyData.industry}
                onChange={(e) => setNewCompanyData(prev => ({ ...prev, industry: e.target.value }))}
              />
              <Input
                placeholder="公司位置"
                value={newCompanyData.location}
                onChange={(e) => setNewCompanyData(prev => ({ ...prev, location: e.target.value }))}
              />
              <div className="flex gap-3">
                <Button
                  onClick={handleCreateCompany}
                  disabled={!newCompanyData.name.trim()}
                  className="flex-1"
                >
                  确认添加
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCreateForm(false)}
                >
                  取消
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add New Company Button */}
      {!showCreateForm && !selectedCompany && (
        <Button
          variant="outline"
          onClick={() => setShowCreateForm(true)}
          className="w-full flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          添加新公司
        </Button>
      )}
    </div>
  );
}