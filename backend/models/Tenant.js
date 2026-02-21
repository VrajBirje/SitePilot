import mongoose from 'mongoose';

const TenantSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    slug:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: '' },
    logo:        { type: String, default: null },
    ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status:      { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

// Index for fast lookups
TenantSchema.index({ slug: 1 });
TenantSchema.index({ ownerUserId: 1 });

const Tenant = mongoose.model('Tenant', TenantSchema);
export default Tenant;
