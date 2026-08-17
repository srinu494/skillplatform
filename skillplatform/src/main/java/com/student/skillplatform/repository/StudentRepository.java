package com.student.skillplatform.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student.skillplatform.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
