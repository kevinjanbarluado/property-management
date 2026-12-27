import { v4 as uuidv4 } from 'uuid';
import type { CreatePropertyAgentRequest, PropertyAgent, UpdatePropertyAgentRequest } from './types/propertyAgent.js';
import type { Property, PropertyInput } from './types/property.js';

export class StoreError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// In-memory storage: everything resets when the server restarts
let agents: PropertyAgent[] = [];
let properties: Property[] = [];

export const resetStore = (): void => {
  agents = [];
  properties = [];
};

const stamp = () => {
  const now = new Date();
  return { id: uuidv4(), createdAt: now, updatedAt: now };
};

const assertEmailIsFree = (email: string, ownId?: string): void => {
  const taken = agents.some((agent) => agent.id !== ownId && agent.email.toLowerCase() === email.toLowerCase());
  if (taken) throw new StoreError(409, 'Email already exists');
};

const assertAgentExists = (id: string): void => {
  if (!getAgent(id)) throw new StoreError(400, 'Agent not found');
};

// Agents
export const getAllAgents = (): PropertyAgent[] => agents;

export const getAgent = (id: string): PropertyAgent | undefined => agents.find((agent) => agent.id === id);

export const createAgent = (data: CreatePropertyAgentRequest): PropertyAgent => {
  assertEmailIsFree(data.email);
  const agent = { ...data, ...stamp() };
  agents.push(agent);
  return agent;
};

export const updateAgent = (id: string, data: UpdatePropertyAgentRequest): PropertyAgent | undefined => {
  const agent = getAgent(id);
  if (!agent) return undefined;
  if (data.email) assertEmailIsFree(data.email, id);
  return Object.assign(agent, data, { updatedAt: new Date() });
};

export const deleteAgent = (id: string): boolean => {
  const count = properties.filter((property) => property.agentId === id).length;
  if (count > 0) {
    throw new StoreError(409, `This agent still has ${count} ${count === 1 ? 'property' : 'properties'}. Assign them to another agent first.`);
  }
  const before = agents.length;
  agents = agents.filter((agent) => agent.id !== id);
  return agents.length < before;
};

// Properties
export const getAllProperties = (): Property[] => properties;

export const getProperty = (id: string): Property | undefined => properties.find((property) => property.id === id);

export const createProperty = (data: PropertyInput): Property => {
  assertAgentExists(data.agentId);
  const property = { ...data, ...stamp() };
  properties.push(property);
  return property;
};

export const updateProperty = (id: string, data: Partial<PropertyInput>): Property | undefined => {
  const property = getProperty(id);
  if (!property) return undefined;
  if (data.agentId) assertAgentExists(data.agentId);
  return Object.assign(property, data, { updatedAt: new Date() });
};

export const deleteProperty = (id: string): boolean => {
  const before = properties.length;
  properties = properties.filter((property) => property.id !== id);
  return properties.length < before;
};
