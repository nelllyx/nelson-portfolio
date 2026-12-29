// Decorative backend code shown faintly behind the hero, in the spirit of the projects below
const HERO_CODE = `// secrets.service.js
import { decrypt } from "./crypto.js";
import { audit } from "./audit.js";

export async function issueSecret({ tenantId, jobId, secretId }) {
  const job = await jobs.findOne({ id: jobId, tenantId });
  if (!job) throw new NotFoundError("job");

  const secret = await vault.get(tenantId, secretId);
  if (!secret.allowedJobs.includes(job.type)) {
    await audit.denied({ tenantId, jobId, secretId });
    throw new ForbiddenError("secret is not scoped to this job");
  }

  if (secret.expiresAt < Date.now()) {
    await rotate(secret);
  }

  await audit.issued({ tenantId, jobId, secretId });
  return { value: decrypt(secret.cipher), ttl: 300 };
}

// payments.routes.js
router.post("/payments/verify", async (req, res) => {
  const { reference } = req.body;
  const tx = await paystack.verify(reference);
  if (tx.status !== "success") return res.status(402).end();

  await orders.markPaid(tx.metadata.orderId);
  io.to(tx.metadata.riderId).emit("order:paid");
  res.json({ ok: true });
});

// PayrollController.java
@PostMapping("/payroll/run")
public PayrollRun run(@RequestBody PayrollRequest request) {
    var employees = employeeService.active(request.period());
    var run = payrollService.calculate(employees, taxRules);
    return payrollRepository.save(run);
}
`;

// Repeated so the text fills every column on wide screens
export default Array(3).fill(HERO_CODE).join("\n");
