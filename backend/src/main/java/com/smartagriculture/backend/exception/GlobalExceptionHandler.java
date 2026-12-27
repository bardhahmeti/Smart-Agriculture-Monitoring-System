package com.smartagriculture.backend.exception;

import com.smartagriculture.backend.sensor.SensorNotFoundException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import org.springframework.dao.DataAccessResourceFailureException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.http.converter.HttpMessageNotReadableException;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

        // Handle sensor not found
        @ExceptionHandler(SensorNotFoundException.class)
        public ResponseEntity<Map<String, Object>> handleSensorNotFound(
                        SensorNotFoundException ex) {
                return buildErrorResponse(
                                HttpStatus.NOT_FOUND,
                                ex.getMessage());
        }

        // Handle validation errors
        @ExceptionHandler(MethodArgumentNotValidException.class)
        public ResponseEntity<Map<String, Object>> handleValidationErrors(
                        MethodArgumentNotValidException ex) {
                String message = ex.getBindingResult()
                                .getFieldErrors()
                                .stream()
                                .map(error -> error.getField() + ": " + error.getDefaultMessage())
                                .findFirst()
                                .orElse("Validation failed");

                return buildErrorResponse(
                                HttpStatus.BAD_REQUEST,
                                message);
        }

        // Handle database connectivity failures
        @ExceptionHandler({
                        DataAccessResourceFailureException.class,
                        CannotGetJdbcConnectionException.class
        })
        public ResponseEntity<Map<String, Object>> handleDatabaseFailure(
                        Exception ex) {
                return buildErrorResponse(
                                HttpStatus.SERVICE_UNAVAILABLE,
                                "Database is temporarily unavailable. Please try again later.");
        }

        // Handle malformed JSON requests
        @ExceptionHandler(HttpMessageNotReadableException.class)
        public ResponseEntity<Map<String, Object>> handleMalformedJson(
                        HttpMessageNotReadableException ex) {
                return buildErrorResponse(
                                HttpStatus.BAD_REQUEST,
                                "Invalid JSON request body");
        }

        // Handle invalid business arguments
        @ExceptionHandler(IllegalArgumentException.class)
        public ResponseEntity<Map<String, Object>> handleIllegalArgument(
                        IllegalArgumentException ex) {
                return buildErrorResponse(
                                HttpStatus.BAD_REQUEST,
                                ex.getMessage());
        }

        // Handle unexpected errors
        @ExceptionHandler(Exception.class)
        public ResponseEntity<Map<String, Object>> handleGeneralException(
                        Exception ex) {
                return buildErrorResponse(
                                HttpStatus.INTERNAL_SERVER_ERROR,
                                "An unexpected error occurred");
        }

        // Common error response format
        private ResponseEntity<Map<String, Object>> buildErrorResponse(
                        HttpStatus status,
                        String message) {
                Map<String, Object> body = new HashMap<>();

                body.put("timestamp", LocalDateTime.now().toString());
                body.put("status", status.value());
                body.put("error", status.getReasonPhrase());
                body.put("message", message);

                return ResponseEntity
                                .status(status)
                                .body(body);
        }
}