import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Lock,
  CreditCard,
  Tag,
  Check,
  ShieldCheck,
  Clock,
  Star,
} from "lucide-react";
import { coursesApi, ordersApi, couponsApi, enrollmentApi } from "../lib/store";
import { useApp } from "../context/AppContext";
import type { Coupon } from "../types";

export default function Checkout() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { user, toast } = useApp();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [processing, setProcessing] = useState(false);
  const [card, setCard] = useState({ number: "4242 4242 4242 4242", exp: "12/28", cvc: "123", name: user?.name || "" });

  const course = slug ? coursesApi.getBySlug(slug) : null;

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6">
        <Lock className="h-12 w-12 text-amber-500 mb-3" />
        <h2 className="text-xl font-bold text-ink-900 mb-2">Login Required</h2>
        <p className="text-slate-600 mb-5">Please sign in to checkout.</p>
        <Link to="/login" className="px-6 py-2.5 rounded-full bg-gold-600 text-white font-semibold">Sign In</Link>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-[60vh] grid place-items-center">
        <div className="text-center">
          <p>Course not found.</p>
          <Link to="/courses" className="text-gold-700 font-semibold">← Back to courses</Link>
        </div>
      </div>
    );
  }

  const alreadyEnrolled = enrollmentApi.isEnrolled(user.id, course.id);
  if (alreadyEnrolled) {
    nav(`/learn/${course.slug}`, { replace: true });
    return null;
  }

  const basePrice = course.discountPrice ?? course.price;

  const applyCoupon = () => {
    const coupon = couponsApi.validate(couponCode, basePrice);
    if (coupon) {
      setAppliedCoupon(coupon);
      toast(`Coupon applied! You saved ${coupon.discountType === "percentage" ? coupon.discountValue + "%" : "$" + coupon.discountValue}`);
    } else {
      setAppliedCoupon(null);
      toast("Invalid or expired coupon.", "error");
    }
  };

  const computeDiscount = () => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountType === "percentage") {
      return Math.min((basePrice * appliedCoupon.discountValue) / 100, appliedCoupon.maxDiscountAmount ?? Infinity);
    }
    return Math.min(appliedCoupon.discountValue, basePrice);
  };

  const finalPrice = Math.max(basePrice - computeDiscount(), 0);

  const handlePay = async () => {
    setProcessing(true);
    // Simulate Stripe payment delay
    await new Promise((r) => setTimeout(r, 1500));
    try {
      ordersApi.create({
        userId: user.id,
        courseIds: [course.id],
        couponCode: appliedCoupon?.code,
      });
      toast("🎉 Payment successful! You're now enrolled.");
      nav(`/learn/${course.slug}`);
    } catch (err) {
      toast((err as Error).message, "error");
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 py-8 lg:py-12">
        <Link to={`/courses/${slug}`} className="inline-flex items-center gap-2 text-slate-600 hover:text-ink-900 text-sm font-medium mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to course
        </Link>

        <h1 className="text-3xl lg:text-4xl font-bold text-ink-900 mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Checkout
        </h1>
        <p className="text-slate-600 mb-8">Complete your purchase securely.</p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
          {/* Payment form */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 lg:p-8 shadow-sm">
            <h2 className="text-lg font-bold text-ink-900 mb-5 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-gold-600" /> Payment Details
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Cardholder Name</label>
                <input
                  type="text"
                  value={card.name}
                  onChange={(e) => setCard({ ...card, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Card Number</label>
                <input
                  type="text"
                  value={card.number}
                  onChange={(e) => setCard({ ...card, number: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm font-mono"
                  placeholder="4242 4242 4242 4242"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-semibold text-ink-900 mb-1.5 block">Expiry</label>
                  <input
                    type="text"
                    value={card.exp}
                    onChange={(e) => setCard({ ...card, exp: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-ink-900 mb-1.5 block">CVC</label>
                  <input
                    type="text"
                    value={card.cvc}
                    onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Your payment is secured by 256-bit SSL encryption (Stripe mock).
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
              <h2 className="text-sm font-bold tracking-wider text-slate-500 uppercase mb-4">Order Summary</h2>
              <div className="flex gap-4 pb-4 mb-4 border-b border-slate-100">
                <img src={course.image} alt={course.title} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-ink-900 text-sm mb-1">{course.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                    <Star className="h-3 w-3 fill-gold-500 text-gold-500" />
                    <span className="font-semibold text-ink-900">{course.rating}</span>
                    <span>({course.ratingCount} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3 w-3" /> Lifetime access
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-ink-900 mb-2 block">Coupon Code</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="WELCOME20"
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-gold-500/30 focus:border-gold-500 text-sm font-mono"
                    />
                  </div>
                  <button
                    onClick={applyCoupon}
                    className="px-4 py-2.5 rounded-xl bg-ink-900 text-white text-sm font-semibold hover:bg-gold-700 transition"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="mt-2 text-xs text-emerald-700 font-semibold flex items-center gap-1">
                    <Check className="h-3 w-3" /> {appliedCoupon.code} applied
                  </div>
                )}
                <p className="text-xs text-slate-500 mt-2">Try: <code className="font-mono bg-slate-100 px-1 rounded">WELCOME20</code> or <code className="font-mono bg-slate-100 px-1 rounded">FLAT5</code></p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-ink-900">${basePrice.toFixed(2)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span className="font-semibold">-${computeDiscount().toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 mt-3 border-t border-slate-100">
                <span className="font-bold text-ink-900 text-base">Total</span>
                <span className="font-bold text-ink-900 text-2xl">${finalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handlePay}
              disabled={processing}
              className="w-full py-4 rounded-2xl bg-gradient-to-br from-gold-600 to-gold-700 text-white font-bold text-base hover:shadow-xl hover:shadow-gold-600/30 hover:-translate-y-0.5 transition disabled:opacity-60 disabled:cursor-wait"
            >
              {processing ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25" />
                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Lock className="h-4 w-4" /> Pay ${finalPrice.toFixed(2)}
                </span>
              )}
            </button>

            <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Secure</div>
              <div className="flex items-center gap-1"><Check className="h-3.5 w-3.5 text-emerald-600" /> 30-day guarantee</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
