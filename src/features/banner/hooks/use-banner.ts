"use client";

import { useState } from "react";
import { BannerData } from "../types";

const initialData: BannerData = {
  name: "",
  username: "",
  avatar: "",
  country: "",
  location: "",
  customText: "",
};

export function useBanner() {
  const [data, setData] = useState<BannerData>(initialData);

  function updateData(values: Partial<BannerData>) {
    setData((current) => ({
      ...current,
      ...values,
    }));
  }

  return {
    data,
    updateData,
  };
}
