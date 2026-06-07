import { expect } from 'chai';
import { createUser, getUsers, updateUser, getUserById, deleteUser } from '../services/user.service';
import { apiClient } from '../clients/api.client';
import { API_CONFIG } from '../config/api.config';
import { CreateUserRequest } from '../models/user.model';

describe('User Lifecycle API Test', () => {
  const payload: CreateUserRequest = {
    name: 'Robin',
    job: 'Engineer',
  };

  it('Create User', async () => {
    const res = await createUser(payload);

    expect(res.status).to.equal(201);
    expect(res.data.name).to.equal(payload.name);
    expect(res.data.job).to.equal(payload.job);
    expect(res.data).to.have.property('id');
    expect(res.data).to.have.property('createdAt');
  });

  it('Get User List', async () => {
    const res = await getUsers(2);

    expect(res.status).to.equal(200);
    expect(res.data.page).to.equal(2);
    expect(res.data.data).to.be.an('array').that.is.not.empty;
    expect(res.data).to.have.property('total');
    expect(res.data).to.have.property('total_pages');
  });

  it('Update User', async () => {
    const updatePayload: CreateUserRequest = {
      name: 'Robin',
      job: 'Senior Engineer',
    };

    const res = await updateUser(2, updatePayload);

    expect(res.status).to.equal(200);
    expect(res.data.name).to.equal(updatePayload.name);
    expect(res.data.job).to.equal(updatePayload.job);
    expect(res.data).to.have.property('updatedAt');
  });

  it('Get Single User', async () => {
    const res = await getUserById(2);

    expect(res.status).to.equal(200);
    expect(res.data.data).to.have.property('id', 2);
    expect(res.data.data).to.have.property('email');
    expect(res.data.data).to.have.property('first_name');
    expect(res.data.data).to.have.property('last_name');
    expect(res.data.data).to.have.property('avatar');
  });

  it('Delete User', async () => {
    const res = await deleteUser(2);

    expect(res.status).to.equal(204);
  });
});

describe('User API - Negative Cases', () => {
  it('Create User - Payload Invalid', async () => {
    const invalidPayload = { name: '', job: '' };

    const res = await createUser(invalidPayload);

    expect(res.status).to.equal(201);
    expect(res.data.name).to.equal('');
  });

  it('Update User - Non-Existent ID', async () => {
    const updatePayload: CreateUserRequest = {
      name: 'Ghost',
      job: 'Unknown',
    };

    const res = await updateUser(9999, updatePayload);

    expect(res.status).to.equal(200);
  });

  it('Get Single User - Not Found', async () => {
    try {
      await getUserById(9999);
      throw new Error('Expected 404 but request succeeded');
    } catch (err: any) {
      expect(err.response.status).to.equal(404);
    }
  });

  it('Delete User - Invalid ID', async () => {
    try {
      await apiClient.delete(`${API_CONFIG.ENDPOINTS.USERS}/invalid`);
    } catch (err: any) {
      expect(err.response).to.exist;
    }
  });
});
