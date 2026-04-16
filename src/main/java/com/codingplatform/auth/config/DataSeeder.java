package com.codingplatform.auth.config;

import com.codingplatform.auth.entity.Role;
import com.codingplatform.auth.entity.User;
import com.codingplatform.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        boolean exists = userRepository.findByUsername("admin").isPresent();
        if (!exists) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@platform.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ROLE_ADMIN);
            userRepository.save(admin);
        }

        boolean tomExists = userRepository.findByUsername("tom").isPresent();
        if (!tomExists) {
            User tom = new User();
            tom.setUsername("tom");
            tom.setEmail("tom@platform.com");
            tom.setPassword(passwordEncoder.encode("ONS TOM FF"));
            tom.setRole(Role.ROLE_USER);
            userRepository.save(tom);
        }
    }
}

