package com.example.voyage.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class SecurityConfig {

    // 📋 Liste des endpoints publics
    private static final List<String> PUBLIC_ENDPOINTS = Arrays.asList(
        "/api/auth/**",
        "/api/public/**", 
        "/api/users/**",
        "/api/flights/**",
        "/api/hotels/**",
        "/api/trains/**",
        "/api/cars/**",           // ✅ Nouveaux endpoints voitures
        "/api/stations/**",
        "/api/bookings/public/**",
        "/oauth2/**",
        "/error"
    );

    // 📋 Liste des endpoints protégés
    private static final List<String> PROTECTED_ENDPOINTS = Arrays.asList(
        "/api/bookings/**",
        "/api/user/**", 
        "/api/admin/**"
    );

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors(c -> c.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth
                // 🔓 Routes publiques
                .requestMatchers(PUBLIC_ENDPOINTS.toArray(new String[0])).permitAll()
                
                // 🔒 Routes protégées
                .requestMatchers(PROTECTED_ENDPOINTS.toArray(new String[0])).authenticated()
                
                // 🔓 Pour développement
                .anyRequest().permitAll()
            )

            // OAuth2 login
            .oauth2Login(oauth2 -> oauth2
                .defaultSuccessUrl("http://localhost:4200/profil", true)
            )

            // Déconnexion
            .logout(logout -> logout
                .logoutSuccessUrl("http://localhost:4200")
                .invalidateHttpSession(true)
                .deleteCookies("JSESSIONID")
            )

            // Désactivation des auth inutilisés
            .httpBasic(httpBasic -> httpBasic.disable())
            .formLogin(formLogin -> formLogin.disable());

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        
        config.setAllowedOriginPatterns(Arrays.asList("http://localhost:4200"));
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        config.setAllowedHeaders(Arrays.asList("*"));
        config.setAllowCredentials(true);
        config.setExposedHeaders(Arrays.asList("Authorization"));
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }
}