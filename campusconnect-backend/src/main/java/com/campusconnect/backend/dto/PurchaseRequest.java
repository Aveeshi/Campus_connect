package com.campusconnect.backend.dto;

public class PurchaseRequest {
    private String perkId;
    private Integer cost;

    public PurchaseRequest() {}

    public PurchaseRequest(String perkId, Integer cost) {
        this.perkId = perkId;
        this.cost = cost;
    }

    public String getPerkId() { return perkId; }
    public void setPerkId(String perkId) { this.perkId = perkId; }
    public Integer getCost() { return cost; }
    public void setCost(Integer cost) { this.cost = cost; }

    public static class PurchaseRequestBuilder {
        private String perkId;
        private Integer cost;

        public PurchaseRequestBuilder perkId(String perkId) { this.perkId = perkId; return this; }
        public PurchaseRequestBuilder cost(Integer cost) { this.cost = cost; return this; }

        public PurchaseRequest build() {
            return new PurchaseRequest(perkId, cost);
        }
    }

    public static PurchaseRequestBuilder builder() {
        return new PurchaseRequestBuilder();
    }
}
