package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "hotspots")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HotspotDoc {
    @Id
    private String id;
    private String name;
    private Double latitude;
    private Double longitude;
    
    @Builder.Default
    @Field("risk_level")
    private String riskLevel = "Medium";

    @Builder.Default
    @Field("cases_count")
    private Integer casesCount = 0;

    @Builder.Default
    private Double radius = 500.0;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
