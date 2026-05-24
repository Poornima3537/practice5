package com.example.practice5.dto;

import com.example.practice5.entity.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class RegisterRequest {

    private String name;
    private String email;
    private String password;
    private String phone;
    private Role role;
}