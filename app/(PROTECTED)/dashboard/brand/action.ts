import { getLocalStorage } from "@/common";
import { Brand } from "@/types";

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

const token = getLocalStorage("token");
export const updateBrand = async (formData: Brand) => {
  const url = apiBaseUrl + "/brand";
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(formData),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Brand Update failed");
  }

  return res;
};

export type Brand = {
  id: string;
  name: string;
  // add other fields if needed
};

export const getBrands = async (): Promise<Brand[]> => {
  const url = apiBaseUrl + "/brand";

  const res = await fetch(url, {
    method: "GET",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch brands");
  }

  return data;
};
