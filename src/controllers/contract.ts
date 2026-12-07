import { Request, Response } from 'express';
import * as contractService from '../services/contract.ts';
import { CreateContractRequest } from '../../dto/createContractRequest.ts';
import { UpdateContractRequest } from '../../dto/updateContractRequest.ts';


//Create contract controller
export async function createContract(req: Request, res: Response) {
    try {
        const parsed = CreateContractRequest.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid contract data',
                errors: parsed.error.issues
            });
        }

        const employee_id = req.userId;

        if (!employee_id) {
            return res.status(401).json({
                message: 'Unauthorized'
            });
        }

        const contract = await contractService.createContract(
            parsed.data,
            employee_id
        );

        return res.status(201).json({
            message: 'Contract created successfully',
            contract
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Failed to create contract'
        });
    }
}

//get All contracts: 
export async function getAllContracts(req: Request, res: Response) {
    try {
        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 10);

        if ( !Number.isInteger(page) || page <= 0 || !Number.isInteger(limit) || limit <= 0 || limit > 100 ) {
            return res.status(400).json({
                message: 'Invalid pagination parameters'
            });
        }

        const result = await contractService.getAllContracts(
            page,
            limit
        );

        return res.status(200).json(result);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Failed to retrieve contracts'
        });
    }
}

//get contract by id: 
export async function getContractById(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid contract ID'
            });
        }

        const contract = await contractService.getContractById(id);

        if (!contract) {
            return res.status(404).json({
                message: 'Contract not found'
            });
        }

        return res.status(200).json({
            contract
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Failed to retrieve contract'
        });
    }
}


//Update Contract
export async function updateContract(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid contract ID'
            });
        }

        const parsed = UpdateContractRequest.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                message: 'Invalid contract data',
                errors: parsed.error.issues
            });
        }

        const contract = await contractService.updateContract(
            id,
            parsed.data
        );

        if (!contract) {
            return res.status(404).json({
                message: 'Contract not found'
            });
        }

        return res.status(200).json({
            message: 'Contract updated successfully',
            contract
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Failed to update contract'
        });
    }
}

//Toggle Contract Status
export async function toggleContractStatus(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid contract ID'
            });
        }

        const contract = await contractService.toggleContractStatus(id);

        if (!contract) {
            return res.status(404).json({
                message: 'Contract not found'
            });
        }

        return res.status(200).json({
            message: contract.status === 'inactive'
                ? 'Contract archived successfully'
                : 'Contract reactivated successfully',
            contract
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Failed to change contract status'
        });
    }
}