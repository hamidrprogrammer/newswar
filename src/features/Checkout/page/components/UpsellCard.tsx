// UpsellCardExact.tsx
import React, { useLayoutEffect, useRef, useState, ChangeEvent, useMemo } from "react";
import styled, { createGlobalStyle } from "styled-components";
import Select from "react-select";
import { useCartStore } from "@/features/cart/store/cartStore";

type Props = {
  id?:number;
  title?: string;
  description?: string;
  productImage?: string;
  qty?: number;
  days?: number;
  
  dayOptions?: [];
  onQtyChange?: (v: number) => void;
  onDaysChange?: (v: number) => void;
  onAddToCart?: () => void;
  className?: string;
};

const GlobalFont = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600&display=swap');
`;
const numberOptions = Array.from({ length: 100 }, (_, i) => {
  const n = i + 1;
  return { value: n, label: String(n) };
});

export default function UpsellCardExact({
  id=0,
  title = "Add LVQ+ Tablets",
  description = "Revitalise with LumiVitae Tablets, select from one off or a monthly subscription.",
  productImage = "/pills_sec7.png",

  qty = 1,
  days = 30,
 
  dayOptions = [],

  onQtyChange,
  onDaysChange,
  onAddToCart,
  className,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setScale(Math.min(1, w / 910));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleQty = (e: ChangeEvent<HTMLSelectElement>) =>
    onQtyChange?.(parseInt(e.target.value, 10));
  const handleDays = (e: ChangeEvent<HTMLSelectElement>) =>
    onDaysChange?.(parseInt(e.target.value, 10));
const customStyles = {
  control: (provided) => ({
    ...provided,
    width: "75px",
    height: "76px",
      position: 'absolute',
      left:810,
      top:45,

    background: "#eefbfb",
    borderRadius: "10px",
    padding: "10px 12px 8px",
    boxSizing: "border-box",
    border: "none",
    minHeight: "unset", // remove react-select's default minHeight
    boxShadow: "none",
    "&:hover": {
      background: "#e0f5f5"
    }
  }),
  menu: (provided) => ({
    ...provided,
    background: "#fff"
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#60C9DA"
      : state.isFocused
      ? "#EAF9F9"
      : "#fff",
    color: "#000",
    cursor: "pointer"
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "#072C3D"
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#072C3D"
  })
};
const customStylesT = {
  control: (provided) => ({
    ...provided,
    width: "75px",
    height: "76px",
      position: 'absolute',
      left:720,
      top:45,

    background: "#eefbfb",
    borderRadius: "10px",
    padding: "10px 12px 8px",
    boxSizing: "border-box",
    border: "none",
    minHeight: "unset", // remove react-select's default minHeight
    boxShadow: "none",
    "&:hover": {
      background: "#e0f5f5"
    }
  }),
  menu: (provided) => ({
    ...provided,
    background: "#fff"
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? "#60C9DA"
      : state.isFocused
      ? "#EAF9F9"
      : "#fff",
    color: "#000",
    cursor: "pointer"
  }),
  singleValue: (provided) => ({
    ...provided,
    color: "#072C3D"
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#072C3D"
  })
};
const interval =[
                {
                    "interval_days": 90,
                    "free_on_first_time": false,
                    "number_of_discount_periods": 12,
                    "unit_price": 79,
                    "value": 79,
                    "value_string": "$79.00",
                    "value_string_template": "$79.00 \/ {$unit}",
                    "gross_value": 79,
                    "gross_value_string": "$79.00",
                    "gross_value_string_template": "$79.00 \/ {$unit}",
                    "iso3": "USD",
                    "user_discount": 0,
                    "user_discount_string": "$0",
                    "user_discount_string_template": "$0 \/ {$unit}",
                    "value_after_discount": 79,
                    "value_after_discount_string": "$79.00",
                    "value_after_discount_string_template": "$79.00 \/ {$unit}",
                    "gross_value_after_discount": 79,
                    "gross_value_after_discount_string": "$79.00",
                    "gross_value_after_discount_string_template": "$79.00 \/ {$unit}",
                    "vat_percent": 0
                },
                {
                    "interval_days": 60,
                    "free_on_first_time": false,
                    "number_of_discount_periods": 12,
                    "unit_price": 79,
                    "value": 79,
                    "value_string": "$79.00",
                    "value_string_template": "$79.00 \/ {$unit}",
                    "gross_value": 79,
                    "gross_value_string": "$79.00",
                    "gross_value_string_template": "$79.00 \/ {$unit}",
                    "iso3": "USD",
                    "user_discount": 0,
                    "user_discount_string": "$0",
                    "user_discount_string_template": "$0 \/ {$unit}",
                    "value_after_discount": 79,
                    "value_after_discount_string": "$79.00",
                    "value_after_discount_string_template": "$79.00 \/ {$unit}",
                    "gross_value_after_discount": 79,
                    "gross_value_after_discount_string": "$79.00",
                    "gross_value_after_discount_string_template": "$79.00 \/ {$unit}",
                    "vat_percent": 0
                },
                {
                    "interval_days": 30,
                    "free_on_first_time": false,
                    "number_of_discount_periods": 12,
                    "unit_price": 79,
                    "value": 79,
                    "value_string": "$79.00",
                    "value_string_template": "$79.00 \/ {$unit}",
                    "gross_value": 79,
                    "gross_value_string": "$79.00",
                    "gross_value_string_template": "$79.00 \/ {$unit}",
                    "iso3": "USD",
                    "user_discount": 0,
                    "user_discount_string": "$0",
                    "user_discount_string_template": "$0 \/ {$unit}",
                    "value_after_discount": 60,
                    "value_after_discount_string": "$60.00",
                    "value_after_discount_string_template": "$60.00 \/ {$unit}",
                    "gross_value_after_discount": 60,
                    "gross_value_after_discount_string": "$60.00",
                    "gross_value_after_discount_string_template": "$60.00 \/ {$unit}",
                    "vat_percent": 0
                }
            ];
  const [qtyy, setQty] = useState<number | null>(null);

// map primitive -> option object for the Select's value prop
  const selectedOption = useMemo(
    () => numberOptions.find(o => o.value === qtyy) ?? null,
    [qtyy]
  );
  const [formInterval_days, setFormInterval_days] = useState();
    const updateQuantity = useCartStore((state) => state.updateItemQuantity);
    const items = useCartStore((state) => state.items);
      const updateItems = useCartStore((state) => state.updateItemSub);

  return (
    <Outer ref={wrapRef} className={className}>
      <GlobalFont />
      <Scaler style={{ transform: `scale(${scale})`, height: 210, width: 910 }}>
        <Stage role="region" aria-label={title}>
          {/* تصویر و باکس 150×150 */}
          <Thumb />
          <ProductImg src={productImage} alt="" />

          {/* تیتر و توضیح */}
          <Title>{title}</Title>
          <Desc>{description}</Desc>

          {/* دراپ‌دان Pack در مختصات دقیق: left 985→720, top 538→45 */}
          {/* <SelectBox style={{ left: 720, top: 45 }}> */}
            {/* <BoxTopRow>
              <BoxValue aria-hidden="true">{qty}</BoxValue>
              <Chevron aria-hidden="true">▾</Chevron>
            </BoxTopRow> */}
            <BoxLabel>Pack</BoxLabel>
            {/* <NativeSelect value={qty} onChange={handleQty}> */}
              {/* {qtyOptions.map((n) => (
                <option key={n} style={{color:"black"}}value={n}>
                  {n?.interval_days}
                </option>
              ))} */}
               <Select
            
            styles={customStylesT}
      value={selectedOption}          // ✅ object (or null), not a number
            // onChange={(opt: any) =>
            //   setFormData(prev => ({ ...prev, state_id: opt?.id || null, state: opt?.name || "" }))
            // }
            options={numberOptions}
                onChange={(opt) =>{
                  
                  updateQuantity(id,opt?.value.toString())
                  setQty(opt ? (opt as any).value : null)}} // store primitive if you like

            placeholder={qty}
          />
         
          {/* </SelectBox> */}

          {/* دراپ‌دان Days در مختصات دقیق: left 1070→805, top 538→45 */}
   
            
          
              <Select
        classNamePrefix="rs"
        id="country_id"
        name="country_id"
                    styles={customStyles}

        value={interval.find(c => c.interval_days === formInterval_days?.interval_days) || null}
        onChange={(opt: any) => {
          setFormInterval_days(opt);
     
updateItems(id,[opt])
        }}
        options={interval}
        getOptionLabel={(o) => o.interval_days}
        getOptionValue={(o) => o.interval_days.toString()}
     
        placeholder={days}
      />
        <BoxLabel>Days</BoxLabel>
    

        
        </Stage>
      </Scaler>
    </Outer>
  );
}

/* ================= Styles (pixel-accurate) ================ */

const Outer = styled.div`
  width: 100%;
  position: relative;
  margin-bottom:30px;
