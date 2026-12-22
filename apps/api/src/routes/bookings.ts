import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../services/prisma';
export const bookingRouter = Router();
const createSchema = z.object({
  customerName: z.string().min(2), mobile: z.string().min(8), email: z.string().email(),
  recordingType: z.string().min(2), date: z.string().datetime(), slotIds: z.array(z.string().uuid()).min(1), notes: z.string().optional()
});
bookingRouter.get('/availability', async (req, res, next) => {
  try { const date = String(req.query.date ?? ''); if (!date) return res.status(400).json({ error: 'date is required' });
    const start = new Date(`${date}T00:00:00.000+05:30`); const end = new Date(start); end.setDate(end.getDate()+1);
    const slots = await prisma.timeSlot.findMany({ where: { startsAt: { gte: start, lt: end }, isEnabled: true }, orderBy: { startsAt: 'asc' }, include: { bookingSlots: { where: { booking: { status: { in: ['PENDING_PAYMENT','CONFIRMED'] } } } } } });
    res.json({ date, slots: slots.map(s => ({ id: s.id, startsAt: s.startsAt, endsAt: s.endsAt, available: s.bookingSlots.length === 0 })) });
  } catch (e) { next(e); }
});
bookingRouter.post('/', async (req, res, next) => {
  try { const input = createSchema.parse(req.body); const slots = await prisma.timeSlot.findMany({ where: { id: { in: input.slotIds }, isEnabled: true }, include: { bookingSlots: { where: { booking: { status: { in: ['PENDING_PAYMENT','CONFIRMED'] } } } } } });
    if (slots.length !== input.slotIds.length || slots.some(s => s.bookingSlots.length)) return res.status(409).json({ error: 'One or more selected slots are no longer available.' });
    const hours = slots.length; const totalPaise = hours * 79900; const advancePaise = Math.round(totalPaise * .30);
    const booking = await prisma.booking.create({ data: { customerName: input.customerName, mobile: input.mobile, email: input.email, recordingType: input.recordingType, notes: input.notes, startsOn: new Date(input.date), hours, totalPaise, advancePaise, balancePaise: totalPaise-advancePaise, status: 'PENDING_PAYMENT', bookingSlots: { create: input.slotIds.map(timeSlotId => ({ timeSlotId })) } } });
    res.status(201).json({ booking, payment: { status: 'NOT_STARTED', message: 'Connect the selected payment gateway before accepting live payments.' } });
  } catch (e) { next(e); }
});
