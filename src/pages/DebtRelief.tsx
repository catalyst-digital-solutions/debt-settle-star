import { Button } from "@/components/ui/button";
import { 
  CheckCircle, AlertCircle, ArrowRight, Shield, Clock, TrendingDown, Users, Phone, Calculator,
  Frown, Smile, Banknote, Heart, PhoneCall, Scale, XCircle, Sunrise, Building2,
  Handshake, Briefcase, GraduationCap, BarChart, Lock, Star, DollarSign
} from "lucide-react";

const DebtRelief = () => {
  const handleCTAClick = () => {
    window.open('https://mesagroupcapital.com/debt-analysis', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen">
      {/* SECTION 1: HERO */}
      <section className="bg-gradient-to-b from-[#f9c65d] via-[#f8d899] to-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* LEFT COLUMN - Content */}
            <div>
              <p className="text-sm uppercase tracking-wide text-[#3E3E3E] mb-4 font-semibold">
                Debt Relief & Settlement
              </p>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3E3E3E] mb-6 leading-tight">
                Reduce Your Debt by Up to 50%. Get Your Life Back.
              </h1>
              
              <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
                If you're drowning in debt and can't afford minimum payments, our professional negotiators can settle your debts for a fraction of what you owe—with no upfront fees.
              </p>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-800"><strong>Save 40-50% on average</strong> – pay less than you owe</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-800"><strong>Debt-free in 20-48 months</strong> – faster than minimum payments</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-800"><strong>No upfront fees</strong> – we only get paid when you do</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-800"><strong>Stop creditor harassment</strong> – we handle negotiations</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-800"><strong>Certified debt specialists</strong> – 7 days a week support</span>
                </li>
              </ul>
              
              <Button 
                onClick={handleCTAClick}
                size="lg"
                className="bg-[#bb9446] hover:bg-[#a08139] text-white text-lg font-semibold px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition duration-200 w-full md:w-auto"
              >
                Get Your FREE Debt Analysis
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <p className="text-sm text-gray-600 mt-4">
                Free consultation. No obligations. See if you qualify in 5 minutes.
              </p>
              
              <div className="flex flex-wrap items-center gap-6 mt-8">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#bb9446]" />
                  <span className="text-sm font-medium text-[#3E3E3E]">FTC Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#bb9446]" />
                  <span className="text-sm font-medium text-[#3E3E3E]">Licensed Platform</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-[#bb9446]" />
                  <span className="text-sm font-medium text-[#3E3E3E]">43% Avg Savings</span>
                </div>
              </div>
            </div>
            
            {/* RIGHT COLUMN - Visual */}
            <div className="hidden md:block">
              <div className="bg-white rounded-lg shadow-2xl p-6 border-2 border-[#bb9446]">
                <h3 className="text-lg font-bold text-[#3E3E3E] mb-4 text-center">
                  Debt Relief Example
                </h3>
                
                {/* BEFORE */}
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-600 mb-3 flex items-center justify-between">
                    <span>BEFORE: Drowning in Debt</span>
                    <Frown className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg border-2 border-red-200">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Total Debt Owed:</span>
                        <span className="font-bold text-red-600">$40,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Minimum Monthly Payment:</span>
                        <span className="font-bold text-red-600">$1,200/mo</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Years to Pay Off (minimums):</span>
                        <span className="font-bold text-red-600">15+ years</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-red-300">
                        <span>Total Interest Paid:</span>
                        <span className="font-bold text-red-600">$75,000+</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-3 text-center italic">You'd pay $115,000 total over 15+ years</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-center my-4">
                  <ArrowRight className="w-8 h-8 text-green-500 transform rotate-90" />
                </div>
                
                {/* AFTER */}
                <div>
                  <div className="text-sm font-semibold text-gray-600 mb-3 flex items-center justify-between">
                    <span>AFTER: Debt Relief Program</span>
                    <Smile className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg border-2 border-green-500">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Negotiated Settlement:</span>
                        <span className="font-bold text-green-600">$17,200</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly Program Deposit:</span>
                        <span className="font-bold text-green-600">$500/mo</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time to Debt-Free:</span>
                        <span className="font-bold text-green-600">36 months</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-green-300">
                        <span>Program Fees (15%):</span>
                        <span className="font-bold text-green-600">$6,000</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-3 text-center italic">Total paid: $23,200 (vs $115,000)</p>
                  </div>
                </div>
                
                <div className="bg-[#f8d899] rounded-lg p-4 mt-4 text-center">
                  <div className="text-2xl font-bold text-[#bb9446] mb-1">You Save $91,800</div>
                  <div className="text-sm text-gray-700">Debt-free in 3 years instead of 15+</div>
                </div>
                
                <p className="text-center text-xs text-gray-600 mt-4 italic">
                  Example calculation. Individual results vary.
                </p>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION 2: WHEN TO CONSIDER DEBT RELIEF */}
      <section className="bg-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            When Should You Consider Debt Relief?
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Debt relief is for people facing serious financial hardship. If any of these situations apply to you, our program can help.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-6 text-center shadow-md border-2 border-red-200 hover:shadow-lg transition">
        <div className="flex justify-center mb-4">
          <Banknote className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-3">
                Can't Afford Minimum Payments
              </h3>
              <p className="text-sm text-gray-700">
                You're struggling to make even the minimum payments each month, forcing you to choose between bills and necessities.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg p-6 text-center shadow-md border-2 border-orange-200 hover:shadow-lg transition">
        <div className="flex justify-center mb-4">
          <Heart className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-3">
                Experienced Major Hardship
              </h3>
              <p className="text-sm text-gray-700">
                Job loss, divorce, medical emergency, or income reduction has made your debt impossible to manage.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-50 to-green-50 rounded-lg p-6 text-center shadow-md border-2 border-yellow-200 hover:shadow-lg transition">
        <div className="flex justify-center mb-4">
          <PhoneCall className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-3">
                Behind on Payments
              </h3>
              <p className="text-sm text-gray-700">
                You're already 60-90+ days past due, facing collection calls, and worried about lawsuits or wage garnishment.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-lg p-6 text-center shadow-md border-2 border-green-200 hover:shadow-lg transition">
        <div className="flex justify-center mb-4">
          <Scale className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-3">
                Considering Bankruptcy
              </h3>
              <p className="text-sm text-gray-700">
                Bankruptcy seems like your only option, but you want to explore less damaging alternatives first.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 text-center shadow-md border-2 border-blue-200 hover:shadow-lg transition">
        <div className="flex justify-center mb-4">
          <XCircle className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-3">
                Can't Qualify for Loans
              </h3>
              <p className="text-sm text-gray-700">
                Your credit is too damaged or debt-to-income ratio too high to qualify for debt consolidation loans.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 text-center shadow-md border-2 border-purple-200 hover:shadow-lg transition">
        <div className="flex justify-center mb-4">
          <Sunrise className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-3">
                Need a Fresh Start
              </h3>
              <p className="text-sm text-gray-700">
                You need aggressive intervention to reset your finances and get a true fresh start, even if credit takes a hit.
              </p>
            </div>
            
          </div>
          
          <div className="bg-[#f8d899] rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-[#3E3E3E] mb-4 text-center">
              Do You Qualify for Debt Relief?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-[#3E3E3E] mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  You Likely Qualify If:
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>You have <strong>$10,000+ in unsecured debt</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>You're experiencing genuine <strong>financial hardship</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>You're <strong>behind on payments or at risk</strong> of falling behind</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>You can afford a <strong>monthly savings deposit</strong> (lower than current payments)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>You want to <strong>avoid bankruptcy</strong></span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#3E3E3E] mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-500" />
                  Debt Relief May Not Be Right If:
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>You can afford your <strong>current minimum payments</strong> (try consolidation instead)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>Your debt is mostly <strong>secured</strong> (mortgage, auto loans)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>You have less than <strong>$10,000 total debt</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>You can't commit to a <strong>2-4 year program</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>You're not comfortable with <strong>temporary credit damage</strong></span>
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-center text-sm text-gray-700 mt-6 font-medium">
              Not sure? <strong>Schedule a free consultation</strong> and our debt specialists will help you determine the best path forward.
            </p>
          </div>
          
        </div>
      </section>

      {/* SECTION A: TYPES OF DEBT WE CAN HELP WITH */}
      <section className="bg-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            Types of Debt We Can Help Settle
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Our debt relief program specializes in negotiating unsecured debts. Here's what we can help you resolve:
          </p>
          
          {/* Two-Column Debt Types */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            
            {/* Column 1: Banks, Creditors & Delinquencies */}
            <div className="bg-gradient-to-br from-[#f8d899] to-[#E5D2AF] rounded-lg p-8 border-2 border-[#bb9446]">
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-10 h-10" style={{ color: '#bb9446' }} />
                <h3 className="text-2xl font-bold text-[#3E3E3E]">
                  Banks, Creditors & Delinquencies
                </h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Credit Card Debt</strong>
                    <div className="text-sm text-gray-600">High-interest credit cards, store cards, retail cards</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Payday Loans</strong>
                    <div className="text-sm text-gray-600">Short-term, high-interest cash advance loans</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Medical Debt</strong>
                    <div className="text-sm text-gray-600">Hospital bills, doctor bills, medical procedures</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Private Student Loans</strong>
                    <div className="text-sm text-gray-600">Non-federal student loans (federal loans not eligible)</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Personal Loans</strong>
                    <div className="text-sm text-gray-600">Unsecured personal loans from banks or online lenders</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Lines of Credit</strong>
                    <div className="text-sm text-gray-600">Unsecured personal lines of credit</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Personal Business Debts</strong>
                    <div className="text-sm text-gray-600">Unsecured business debts personally guaranteed</div>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Column 2: Judgements, Collections & Deficiencies */}
            <div className="bg-gradient-to-br from-[#f8d899] to-[#E5D2AF] rounded-lg p-8 border-2 border-[#bb9446]">
              <div className="flex items-center gap-3 mb-6">
                <Scale className="w-10 h-10" style={{ color: '#bb9446' }} />
                <h3 className="text-2xl font-bold text-[#3E3E3E]">
                  Judgements, Collections & Deficiencies
                </h3>
              </div>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Collection Accounts</strong>
                    <div className="text-sm text-gray-600">Debts sent to collection agencies</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Auto Loan Deficiencies</strong>
                    <div className="text-sm text-gray-600">Balance owed after vehicle repossession and sale</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Mortgage Deficiencies</strong>
                    <div className="text-sm text-gray-600">Balance owed after foreclosure and home sale</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Charged-Off Accounts</strong>
                    <div className="text-sm text-gray-600">Debts written off by creditors but still collectible</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Cellular/Utility Debt</strong>
                    <div className="text-sm text-gray-600">Unpaid cell phone, cable, internet bills</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#3E3E3E]">Civil Judgements</strong>
                    <div className="text-sm text-gray-600">Court-ordered debt judgements (case-by-case basis)</div>
                  </div>
                </li>
              </ul>
            </div>
            
          </div>
          
          {/* What We CANNOT Settle */}
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-8 max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <XCircle className="w-12 h-12 flex-shrink-0" style={{ color: '#EF4444' }} />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#3E3E3E] mb-4">
                  Debts We Cannot Settle
                </h3>
                <p className="text-gray-700 mb-4">
                  Debt relief programs work specifically for <strong>unsecured debts</strong>. The following types of debt are <strong>NOT eligible</strong> for settlement:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span>Mortgages (current home loans)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span>Auto loans (current car payments)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span>Federal student loans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span>IRS tax debt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span>Child support / alimony</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span>Court fines and fees</span>
                  </li>
                </ul>
                <p className="text-sm text-gray-600 mt-4 italic">
                  <strong>Note:</strong> While we can't settle secured debts like mortgages or auto loans, we CAN negotiate deficiency balances after repossession or foreclosure.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            How Our Debt Relief Program Works
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            A proven 4-step process to negotiate your debts and get you debt-free faster.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="text-center">
              <div className="bg-[#f9c65d] text-[#3E3E3E] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Free Consultation
              </h3>
              <p className="text-gray-700 text-sm">
                Schedule a free debt analysis with our certified specialists. We'll review your debts, income, and hardship to determine if you qualify.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#f9c65d] text-[#3E3E3E] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Build Your Fund
              </h3>
              <p className="text-gray-700 text-sm">
                Start making affordable monthly deposits into a dedicated account in your name. This builds leverage for negotiations—no payments go to creditors yet.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#f9c65d] text-[#3E3E3E] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                We Negotiate Settlements
              </h3>
              <p className="text-gray-700 text-sm">
                Our expert negotiators work with your creditors to settle each debt for 40-60% less than you owe. You approve each settlement before we finalize.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#f9c65d] text-[#3E3E3E] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                4
              </div>
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Become Debt-Free
              </h3>
              <p className="text-gray-700 text-sm">
                As settlements are finalized, debts are paid off one by one. Once complete, you're debt-free—typically in 20-48 months instead of 15+ years.
              </p>
            </div>

          </div>

          <div className="mt-12 text-center">
            <Button 
              onClick={handleCTAClick}
              size="lg"
              className="bg-[#bb9446] hover:bg-[#a08139] text-white text-lg font-semibold px-8 py-6"
            >
              Start Your Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 4: DEBT RELIEF VS CONSOLIDATION */}
      <section className="bg-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            Debt Relief vs. Debt Consolidation
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Not sure which solution is right for you? Here's how they compare.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* DEBT CONSOLIDATION */}
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-8">
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">🏦</div>
                <h3 className="text-2xl font-bold text-[#3E3E3E]">Debt Consolidation</h3>
                <p className="text-sm text-blue-700 font-medium mt-2">Best if you CAN afford payments</p>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">You still pay 100% of debt, just at lower interest</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Monthly payments may be high (based on debt amount)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Requires good credit or collateral for loan approval</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Your credit stays intact (may even improve)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Creditor harassment continues until paid</span>
                </li>
              </ul>

              <div className="bg-white rounded-lg p-4 text-center">
                <p className="text-sm font-bold text-[#3E3E3E]">Ideal For:</p>
                <p className="text-sm text-gray-700">Stable income, good credit, can afford monthly payments</p>
              </div>
            </div>

            {/* DEBT RELIEF */}
            <div className="bg-green-50 border-2 border-green-500 rounded-lg p-8 relative">
              <div className="absolute -top-3 -right-3 bg-[#f9c65d] text-[#3E3E3E] px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                For Financial Hardship
              </div>
              
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">💰</div>
                <h3 className="text-2xl font-bold text-[#3E3E3E]">Debt Relief (Settlement)</h3>
                <p className="text-sm text-green-700 font-medium mt-2">Best if you CAN'T afford payments</p>
              </div>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">You pay only 40-60% of what you owe (up to 50% savings)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Lower monthly deposits (affordable based on your budget)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">No credit check or collateral required</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Credit takes temporary hit, but recovers faster</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">We handle creditor calls and negotiations</span>
                </li>
              </ul>

              <div className="bg-white rounded-lg p-4 text-center">
                <p className="text-sm font-bold text-[#3E3E3E]">Ideal For:</p>
                <p className="text-sm text-gray-700">Financial hardship, can't afford minimums, need aggressive intervention</p>
              </div>
            </div>

          </div>

          <div className="mt-12 bg-[#f8d899] rounded-lg p-6 max-w-3xl mx-auto text-center">
            <p className="text-lg font-bold text-[#3E3E3E] mb-2">
              Not Sure Which Option Is Right for You?
            </p>
            <p className="text-gray-700 mb-4">
              Our debt specialists will analyze your situation and recommend the best path forward—for free.
            </p>
            <Button 
              onClick={handleCTAClick}
              className="bg-[#bb9446] hover:bg-[#a08139] text-white font-semibold"
            >
              Get Free Recommendation
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 5: BENEFITS */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            Why Choose Our Debt Relief Program?
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            We've helped thousands of families escape crushing debt and rebuild their financial future.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <TrendingDown className="w-12 h-12 text-[#bb9446] mb-4" />
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Save 40-50% on Average
              </h3>
              <p className="text-gray-700 text-sm">
                Our negotiators have helped clients reduce their debt by an average of 43%—saving tens of thousands of dollars.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <Clock className="w-12 h-12 text-[#bb9446] mb-4" />
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Debt-Free in 20-48 Months
              </h3>
              <p className="text-gray-700 text-sm">
                Get out of debt years faster than making minimum payments—most clients finish in 2-4 years instead of 15+.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <Shield className="w-12 h-12 text-[#bb9446] mb-4" />
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                No Upfront Fees
              </h3>
              <p className="text-gray-700 text-sm">
                We don't get paid until we settle your debts. Our fees are performance-based—we only succeed when you do.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <Phone className="w-12 h-12 text-[#bb9446] mb-4" />
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Stop Creditor Harassment
              </h3>
              <p className="text-gray-700 text-sm">
                Once enrolled, we handle all creditor communications. No more stressful collection calls disrupting your day.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <Users className="w-12 h-12 text-[#bb9446] mb-4" />
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Expert Debt Specialists
              </h3>
              <p className="text-gray-700 text-sm">
                Our IAPDA-certified negotiators have decades of combined experience and strong relationships with major creditors.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <Calculator className="w-12 h-12 text-[#bb9446] mb-4" />
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-3">
                Affordable Monthly Deposits
              </h3>
              <p className="text-gray-700 text-sm">
                Your program payments are based on what you can afford—typically 40-60% less than your current minimums.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION B: WE SUPPORT YOU EVERY STEP */}
      <section className="bg-[#E5D2AF] py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            We Support You Every Step of the Way
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Our certified debt specialists are dedicated to your success—from the first consultation to your final settlement.
          </p>
          
          {/* 3-Column Support Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1: Understanding Your Needs */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
        <div className="flex justify-center mb-4">
          <Handshake className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-4 text-center">
                Understanding Financial Needs
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We understand that debt relief may not be suitable for everyone. Therefore, we thoroughly assess your unique debt situation to determine if debt relief is the appropriate choice for you. During your free consultation, we'll evaluate all your options—including debt consolidation and other alternatives—to ensure you're making the best decision for your circumstances.
              </p>
            </div>
            
            {/* Feature 2: Expert Negotiators */}
            <div className="bg-white rounded-lg p-8 shadow-lg border-2 border-[#bb9446]">
        <div className="flex justify-center mb-4">
          <Briefcase className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-4 text-center">
                Negotiating The Best Settlements
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Our team of skilled negotiators is dedicated to securing the most favorable debt settlements on your behalf. With extensive experience and expertise, we diligently negotiate with thousands of creditors to ensure you receive the best possible outcomes. We leverage our established relationships with major creditors to achieve savings that average 40-50% of enrolled debt.
              </p>
            </div>
            
            {/* Feature 3: Always Available */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
        <div className="flex justify-center mb-4">
          <Phone className="w-12 h-12" style={{ color: '#bb9446' }} />
        </div>
              <h3 className="text-xl font-bold text-[#3E3E3E] mb-4 text-center">
                Always Supporting Your Success
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Our certified Debt Specialists are available <strong>every day of the week</strong>, ensuring that you have access to the answers, guidance, and support you require, whenever you need it. Whether you have questions about your settlement progress, need to adjust your monthly deposit, or simply want reassurance—we're here for you.
              </p>
            </div>
            
          </div>
          
          {/* Additional Support Elements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-4xl mx-auto">
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-8 h-8 text-green-500" />
                <h4 className="text-lg font-bold text-[#3E3E3E]">IAPDA Certified</h4>
              </div>
              <p className="text-sm text-gray-700">
                Our debt specialists are certified by the International Association of Professional Debt Arbitrators (IAPDA), ensuring the highest standards of ethical practices and negotiation expertise.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <GraduationCap className="w-8 h-8" style={{ color: '#bb9446' }} />
                <h4 className="text-lg font-bold text-[#3E3E3E]">Ongoing Education</h4>
              </div>
              <p className="text-sm text-gray-700">
                Throughout your program, we provide educational resources to help you understand the debt relief process, improve financial literacy, and build habits that prevent future debt problems.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <BarChart className="w-8 h-8" style={{ color: '#bb9446' }} />
                <h4 className="text-lg font-bold text-[#3E3E3E]">Transparent Progress Tracking</h4>
              </div>
              <p className="text-sm text-gray-700">
                Access your dedicated account online 24/7 to track your savings progress, review settlement offers, and monitor your journey to becoming debt-free.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-center gap-3 mb-3">
                <Lock className="w-8 h-8" style={{ color: '#bb9446' }} />
                <h4 className="text-lg font-bold text-[#3E3E3E]">Your Money, Your Control</h4>
              </div>
              <p className="text-sm text-gray-700">
                Your monthly deposits go into a dedicated savings account <strong>in your name</strong>, under your control. You can withdraw from the program at any time and receive all your funds (minus earned fees and third-party costs).
              </p>
            </div>
            
          </div>
          
        </div>
      </section>

      {/* SECTION C: SUCCESS STORIES & TESTIMONIALS */}
      <section className="bg-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            Real Families, Real Debt Freedom
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center">
            See how our debt relief program helped these families escape crushing debt and rebuild their financial lives.
          </p>
          
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            
            {/* Testimonial 1 */}
            <div className="bg-[#f8d899] rounded-lg p-6 shadow-md">
        <div className="flex gap-1 mb-4">
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
        </div>
              <p className="text-gray-700 mb-4 italic leading-relaxed">
                "After my divorce, I had $52,000 in credit card debt and couldn't even make the minimum payments. I was terrified of bankruptcy. Mesa Group's debt relief program settled my debts for $22,000—saving me $30,000. I was debt-free in 28 months instead of 20+ years."
              </p>
              <div className="pt-4 border-t border-yellow-300">
                <p className="font-semibold text-[#3E3E3E]">Patricia M.</p>
                <p className="text-sm text-gray-600">$52,000 debt • Settled for $22,000 • Saved $30,000</p>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-[#f8d899] rounded-lg p-6 shadow-md">
        <div className="flex gap-1 mb-4">
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
        </div>
              <p className="text-gray-700 mb-4 italic leading-relaxed">
                "Medical bills from my wife's surgery put us $38,000 in debt. Between that and credit cards, we were drowning. The negotiators got settlements on every single account—we paid $17,500 total instead of $38,000. The stress relief alone was worth it."
              </p>
              <div className="pt-4 border-t border-yellow-300">
                <p className="font-semibold text-[#3E3E3E]">Robert & Linda K.</p>
                <p className="text-sm text-gray-600">$38,000 debt • Settled for $17,500 • Saved $20,500</p>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-[#f8d899] rounded-lg p-6 shadow-md">
        <div className="flex gap-1 mb-4">
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
          <Star className="w-5 h-5 fill-[#f9c65d] text-[#f9c65d]" />
        </div>
              <p className="text-gray-700 mb-4 italic leading-relaxed">
                "I lost my job during COVID and fell behind on everything. Collection calls were constant. Mesa Group stopped the harassment and negotiated settlements on my $29,000 debt for $13,000. My credit has already recovered and I'm rebuilding my savings now."
              </p>
              <div className="pt-4 border-t border-yellow-300">
                <p className="font-semibold text-[#3E3E3E]">James T.</p>
                <p className="text-sm text-gray-600">$29,000 debt • Settled for $13,000 • Saved $16,000</p>
              </div>
            </div>
            
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="text-5xl font-bold text-[#bb9446] mb-2">43%</div>
              <div className="text-gray-700">Average debt reduction</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#bb9446] mb-2">5-7 mos</div>
              <div className="text-gray-700">To first settlement</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#bb9446] mb-2">20-48</div>
              <div className="text-gray-700">Months to debt-free</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#bb9446] mb-2">$0</div>
              <div className="text-gray-700">Upfront fees</div>
            </div>
          </div>
          
          {/* Before/After Comparison Visual */}
          <div className="bg-[#E5D2AF] rounded-lg p-8 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold text-[#3E3E3E] mb-6 text-center">
              Average Client Results
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="text-4xl font-bold text-red-600 mb-2">$35,000</div>
                <div className="text-sm text-gray-600 mb-4">Starting Debt (Average)</div>
                <div className="text-xl font-semibold text-red-600">$850/mo</div>
                <div className="text-xs text-gray-600">Minimum payments (unaffordable)</div>
              </div>
              <div className="bg-white rounded-lg p-6 text-center border-2 border-[#bb9446]">
                <div className="text-4xl font-bold text-green-600 mb-2">$15,400</div>
                <div className="text-sm text-gray-600 mb-4">Settled For (43% savings)</div>
                <div className="text-xl font-semibold text-green-600">$450/mo</div>
                <div className="text-xs text-gray-600">Program deposit (affordable)</div>
              </div>
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="text-4xl font-bold text-[#bb9446] mb-2">$19,600</div>
                <div className="text-sm text-gray-600 mb-4">Total Savings</div>
                <div className="text-xl font-semibold text-[#bb9446]">34 mos</div>
                <div className="text-xs text-gray-600">Average time to debt-free</div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* SECTION 6: CTA BANNER */}
      <section className="bg-gradient-to-r from-[#f9c65d] to-[#bb9446] py-16 px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4">
            Ready to Reduce Your Debt by Up to 50%?
          </h2>
          <p className="text-lg text-gray-800 mb-8">
            Schedule your free debt analysis today. No obligations. See if you qualify in just 5 minutes.
          </p>
          <Button 
            onClick={handleCTAClick}
            size="lg"
            className="bg-white hover:bg-gray-100 text-[#3E3E3E] text-lg font-semibold px-8 py-6 shadow-xl"
          >
            Get Your FREE Debt Analysis Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-sm text-gray-700 mt-4">
            Join thousands of families who've escaped crushing debt with Mesa Group Capital
          </p>
        </div>
      </section>

      {/* SECTION 7: FAQ */}
      <section className="bg-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4 text-center">
            Frequently Asked Questions
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 text-center">
            Get answers to common questions about our debt relief program.
          </p>

          <div className="space-y-6">
            
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-2">
                How much will I save with debt relief?
              </h3>
              <p className="text-gray-700 text-sm">
                Most clients save 40-50% of their enrolled debt on average. The exact savings depend on factors like your creditors, debt amount, and financial hardship. During your free consultation, we'll provide a personalized estimate.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-2">
                Will debt relief hurt my credit score?
              </h3>
              <p className="text-gray-700 text-sm">
                Yes, temporarily. Debt relief involves negotiating settlements for less than the full balance, which creditors report as "settled" accounts. However, if you're already behind on payments, your credit is likely damaged. Most clients see their scores recover within 12-24 months after completing the program—faster than bankruptcy.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-2">
                What types of debt can be settled?
              </h3>
              <p className="text-gray-700 text-sm">
                Debt relief works best for unsecured debts like credit cards, medical bills, personal loans, and collection accounts. It does NOT work for secured debts (mortgages, car loans), student loans, taxes, or child support.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-2">
                Are there any upfront fees?
              </h3>
              <p className="text-gray-700 text-sm">
                No. We don't charge any upfront fees. Our fees are performance-based—we only get paid when we successfully settle a debt. Fees are typically 15-25% of the enrolled debt amount, deducted from your settlement fund.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-2">
                How long does the program take?
              </h3>
              <p className="text-gray-700 text-sm">
                Most clients complete the program in 20-48 months, depending on their debt amount and monthly deposit. This is much faster than paying minimum payments, which can take 15+ years.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-2">
                What happens if I'm sued by a creditor?
              </h3>
              <p className="text-gray-700 text-sm">
                While we work to settle your debts quickly, lawsuits can happen. If you're sued, notify us immediately—we'll work with the creditor to negotiate a settlement before a judgment is entered. Legal representation may be required, which we can help coordinate.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-[#3E3E3E] mb-2">
                Is debt relief better than bankruptcy?
              </h3>
              <p className="text-gray-700 text-sm">
                For many people, yes. Debt relief avoids the long-term consequences of bankruptcy (10-year credit report mark, public record, loss of assets). However, in severe cases, bankruptcy may be more appropriate. We'll help you evaluate both options during your free consultation.
              </p>
            </div>

          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 mb-4">Still have questions?</p>
            <Button 
              onClick={handleCTAClick}
              className="bg-[#bb9446] hover:bg-[#a08139] text-white font-semibold"
            >
              Talk to a Debt Specialist
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="bg-gradient-to-b from-[#f9c65d] via-[#f8d899] to-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#3E3E3E] mb-4">
            Take the First Step Toward Financial Freedom
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Don't let debt control your life any longer. Our debt specialists are standing by to help you explore your options—completely free, no obligations.
          </p>
          
          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <h3 className="text-xl font-bold text-[#3E3E3E] mb-6">What Happens Next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="bg-[#f9c65d] text-[#3E3E3E] rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mb-3">
                  1
                </div>
                <h4 className="font-bold text-[#3E3E3E] mb-2">Schedule Call</h4>
                <p className="text-sm text-gray-700">
                  Book a free 15-minute consultation with a certified debt specialist at your convenience.
                </p>
              </div>
              <div>
                <div className="bg-[#f9c65d] text-[#3E3E3E] rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mb-3">
                  2
                </div>
                <h4 className="font-bold text-[#3E3E3E] mb-2">Get Analysis</h4>
                <p className="text-sm text-gray-700">
                  We'll review your debts, income, and situation to see if you qualify for debt relief.
                </p>
              </div>
              <div>
                <div className="bg-[#f9c65d] text-[#3E3E3E] rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold mb-3">
                  3
                </div>
                <h4 className="font-bold text-[#3E3E3E] mb-2">Start Saving</h4>
                <p className="text-sm text-gray-700">
                  If you qualify, we'll create a customized plan to reduce your debt by up to 50%.
                </p>
              </div>
            </div>
          </div>

          <Button 
            onClick={handleCTAClick}
            size="lg"
            className="bg-[#bb9446] hover:bg-[#a08139] text-white text-lg font-semibold px-8 py-6 shadow-lg hover:shadow-xl transition"
          >
            Schedule Your FREE Debt Analysis
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <p className="text-sm text-gray-600 mt-6">
            ✓ Free consultation  •  ✓ No obligations  •  ✓ See if you qualify in 5 minutes
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#bb9446]" />
              <span>FTC Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#bb9446]" />
              <span>Licensed Professionals</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-[#bb9446]" />
              <span>43% Average Savings</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default DebtRelief;
