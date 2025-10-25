import { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Stepper } from '../ui/Stepper';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { localStorageService } from '../../lib/localStorage';
import { geminiService } from '../../lib/geminiService';
import { useAuth } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

interface AddActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  onActivityAdded: () => void;
}

const CATEGORIES = [
  { value: 'electricity', label: 'Electricity' },
  { value: 'fuel', label: 'Fuel' },
  { value: 'transport', label: 'Transportation' },
  { value: 'food', label: 'Food' },
  { value: 'waste', label: 'Waste' },
  { value: 'office', label: 'Office Supplies' },
  { value: 'shipping', label: 'Shipping' },
];

const SUBCATEGORIES: Record<string, Array<{ value: string; label: string }>> = {
  electricity: [
    { value: 'grid', label: 'Grid Electricity' },
    { value: 'renewable', label: 'Renewable Energy' },
  ],
  fuel: [
    { value: 'petrol', label: 'Petrol/Gasoline' },
    { value: 'diesel', label: 'Diesel' },
    { value: 'natural_gas', label: 'Natural Gas' },
  ],
  transport: [
    { value: 'car', label: 'Car' },
    { value: 'bus', label: 'Bus' },
    { value: 'train', label: 'Train' },
    { value: 'flight', label: 'Flight' },
  ],
  food: [
    { value: 'meat', label: 'Meat' },
    { value: 'dairy', label: 'Dairy' },
    { value: 'vegetables', label: 'Vegetables' },
  ],
};

const UNITS: Record<string, Array<{ value: string; label: string }>> = {
  electricity: [{ value: 'kwh', label: 'kWh' }],
  fuel: [
    { value: 'liter', label: 'Liters' },
    { value: 'kwh', label: 'kWh' },
  ],
  transport: [
    { value: 'km', label: 'Kilometers' },
    { value: 'mile', label: 'Miles' },
  ],
  food: [{ value: 'kg', label: 'Kilograms' }],
  waste: [{ value: 'kg', label: 'Kilograms' }],
  office: [{ value: 'kg', label: 'Kilograms' }],
  shipping: [{ value: 'kg_km', label: 'kg·km' }],
};

const STEPS = [
  { label: 'Category', description: 'Choose activity type' },
  { label: 'Details', description: 'Enter amount and date' },
  { label: 'Review', description: 'Confirm and save' },
];

export function AddActivityModal({ isOpen, onClose, projectId, onActivityAdded }: AddActivityModalProps) {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [amount, setAmount] = useState('');
  const [unit, setUnit] = useState('');
  const [activityDate, setActivityDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [notes, setNotes] = useState('');
  const [calculatedEmissions, setCalculatedEmissions] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (category) {
      setSubcategory('');
      setUnit(UNITS[category]?.[0]?.value || '');
    }
  }, [category]);

  const handleNext = async () => {
    if (currentStep === 1) {
      try {
        setError('');
        setLoading(true);
        const result = await geminiService.calculateCarbonFootprint({
          category,
          subcategory: subcategory || undefined,
          amount: parseFloat(amount),
          unit,
          location: 'Global average',
        });
        setCalculatedEmissions(result.co2e_kg);
      } catch (err: any) {
        setError(err.message || 'Error calculating emissions');
        return;
      } finally {
        setLoading(false);
      }
    }
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
    setError('');
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError('');

      await localStorageService.createActivity({
        project_id: projectId,
        category,
        subcategory: subcategory || null,
        activity_date: activityDate,
        amount: parseFloat(amount),
        unit,
        calculated_co2e_kg: calculatedEmissions,
        notes: notes || null,
      });

      onActivityAdded();
      handleClose();
    } catch (err: any) {
      setError(err.message || 'Error saving activity');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setCurrentStep(0);
    setCategory('');
    setSubcategory('');
    setAmount('');
    setUnit('');
    setActivityDate(format(new Date(), 'yyyy-MM-dd'));
    setNotes('');
    setCalculatedEmissions(0);
    setError('');
    onClose();
  };

  const canProceed = () => {
    if (currentStep === 0) return category !== '';
    if (currentStep === 1) return amount !== '' && parseFloat(amount) > 0 && unit !== '';
    return true;
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg" title="Add Activity">
      <Stepper steps={STEPS} currentStep={currentStep} />

      <div className="mt-8">
        {currentStep === 0 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <Select
              label="Activity Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={CATEGORIES}
              required
            />
            {category && SUBCATEGORIES[category] && (
              <Select
                label="Subcategory"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                options={SUBCATEGORIES[category]}
              />
            )}
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Amount"
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                placeholder="0.00"
              />
              <Select
                label="Unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                options={UNITS[category] || []}
                required
              />
            </div>
            <Input
              label="Date"
              type="date"
              value={activityDate}
              onChange={(e) => setActivityDate(e.target.value)}
              required
            />
            <Input
              label="Notes (Optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional details..."
            />
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">
              <p className="text-sm text-emerald-700 font-medium mb-2">Calculated Emissions</p>
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="text-5xl font-bold text-emerald-900"
              >
                {calculatedEmissions.toFixed(2)}
              </motion.p>
              <p className="text-emerald-700 mt-2">kg CO₂e</p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Category:</span>
                <span className="font-medium text-slate-900">
                  {CATEGORIES.find((c) => c.value === category)?.label}
                  {subcategory && ` - ${SUBCATEGORIES[category]?.find((s) => s.value === subcategory)?.label}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Amount:</span>
                <span className="font-medium text-slate-900">
                  {amount} {UNITS[category]?.find((u) => u.value === unit)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Date:</span>
                <span className="font-medium text-slate-900">{format(new Date(activityDate), 'PPP')}</span>
              </div>
              {notes && (
                <div className="flex justify-between">
                  <span className="text-slate-600">Notes:</span>
                  <span className="font-medium text-slate-900">{notes}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600"
          >
            {error}
          </motion.div>
        )}

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
          <Button variant="ghost" onClick={currentStep === 0 ? handleClose : handleBack} disabled={loading}>
            {currentStep === 0 ? 'Cancel' : 'Back'}
          </Button>
          <div className="flex space-x-3">
            {currentStep < STEPS.length - 1 ? (
              <Button onClick={handleNext} disabled={!canProceed()}>
                Next
              </Button>
            ) : (
              <Button onClick={handleSubmit} isLoading={loading}>
                Save Activity
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
