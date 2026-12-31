import { request } from "@/lib/api-client";
import { GetStrategyByIdPayload, StrategyPayload, StrategyUpdatePayload } from "@/types/strategy.types";

export const getStrategyByIdApi = async (data: GetStrategyByIdPayload) => {
  return request("/api/strategy/getStrategyById", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId: data.userId, strategyId: data.strategyId }),
  });
}

export const saveStrategyApi = async (data: StrategyPayload) => {
  return request("/api/strategy/createStrategy", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const updateStrategyApi = async (data: StrategyUpdatePayload) => {
  return request("/api/strategy/updateStrategy", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const getAllStrategiesApi = async (userId: number) => {
  return request("/api/strategy/getAllStrategies", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });
};

export const deleteStrategyApi = async (id: number) => {
  return request("/api/strategy/deleteStrategy", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });
};
