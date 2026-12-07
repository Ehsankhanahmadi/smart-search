from typing import Generic, Literal, TypeVar
from pydantic import BaseModel, ConfigDict, Field



CarCondition = Literal["new", "used"]
BodyType = Literal["sedan", "crossover", "suv", "hatchback", "pickup","van", "minivan", "coupe", "wagon", "liftback","convertible", "truck", "bus",]
FuelType = Literal["petrol", "diesel", "dual_fuel","electric", "hybrid", "lpg",]
Transmission = Literal["manual", "automatic"]
CarColor = Literal["black", "white", "silver", "gray","blue", "red", "orange",]
PaintCondition = Literal["factory_paint", "spot_paint","partial_paint", "full_paint",]
TechnicalCondition = Literal["healthy", "needs_repair"]
ChassisCondition = Literal["healthy", "damaged"]
BodyCondition = Literal["healthy", "minor_damage", "accident_damaged",]
InspectionStatus = Literal["inspected", "not_inspected"]


class YearRange(BaseModel):
    model_config = ConfigDict(extra="forbid")
    min: int | None = None
    max: int | None = None


class MaximumRange(BaseModel):
    model_config = ConfigDict(extra="forbid")
    max: int | None = None


class ExtractedSearchFilters(BaseModel):
    model_config = ConfigDict(extra="forbid")
    brand: str | None = None
    model: str | None = None
    trim: str | None = None
    year: YearRange = Field(default_factory=YearRange)
    condition: CarCondition | None = None
    body_type: BodyType | None = None
    fuel_type: FuelType | None = None
    transmission: Transmission | None = None
    color: CarColor | None = None
    paint_condition: PaintCondition | None = None
    painted_parts: list[str] | None = None
    replaced_parts: list[str] | None = None
    technical_condition: TechnicalCondition | None = None
    engine_condition: TechnicalCondition | None = None
    gearbox_condition: TechnicalCondition | None = None
    chassis_condition: ChassisCondition | None = None
    body_condition: BodyCondition | None = None
    inspection_status: InspectionStatus | None = None
    engine_volume_cc: int | None = None
    cylinders: int | None = None
    drivetrain: str | None = None
    doors: int | None = None
    seats: int | None = None
    mileage_km: MaximumRange = Field(default_factory=MaximumRange)
    price_toman: MaximumRange = Field(default_factory=MaximumRange)
    city: str | None = None


T = TypeVar("T")


class SearchFilterItem(BaseModel, Generic[T]):
    value: T
    type: Literal["hard", "soft"]
    priority: int = Field(ge=1)


class SearchFilters(BaseModel):
    model_config = ConfigDict(extra="forbid")
    brand: SearchFilterItem[str] | None = None
    model: SearchFilterItem[str] | None = None
    trim: SearchFilterItem[str] | None = None
    year: SearchFilterItem[YearRange] | None = None
    condition: SearchFilterItem[CarCondition] | None = None
    body_type: SearchFilterItem[BodyType] | None = None
    fuel_type: SearchFilterItem[FuelType] | None = None
    transmission: SearchFilterItem[Transmission] | None = None
    color: SearchFilterItem[CarColor] | None = None
    paint_condition: SearchFilterItem[PaintCondition] | None = None
    painted_parts: SearchFilterItem[list[str]] | None = None
    replaced_parts: SearchFilterItem[list[str]] | None = None
    technical_condition: SearchFilterItem[TechnicalCondition] | None = None
    engine_condition: SearchFilterItem[TechnicalCondition] | None = None
    gearbox_condition: SearchFilterItem[TechnicalCondition] | None = None
    chassis_condition: SearchFilterItem[ChassisCondition] | None = None
    body_condition: SearchFilterItem[BodyCondition] | None = None
    inspection_status: SearchFilterItem[InspectionStatus] | None = None
    engine_volume_cc: SearchFilterItem[int] | None = None
    cylinders: SearchFilterItem[int] | None = None
    drivetrain: SearchFilterItem[str] | None = None
    doors: SearchFilterItem[int] | None = None
    seats: SearchFilterItem[int] | None = None
    mileage_km: SearchFilterItem[MaximumRange] | None = None
    price_toman: SearchFilterItem[MaximumRange] | None = None
    city: SearchFilterItem[str] | None = None


class FrontendSearchFilter(BaseModel, Generic[T]):
    value: T


class FrontendSearchFilters(BaseModel):
    model_config = ConfigDict(extra="forbid")
    brand: FrontendSearchFilter[str] | None = None
    model: FrontendSearchFilter[str] | None = None
    year_min: FrontendSearchFilter[int] | None = None
    year_max: FrontendSearchFilter[int] | None = None
    max_price: FrontendSearchFilter[int] | None = None
    max_mileage_km: FrontendSearchFilter[int] | None = None
    condition: FrontendSearchFilter[CarCondition] | None = None
    body_type: FrontendSearchFilter[BodyType] | None = None
    fuel_type: FrontendSearchFilter[FuelType] | None = None
    transmission: FrontendSearchFilter[Transmission] | None = None
    color: FrontendSearchFilter[CarColor] | None = None
    paint_condition: FrontendSearchFilter[PaintCondition] | None = None
    technical_condition: FrontendSearchFilter[TechnicalCondition] | None = None
    engine_condition: FrontendSearchFilter[TechnicalCondition] | None = None
    gearbox_condition: FrontendSearchFilter[TechnicalCondition] | None = None
    chassis_condition: FrontendSearchFilter[ChassisCondition] | None = None
    body_condition: FrontendSearchFilter[BodyCondition] | None = None
    inspection_status: FrontendSearchFilter[InspectionStatus] | None = None


class SearchRequest(BaseModel):
    query: str = Field(min_length=1, max_length=2000)


class SearchResponse(BaseModel):
    filters: FrontendSearchFilters