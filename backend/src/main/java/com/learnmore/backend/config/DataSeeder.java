package com.learnmore.backend.config;

import com.learnmore.backend.model.Role;
import com.learnmore.backend.model.User;
import com.learnmore.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Seed default Admin User if not exists
        if (userRepository.findByEmail("admin@learnmore.com") == null) {
            User admin = new User();
            admin.setName("Master Admin");
            admin.setEmail("admin@learnmore.com");
            admin.setPassword("admin123");
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
            System.out.println("Default admin user created: admin@learnmore.com / admin123");
        }
    }
}
