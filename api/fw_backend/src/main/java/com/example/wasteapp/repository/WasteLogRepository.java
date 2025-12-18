package com.example.wasteapp.repository;

import com.example.wasteapp.model.WasteLog;
import com.example.wasteapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface WasteLogRepository extends JpaRepository<WasteLog, Integer> {
    List<WasteLog> findByUser(User user);
    List<WasteLog> findByUserAndDateBetween(User user, LocalDate start, LocalDate end);
    List<WasteLog> findByDateBetween(LocalDate start, LocalDate end);
    List<WasteLog> findAllByDateBetween(LocalDate startDate, LocalDate endDate);


}
