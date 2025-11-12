package com.insurance.claims.controller;

import com.insurance.claims.model.Claim;
import com.insurance.claims.service.ClaimService;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173") // allow frontend port
@RestController
@RequestMapping("/api/claims")
public class ClaimController {

    private final ClaimService service;

    public ClaimController(ClaimService service) {
        this.service = service;
    }

    @PostMapping
    public Claim createClaim(@RequestBody Claim claim) {
        return service.saveClaim(claim);
    }
}
