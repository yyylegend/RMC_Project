import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Star, Save } from "lucide-react";

export default function ReviewForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState({
    position: "",
    employment_status: "current",
    work_duration: "",
    overall_rating: [4],
    salary_rating: [4],
    culture_rating: [4],
    work_life_balance_rating: [4],
    growth_rating: [4],
    management_rating: [4],
    title: "",
    pros: "",
    cons: "",
    advice: "",
    would_recommend: true
  });

  const handleSliderChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const submitData = {
      ...formData,
      overall_rating: formData.overall_rating[0],
      salary_rating: formData.salary_rating[0],
      culture_rating: formData.culture_rating[0],
      work_life_balance_rating: formData.work_life_balance_rating[0],
      growth_rating: formData.growth_rating[0],
      management_rating: formData.management_rating[0]
    };

    onSubmit(submitData);
  };

  const RatingSlider = ({ label, value, onChange, field }) => (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <Label className="text-sm font-medium">{label}</Label>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="font-semibold text-lg">{value[0]}</span>
        </div>
      </div>
      <Slider
        value={value}
        onValueChange={onChange}
        max={5}
        min={1}
        step={1}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>差</span>
        <span>一般</span>
        <span>好</span>
        <span>很好</span>
        <span>优秀</span>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Info */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">基本信息</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="position">职位 *</Label>
            <Input
              id="position"
              placeholder="如：软件工程师、产品经理"
              value={formData.position}
              onChange={(e) => handleInputChange('position', e.target.value)}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="employment_status">就职状态</Label>
            <Select
              value={formData.employment_status}
              onValueChange={(value) => handleInputChange('employment_status', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">在职</SelectItem>
                <SelectItem value="former">离职</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="work_duration">工作时长</Label>
            <Select
              value={formData.work_duration}
              onValueChange={(value) => handleInputChange('work_duration', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="选择工作时长" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="less_than_1_year">少于1年</SelectItem>
                <SelectItem value="1-2_years">1-2年</SelectItem>
                <SelectItem value="2-5_years">2-5年</SelectItem>
                <SelectItem value="5+_years">5年以上</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Ratings */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-slate-900">详细评分</h3>
        <div className="grid gap-6">
          <RatingSlider
            label="总体评分 *"
            value={formData.overall_rating}
            onChange={(value) => handleSliderChange('overall_rating', value)}
            field="overall_rating"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RatingSlider
              label="薪资待遇"
              value={formData.salary_rating}
              onChange={(value) => handleSliderChange('salary_rating', value)}
              field="salary_rating"
            />
            
            <RatingSlider
              label="企业文化"
              value={formData.culture_rating}
              onChange={(value) => handleSliderChange('culture_rating', value)}
              field="culture_rating"
            />
            
            <RatingSlider
              label="工作生活平衡"
              value={formData.work_life_balance_rating}
              onChange={(value) => handleSliderChange('work_life_balance_rating', value)}
              field="work_life_balance_rating"
            />
            
            <RatingSlider
              label="成长机会"
              value={formData.growth_rating}
              onChange={(value) => handleSliderChange('growth_rating', value)}
              field="growth_rating"
            />
            
            <div className="md:col-span-2">
              <RatingSlider
                label="管理层"
                value={formData.management_rating}
                onChange={(value) => handleSliderChange('management_rating', value)}
                field="management_rating"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Written Review */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">详细评价</h3>
        
        <div className="space-y-2">
          <Label htmlFor="title">评价标题</Label>
          <Input
            id="title"
            placeholder="总结你的工作体验"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pros">优点 *</Label>
          <Textarea
            id="pros"
            placeholder="这家公司的优点是什么？"
            value={formData.pros}
            onChange={(e) => handleInputChange('pros', e.target.value)}
            rows={4}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cons">缺点</Label>
          <Textarea
            id="cons"
            placeholder="需要改进的地方？"
            value={formData.cons}
            onChange={(e) => handleInputChange('cons', e.target.value)}
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="advice">给管理层的建议</Label>
          <Textarea
            id="advice"
            placeholder="你认为管理层可以如何改进？"
            value={formData.advice}
            onChange={(e) => handleInputChange('advice', e.target.value)}
            rows={3}
          />
        </div>
      </div>

      {/* Recommendation */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">推荐</h3>
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
          <div>
            <Label className="text-base font-medium">
              你会推荐朋友来这家公司工作吗？
            </Label>
            <p className="text-sm text-slate-600 mt-1">
              基于你的整体工作体验
            </p>
          </div>
          <Switch
            checked={formData.would_recommend}
            onCheckedChange={(checked) => handleInputChange('would_recommend', checked)}
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-6 border-t border-slate-200">
        <Button
          type="submit"
          disabled={isSubmitting || !formData.position || !formData.pros}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 py-3 text-lg font-semibold shadow-lg"
        >
          {isSubmitting ? (
            "提交中..."
          ) : (
            <>
              <Save className="w-5 h-5 mr-2" />
              发布评价
            </>
          )}
        </Button>
      </div>
    </form>
  );
}