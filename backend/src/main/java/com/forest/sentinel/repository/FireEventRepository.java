package com.forest.sentinel.repository;

import com.forest.sentinel.entity.FireEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FireEventRepository extends JpaRepository<FireEvent, Long> {
    List<FireEvent> findTop10ByOrderByTimestampDesc();
}
