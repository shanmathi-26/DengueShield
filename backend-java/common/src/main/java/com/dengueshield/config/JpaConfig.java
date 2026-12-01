package com.dengueshield.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@Configuration
@Profile("mysql")
@EnableJpaRepositories(basePackages = "com.dengueshield.repository.jpa")
public class JpaConfig {
}
