import type { NextFunction, Request, Response } from 'express';
import { PROPERTY_STATUSES, PROPERTY_TYPES } from '../types/property.js';

export interface ValidationRule {
  field: string;
  type: 'string' | 'email' | 'phone' | 'uuid' | 'number' | 'integer';
  maxLength?: number;
  max?: number;
  oneOf?: readonly string[];
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s\-()]{10,}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const problemWith = (value: unknown, rule: ValidationRule): string | null => {
  if (value === '' || value === null || value === undefined) return 'is required';

  if (rule.type === 'number' || rule.type === 'integer') {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 'must be a number';
    if (rule.type === 'integer' && !Number.isInteger(value)) return 'must be a whole number';
    if (value < 0) return 'must be 0 or more';
    if (rule.max !== undefined && value > rule.max) return `must be no more than ${rule.max}`;
    return null;
  }

  if (typeof value !== 'string') return 'must be a string';
  if (rule.type === 'email' && !EMAIL.test(value)) return 'must be a valid email address';
  if (rule.type === 'phone' && !PHONE.test(value)) return 'must be a valid phone number';
  if (rule.type === 'uuid' && !UUID.test(value)) return 'must be a valid UUID';
  if (rule.maxLength && value.length > rule.maxLength) return `must be no more than ${rule.maxLength} characters long`;
  if (rule.oneOf && !rule.oneOf.includes(value)) return `must be one of: ${rule.oneOf.join(', ')}`;
  return null;
};

const clean = (value: unknown): unknown => (typeof value === 'string' ? value.trim().replace(/[<>]/g, '') : value);

/**
 * Cleans the body, keeps only known fields, and answers 400 if any are wrong.
 * With `partial`, fields may be left out, but the ones sent must be valid.
 */
export const validate = (rules: ValidationRule[], { partial = false } = {}) =>
  (req: Request, res: Response, next: NextFunction) => {
    const input = req.body ?? {};
    const body: Record<string, unknown> = {};
    const details: string[] = [];

    for (const rule of rules) {
      const value = clean(input[rule.field]);
      if (partial && value === undefined) continue;
      const problem = problemWith(value, rule);
      if (problem) details.push(`${rule.field} ${problem}`);
      else body[rule.field] = value;
    }

    if (details.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        message: 'Please check your input data',
        details,
      });
    }

    req.body = body;
    next();
  };

export const agentRules: ValidationRule[] = [
  { field: 'firstName', type: 'string', maxLength: 50 },
  { field: 'lastName', type: 'string', maxLength: 50 },
  { field: 'email', type: 'email', maxLength: 100 },
  { field: 'mobileNumber', type: 'phone', maxLength: 20 },
];

export const propertyRules: ValidationRule[] = [
  { field: 'agentId', type: 'uuid' },
  { field: 'address', type: 'string', maxLength: 120 },
  { field: 'type', type: 'string', oneOf: PROPERTY_TYPES },
  { field: 'bedrooms', type: 'integer', max: 50 },
  { field: 'bathrooms', type: 'number', max: 50 },
  { field: 'rentAmount', type: 'number', max: 100_000_000 },
  { field: 'status', type: 'string', oneOf: PROPERTY_STATUSES },
];
