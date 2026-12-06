export type CarCondition = "new" | "used";
export type BodyType = "sedan" | "crossover" | "suv" | "hatchback" | "pickup" | "van" | "minivan" | "coupe" | "wagon" | "liftback" | "convertible" | "truck" | "bus";
export type FuelType = "petrol" | "diesel" | "dual_fuel" | "electric" | "hybrid" | "lpg";
export type Transmission = "manual" | "automatic";
export type CarColor = "black" | "white" | "silver" | "gray" | "blue" | "red" | "orange";
export type PaintCondition = "factory_paint" | "spot_paint" | "partial_paint" | "full_paint";
export type TechnicalCondition = "healthy" | "needs_repair";
export type ChassisCondition = "healthy" | "damaged";
export type EngineCondition = TechnicalCondition;
export type GearboxCondition = TechnicalCondition;
export type BodyCondition = "healthy" | "minor_damage" | "accident_damaged";
export type InspectionStatus = "inspected" | "not_inspected";
export type Drivetrain = "fwd" | "rwd" | "awd" | "4wd";
export type CarPart = "front_bumper" | "rear_bumper" | "hood" | "roof" | "front_left_fender" | "front_right_fender" | "front_left_door" | "front_right_door" | "rear_left_door" | "rear_right_door" | "rear_quarter_panel" | "rear_bed_side" | "sliding_door";

export interface Car {
  id: string;
  brand: string;
  model: string;
  trim: string;
  year: number;
  condition: CarCondition;
  body_type: BodyType;
  fuel_type: FuelType;
  transmission: Transmission;
  color: CarColor;
  paint_condition: PaintCondition;
  painted_parts: CarPart[];
  replaced_parts: CarPart[];
  technical_condition: TechnicalCondition;
  engine_condition: EngineCondition;
  gearbox_condition: GearboxCondition;
  chassis_condition: ChassisCondition;
  body_condition: BodyCondition;
  inspection_status: InspectionStatus;
  engine_volume_cc: number;
  cylinders: number;
  drivetrain: Drivetrain;
  doors: number;
  seats: number;
  mileage_km: number;
  price_toman: number;
  city: string;
  image: string;
  seller: string;
  updated_at: string;
}

export type FilterType = "hard" | "soft";

export interface SearchFilter<T = string | number> {
  value: T;
  type?: FilterType;
  priority?: number;
}

export interface SearchFilters {
  brand?: SearchFilter<string> | null;
  model?: SearchFilter<string> | null;
  year_min?: SearchFilter<number> | null;
  year_max?: SearchFilter<number> | null;
  max_price?: SearchFilter<number> | null;
  max_mileage_km?: SearchFilter<number> | null;
  condition?: SearchFilter<CarCondition> | null;
  body_type?: SearchFilter<BodyType> | null;
  fuel_type?: SearchFilter<FuelType> | null;
  transmission?: SearchFilter<Transmission> | null;
  color?: SearchFilter<CarColor> | null;
  paint_condition?: SearchFilter<PaintCondition> | null;
  technical_condition?: SearchFilter<TechnicalCondition> | null;
  engine_condition?: SearchFilter<EngineCondition> | null;
  gearbox_condition?: SearchFilter<GearboxCondition> | null;
  chassis_condition?: SearchFilter<ChassisCondition> | null;
  body_condition?: SearchFilter<BodyCondition> | null;
  inspection_status?: SearchFilter<InspectionStatus> | null;
}

export interface ParsedSearch {
  filters: SearchFilters;
  needs_clarification: boolean;
  clarification_question: string | null;
}
