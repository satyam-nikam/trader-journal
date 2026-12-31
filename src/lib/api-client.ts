import useUserStore from "@/store/UserStore";

// Throws on failure so React Query runs onError instead of onSuccess.
export async function request(url: string, init?: RequestInit) {
  const res = await fetch(url, init);
  const data = await res.json().catch(() => null);
  if (res.status === 401) {
    useUserStore.getState().resetUser();
    window.location.assign("/login");
  }
  if (!res.ok || !data?.success) throw new Error(data?.message || "Request failed");
  return data;
}
