package com.forest.sentinel.service;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import io.github.cdimascio.dotenv.Dotenv;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class TwilioService {

    private String twilioPhoneNumber;
    private String personalPhoneNumber;

    @PostConstruct
    public void init() {
        try {
            Dotenv dotenv = Dotenv.configure().directory("../").ignoreIfMissing().load();
            String accountSid = dotenv.get("TWILIO_ACCOUNT_SID");
            String authToken = dotenv.get("TWILIO_AUTH_TOKEN");
            this.twilioPhoneNumber = dotenv.get("TWILIO_PHONE_NUMBER");
            this.personalPhoneNumber = dotenv.get("PERSONAL_PHONE_NUMBER");

            if (accountSid != null && authToken != null) {
                Twilio.init(accountSid, authToken);
                log.info("Twilio initialized successfully.");
            } else {
                log.warn("Twilio credentials not found in .env. SMS alerts will be disabled.");
            }
        } catch (Exception e) {
            log.error("Failed to initialize Twilio: {}", e.getMessage());
        }
    }

    public void sendEmergencyAlert(String messageBody) {
        if (twilioPhoneNumber == null || personalPhoneNumber == null) {
            log.warn("Cannot send SMS: Phone numbers are not configured in .env");
            return;
        }

        try {
            Message message = Message.creator(
                    new PhoneNumber(personalPhoneNumber),
                    new PhoneNumber(twilioPhoneNumber),
                    messageBody
            ).create();

            log.info("Emergency SMS sent! SID: {}", message.getSid());
        } catch (Exception e) {
            log.error("Failed to send SMS alert: {}", e.getMessage());
        }
    }
}
