package com.example.wasteapp.controller;

import com.example.wasteapp.model.User;
import com.example.wasteapp.model.WasteLog;
import com.example.wasteapp.service.UserService;
import com.example.wasteapp.service.WasteLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/waste")
@CrossOrigin
public class WasteLogController {
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("dd-MM-yyyy");


    @Autowired
    private WasteLogService wasteLogService;

    @Autowired
    private UserService userService;

    @PostMapping
    public ResponseEntity<?> logWaste(@RequestBody WasteLog wasteLog) {
        try {
            WasteLog saved = wasteLogService.save(wasteLog);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            e.printStackTrace(); // see error in logs
            return ResponseEntity.badRequest().body("Invalid request: " + e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public List<WasteLog> getUserWasteLogs(@PathVariable int userId) {
        User user = userService.getUserById(userId).orElse(null);
        return wasteLogService.getWasteLogsByUser(user);
    }

    @GetMapping("/user/{userId}/range")
    public List<WasteLog> getUserWasteLogsByDateRange(
            @PathVariable int userId,
            @RequestParam String startDate,
            @RequestParam String endDate) {

        User user = userService.getUserById(userId).orElse(null);
        return wasteLogService.getWasteLogsByUserAndDateRange(
                user,
                LocalDate.parse(startDate, DATE_FORMATTER),
                LocalDate.parse(endDate, DATE_FORMATTER));
    }

    @GetMapping("/all/range")
    public List<WasteLog> getAllWasteLogsByDateRange(
            @RequestParam String startDate,
            @RequestParam String endDate) {

        return wasteLogService.getAllWasteLogsByDateRange(
                LocalDate.parse(startDate, DATE_FORMATTER),
                LocalDate.parse(endDate, DATE_FORMATTER));

    }

    @DeleteMapping("/{id}")
    public void deleteWasteLog(@PathVariable int id) {
        wasteLogService.deleteWasteLog(id);
    }

    @GetMapping("/analytics")
    public Map<String, Object> getOverallAnalytics() {
        Map<String, Object> response = new HashMap<>();
        response.put("weeklyTotal", wasteLogService.calculateTotalForPeriod("weekly"));
        response.put("monthlyTotal", wasteLogService.calculateTotalForPeriod("monthly"));
        response.put("yearlyTotal", wasteLogService.calculateTotalForPeriod("yearly"));
        return response;
    }

    @GetMapping("/user-analytics")
    public Map<String, Object> getUserAnalytics(
            @RequestParam int userId,
            @RequestParam String range) {
        Map<String, Object> response = new HashMap<>();
        double total = wasteLogService.calculateTotalForUserAndPeriod(userId, range);
        response.put("range", range);
        response.put("totalWaste", total);
        return response;
    }

    @GetMapping("/group-analytics")
    public List<Map<String, Object>> getGroupAnalytics(@RequestParam String range) {
        return wasteLogService.calculateTotalsForAllUsers(range);
    }







}
