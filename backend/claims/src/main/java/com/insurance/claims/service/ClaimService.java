package com.insurance.claims.service;

import com.insurance.claims.model.Claim;
import com.insurance.claims.repository.ClaimRepository;
import org.springframework.stereotype.Service;

@Service
public class ClaimService {

    private final ClaimRepository repo;

    public ClaimService(ClaimRepository repo) {
        this.repo = repo;
    }

    public Claim saveClaim(Claim claim) {
        return repo.save(claim);
    }
}
