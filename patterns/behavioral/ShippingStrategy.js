// The Context class that uses a strategy
class ShippingCalculator {
    setStrategy(strategy) {
        this.strategy = strategy;
    }

    calculate(packageDetails) {
        // Delegate the calculation to the currently active strategy
        if (!this.strategy) {
            console.error("Shipping strategy has not been set.");
            return 0;
        }
        return this.strategy.calculate(packageDetails);
    }
}

// The Strategy interface (conceptual in JS)
class ShippingStrategy {
    calculate(packageDetails) {
        throw new Error("This method should be overridden!");
    }
}

// Concrete Strategy 1: Flat Rate
class FlatRateStrategy extends ShippingStrategy {
    calculate(packageDetails) {
        // Return a fixed shipping cost regardless of package details
        return 10;
    }
}

// Concrete Strategy 2: Weight-Based
class WeightBasedStrategy extends ShippingStrategy {
    calculate(packageDetails) {
        // Calculate cost based on weight: $3 per kilogram
        const ratePerKg = 3;
        return packageDetails.weight * ratePerKg;
    }
}

export { ShippingCalculator, FlatRateStrategy, WeightBasedStrategy };