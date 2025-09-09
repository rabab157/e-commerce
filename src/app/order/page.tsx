"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { orderSchema, orderSchemaType } from "@/schema/order.schema";
import Order from "@/api/Order.api";

export default function OrderNow() {
  const router = useRouter();

  const form = useForm<orderSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(orderSchema),
  });

  async function handleOrder(values: orderSchemaType) {
    try {
      const res = await Order(values.details, values.phone, values.city);

      if (res.status === "success") {
        toast.success("success", {
          position: "top-center",
          duration: 4000,
        });
        router.push(res.session.url);
      } else {
        toast.error(res?.status, {
          position: "top-center",
          duration: 4000,
        });
      }
    } catch (err) {
      toast.error("An error occurred. Please try again.", {
        position: "top-center",
        duration: 4000,
      });
    }
  }

  return (
    <div className="w-[80%] mx-auto p-5 my-10">
      <h2 className="text-center text-emerald-600 font-bold text-4xl my-5">
        Order Now
      </h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleOrder)}>
          <FormField
            control={form.control}
            name="details"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Details:</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>Phone:</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem className="my-5">
                <FormLabel>City:</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="w-full flex justify-center">
            <Button
              type="submit"
              className="!bg-emerald-600 w-full my-3"
            >
              Order
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