`;

const Scaler = styled.div`
  transform-origin: top left;
`;

const Stage = styled.div`
  position: relative;
  width: 910px;
  height: 210px;
  background: #ceecf1; /* Rectangle 48 */
  border-radius: 20px;
  overflow: hidden;
  font-family: "Outfit", system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  color: #072c3d;
`;

/* Group 31 */
const Thumb = styled.div`
  position: absolute;
  left: 30px; /* 295-265 */
  top: 30px;  /* 523-493 */
  width: 150px;
  height: 150px;
  background: #eefbfb; /* Rectangle 50 */
  border-radius: 5px;

  &::after {
    content: "";
    position: absolute;
    inset: 6px;
    border-radius: 4px;
    background: #ffffff; /* Rectangle 49 */
  }
`;

const ProductImg = styled.img`
  position: absolute;
  left: 51px; /* 316-265 */
  top: 50px;  /* 543-493 */
  width: 107.77px;
  height: 117px;
  object-fit: contain;
  pointer-events: none;
`;

const Title = styled.h3`
  position: absolute;
  left: 200px; /* 465-265 */
  top: 59px;   /* 552-493 */
  margin: 0;
  width: 142px;
  height: 22px;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072c3d;
`;

const Desc = styled.p`
  position: absolute;
  left: 200px; /* 465-265 */
  top: 91px;   /* 584-493 */
  margin: 0;
  width: 370px;
  height: 34px;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  color: #072c3d;
