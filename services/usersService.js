const User = require('../models/Users');

class UsersService {
  async getAll() {
    return await User.find().sort({ id: 1 });
  }

  async getById(id) {
    const user = await User.findOne({ id: Number(id) });
    if (!user) {
      const e = new Error('User Not Found');
      e.status = 404;
      throw e;
    }
    return user;
  }

  async create(data) {
    const { name, username, password } = data;

    if (!name || !username || !password) {
      const e = new Error('name, username y password son requeridos');
      e.status = 400;
      throw e;
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      const e = new Error('Username already exists');
      e.status = 409;
      throw e;
    }

    const newUser = new User({ name, username, password });
    return await newUser.save();
  }

  async update(id, changes) {
    const updated = await User.findOneAndUpdate(
      { id: Number(id) },
      { $set: changes },
      { new: true, runValidators: true }
    );
    if (!updated) {
      const e = new Error('User Not Found');
      e.status = 404;
      throw e;
    }
    return updated;
  }

  async updateFull(id, data) {
    const { name, username, password } = data;
    if (!name || !username || !password) {
      const e = new Error('name, username y password son requeridos');
      e.status = 400;
      throw e;
    }

    const existingUser = await User.findOne({ username, id: { $ne: Number(id) } });
    if (existingUser) {
      const e = new Error('Username already exists');
      e.status = 409;
      throw e;
    }

    const updated = await User.findOneAndUpdate(
      { id: Number(id) },
      { name, username, password },
      { new: true, runValidators: true }
    );
    if (!updated) {
      const e = new Error('User Not Found');
      e.status = 404;
      throw e;
    }
    return updated;
  }

  async delete(id) {
    const deleted = await User.findOneAndDelete({ id: Number(id) });
    if (!deleted) {
      const e = new Error('User Not Found');
      e.status = 404;
      throw e;
    }
    return deleted;
  }
}

module.exports = UsersService;