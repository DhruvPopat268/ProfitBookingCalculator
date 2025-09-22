import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Target } from 'lucide-react';

export default function CricketBettingCalculator() {
  const [formData, setFormData] = useState({
    originalStake: '',
    originalOdds: '',
    targetProfit: ''
  });
  
  const [result, setResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    const newErrors = {};
    
    if (!formData.originalStake || parseFloat(formData.originalStake) <= 0) {
      newErrors.originalStake = 'Please enter a valid stake amount';
    }
    
    if (!formData.originalOdds || parseFloat(formData.originalOdds) <= 1) {
      newErrors.originalOdds = 'Please enter valid odds (greater than 1.00)';
    }
    
    if (!formData.targetProfit || parseFloat(formData.targetProfit) <= 0) {
      newErrors.targetProfit = 'Please enter a valid target profit';
    }
    
    return newErrors;
  };

  const calculateHedgeBet = async () => {
    const validationErrors = validateInputs();
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsCalculating(true);
    
    // Simulate calculation delay for spinner effect
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const originalStake = parseFloat(formData.originalStake);
    const originalOdds = parseFloat(formData.originalOdds);
    const targetProfit = parseFloat(formData.targetProfit);
    
    // Calculate original profit and loss
    const originalProfit = originalStake * (originalOdds - 1);
    const originalLoss = -originalStake;
    
    // Calculate hedge bet requirements
    const hedgeStake = originalProfit - targetProfit;
    const requiredHedgeProfit = targetProfit - originalLoss;
    const hedgeOdds = (requiredHedgeProfit / hedgeStake) + 1;
    
    // Verify calculations
    const profitIfOriginalWins = originalProfit - hedgeStake;
    const profitIfHedgeWins = requiredHedgeProfit + originalLoss;
    
    setResult({
      originalProfit,
      originalLoss,
      hedgeStake: Math.round(hedgeStake * 100) / 100,
      hedgeOdds: Math.round(hedgeOdds * 100) / 100,
      profitIfOriginalWins: Math.round(profitIfOriginalWins * 100) / 100,
      profitIfHedgeWins: Math.round(profitIfHedgeWins * 100) / 100,
      guaranteedProfit: targetProfit
    });
    
    setIsCalculating(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const resetCalculator = () => {
    setFormData({
      originalStake: '',
      originalOdds: '',
      targetProfit: ''
    });
    setResult(null);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Calculator className="w-12 h-12 text-indigo-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">Cricket Betting Calculator</h1>
          </div>
          <p className="text-gray-600 text-lg">Lock in guaranteed profits with smart hedge betting</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
              <DollarSign className="w-6 h-6 mr-2 text-green-600" />
              Betting Details
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original Stake Amount (₹)
                </label>
                <input
                  type="number"
                  value={formData.originalStake}
                  onChange={(e) => handleInputChange('originalStake', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                    errors.originalStake ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-indigo-500'
                  }`}
                  placeholder="e.g., 1000"
                />
                {errors.originalStake && (
                  <p className="mt-1 text-sm text-red-600">{errors.originalStake}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original Betting Odds
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.originalOdds}
                  onChange={(e) => handleInputChange('originalOdds', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                    errors.originalOdds ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-indigo-500'
                  }`}
                  placeholder="e.g., 2.00"
                />
                {errors.originalOdds && (
                  <p className="mt-1 text-sm text-red-600">{errors.originalOdds}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Guaranteed Profit (₹)
                </label>
                <input
                  type="number"
                  value={formData.targetProfit}
                  onChange={(e) => handleInputChange('targetProfit', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors ${
                    errors.targetProfit ? 'border-red-300 focus:border-red-500' : 'border-gray-300 focus:border-indigo-500'
                  }`}
                  placeholder="e.g., 500"
                />
                {errors.targetProfit && (
                  <p className="mt-1 text-sm text-red-600">{errors.targetProfit}</p>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={calculateHedgeBet}
                  disabled={isCalculating}
                  className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
                >
                  {isCalculating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="w-5 h-5 mr-2" />
                      Calculate
                    </>
                  )}
                </button>
                
                <button
                  onClick={resetCalculator}
                  className="px-6 py-3 rounded-lg font-semibold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
              <Target className="w-6 h-6 mr-2 text-indigo-600" />
              Calculation Results
            </h2>
            
            {!result ? (
              <div className="text-center text-gray-500 py-12">
                <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg">Enter your betting details and click calculate to see the hedge betting strategy</p>
              </div>
            ) : (
              <div className="space-y-6">

                {/* Hedge Bet Strategy */}
                <div className="bg-indigo-50 rounded-xl p-6 border-2 border-indigo-200">
                  <h3 className="font-semibold text-indigo-800 mb-4">Recommended Hedge Bet</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Bet Amount:</span>
                      <span className="font-bold text-lg text-indigo-800">₹{result.hedgeStake}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Required Odds:</span>
                      <span className="font-bold text-lg text-indigo-800">{result.hedgeOdds}</span>
                    </div>
                  </div>
                </div>

                {/* Final Outcomes */}
                <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                  <h3 className="font-semibold text-green-800 mb-4">Guaranteed Outcomes</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">If Original Wins</p>
                      <p className="text-xl font-bold text-green-600">+₹{result.profitIfOriginalWins}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">If Hedge Wins</p>
                      <p className="text-xl font-bold text-green-600">+₹{result.profitIfHedgeWins}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-green-300 text-center">
                    <p className="text-sm text-gray-600">Guaranteed Profit</p>
                    <p className="text-3xl font-bold text-green-700">₹{result.guaranteedProfit}</p>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}