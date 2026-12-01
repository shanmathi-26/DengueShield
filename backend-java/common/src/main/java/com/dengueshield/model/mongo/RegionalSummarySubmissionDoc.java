package com.dengueshield.model.mongo;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;

@Document(collection = "regional_summary_submissions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegionalSummarySubmissionDoc {
    @Id
    private String id;

    @Field("manager_id")
    private String managerId;

    @Field("manager_name")
    private String managerName;

    private String region;

    @Field("summary_content")
    private String summaryContent;

    @Field("summary_hash")
    private String summaryHash;

    @Field("generated_at")
    private LocalDateTime generatedAt;

    @Field("submitted_at")
    private LocalDateTime submittedAt;

    private String status;
}
