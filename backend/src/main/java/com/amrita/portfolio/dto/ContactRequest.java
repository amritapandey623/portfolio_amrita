package com.amrita.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 120)
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Valid email is required")
        @Size(max = 254)
        String email,

        @NotBlank(message = "Message is required")
        @Size(max = 5000)
        String message
) {
}