`;

/* Group 39 / 38 – مربع‌های دراپ‌دان */
const SelectBox = styled.div`
  position: absolute;
  width: 75px;
  height: 76px;
  background: #eefbfb;
  border-radius: 10px;
  padding: 10px 12px 8px;
  box-sizing: border-box;
`;

const BoxTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const BoxValue = styled.span`
  font-weight: 400;
  font-size: 18px;
  line-height: 120%;
  color: #1c1f23;
`;

const Chevron = styled.span`
  font-size: 16px;
  color: #a7b1b9;
  line-height: 1;
`;

const BoxLabel = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  text-align: center;
  font-weight: 400;
  font-size: 12px;
  line-height: 120%;
  color: #a7b1b9;
`;

/* سلکت نیتیو شفاف روی باکس برای باز شدن دراپ‌دان سیستم */
const NativeSelect = styled.select`
  position: absolute;
  inset: 0;
  /* if you keep opacity:0, the popup will still use OS colors */
  /* opacity: 0; */

  /* best-effort hints */
  color: #000;                       /* text in closed state */
  background: transparent;
  -webkit-text-fill-color: #000;     /* Safari/iOS */
  color-scheme: light;               /* nudges light popup on some platforms */

  appearance: none;
  cursor: pointer;

  & option {
    color: #000;                     /* works in some browsers (Chrome/Win) */
    background: #fff;
  }
`;

/* Frame 63 – Add to Cart */
const AddButton = styled.button`
  position: absolute;
  left: 720px; /* 985-265 */
  top: 131px;  /* 624-493 */
  width: 160px;
  height: 39px;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 9px 20px 10px;
  border-radius: 100px;
  background: #60c9da;
  border: 1px solid #60c9da;

  color: #03171f;
  font-weight: 300;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(96, 201, 218, 0.35);
  }
  &:active {
    transform: translateY(1px);
  }
`;
