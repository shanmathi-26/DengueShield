package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "wards")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WardDoc {
    @Id
    private String id;
    private String name;
    private String city;
    private Integer population;
    private Double latitude;
    private Double longitude;
    
    @Field("district_id")
    private String districtId;
    
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
