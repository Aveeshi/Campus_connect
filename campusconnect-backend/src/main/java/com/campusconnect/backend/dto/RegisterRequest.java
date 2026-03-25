package com.campusconnect.backend.dto;

import org.springframework.web.multipart.MultipartFile;

public class RegisterRequest {
    private String name;
    private String email;
    private String mobile;
    private String password;
    private String branch;
    private String year;
    private MultipartFile collegeId;
    private MultipartFile aadhar;

    public RegisterRequest() {}

    public RegisterRequest(String name, String email, String mobile, String password, String branch, String year, MultipartFile collegeId, MultipartFile aadhar) {
        this.name = name;
        this.email = email;
        this.mobile = mobile;
        this.password = password;
        this.branch = branch;
        this.year = year;
        this.collegeId = collegeId;
        this.aadhar = aadhar;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getBranch() { return branch; }
    public void setBranch(String branch) { this.branch = branch; }
    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }
    public MultipartFile getCollegeId() { return collegeId; }
    public void setCollegeId(MultipartFile collegeId) { this.collegeId = collegeId; }
    public MultipartFile getAadhar() { return aadhar; }
    public void setAadhar(MultipartFile aadhar) { this.aadhar = aadhar; }

    public static class RegisterRequestBuilder {
        private String name;
        private String email;
        private String mobile;
        private String password;
        private String branch;
        private String year;
        private MultipartFile collegeId;
        private MultipartFile aadhar;

        public RegisterRequestBuilder name(String name) { this.name = name; return this; }
        public RegisterRequestBuilder email(String email) { this.email = email; return this; }
        public RegisterRequestBuilder mobile(String mobile) { this.mobile = mobile; return this; }
        public RegisterRequestBuilder password(String password) { this.password = password; return this; }
        public RegisterRequestBuilder branch(String branch) { this.branch = branch; return this; }
        public RegisterRequestBuilder year(String year) { this.year = year; return this; }
        public RegisterRequestBuilder collegeId(MultipartFile file) { this.collegeId = file; return this; }
        public RegisterRequestBuilder aadhar(MultipartFile file) { this.aadhar = file; return this; }

        public RegisterRequest build() {
            return new RegisterRequest(name, email, mobile, password, branch, year, collegeId, aadhar);
        }
    }

    public static RegisterRequestBuilder builder() {
        return new RegisterRequestBuilder();
    }
}
