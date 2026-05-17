package com.forest.sentinel.controller;

import com.forest.sentinel.entity.FireEvent;
import com.forest.sentinel.repository.FireEventRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*") // In production, replace with frontend URL
public class DashboardController {

    private final FireEventRepository repository;

    public DashboardController(FireEventRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/latest")
    public List<FireEvent> getLatestEvents() {
        return repository.findTop10ByOrderByTimestampDesc();
    }
}
