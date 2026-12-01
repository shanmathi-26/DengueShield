package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "ai_predictions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AIPrediction {
    @Id
    private String id;

    @Field("user_id")
    private Long userId;

    @Field("risk_level")
    private String riskLevel;

    private Double probability;

    @Field("prediction_data")
    private String predictionData; // Store prediction request variables as JSON string

    @Builder.Default
    @Field("created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
