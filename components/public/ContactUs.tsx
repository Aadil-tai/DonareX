"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { sendContactForm, clearStatus } from "@/store/contactSlice";
import { RootState, AppDispatch } from "@/store";

const ContactUs: React.FC = () => {
  const { status } = useSelector((state: RootState) => state.contact);
  const dispatch = useDispatch<AppDispatch>();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<{ name: string; email: string; message: string }>();

  const onSubmit = async (data: { name: string; email: string; message: string }) => {
    const resultAction = await dispatch(sendContactForm(data));
    if (sendContactForm.fulfilled.match(resultAction)) {
      toast.success("Message sent successfully!");
      reset();
      dispatch(clearStatus());
    } else if (sendContactForm.rejected.match(resultAction)) {
      toast.error((resultAction.payload as string) || "Something went wrong!");
      dispatch(clearStatus());
    }
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Get in Touch</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block font-medium mb-1">Name *</label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className={`w-full border p-3 rounded ${errors.name ? "border-red-500" : "border-gray-300"}`}
              placeholder="Your Full Name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block font-medium mb-1">Email *</label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
              })}
              className={`w-full border p-3 rounded ${errors.email ? "border-red-500" : "border-gray-300"}`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block font-medium mb-1">Message *</label>
            <textarea
              {...register("message", { required: "Message is required" })}
              rows={5}
              className={`w-full border p-3 rounded ${errors.message ? "border-red-500" : "border-gray-300"}`}
              placeholder="Type your message here"
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            className="bg-primary hover:bg-secondary text-white px-6 py-3 rounded font-semibold disabled:opacity-50"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      <div className="hidden md:block">
        <Image
          src="/images/hero/left3.svg"
          alt="Contact Illustration"
          width={500}
          height={400}
          className="w-full h-auto rounded-lg"
        />
      </div>
    </section>
  );
};

export default ContactUs;
