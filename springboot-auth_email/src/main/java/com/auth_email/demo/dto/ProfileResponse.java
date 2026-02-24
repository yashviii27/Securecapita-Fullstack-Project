package com.auth_email.demo.dto;

public class ProfileResponse {

    private String firstName;
    private String lastName;
    private String email;

    private String phone;
    private String address;
    private String jobTitle;
    private String bio;
    private String photo;

    public ProfileResponse(
            String firstName,
            String lastName,
            String email,
            String phone,
            String address,
            String jobTitle,
            String bio,
            String photo
    ) {

        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;

        this.phone = phone;
        this.address = address;
        this.jobTitle = jobTitle;
        this.bio = bio;
        this.photo = photo;
    }

    public String getFirstName() { return firstName; }

    public String getLastName() { return lastName; }

    public String getEmail() { return email; }

    public String getPhone() { return phone; }

    public String getAddress() { return address; }

    public String getJobTitle() { return jobTitle; }

    public String getBio() { return bio; }

    public String getPhoto() { return photo; }
}
