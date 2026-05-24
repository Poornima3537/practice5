package com.example.practice5.dto;

import com.example.practice5.entity.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class AuthResponse {

    private Long userId;
    private String name;
    private String email;
    private String phone;
    private Role role;
}