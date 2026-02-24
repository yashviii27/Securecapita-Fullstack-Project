package com.auth_email.demo.dto;

public class ProfileUpdateRequest {

    private String phone;
    private String address;
    private String jobTitle;
    private String bio;

    public String getPhone() { return phone; }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() { return address; }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getJobTitle() { return jobTitle; }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getBio() { return bio; }

    public void setBio(String bio) {
        this.bio = bio;
    }
}
