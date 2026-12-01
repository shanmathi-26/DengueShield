package com.dengueshield.model.mongo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.*;
import java.time.LocalDateTime;

@Document(collection = "districts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DistrictDoc {
    @Id
    private String id;
    private String name;
    private String state;
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
