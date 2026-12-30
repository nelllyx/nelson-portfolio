// Decorative backend code shown faintly behind the hero, in the spirit of the projects below
const HERO_CODE = `// bookings.service.js
export async function bookSession({ clientId, therapistId, startsAt }) {
  const plan = await subscriptions.active(clientId);
  if (!plan) throw new PaymentRequiredError("no active plan");

  const taken = await sessions.exists({ therapistId, startsAt });
  if (taken) throw new ConflictError("that slot is no longer free");

  const session = await sessions.create({ clientId, therapistId, startsAt });
  io.to(therapistId).emit("session:booked", session.id);
  return session;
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
