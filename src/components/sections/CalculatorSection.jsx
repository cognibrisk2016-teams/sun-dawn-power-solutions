import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Factory,
  Home,
  Info,
  Sun,
} from 'lucide-react';
import { CALCULATOR_CONFIG } from '../../data/solarData';
import { AnimatedCounter, MagneticButton, SectionHeader, SolarReveal } from '../MotionPrimitives';

const PROPERTY_TYPES = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'commercial', label: 'Business', icon: Building2 },
  { id: 'industrial', label: 'Industry', icon: Factory },
];

const HOME_BILL_PRESETS = [3000, 4000, 5000, 6000, 8000, 10000];
const BIZ_BILL_PRESETS = [25000, 50000, 80000, 120000];

function getRecommendedKw(unitsNeeded, propertyType) {
  const rawKw = unitsNeeded / CALCULATOR_CONFIG.unitsPerKwPerMonth;
  if (propertyType === 'home') {
    for (const size of CALCULATOR_CONFIG.homeStandardSizes) {
      if (rawKw <= size + 0.015) return size;
    }
    const stepped = Math.ceil((rawKw - 0.015) * 2) / 2;
    return Math.min(CALCULATOR_CONFIG.homeMaxKw, Math.max(5.5, stepped));
  }
  const bizStepped = Math.max(1, Math.ceil((rawKw - 0.015) * 2) / 2);
  return Math.min(CALCULATOR_CONFIG.businessMaxKw, bizStepped);
}

function getSystemPrice(kw, propertyType) {
  if (propertyType !== 'home') {
    return Math.round((kw * CALCULATOR_CONFIG.businessPricePerKw) / 1000) * 1000;
  }
  if (CALCULATOR_CONFIG.homePriceList[kw]) {
    return CALCULATOR_CONFIG.homePriceList[kw];
  }
  if (kw < 3) {
    return Math.round((kw * CALCULATOR_CONFIG.homeBelow3PerKw) / 1000) * 1000;
  }
  return Math.round((300000 + (kw - 5) * CALCULATOR_CONFIG.extraPerKwAbove5) / 1000) * 1000;
}

function getHomeSubsidy(kw, propertyType) {
  if (propertyType !== 'home') return 0;
  if (kw <= 2) {
    return Math.round(kw * CALCULATOR_CONFIG.subsidyRules.perKwUpTo2);
  }
  if (kw < 3) {
    return Math.round(60000 + (kw - 2) * CALCULATOR_CONFIG.subsidyRules.above2PerKw);
  }
  return CALCULATOR_CONFIG.subsidyRules.maxCap;
}

function getMonthlyEmi(principal) {
  if (principal <= 0) return 0;
  const r = CALCULATOR_CONFIG.emiAnnualInterest / 12;
  const n = CALCULATOR_CONFIG.emiTenureMonths;
  const factor = Math.pow(1 + r, n);
  return Math.round((principal * r * factor) / (factor - 1));
}

