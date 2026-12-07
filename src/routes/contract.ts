import { Router } from 'express';
import * as contractController from '../controllers/contract.ts';
import { authenticate } from '../middlewares/auth.ts';

const router = Router();

// Apply authentication to all contract endpoints
router.use(authenticate);

// Create contract
router.post('/', contractController.createContract);

// Get all contracts
router.get('/', contractController.getAllContracts);

// Get contract by ID
router.get('/:id', contractController.getContractById);

// Update contract
router.put('/:id', contractController.updateContract);

// Archive or reactivate contract
router.patch('/:id/status', contractController.toggleContractStatus);

export default router;