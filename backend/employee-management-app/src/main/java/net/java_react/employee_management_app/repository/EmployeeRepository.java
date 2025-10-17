package net.java_react.employee_management_app.repository;

import net.java_react.employee_management_app.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
}
