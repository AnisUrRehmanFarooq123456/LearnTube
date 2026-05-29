"use client";

import Link from "next/link";
import {
  CreditCard,
  Wallet,
  ShieldCheck,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

import "./payment.css";

const PaymentPage = () => {
  return (
    <>
      <div className="payment-page">
        <div className="payment-container">
          <div className="payment-left">
            <div>
              <h1>
                Upgrade Your <br /> Learning Journey
              </h1>

              <p>
                Unlock premium courses, exclusive content, downloadable
                resources and lifetime access.
              </p>

              <div className="payment-features">
                <div>
                  <CheckCircle size={20} />
                  <span>Unlimited Access to Premium Videos</span>
                </div>

                <div>
                  <CheckCircle size={20} />
                  <span>Certificate After Completion</span>
                </div>

                <div>
                  <CheckCircle size={20} />
                  <span>Downloadable Learning Materials</span>
                </div>
              </div>
            </div>

            <div className="price-box">
              <h2>$29</h2>
              <p>One Time Payment</p>
            </div>
          </div>

          <div className="payment-right">
            <div className="payment-top">
              <h2>Payment</h2>

              <Link href="/" className="back-btn">
                <ArrowLeft size={18} />
                Back Home
              </Link>
            </div>

            <div className="payment-card">
              <div className="icon-box">
                <CreditCard size={24} />
              </div>

              <div>
                <h3>Credit / Debit Card</h3>
                <p>Visa, MasterCard, Stripe</p>
              </div>
            </div>

            <div className="payment-card">
              <div className="icon-box">
                <Wallet size={24} />
              </div>

              <div>
                <h3>Digital Wallet</h3>
                <p>PayPal, Google Pay, Apple Pay</p>
              </div>
            </div>

            <div className="secure-box">
              <ShieldCheck size={22} />
              <span>100% Secure Payment UI</span>
            </div>

            <button className="continue-btn">Continue Payment</button>
          </div>
        </div>
      </div>
    </>
  );
};
export default PaymentPage;
