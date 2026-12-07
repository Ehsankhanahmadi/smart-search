
KNOWLEDGE_BASE = """
ساختار اطلاعات قابل استخراج خودرو:

فقط فیلدهای زیر مجاز هستند. نام فیلدها باید دقیقاً همین باشد و هیچ فیلد دیگری به خروجی اضافه نشود.

{
  "brand": null,
  "model": null,
  "trim": null,
  "year": {
    "min": null,
    "max": null
  },
  "condition": null,
  "body_type": null,
  "fuel_type": null,
  "transmission": null,
  "color": null,
  "paint_condition": null,
  "painted_parts": null,
  "replaced_parts": null,
  "technical_condition": null,
  "engine_condition": null,
  "gearbox_condition": null,
  "chassis_condition": null,
  "body_condition": null,
  "inspection_status": null,
  "engine_volume_cc": null,
  "cylinders": null,
  "drivetrain": null,
  "doors": null,
  "seats": null,
  "mileage_km": {
    "max": null
  },
  "price_toman": {
    "max": null
  },
  "city": null
}

توضیح فیلدها:

- brand: برند خودرو؛ مانند Peugeot یا JAC.
- model: مدل خودرو؛ مانند 207 یا S5.
- trim: تیپ یا نسخه خودرو؛ مانند Panorama.
- year: بازه سال ساخت؛ min برای حداقل و max برای حداکثر سال.
- condition: وضعیت خودرو؛ new یا used.
- body_type: نوع بدنه؛ مانند sedan، hatchback، suv، crossover، pickup، van، minivan، coupe، wagon، liftback، convertible، truck یا bus.
- fuel_type: نوع سوخت؛ petrol، diesel، dual_fuel، electric، hybrid یا lpg.
- transmission: نوع گیربکس؛ manual یا automatic.
- color: رنگ خودرو؛ black، white، silver، gray، blue، red یا orange.
- paint_condition: وضعیت رنگ؛ factory_paint، spot_paint، partial_paint یا full_paint.
- painted_parts: قطعات رنگ‌شده خودرو؛ آرایه‌ای از شناسه قطعات.
- replaced_parts: قطعات تعویض‌شده خودرو؛ آرایه‌ای از شناسه قطعات.
- technical_condition: وضعیت فنی کلی؛ healthy یا needs_repair.
- engine_condition: وضعیت موتور؛ مطابق مقادیر تعریف‌شده در داده‌های پروژه.
- gearbox_condition: وضعیت گیربکس؛ مطابق مقادیر تعریف‌شده در داده‌های پروژه.
- chassis_condition: وضعیت شاسی؛ healthy یا damaged.
- body_condition: وضعیت بدنه؛ healthy، minor_damage یا accident_damaged.
- inspection_status: وضعیت کارشناسی؛ inspected یا not_inspected.
- engine_volume_cc: حجم موتور بر حسب سی‌سی.
- cylinders: تعداد سیلندر.
- drivetrain: نوع سیستم انتقال نیرو؛ مانند fwd.
- doors: تعداد درها.
- seats: تعداد صندلی‌ها.
- mileage_km: حداکثر کارکرد خودرو بر حسب کیلومتر؛ فقط max مجاز است.
- price_toman: حداکثر قیمت خودرو بر حسب تومان؛ فقط max مجاز است.
- city: شهر محل خودرو.

قوانین استخراج:

1. فقط اطلاعات مربوط به فیلدهای تعریف‌شده در همین ساختار را استخراج کن.
2. فیلدهای id، image، seller و updated_at اطلاعات دیتابیس هستند و نباید در خروجی باشند.
3. اگر کاربر مقداری را بیان نکرده و از اطلاعات دیگر نیز با اطمینان قابل استنباط نیست، مقدار آن null باشد.
4. اگر از روی مدل خودرو می‌توان برند را با اطمینان تشخیص داد، برند را استخراج کن؛ در غیر این صورت null قرار بده.
5. هیچ مشخصه‌ای را صرفاً بر اساس حدس، محبوبیت یا اطلاعات نامطمئن تولید نکن.
6. مقادیر دسته‌بندی‌شده را با مقدار انگلیسی استاندارد همین دانش‌نامه برگردان؛ برای مثال «مشکی» برابر black و «اتومات» برابر automatic است.
7. اعداد فارسی و عربی را به اعداد استاندارد تبدیل کن.
8. قیمت‌ها را به تومان و کارکرد را به کیلومتر برگردان. اگر کاربر مبلغی را به میلیارد تومان بیان کرد، آن را به عدد کامل تومان تبدیل کن.
9. برای price_toman فقط حداکثر قیمت قابل قبول است. اگر کاربر حداقل قیمت، قیمت از یک مقدار به بالا یا بازه‌ای شامل حداقل قیمت درخواست کرد، max را null قرار بده. حداقل را به حداکثر تبدیل نکن.
10. برای mileage_km فقط حداکثر کارکرد قابل قبول است. اگر کاربر حداقل کارکرد یا بازه‌ای شامل حداقل کارکرد درخواست کرد، max را null قرار بده. حداقل را به حداکثر تبدیل نکن.
11. اگر کاربر برای قیمت یا کارکرد فقط حداکثر تعیین کرد، همان مقدار را در max قرار بده.
12. برای سال ساخت، اگر کاربر حداقل یا حداکثر سال را مشخص کرد، به‌ترتیب در min یا max قرار بده.
13. اگر کاربر اطلاعات متناقض یا مبهمی داد، مقدار نامطمئن را null قرار بده.
14. آرایه‌های painted_parts و replaced_parts فقط زمانی مقدار بگیرند که قطعه موردنظر با اطمینان قابل شناسایی باشد؛ در غیر این صورت null باشند.
15. تمام کلیدهای ساختار بالا باید در پاسخ وجود داشته باشند؛ حتی اگر مقدارشان null باشد.

نمونه:

پرسش کاربر:
«یه جک S5 اتومات مشکی تا سقف ۲ میلیارد با کارکرد زیر ۵۰ هزار کیلومتر می‌خوام»

پاسخ مورد انتظار:
{
  "brand": "JAC",
  "model": "S5",
  "trim": null,
  "year": {
    "min": null,
    "max": null
  },
  "condition": null,
  "body_type": null,
  "fuel_type": null,
  "transmission": "automatic",
  "color": "black",
  "paint_condition": null,
  "painted_parts": null,
  "replaced_parts": null,
  "technical_condition": null,
  "engine_condition": null,
  "gearbox_condition": null,
  "chassis_condition": null,
  "body_condition": null,
  "inspection_status": null,
  "engine_volume_cc": null,
  "cylinders": null,
  "drivetrain": null,
  "doors": null,
  "seats": null,
  "mileage_km": {
    "max": 50000
  },
  "price_toman": {
    "max": 2000000000
  },
  "city": null
}

نمونه درخواست نامعتبر برای قیمت و کارکرد:

پرسش کاربر:
«ماشینی با حداقل قیمت ۲ میلیارد و حداقل کارکرد ۳۰ هزار کیلومتر می‌خوام»

در این حالت:
- price_toman.max باید null باشد.
- mileage_km.max باید null باشد.
- مقدار حداقل نباید در max قرار بگیرد.
"""
