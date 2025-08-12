import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useEffect,
} from "react";
import "./Slider.css";
import { useIsMobile } from "@/core/hooks/useIsMobile";

export type Slide = {
  image: string;
  text: string;
};

export type SliderProps = {
  slider?: Slide[];
};

export type SliderHandle = {
  next: () => void;
  back: () => void;
  slider: Slide[];
};

const defaultSlides: Slide[] = [
  {
    image: "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/images/bottle/image-4.avif",
    text: "Reduces oxidative stress – the root cause of aging, fatigue, and chronic disease.",
  },
  {
    image: "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/images/bottle/imageSlidTwo.avif",
    text: "Boosts natural antioxidants like glutathione, the body’s master detoxifier.",
  },
  {
    image: "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/images/bottle/imageSlideTree.avif",
    text: "Enhances energy production at a cellular level by optimizing mitochondrial function.",
  },
  {
    image: "https://lumivitae-project.s3.eu-central-1.amazonaws.com/public/shop/images/bottle/imageSlideFure.avif",
    text: "Supports healthy inflammation response, helping the body recover faster.",
  },
];

export const Slider = forwardRef<SliderHandle, SliderProps>(
  ({ slider = [] }, ref) => {
    const slides = slider.length > 0 ? slider : defaultSlides;
    const isMobile = useIsMobile();
const slideWidth = isMobile ? 100 : 25.33;  // تغییر این خط

    const extendedSlides = [
      slides[slides.length - 1],
      ...slides,
      slides[0],
    ]; // Looping trick

    const [activeIndex, setActiveIndex] = useState(1); // start from real first
    const [transition, setTransition] = useState(true);

    const goNext = () => {
      setActiveIndex((prev) => prev + 1);
    };

    const goPrev = () => {
      setActiveIndex((prev) => prev - 1);
    };

    useImperativeHandle(ref, () => ({
      next: goNext,
      back: goPrev,
      slider: slides,
    }));

    // Loop effect
    useEffect(() => {
      if (activeIndex === 0) {
        setTimeout(() => {
          setTransition(false);
          setActiveIndex(slides.length);
        }, 300);
      } else if (activeIndex === slides.length + 1) {
        setTimeout(() => {
          setTransition(false);
          setActiveIndex(1);
        }, 300);
      } else {
        setTransition(true);
      }
    }, [activeIndex, slides.length]);

    // Swipe handling
    const startX = useRef<number | null>(null);
    const isDragging = useRef(false);

    const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
      isDragging.current = true;
      startX.current = "touches" in e ? e.touches[0].clientX : e.clientX;
    };

    const handleEnd = (e: React.MouseEvent | React.TouchEvent) => {
      if (!isDragging.current || startX.current === null) return;
      const endX =
        "changedTouches" in e ? e.changedTouches[0].clientX : e.clientX;
      const diff = startX.current - endX;

      if (Math.abs(diff) > 50) {
        diff > 0 ? goNext() : goPrev();
      }

      isDragging.current = false;
      startX.current = null;
    };

    const offset = activeIndex * slideWidth;

    return (
      <div
        className="slider"
        onMouseDown={handleStart}
        onMouseUp={handleEnd}
        onTouchStart={handleStart}
        onTouchEnd={handleEnd}
      >
        <div
          className="slides-wrapper"
          style={{
            transform: `translateX(-${offset}%)`,
            transition: transition ? "transform 0.6s ease-in-out" : "none",
            width: `${extendedSlides.length * slideWidth}%`,
                    display: "flex", // مطمئن شو که اینجا باشه

          }}
        >
          {extendedSlides.map((slide, index) => (
            <div
              className="slide"
              key={index}
              style={{
                flex: `0 0 ${slideWidth}%`,
              }}
            >
              <img
                src={slide.image}
                alt={`Slide ${index}`}
                className="slide-image-responsive"
                loading="lazy"
                draggable={false}
              />
              <div className="slide-content">
                <p className="slide-text">{slide.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
);
