package com.c99.mock_project.exceptions;

import com.c99.mock_project.models.ApiResponse;
import com.c99.mock_project.models.ErrorResponse;
import com.c99.mock_project.constants.LoggingConstants;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.modelmapper.ModelMapper;
import org.slf4j.Logger;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.context.request.WebRequest;

import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class GlobalExceptionHandlerTests {

//    @InjectMocks
//    private GlobalExceptionHandler globalExceptionHandler;
//
//    @Mock
//    private ModelMapper modelMapper;
//
//    @Mock
//    private Logger logger;
//
//    @Mock
//    private WebRequest request;
//
//    @BeforeEach
//    void setUp() {
//        // This will allow us to inject mocks into the GlobalExceptionHandler
//        globalExceptionHandler = new GlobalExceptionHandler();
//        globalExceptionHandler.setModelMapper(modelMapper);
//    }
//
//    @Test
//    public void testHandleResourceNotFoundException() {
//        // Arrange
//        ResourceNotFoundException ex = new ResourceNotFoundException("Resource not found");
//        when(modelMapper.map(any(), eq(ErrorResponse.class))).thenReturn(new ErrorResponse());
//        when(request.getDescription(false)).thenReturn("some/path");
//
//        // Act
//        ResponseEntity<ApiResponse<Void>> responseEntity = globalExceptionHandler.handleResourceNotFoundException(ex, request);
//
//        // Assert
//        verify(logger).error("Resource Not Found Exception: {}", ex.getMessage(), ex);
//        verify(logger).error(LoggingConstants.ERROR_RESPONSE_LOG, any(ApiResponse.class));
//        verify(modelMapper).map(any(), eq(ErrorResponse.class));
//        assert responseEntity.getStatusCode() == HttpStatus.NOT_FOUND;
//        assert responseEntity.getBody().getData() == null;
//    }
//
//    @Test
//    public void testHandleBadRequestException() {
//        // Arrange
//        MethodArgumentNotValidException ex = mock(MethodArgumentNotValidException.class);
//        when(ex.getBindingResult().getFieldErrors()).thenReturn(List.of());
//        when(modelMapper.map(any(), eq(ErrorResponse.class))).thenReturn(new ErrorResponse());
//        when(request.getDescription(false)).thenReturn("some/path");
//
//        // Act
//        ResponseEntity<ApiResponse<Void>> responseEntity = globalExceptionHandler.handleBadRequestException(ex, request);
//
//        // Assert
//        verify(logger).error("Bad Request Exception: {}", ex.getMessage(), ex);
//        verify(logger).error(LoggingConstants.ERROR_RESPONSE_LOG, any(ApiResponse.class));
//        assert responseEntity.getStatusCode() == HttpStatus.BAD_REQUEST;
//    }
//
//    @Test
//    public void testHandleGeneralException() {
//        // Arrange
//        Exception ex = new Exception("An unexpected error occurred");
//        when(modelMapper.map(any(), eq(ErrorResponse.class))).thenReturn(new ErrorResponse());
//        when(request.getDescription(false)).thenReturn("some/path");
//
//        // Act
//        ResponseEntity<ApiResponse<Void>> responseEntity = globalExceptionHandler.handleGeneralException(ex, request);
//
//        // Assert
//        verify(logger).error("General Exception: {}", ex.getMessage(), ex);
//        verify(logger).error(LoggingConstants.ERROR_RESPONSE_LOG, any(ApiResponse.class));
//        assert responseEntity.getStatusCode() == HttpStatus.INTERNAL_SERVER_ERROR;
//    }
}
