package com.neurotwin.app.repository;

import com.neurotwin.app.entity.NotificationItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NotificationRepository extends JpaRepository<NotificationItem, Long> {}
