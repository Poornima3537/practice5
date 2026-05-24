package com.example.practice5.dto;

import com.example.practice5.entity.RoomStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class RoomResponse {

    private Long roomId;
    private String roomNumber;
    private Integer floorNumber;
    private RoomStatus roomStatus;
}