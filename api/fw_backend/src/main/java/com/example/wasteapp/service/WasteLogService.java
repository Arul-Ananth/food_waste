package com.example.wasteapp.service;

import com.example.wasteapp.model.User;
import com.example.wasteapp.model.WasteLog;
import com.example.wasteapp.repository.UserRepository;
import com.example.wasteapp.repository.WasteLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class WasteLogService {

    @Autowired
    private WasteLogRepository wasteLogRepository;

    @Autowired
    private UserRepository userRepository;


    public WasteLog save(WasteLog wasteLog) {
        return wasteLogRepository.save(wasteLog);
    }

    // Create a new waste log
    public WasteLog createWasteLog(WasteLog log) {
        return wasteLogRepository.save(log);
    }

    // Get all logs for a specific user
    public List<WasteLog> getWasteLogsByUser(User user) {
        return wasteLogRepository.findByUser(user);
    }

    // Get logs by user and date range
    public List<WasteLog> getWasteLogsByUserAndDateRange(User user, LocalDate startDate, LocalDate endDate) {
        return wasteLogRepository.findByUserAndDateBetween(user, startDate, endDate);
    }

    // Get logs for all users in a date range
    public List<WasteLog> getAllWasteLogsByDateRange(LocalDate startDate, LocalDate endDate) {
        return wasteLogRepository.findAllByDateBetween(startDate, endDate);
    }

    // Delete a log by ID
    public void deleteWasteLog(int id) {
        wasteLogRepository.deleteById(id);
    }

    // ======== Analytics Methods Below ======== //

    public double calculateTotalForPeriod(String range) {
        LocalDate now = LocalDate.now();
        LocalDate startDate = calculateStartDate(range);
        List<WasteLog> logs = wasteLogRepository.findAllByDateBetween(startDate, now);
        return logs.stream().mapToDouble(WasteLog::getWeight).sum();
    }

    public double calculateTotalForUserAndPeriod(int userId, String range) {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            throw new IllegalArgumentException("User not found with ID: " + userId);
        }

        LocalDate now = LocalDate.now();
        LocalDate startDate = calculateStartDate(range);
        List<WasteLog> logs = wasteLogRepository.findByUserAndDateBetween(user, startDate, now);
        return logs.stream().mapToDouble(WasteLog::getWeight).sum();
    }

    public List<Map<String, Object>> calculateTotalsForAllUsers(String range) {
        LocalDate now = LocalDate.now();
        LocalDate startDate = calculateStartDate(range);

        List<User> users = userRepository.findAll();
        List<Map<String, Object>> results = new ArrayList<>();

        for (User user : users) {
            List<WasteLog> logs = wasteLogRepository.findByUserAndDateBetween(user, startDate, now);
            double total = logs.stream().mapToDouble(WasteLog::getWeight).sum();

            Map<String, Object> userResult = new HashMap<>();
            userResult.put("userId", user.getId());
            userResult.put("userName", user.getName());
            userResult.put("totalWaste", total);

            results.add(userResult);
        }

        return results;
    }

    // Utility method
    private LocalDate calculateStartDate(String range) {
        LocalDate now = LocalDate.now();
        switch (range.toLowerCase()) {
            case "weekly":
                return now.minusWeeks(1);
            case "monthly":
                return now.minusMonths(1);
            case "yearly":
                return now.minusYears(1);
            default:
                throw new IllegalArgumentException("Invalid range: " + range);
        }
    }
}
