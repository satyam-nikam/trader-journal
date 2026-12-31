import { request } from "@/lib/api-client";
import { saveRulePayload, updateRulePayload } from "@/types/rules.types";

export const saveRuleApi = async (data: saveRulePayload) => {
  return request("/api/rules/createRule", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const updateRuleApi = async (data: updateRulePayload) => {
  return request("/api/rules/updateRule", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};

export const getAllRulesApi = async (userId: number) => {
  return request("/api/rules/getAllRules", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });
};

export const deleteRuleApi = async (id: number) => {
  return request("/api/rules/deleteRule", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id }),
  });
};
