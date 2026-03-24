"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import axios from "axios";
import { toast } from "react-toastify";
import Image from "next/image";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

const amounts = ["1000", "2500", "4000", "Other"];

const DonateForm: React.FC = () => {
  const {
    register,
    watch,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [activeAmount, setActiveAmount] = useState("1000");
  const [customAmount, setCustomAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [isPhoneTouched, setIsPhoneTouched] = useState(false);

  const selectedTip = watch("tip") || "0";

  const getTotalAmount = () => {
    const base =
      activeAmount === "Other" ? Number(customAmount) : Number(activeAmount);
    const tipPercent = Number(selectedTip);
    if (isNaN(base) || base <= 0) return 0;
    return base + (base * tipPercent) / 100;
  };

  const onSubmit = async (data: Record<string, unknown>) => {
    const amount =
      activeAmount === "Other" ? Number(customAmount) : Number(activeAmount);
    const tip = Number(data.tip || 0);

    try {
      const response = await axios.post("/api/create-order", {
        name: data.name,
        email: data.email,
        phone,
        amount,
        tip,
        anonymous: data.anonymous || false,
        address: data.address,
        currency: "INR",
      });

      const orderDetails = response.data;

      const options = {
        key: orderDetails.key,
        amount: orderDetails.amount,
        currency: orderDetails.currency,
        name: orderDetails.name,
        order_id: orderDetails.orderId,
        handler: function (response: { razorpay_payment_id: string }) {
          toast("Payment successful! Payment ID: " + response.razorpay_payment_id);
        },
        prefill: { name: data.name, email: data.email, contact: phone },
        theme: { color: "#fcb35c" },
      };

      const razor = new window.Razorpay(options);
      razor.open();
      reset();
    } catch (err) {
      console.error("Payment failed:", err);
      toast.error("Payment failed. Please try again.");
    }
  };

  return (
    <section className="mt-10 mx-auto flex max-w-6xl flex-col items-center justify-between rounded-xl p-6 md:flex-row lg:p-10">
      <div className="flex flex-col">
        <h2 className="mb-2 text-2xl font-bold md:text-3xl">
          Contribute to change in your community
        </h2>
        <p className="mb-6 text-gray-600">
          Help us bring care, dignity, and connection to our elders.
        </p>

        <div className="mb-4 grid grid-cols-2 gap-2 lg:flex">
          {amounts.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setActiveAmount(val);
                if (val !== "Other") setCustomAmount("");
              }}
              className={`rounded px-4 py-2 text-sm transition ${
                activeAmount === val
                  ? "bg-primary text-white"
                  : "bg-gray-900 text-white hover:bg-gray-700"
              }`}
            >
              {val === "Other" ? "Other" : `Rs. ${val}`}
            </button>
          ))}
        </div>

        <div className="flex w-full justify-center">
          <Image
            src="/images/contactus.jpg"
            alt="Support Elders"
            width={400}
            height={280}
            className="object-cover lg:h-[280px] lg:w-[70%]"
          />
        </div>
      </div>

      <div className="mt-8 w-full md:mt-0 md:w-1/2 md:pl-10">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-2">
            <label className="mb-2 block font-semibold">Tip (optional)</label>
            <div className="flex flex-wrap gap-4">
              {["0", "5", "10", "18"].map((tip) => (
                <label
                  key={tip}
                  className="flex cursor-pointer items-center gap-2 text-sm"
                >
                  <input
                    type="radio"
                    value={tip}
                    {...register("tip")}
                    className="accent-primary"
                  />
                  <span>{tip}%</span>
                </label>
              ))}
            </div>
          </div>

          <label className="mb-2 block font-semibold">Name *</label>
          <input
            {...register("name", { required: "Name is required" })}
            className={`w-full rounded border p-2 ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Full Name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.name.message)}
            </p>
          )}

          <label className="mb-4 mt-2 flex items-center text-sm">
            <input type="checkbox" {...register("anonymous")} className="mr-2" />
            Make my contribution anonymous
          </label>

          <label className="mb-2 block font-semibold">Email ID *</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
            })}
            className={`w-full rounded border p-2 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.email.message)}
            </p>
          )}

          <div className="mb-4 flex flex-col gap-2">
            <label className="mb-2 mt-4 block font-semibold">
              Mobile Number *
            </label>
            <PhoneInput
              country="in"
              value={phone}
              onChange={(value) => {
                setPhone(value);
                setIsPhoneTouched(true);
              }}
              enableSearch
              inputClass={`w-full pl-10 !py-2 !rounded ${
                isPhoneTouched && phone.length < 6
                  ? "!border-red-500"
                  : "!border-gray-300"
              }`}
              inputStyle={{ width: "100%" }}
              containerClass="mb-2"
              inputProps={{ required: true, name: "phone" }}
            />
            {isPhoneTouched && phone.length < 6 && (
              <p className="text-sm text-red-500">
                Please enter a valid number
              </p>
            )}
          </div>

          {activeAmount === "Other" && (
            <div className="mb-4">
              <label className="mb-2 mt-4 block font-semibold">Amount *</label>
              <input
                type="number"
                min="1"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Enter custom amount"
                className="w-full rounded border border-gray-300 p-2"
              />
            </div>
          )}

          <label className="mb-2 mt-4 block font-semibold">Address *</label>
          <input
            {...register("address", { required: "Address is required" })}
            className={`w-full rounded border p-2 ${
              errors.address ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Your Address"
          />
          {errors.address && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.address.message)}
            </p>
          )}

          <button
            type="submit"
            className="bg-primary hover:bg-secondary mt-4 w-full rounded px-6 py-3 font-semibold text-white"
          >
            Contribute : Rs. {getTotalAmount().toFixed(2)}
          </button>
        </form>
      </div>
    </section>
  );
};

export default DonateForm;