export function CalculatorSection({ onUseQuoteInForm }) {
  const [propertyType, setPropertyType] = useState('home');
  const [monthlyBill, setMonthlyBill] = useState(5000);
  const [rateMode, setRateMode] = useState('auto');
  const [customRate, setCustomRate] = useState('12.5');

  const activeRate = useMemo(() => {
    if (rateMode === 'auto') {
      return propertyType === 'home'
        ? CALCULATOR_CONFIG.autoRateHome
        : CALCULATOR_CONFIG.autoRateCommercial;
    }
    const parsed = parseFloat(customRate);
    return parsed > 0 ? parsed : CALCULATOR_CONFIG.autoRateHome;
  }, [rateMode, customRate, propertyType]);

  const results = useMemo(() => {
    const safeBill = Math.max(500, Number(monthlyBill) || 0);
    const monthlyUnitsUsed = Math.round(safeBill / activeRate);
    const recommendedKw = getRecommendedKw(monthlyUnitsUsed, propertyType);
    const systemPrice = getSystemPrice(recommendedKw, propertyType);
    const subsidy = getHomeSubsidy(recommendedKw, propertyType);
    const customerPays = Math.max(0, systemPrice - subsidy);

    const generatedMonthlyUnits = Math.round(recommendedKw * CALCULATOR_CONFIG.unitsPerKwPerMonth);
    const rawMonthlyValue = Math.round((recommendedKw * CALCULATOR_CONFIG.unitsPerKwPerMonth * activeRate) / 10) * 10;
    const monthlySaving = Math.min(safeBill, rawMonthlyValue);
    const yearlySaving = monthlySaving * 12;
    const lifetimeSaving = yearlySaving * CALCULATOR_CONFIG.plantLifeYears;

    const paybackMonths = monthlySaving > 0 ? Math.round(customerPays / monthlySaving) : 0;
    const paybackYears = Number((paybackMonths / 12).toFixed(1));

    const downPayment = Math.round(customerPays * CALCULATOR_CONFIG.emiDownPaymentRatio);
    const loanPrincipal = Math.max(0, customerPays - downPayment);
    const monthlyEmi = getMonthlyEmi(loanPrincipal);

    const roofSpaceSqFt = Math.round(recommendedKw * CALCULATOR_CONFIG.roofSqFtPerKw);
    const co2SavedKgYear = Math.round(
      recommendedKw * CALCULATOR_CONFIG.unitsPerKwPerMonth * 12 * CALCULATOR_CONFIG.co2KgPerUnit
    );
    const treesEquivalent = Math.round(co2SavedKgYear / CALCULATOR_CONFIG.kgCo2PerTreePerYear);

    return {
      monthlyUnitsUsed,
      recommendedKw,
      systemPrice,
      subsidy,
      customerPays,
      generatedMonthlyUnits,
      monthlySaving,
      yearlySaving,
      lifetimeSaving,
      paybackMonths,
      paybackYears,
      downPayment,
      monthlyEmi,
      roofSpaceSqFt,
      co2SavedKgYear,
      treesEquivalent,
    };
  }, [monthlyBill, activeRate, propertyType]);

  const presets = propertyType === 'home' ? HOME_BILL_PRESETS : BIZ_BILL_PRESETS;

  return (
    <section
      id="calculator"
      className="relative py-20 lg:py-24 bg-[#b0beb3] overflow-hidden transition-colors"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <SectionHeader
          badge="Solar Calculator"
          title="Solar Savings &"
          highlight="System Estimator"
          subtitle="Minimal, transparent estimate of your required solar kW capacity, net cost after subsidy, payback, and savings."
        />

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Minimal Inputs Card */}
          <SolarReveal
            direction="right"
            className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-[#dde5de] border border-[#96a99a] hover:border-[#2e7d5b] transition-colors flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              {/* Property Type */}
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#2c3b32] mb-2.5">
                  Property Type
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#c9d6cc] border border-[#96a99a]">
                  {PROPERTY_TYPES.map((pt) => {
                    const Icon = pt.icon;
                    const active = propertyType === pt.id;
                    return (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => {
                          setPropertyType(pt.id);
                          if (pt.id === 'home' && monthlyBill > 20000) setMonthlyBill(5000);
                          if (pt.id !== 'home' && monthlyBill < 15000) setMonthlyBill(50000);
                        }}
                        className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1c4d38] text-white shadow-sm'
                            : 'text-[#2c3b32] hover:text-[#141f18]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{pt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Monthly Electricity Bill */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <label
                    htmlFor="calc-bill"
                    className="text-[11px] font-semibold uppercase tracking-wider text-[#2c3b32]"
                  >
                    Monthly Electricity Bill
                  </label>
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#ced8d0] border border-[#96a99a]">
                    <span className="text-xs font-semibold text-[#2c3b32]">₹</span>
                    <input
                      id="calc-bill-num"
                      type="number"
                      min={500}
                      max={1000000}
                      step={500}
                      value={monthlyBill}
                      onChange={(e) => setMonthlyBill(Math.max(500, Number(e.target.value) || 0))}
                      className="w-20 bg-transparent text-right font-display font-bold text-sm text-[#141f18] focus:outline-none"
                    />
                  </div>
                </div>

                <input
                  id="calc-bill"
                  type="range"
                  min={1000}
                  max={propertyType === 'home' ? 20000 : 200000}
                  step={500}
                  value={Math.min(monthlyBill, propertyType === 'home' ? 20000 : 200000)}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full solar-slider bg-[#a3b5a7]"
                />

                {/* Quick Preset Chips */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {presets.map((val) => {
                    const isSelected = Number(monthlyBill) === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setMonthlyBill(val)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#1c4d38] text-white border-transparent'
                            : 'bg-[#ced8d0] text-[#2c3b32] border-[#96a99a] hover:border-[#2e7d5b]'
                        }`}
                      >
                        ₹{val.toLocaleString('en-IN')}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Per-Unit Rate */}
              <div className="pt-4 border-t border-[#b4c2b7]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2c3b32]">
                    Per-Unit Rate
                  </span>
                  <div className="inline-flex rounded-full p-0.5 bg-[#c9d6cc] border border-[#96a99a] text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setRateMode('auto')}
                      className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                        rateMode === 'auto'
                          ? 'bg-[#1c4d38] text-white'
                          : 'text-[#2c3b32]'
                      }`}
                    >
                      Auto ₹{propertyType === 'home' ? '12.5' : '18.5'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRateMode('custom')}
                      className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                        rateMode === 'custom'
                          ? 'bg-[#1c4d38] text-white'
                          : 'text-[#2c3b32]'
                      }`}
                    >
                      Custom
                    </button>
                  </div>
                </div>

                {rateMode === 'custom' ? (
                  <input
                    type="number"
                    min={4}
                    max={30}
                    step={0.1}
                    value={customRate}
                    onChange={(e) => setCustomRate(e.target.value)}
                    placeholder="Bill ÷ units from your MSEDCL bill"
                    className="w-full px-3.5 py-2 rounded-xl font-semibold text-sm bg-[#ced8d0] border border-[#96a99a] text-[#141f18] focus:outline-none focus:ring-2 focus:ring-[#2e7d5b]"
                  />
                ) : (
                  <p className="text-xs text-[#2c3b32]">
                    Estimated usage: <strong>~{results.monthlyUnitsUsed} units/month</strong> at ₹{activeRate}/unit
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#b4c2b7] flex items-start gap-2 text-[11px] text-[#3f5046]">
              <Info className="w-3.5 h-3.5 text-[#1c4d38] shrink-0 mt-0.5" />
              <span>
                Indicative estimates only. Final capacity, pricing, and subsidy are confirmed after a free rooftop site survey.
              </span>
            </div>
          </SolarReveal>

          {/* Right Standard Executive Summary Card */}
          <SolarReveal
            direction="left"
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#dde5de] border border-[#96a99a] hover:border-[#2e7d5b] transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Top Recommendation Row */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#b4c2b7]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#184431]">
                    Recommended Solar System
                  </span>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#141f18] mt-1">
                    <AnimatedCounter
                      value={results.recommendedKw}
                      decimals={results.recommendedKw % 1 === 0 ? 0 : 1}
                      suffix=" kW"
                    />
                  </div>
                  <p className="text-xs text-[#2c3b32] mt-1">
                    ~{results.generatedMonthlyUnits} units/mo generation • {results.roofSpaceSqFt} sq ft shadow-free roof
                  </p>
                </div>

                <div className="px-4 py-2.5 rounded-2xl bg-[#c3dcc9] border border-[#84a98f] text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#184431]">
                    Payback Period
                  </p>
                  <p className="font-display text-xl font-bold text-[#141f18]">
                    {results.paybackMonths} mos{' '}
                    <span className="text-xs font-medium text-[#2c3b32]">
                      ({results.paybackYears} yrs)
                    </span>
                  </p>
                </div>
              </div>

              {/* Clean 3-Line Financial Table */}
              <div className="py-5 space-y-3 border-b border-[#b4c2b7] text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#2c3b32]">Estimated System Price</span>
                  <span className="font-display font-semibold text-[#141f18]">
                    <AnimatedCounter value={results.systemPrice} prefix="₹" />
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#2c3b32]">
                    {propertyType === 'home' ? 'PM Surya Ghar Subsidy*' : 'Government Subsidy (Home Only)'}
                  </span>
                  <span className="font-display font-semibold text-[#184431]">
                    {propertyType === 'home' ? (
                      <AnimatedCounter value={results.subsidy} prefix="- ₹" />
                    ) : (
                      '₹0'
                    )}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-dashed border-[#96a99a] flex items-center justify-between">
                  <span className="font-semibold text-[#141f18]">
                    Net Cost (Customer Pays)
                  </span>
                  <span className="font-display text-2xl font-bold text-[#184431]">
                    <AnimatedCounter value={results.customerPays} prefix="₹" />
                  </span>
                </div>
              </div>

              {/* Minimal 4-Metric Hairline Strip */}
              <div className="py-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] text-[#3f5046]">Monthly Saving</p>
                  <p className="font-display text-base sm:text-lg font-bold text-[#141f18] mt-0.5">
                    <AnimatedCounter value={results.monthlySaving} prefix="₹" />
                  </p>
                  <p className="text-[11px] text-[#184431]">
                    ₹{results.yearlySaving.toLocaleString('en-IN')}/yr
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#3f5046]">30-Yr Saving</p>
                  <p className="font-display text-base sm:text-lg font-bold text-[#141f18] mt-0.5">
                    <AnimatedCounter value={results.lifetimeSaving} prefix="₹" />
                  </p>
                  <p className="text-[11px] text-[#3f5046]">Lifetime output</p>
                </div>

                <div>
                  <p className="text-[11px] text-[#3f5046]">Easy EMI*</p>
                  <p className="font-display text-base sm:text-lg font-bold text-[#141f18] mt-0.5">
                    <AnimatedCounter value={results.monthlyEmi} prefix="₹" suffix="/mo" />
                  </p>
                  <p className="text-[11px] text-[#3f5046]">
                    10% down (₹{results.downPayment.toLocaleString('en-IN')})
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-[#3f5046]">CO₂ Impact / Yr</p>
                  <p className="font-display text-base sm:text-lg font-bold text-[#141f18] mt-0.5">
                    <AnimatedCounter value={results.co2SavedKgYear} suffix=" kg" />
                  </p>
                  <p className="text-[11px] text-[#184431]">
                    ≈ {results.treesEquivalent} trees
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-4 border-t border-[#b4c2b7] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#2c3b32]">
                EMI modeled at 10% p.a. over 120 months
              </span>
              <MagneticButton
                onClick={() =>
                  onUseQuoteInForm({
                    sourceLabel: `Solar Calculator (${results.recommendedKw} kW ${propertyType})`,
                    propertyType:
                      propertyType === 'home'
                        ? 'Residential'
                        : propertyType === 'commercial'
                        ? 'Commercial'
                        : 'Industrial',
                    monthlyBill: String(monthlyBill),
                    capacity: `${results.recommendedKw} kW`,
                    message: `Quote request from Solar Calculator: ${results.recommendedKw} kW (${propertyType}), Monthly Bill ₹${monthlyBill}, Est. Net Cost ₹${results.customerPays.toLocaleString('en-IN')}.`,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#1c4d38] dark:bg-[#e2a84b] text-[#f4f6f4] dark:text-[#0b1015] hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Sun className="w-4 h-4" />
                <span>Get My Free Solar Quote</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </SolarReveal>
        </div>
      </div>
    </section>
  );
}
