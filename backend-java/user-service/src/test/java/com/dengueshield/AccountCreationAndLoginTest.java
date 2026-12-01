package com.dengueshield;

import com.dengueshield.model.User;
import com.dengueshield.repository.jpa.UserRepository;
import com.dengueshield.service.IAuthService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

@SpringBootTest(classes = UserServiceApplication.class)
@ActiveProfiles("mysql")
@TestPropertySource(locations = "classpath:application-test.properties")
@AutoConfigureMockMvc
public class AccountCreationAndLoginTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private IAuthService authService;

    @BeforeEach
    public void cleanup() {
        // Clean up previous test users if any
        userRepository.findByEmail("officertest01@dengueshield.com").ifPresent(userRepository::delete);
        userRepository.findByEmail("managertest01@dengueshield.com").ifPresent(userRepository::delete);
        userRepository.findByOfficerId("OFF-T01").ifPresent(userRepository::delete);
        userRepository.findByManagerId("MGR-T01").ifPresent(userRepository::delete);
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testAdminCreatesOfficerAndManagerSuccess() throws Exception {
        // 1. Admin creates Health Officer successfully
        mockMvc.perform(post("/api/users/officer")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"offic_id\":\"OFF-T01\",\"officer_id\":\"OFF-T01\",\"name\":\"Officer Test\",\"email\":\"officertest01@dengueshield.com\",\"password\":\"password123\",\"phone\":\"9000000088\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Health Officer account created successfully."));

        // Verify row exists in DB
        Optional<User> officerOpt = userRepository.findByOfficerId("OFF-T01");
        assertTrue(officerOpt.isPresent());
        User officer = officerOpt.get();
        assertEquals("HEALTH_OFFICER", officer.getRole());
        assertEquals("officertest01@dengueshield.com", officer.getEmail());
        assertNotEquals("password123", officer.getPassword()); // hashed!

        // 2. Duplicate Officer ID check
        mockMvc.perform(post("/api/users/officer")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"officer_id\":\"OFF-T01\",\"name\":\"Officer Dup\",\"email\":\"officerdup@dengueshield.com\",\"password\":\"password123\"}"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Officer ID already exists."));

        // 3. Duplicate Email check
        mockMvc.perform(post("/api/users/officer")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"officer_id\":\"OFF-T02\",\"name\":\"Officer Dup Email\",\"email\":\"officertest01@dengueshield.com\",\"password\":\"password123\"}"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Email already registered."));

        // 4. Admin creates Manager successfully
        mockMvc.perform(post("/api/users/manager")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"manager_id\":\"MGR-T01\",\"name\":\"Manager Test\",\"email\":\"managertest01@dengueshield.com\",\"password\":\"password123\",\"phone\":\"9000000089\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.message").value("Manager account created successfully."));

        // Verify row exists in DB
        Optional<User> managerOpt = userRepository.findByManagerId("MGR-T01");
        assertTrue(managerOpt.isPresent());
        User manager = managerOpt.get();
        assertEquals("MANAGER", manager.getRole());
        assertEquals("managertest01@dengueshield.com", manager.getEmail());

        // 5. Duplicate Manager ID check
        mockMvc.perform(post("/api/users/manager")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"manager_id\":\"MGR-T01\",\"name\":\"Manager Dup\",\"email\":\"managerdup@dengueshield.com\",\"password\":\"password123\"}"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Manager ID already exists."));
    }

    @Test
    @WithMockUser(roles = "CITIZEN")
    public void testNonAdminCreateRejected() throws Exception {
        // Citizen role attempts to create officer
        mockMvc.perform(post("/api/users/officer")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"officer_id\":\"OFF-T99\",\"name\":\"Officer Test\",\"email\":\"officer99@dengueshield.com\",\"password\":\"password123\"}"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    public void testLoginValidationFlows() throws Exception {
        // Seed test accounts first
        mockMvc.perform(post("/api/users/officer")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"officer_id\":\"OFF-T01\",\"name\":\"Officer Test\",\"email\":\"officertest01@dengueshield.com\",\"password\":\"password123\"}"));
        
        mockMvc.perform(post("/api/users/manager")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"manager_id\":\"MGR-T01\",\"name\":\"Manager Test\",\"email\":\"managertest01@dengueshield.com\",\"password\":\"password123\"}"));

        // A. Health Officer Login SUCCESS
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"officertest01@dengueshield.com\",\"password\":\"password123\",\"employee_id\":\"OFF-T01\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.token").exists())
                .andExpect(jsonPath("$.user.role").value("HEALTH_OFFICER"));

        // B. Health Officer Login WRONG ID -> FAILURE
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"officertest01@dengueshield.com\",\"password\":\"password123\",\"employee_id\":\"WRONG-ID\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Invalid Officer ID"));

        // C. Health Officer Login WRONG EMAIL -> FAILURE
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"wrongemail@dengueshield.com\",\"password\":\"password123\",\"employee_id\":\"OFF-T01\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Invalid email or password"));

        // D. Health Officer Login WRONG PASSWORD -> FAILURE
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"officertest01@dengueshield.com\",\"password\":\"wrongpassword\",\"employee_id\":\"OFF-T01\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Invalid email or password"));

        // E. Manager Login SUCCESS
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"managertest01@dengueshield.com\",\"password\":\"password123\",\"employee_id\":\"MGR-T01\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.token").exists())
                .andExpect(jsonPath("$.user.role").value("MANAGER"));

        // F. Manager Login WRONG ID -> FAILURE
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"managertest01@dengueshield.com\",\"password\":\"password123\",\"employee_id\":\"WRONG-MGR\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Invalid Manager ID"));
    }
}
