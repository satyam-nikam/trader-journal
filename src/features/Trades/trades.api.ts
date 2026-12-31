import { request } from "@/lib/api-client";
import { GetTradeByIdPayload, TradePayload, TradeUpdatePayload } from "@/types/trade.types";

export const SaveTradeApi = async (data: TradePayload) => {
  return request("/api/trade/createTrade", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const getAllTradesApi = async (userId: number) => {
  return request("/api/trade/getAllTrades", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });
};

export const updateTradeApi = async (data: TradeUpdatePayload) => {
  return request("/api/trade/updateTrade", {
    method: "POST", // or GET depending on your needs
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const deleteTradeApi = async (id: number) => {
  return request("/api/trade/deleteTrade", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });
};

export const getTradeByIdApi = async (requestData: GetTradeByIdPayload) => {
  return request(`/api/trade/getTradeById`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId: requestData.userId, tradeId: requestData.tradeId }),
  });
};