package com.example.backend16.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.backend16.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByNameContaining(String name);
}