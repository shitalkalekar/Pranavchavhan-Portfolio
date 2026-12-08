import dns from 'node:dns';
import mongoose from 'mongoose';

function resolveDbOptions(uri) {
  const options = { serverSelectionTimeoutMS: 10000 };

  // Ensure a named database is used when the connection string omits a path.
  try {
    const normalized = uri.replace(/^mongodb(\+srv)?:\/\//, 'https://');
    const parsed = new URL(normalized);
    if (!parsed.pathname || parsed.pathname === '/') {
      options.dbName = process.env.MONGO_DB_NAME || 'pranav_portfolio';
    }
  } catch {
    // Let Mongoose parse non-standard URIs as-is.
  }

  return options;
}

async function connectWithDnsFallback(uri, options) {
  try {
    await mongoose.connect(uri, options);
  } catch (error) {
    // On some Windows networks, Node's c-ares SRV lookup fails against IPv6 link-local DNS.
    if (uri.startsWith('mongodb+srv://') && /querySrv/i.test(error.message)) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      await mongoose.connect(uri, options);
      return;
    }
    throw error;
  }
}

export async function connectDB({ throwOnError = false } = {}) {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    const msg = 'MONGO_URI is not set.';
    if (throwOnError) {
      throw new Error(msg);
    }
    console.warn(`${msg} Starting server without a database connection.`);
    return false;
  }

  try {
    await connectWithDnsFallback(uri, resolveDbOptions(uri));
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
    return true;
  } catch (error) {
    if (throwOnError) {
      throw error;
    }
    console.warn(`MongoDB connection skipped/failed: ${error.message}`);
    return false;
  }
}
