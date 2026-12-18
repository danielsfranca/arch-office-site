"use client";

import React from "react";

import { ArrowRight, ChevronLeft, ChevronRight, Instagram, Linkedin, Mail, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Suspense } from "react";
// import { useWindSfx } from "../hooks/use-wind-sfx"; // Removed
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";

// Mock Data for Projects
const projectsData = [
  { id: 100, title: "Loft A", category: "Residencial", year: "2021", src: "/loft-a-cover.webp" },
  { id: 11, title: "Casa Arcos", category: "Residencial", year: "2024", src: "/casa-arcos/main.webp" },
  { id: 12, title: "Quarta Esquina", category: "Institucional", year: "2023", src: "/quarta-esquina/main-v2.webp" },
  { id: 13, title: "Observatório da Terra: Estação dos Araxás", category: "Institucional", year: "2026", src: "/observatorio-araxas/7.webp" },
  { id: 201, title: "Renderizações Realistas", category: "Visualização", year: "", src: "/visualizacao/renderizacoes-realistas/_1.webp" },
  { id: 202, title: "Perspectivas Artísticas", category: "Visualização", year: "", src: "/visualizacao/perspectivas-artisticas/Extra 01.webp" },
  { id: 203, title: "Peças Gráficas e Diagramação", category: "Visualização", year: "", src: "/visualizacao/pecas-graficas/1_500-planta-sonhos.webp" },
];

const LOFT_A_IMAGES = [
  "/loft-a-cover.webp",
  "/loft-a-view2.webp",
  "/loft-a-view3-v3.webp",
  "/loft-a-plan.webp",
  "/loft-a-section.webp"
];

const CASA_ARCOS_IMAGES = [
  "/casa-arcos/main.webp",
  "/casa-arcos/view2.webp",
  "/casa-arcos/view3.webp",
  "/casa-arcos/view4.webp",
  "/casa-arcos/view5.webp",
  "/casa-arcos/planta.webp",
  "/casa-arcos/fachada.webp"
];

const QUARTA_ESQUINA_IMAGES = [
  "/quarta-esquina/main-v2.webp",
  "/quarta-esquina/view2.webp",
  "/quarta-esquina/implantacao.webp",
  "/quarta-esquina/corte.webp",
  "/quarta-esquina/elevacao-oeste.webp",
  "/quarta-esquina/planta-inferior.webp",
  "/quarta-esquina/elevacao-qe.webp"
];

const OBSERVATORIO_ARAXAS_IMAGES = [
  "/observatorio-araxas/000.webp",
  "/observatorio-araxas/00.webp",
  "/observatorio-araxas/0.webp",
  "/observatorio-araxas/1.webp",
  "/observatorio-araxas/2.webp",
  "/observatorio-araxas/3.webp",
  "/observatorio-araxas/4.webp",
  "/observatorio-araxas/4.1.webp",
  "/observatorio-araxas/5.webp",
  "/observatorio-araxas/6.webp",
  "/observatorio-araxas/6.1.webp",
  "/observatorio-araxas/7.webp",
  "/observatorio-araxas/8.webp",
  "/observatorio-araxas/9.webp",
  "/observatorio-araxas/10.webp",
  "/observatorio-araxas/11.webp",
  "/observatorio-araxas/11.1.webp",
  "/observatorio-araxas/12.webp",
  "/observatorio-araxas/13.webp",
  "/observatorio-araxas/14.webp",
  "/observatorio-araxas/15.webp",
  "/observatorio-araxas/16.webp",
  "/observatorio-araxas/17.webp",
  "/observatorio-araxas/18.webp",
  "/observatorio-araxas/19.webp",
  "/observatorio-araxas/20.webp",
  "/observatorio-araxas/21.webp",
  "/observatorio-araxas/22.webp",
  "/observatorio-araxas/23.webp",
  "/observatorio-araxas/24.webp",
  "/observatorio-araxas/25.webp",
  "/observatorio-araxas/26.webp",
  "/observatorio-araxas/27.webp",
  "/observatorio-araxas/28.webp",
  "/observatorio-araxas/29.webp",
];

const OBSERVATORIO_ARAXAS_FEATURED = [
  "/observatorio-araxas/7.webp",
  "/observatorio-araxas/000.webp",
  "/observatorio-araxas/00.webp",
  "/observatorio-araxas/1.webp",
  "/observatorio-araxas/4.1.webp",
  "/observatorio-araxas/5.webp",
  "/observatorio-araxas/6.1.webp",
  "/observatorio-araxas/11.1.webp",
  "/observatorio-araxas/27.webp",
];

const RENDER_REALISTAS_IMAGES = [
  "/visualizacao/renderizacoes-realistas/_1.webp",
  "/visualizacao/renderizacoes-realistas/_1 base.webp",
  "/visualizacao/renderizacoes-realistas/_3.webp",
  "/visualizacao/renderizacoes-realistas/_3 base.webp",
  "/visualizacao/renderizacoes-realistas/Extra 01.webp",
  "/visualizacao/renderizacoes-realistas/Extra 02.webp",
  "/visualizacao/renderizacoes-realistas/Extra 03.webp",
  "/visualizacao/renderizacoes-realistas/Extra 04.webp",
  "/visualizacao/renderizacoes-realistas/Extra 05.webp",
  "/visualizacao/renderizacoes-realistas/Extra 06.webp",
  "/visualizacao/renderizacoes-realistas/Extra 07.webp",
  "/visualizacao/renderizacoes-realistas/Extra 08.webp",
];

const PERSPECTIVAS_ARTISTICAS_IMAGES = [
  "/visualizacao/perspectivas-artisticas/_1.webp",
  "/visualizacao/perspectivas-artisticas/_1 base.webp",
  "/visualizacao/perspectivas-artisticas/_2.webp",
  "/visualizacao/perspectivas-artisticas/_2 base.webp",
  "/visualizacao/perspectivas-artisticas/Extra 01.webp",
  "/visualizacao/perspectivas-artisticas/Extra 02.webp",
  "/visualizacao/perspectivas-artisticas/Extra 03.webp",
  "/visualizacao/perspectivas-artisticas/Extra 04.webp",
];

const PLANTAS_HUMANIZADAS_IMAGES = [
  "/visualizacao/plantas-humanizadas/1.webp",
  "/visualizacao/plantas-humanizadas/2.webp",
  "/visualizacao/plantas-humanizadas/3.webp",
  "/visualizacao/plantas-humanizadas/4.webp",
];

const PECAS_GRAFICAS_MAIN_IMAGES = [
  "/visualizacao/pecas-graficas/1_500-planta-sonhos.webp",
  "/visualizacao/pecas-graficas/20260808_150900_378a8ef1.webp",
];

const PECAS_GRAFICAS_GRID_IMAGES = [
  "/visualizacao/pecas-graficas/20260808_150850_fd0dde7a.webp",
  "/visualizacao/pecas-graficas/20260808_150854_26924b9f.webp",
  "/visualizacao/pecas-graficas/3d-geral.webp",
  "/visualizacao/pecas-graficas/corte-b.webp",
  "/visualizacao/pecas-graficas/corte-c.webp",
  "/visualizacao/pecas-graficas/detalhes.webp",
  "/visualizacao/pecas-graficas/implantacao-linhas-claras.webp",
  "/loft-a-plan.webp",
  "/loft-a-section.webp",
  "/casa-arcos/planta.webp",
  "/casa-arcos/fachada.webp",
  "/quarta-esquina/implantacao.webp",
  "/quarta-esquina/corte.webp",
  "/quarta-esquina/elevacao-oeste.webp",
  "/quarta-esquina/planta-inferior.webp",
  "/quarta-esquina/elevacao-qe.webp",
];

const PECAS_GRAFICAS_IMAGES = [
  ...PECAS_GRAFICAS_MAIN_IMAGES,
  ...PECAS_GRAFICAS_GRID_IMAGES,
];

const BeforeAfterSlider = ({ before, after, onLightbox, label }: { before: string, after: string, onLightbox: (img: string) => void, label?: string }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging && !("touches" in e)) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div style={{ width: "100%", maxWidth: "1200px", marginBottom: "6rem" }}>
      <div 
        ref={containerRef}
        onMouseMove={handleMove}
        onTouchMove={handleMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        style={{ 
          position: "relative", 
          width: "100%", 
          aspectRatio: "16/9", 
          overflow: "hidden", 
          cursor: isDragging ? "ew-resize" : "default", 
          userSelect: "none",
          boxShadow: "0 20px 50px rgba(0,0,0,0.05)",
          border: "1px solid #f0f0f0"
        }}
      >
        <img src={before} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
          <img 
            src={after} 
            style={{ width: "100%", height: "100%", objectFit: "cover" }} 
            onClick={(e) => { e.stopPropagation(); if(!isDragging) onLightbox(sliderPos > 50 ? after : before); }}
          />
        </div>

        <div style={{ position: "absolute", top: 0, left: `${sliderPos}%`, width: "1px", height: "100%", background: "#fff", pointerEvents: "none", zIndex: 10 }}>
          <div style={{ 
            position: "absolute", 
            top: "50%", 
            left: "50%", 
            transform: "translate(-50%, -50%)", 
            width: "50px", 
            height: "50px", 
            borderRadius: "50%", 
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(4px)",
            border: "1px solid rgba(255,255,255,0.5)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            gap: "8px", 
            cursor: "ew-resize", 
            pointerEvents: "auto",
            transition: "background 0.2s"
          }}>
            <ChevronLeft size={18} color="#fff" strokeWidth={1.5} />
            <ChevronRight size={18} color="#fff" strokeWidth={1.5} />
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "1.5rem", width: "100%", padding: "0 2rem", display: "flex", justifyContent: "space-between", pointerEvents: "none", color: "#fff", fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.2em", opacity: 0.8 }}>
          <span>RESULTADO</span>
          <span>PROCESSO</span>
        </div>
      </div>
    </div>
  );
};

const ProjectExtras = ({ images, onLightbox }: { images: string[], onLightbox: (img: string) => void }) => {
  return (
    <div style={{ width: "100%", maxWidth: "1200px", marginTop: "4rem" }}>
      <h3 style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "3rem", opacity: 0.6, fontWeight: 300 }}>
        Visualizações Adicionais
      </h3>
      <div className="gallery-grid" style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(2, 1fr)", 
        gap: "2.5rem",
        width: "100%"
      }}>
        {images.map((img, i) => (
          <div key={i} style={{ width: "100%", aspectRatio: "16/9", overflow: "hidden", cursor: "zoom-in", transition: "transform 0.5s ease" }}>
            <img 
              src={img} 
              onClick={() => onLightbox(img)}
              className="hover-scale"
              style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }} 
            />
          </div>
        ))}
      </div>
    </div>
  );
};


const ProjectCard = ({ project, onSelect, handleMouseEnter, handleMouseLeave }: any) => {
  const [imgIndex, setImgIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"next" | "prev" | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const photos = React.useMemo(() => {
    let list = [project.src];
    if (project.id === 100) list = LOFT_A_IMAGES.filter(s => !s.toLowerCase().includes("plan") && !s.toLowerCase().includes("section"));
    if (project.id === 11) list = CASA_ARCOS_IMAGES.filter(s => !s.toLowerCase().includes("planta") && !s.toLowerCase().includes("fachada"));
    if (project.id === 12) list = QUARTA_ESQUINA_IMAGES.filter(s => !s.toLowerCase().includes("implantacao") && !s.toLowerCase().includes("corte") && !s.toLowerCase().includes("elevacao") && !s.toLowerCase().includes("planta"));
    if (project.id === 13) list = OBSERVATORIO_ARAXAS_FEATURED;
    if (project.id === 201) {
      const mainImages = RENDER_REALISTAS_IMAGES.filter(s => !s.toLowerCase().includes("extra") && !s.toLowerCase().includes("base"));
      list = [project.src, ...mainImages.filter(s => s !== project.src)];
    }
    if (project.id === 202) {
      const mainImages = PERSPECTIVAS_ARTISTICAS_IMAGES.filter(s => !s.toLowerCase().includes("extra") && !s.toLowerCase().includes("base"));
      list = [project.src, ...mainImages.filter(s => s !== project.src)];
    }
    if (project.id === 203) {
      list = PECAS_GRAFICAS_MAIN_IMAGES;
    }
    return list.length > 0 ? list : [project.src];
  }, [project.id, project.src]);

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isAnimating || photos.length <= 1) return;
    setIsAnimating(true);
    setPrevIndex(imgIndex);
    setDirection("next");
    setImgIndex((prev) => (prev + 1) % photos.length);
    setTimeout(() => {
      setPrevIndex(null);
      setDirection(null);
      setIsAnimating(false);
    }, 450);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (isAnimating || photos.length <= 1) return;
    setIsAnimating(true);
    setPrevIndex(imgIndex);
    setDirection("prev");
    setImgIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setTimeout(() => {
      setPrevIndex(null);
      setDirection(null);
      setIsAnimating(false);
    }, 450);
  };

  return (
    <div
      className="project-card"
      style={{ cursor: "pointer", position: "relative", transition: "all 0.3s ease" }}
      onClick={() => onSelect && onSelect(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", marginBottom: "1rem", overflow: "hidden", background: "#f5f5f5" }}>
        {/* Outgoing Image (Sliding Out) */}
        {prevIndex !== null && direction && (
          <div
            key={`prev-${prevIndex}`}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              animation: direction === "next"
                ? "slideOutToLeft 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards"
                : "slideOutToRight 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards",
              willChange: "transform"
            }}
          >
            <Image
              src={photos[prevIndex] || project.src}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{
                objectFit: "cover",
                objectPosition: (project.id === 100 && prevIndex === 0) ? "left center" : "center",
              }}
              className="project-img"
            />
          </div>
        )}

        {/* Incoming / Current Image (Sliding In) */}
        <div
          key={`curr-${imgIndex}`}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            animation: direction === "next"
              ? "slideInFromRight 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards"
              : direction === "prev"
                ? "slideInFromLeft 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards"
                : "none",
            willChange: "transform"
          }}
        >
          <Image
            src={photos[imgIndex] || project.src}
            alt={project.title}
            fill
            priority={project.id < 200}
            sizes="(max-width: 768px) 100vw, 33vw"
            style={{
              objectFit: "cover",
              objectPosition: (project.id === 100 && imgIndex === 0) ? "left center" : "center",
              transition: "transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)"
            }}
            className="project-img"
          />
        </div>
        
        {photos.length > 1 && (
          <div className="card-nav" style={{ 
            position: "absolute", 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            padding: "0 0.5rem", 
            opacity: 0.4, 
            transition: "opacity 0.3s ease",
            zIndex: 5
          }}>
            <button 
              onClick={handlePrev}
              style={{ background: "rgba(0,0,0,0.2)", border: "none", color: "white", cursor: "pointer", padding: "0.5rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.4)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.2)"}
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button 
              onClick={handleNext}
              style={{ background: "rgba(0,0,0,0.2)", border: "none", color: "white", cursor: "pointer", padding: "0.5rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.4)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.2)"}
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
      <h4 style={{ fontSize: "0.9rem", fontWeight: 400, marginBottom: "0.2rem" }}>{project.title}</h4>
      {project.year && <p style={{ fontSize: "0.75rem", color: "#888", textTransform: "uppercase", letterSpacing: "0.1em" }}>{project.year}</p>}
    </div>
  );
};

export default function Home() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const [currentView, setCurrentViewInternal] = useState("hero");
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [prevLightboxImage, setPrevLightboxImage] = useState<string | null>(null);
  const [lightboxDirection, setLightboxDirection] = useState<"next" | "prev" | null>(null);
  const [isLightboxAnimating, setIsLightboxAnimating] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const projectsRollRef = useRef<HTMLDivElement>(null);
  const observatorioRollRef = useRef<HTMLDivElement>(null);
  const [projectsRollEdges, setProjectsRollEdges] = useState<{ left: boolean; right: boolean }>({ left: false, right: true });
  const isDraggingRef = useRef(false);

  const updateProjectsRollEdges = () => {
    const el = projectsRollRef.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setProjectsRollEdges((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  };

  useEffect(() => {
    if (currentView !== "gallery_projects") return;
    const raf = requestAnimationFrame(updateProjectsRollEdges);
    window.addEventListener("resize", updateProjectsRollEdges);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateProjectsRollEdges);
    };
  }, [currentView]);

  const scrollHorizontal = (ref: React.RefObject<HTMLDivElement | null>, dir: "left" | "right") => {
    if (!ref.current) return;
    const distance = Math.max(ref.current.clientWidth * 0.7, 320);
    ref.current.scrollBy({
      left: dir === "right" ? distance : -distance,
      behavior: "smooth"
    });
  };

  const handleHorizontalWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const canScrollRight = e.deltaY > 0 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      const canScrollLeft = e.deltaY < 0 && el.scrollLeft > 1;
      if (canScrollRight || canScrollLeft) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    }
  };

  const cleanPath = (url: string) => url.split("?")[0];

  const getLightboxGallery = (img: string | null): string[] => {
    if (!img) return [];
    const clean = cleanPath(img);
    if (selectedProject?.id === 203 && PECAS_GRAFICAS_IMAGES.some(s => cleanPath(s) === clean)) {
      return PECAS_GRAFICAS_IMAGES;
    }
    if (LOFT_A_IMAGES.some(s => cleanPath(s) === clean)) return LOFT_A_IMAGES;
    if (CASA_ARCOS_IMAGES.some(s => cleanPath(s) === clean)) return CASA_ARCOS_IMAGES;
    if (QUARTA_ESQUINA_IMAGES.some(s => cleanPath(s) === clean)) return QUARTA_ESQUINA_IMAGES;
    if (OBSERVATORIO_ARAXAS_IMAGES.some(s => cleanPath(s) === clean)) return OBSERVATORIO_ARAXAS_IMAGES;
    if (RENDER_REALISTAS_IMAGES.some(s => cleanPath(s) === clean)) {
      return RENDER_REALISTAS_IMAGES.filter(s => !s.toLowerCase().includes("base"));
    }
    if (PERSPECTIVAS_ARTISTICAS_IMAGES.some(s => cleanPath(s) === clean)) {
      return PERSPECTIVAS_ARTISTICAS_IMAGES.filter(s => !s.toLowerCase().includes("base"));
    }
    if (PLANTAS_HUMANIZADAS_IMAGES.some(s => cleanPath(s) === clean)) return PLANTAS_HUMANIZADAS_IMAGES;
    if (PECAS_GRAFICAS_IMAGES.some(s => cleanPath(s) === clean)) return PECAS_GRAFICAS_IMAGES;
    return [img];
  };

  const navigateLightbox = (dir: "next" | "prev") => {
    if (!lightboxImage || isLightboxAnimating) return;
    const gallery = getLightboxGallery(lightboxImage);
    if (gallery.length <= 1) return;

    const clean = cleanPath(lightboxImage);
    const currentIndex = gallery.findIndex(s => cleanPath(s) === clean);
    const resolvedIndex = currentIndex >= 0 ? currentIndex : 0;
    const nextIndex = dir === "next"
      ? (resolvedIndex + 1) % gallery.length
      : (resolvedIndex - 1 + gallery.length) % gallery.length;

    const nextImage = gallery[nextIndex];
    if (cleanPath(nextImage) === clean) return;

    setIsLightboxAnimating(true);
    setPrevLightboxImage(lightboxImage);
    setLightboxDirection(dir);
    setLightboxImage(nextImage);

    setTimeout(() => {
      setPrevLightboxImage(null);
      setLightboxDirection(null);
      setIsLightboxAnimating(false);
    }, 450);
  };

  const renderLightboxContent = (imgUrl: string) => {
    const isNoShadow = selectedProject?.id === 203 ||
      imgUrl.includes("pecas-graficas") ||
      imgUrl.includes("observatorio-araxas");

    const isPresentation = selectedProject?.id !== 203 &&
      !imgUrl.includes("view2") &&
      !imgUrl.includes("renderizacoes") &&
      !imgUrl.includes("perspectivas") &&
      !imgUrl.includes("plantas") &&
      !imgUrl.includes("pecas-graficas") &&
      !imgUrl.includes("observatorio-araxas");

    if (isPresentation) {
      return (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: "80vw",
            aspectRatio: "16/9",
            backgroundColor: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
            position: "relative"
          }}
        >
          <img
            src={imgUrl}
            alt="Fullscreen Presentation"
            style={{
              width: (imgUrl.includes("cover") || imgUrl.includes("main") || imgUrl.includes("view3")) ? "100%" : "auto",
              height: (imgUrl.includes("cover") || imgUrl.includes("main") || imgUrl.includes("view3")) ? "100%" : "auto",
              maxHeight: (imgUrl.includes("cover") || imgUrl.includes("main") || imgUrl.includes("view3")) ? "100%" : "70%",
              maxWidth: (imgUrl.includes("cover") || imgUrl.includes("main") || imgUrl.includes("view3")) ? "100%" : "70%",
              objectFit: (imgUrl.includes("cover") || imgUrl.includes("main") || imgUrl.includes("view3")) ? "cover" : "contain",
              userSelect: "none",
              boxShadow: (imgUrl.includes("cover") || imgUrl.includes("main") || imgUrl.includes("view3")) ? "0 25px 60px rgba(0,0,0,0.3)" : "none"
            }}
          />
        </div>
      );
    }

    return (
      <img
        src={imgUrl}
        alt="Fullscreen Render"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxHeight: "95vh",
          maxWidth: "95vw",
          objectFit: "contain",
          userSelect: "none",
          boxShadow: isNoShadow ? "none" : "0 20px 50px rgba(0,0,0,0.2)"
        }}
      />
    );
  };


  // Custom History Management
  const setCurrentView = (view: string) => {
    setCurrentViewInternal(view);
    const url = new URL(window.location.href);
    url.searchParams.set("view", view);
    window.history.pushState({ view }, "", url.toString());
  };

  useEffect(() => {
    // 1. Initial Load: Read URL param
    const params = new URLSearchParams(window.location.search);
    const initialView = params.get("view");
    if (initialView) {
      setCurrentViewInternal(initialView);
    } else {
      // Set default history state if none
      window.history.replaceState({ view: "hero" }, "", window.location.href);
    }

    // 2. Handle Back Button (PopState)
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.view) {
        setCurrentViewInternal(event.state.view);
      } else {
        setCurrentViewInternal("hero");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const overlayRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]); // To track floating elements for shadow
  const [isDark, setIsDark] = useState(false); // Default to White (Light Mode), Dark Mode on Standby
  const [isHovering, setIsHovering] = useState(false); // Cursor scaling state
  const [hasLeftHero, setHasLeftHero] = useState(false);
  const [videoFinished, setVideoFinished] = useState(false);
  const [clickVideoPlaying, setClickVideoPlaying] = useState(false);
  const [isReturningVisit, setIsReturningVisit] = useState(false);

  const [contactStatus, setContactStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [contactError, setContactError] = useState("");
  const [pulsePos, setPulsePos] = useState<{ x: number, y: number } | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const handleContactSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const x = e.clientX;
    const y = e.clientY;
    e.preventDefault();
    if (!formRef.current) return;
    setContactStatus("submitting");
    setContactError("");

    const inputs = formRef.current.querySelectorAll("input, textarea") as NodeListOf<HTMLInputElement | HTMLTextAreaElement>;
    const data = { name: "", email: "", subject: "Contato Site", message: "" };

    inputs.forEach(input => {
      if (input.type === "text") data.name = input.value;
      else if (input.type === "email") data.email = input.value;
      else if (input.tagName.toLowerCase() === "textarea") data.message = input.value;
    });

    if (!data.name || !data.email || !data.message) {
      setContactStatus("idle");
      setContactError("Por favor, preencha todos os campos.");
      return;
    }

    console.log("Iniciando envio via Resend com dados:", data);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      console.log("Resultado da API:", result);

      if (res.ok) {
        setContactStatus("success");
        inputs.forEach(i => i.value = "");
      } else {
        setContactStatus("error");
        setContactError(result.error || "Erro no servidor.");
      }
    } catch (err) {
      console.error("Erro no fetch:", err);
      setContactStatus("error");
      setContactError("Erro de conexão.");
    }
  };

  useEffect(() => {
    if (currentView !== "hero") {
      setHasLeftHero(true);
      setVideoFinished(false);
      setClickVideoPlaying(false);
    }
    // Close any open project when changing views
    setSelectedProject(null);
  }, [currentView]);

  // Lightbox Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxImage) return;

      if (e.key === "Escape") {
        setLightboxImage(null);
        setPrevLightboxImage(null);
        setLightboxDirection(null);
        setIsLightboxAnimating(false);
      } else if (e.key === "ArrowLeft") {
        navigateLightbox("prev");
      } else if (e.key === "ArrowRight") {
        navigateLightbox("next");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImage, isLightboxAnimating]);

  // Listen for Navbar view changes
  useEffect(() => {
    const handleViewChange = (e: any) => {
      if (e.detail) {
        setCurrentViewInternal(e.detail);
        setSelectedProject(null); // Close any open project overlay
      }
    };
    window.addEventListener("viewChange", handleViewChange);
    return () => window.removeEventListener("viewChange", handleViewChange);
  }, []);

  // Handle returning from separate pages (Arquitetura, Visualização, etc.)
  useEffect(() => {
    const wasInSite = sessionStorage.getItem("wasInSite");
    if (wasInSite) {
      setIsReturningVisit(true);
      if (!hasLeftHero && currentView === "hero") {
        setHasLeftHero(true);
        setVideoFinished(false);
      }
    }
    // Mark that the user has visited the site in this session
    sessionStorage.setItem("wasInSite", "true");
  }, [currentView, hasLeftHero]);

  // Sound Effects
  // Sound Effects usage removed
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const lastTimeRef = useRef(0);

  // Handlers for hover effect
  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  useEffect(() => {
    // Immediate reset: Clear effects if not in Dark Hero mode
    if (!isDark || currentView !== "hero") {
      if (overlayRef.current) overlayRef.current.style.opacity = "0";
      elementsRef.current.forEach(el => {
        if (el) {
          el.style.textShadow = "none";
          el.style.boxShadow = "none";
          el.style.filter = "none";
          el.style.opacity = "1";
        }
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const w = window.innerWidth;
      const h = window.innerHeight;

      // Define Attractor Points
      // Get dynamic center of the logo if possible
      let logoX = w * 0.5;
      let logoY = h * 0.5;
      if (elementsRef.current[5]) {
        const rect = elementsRef.current[5].getBoundingClientRect();
        logoX = rect.left + rect.width / 2;
        logoY = rect.top + rect.height / 2;
      }

      const targets = [
        { x: logoX, y: logoY },                  // Center Logo (Index 0) - Dynamic
        { x: 130, y: 60 },                       // Top Left Logo
        { x: w * 0.15 + 80, y: h * 0.40 + 20 },  // Sobre (Left)
        { x: w * 0.85 - 80, y: h * 0.35 + 20 },  // Projetos (Right)
        { x: w - 130, y: 60 },                   // Client Area (Top Right)
        { x: w * 0.605, y: h * 0.81 },           // Bottom Square (Sq3) - Index 5
      ];

      // Find closest target and its index to determine type
      let closestTarget = targets[0];
      let minDist = Infinity;
      let targetIndex = 0;

      targets.forEach((target, index) => {
        const dist = Math.sqrt(Math.pow(clientX - target.x, 2) + Math.pow(clientY - target.y, 2));
        if (dist < minDist) {
          minDist = dist;
          closestTarget = target;
          targetIndex = index;
        }
      });

      // Calculate Expansion Radius & Intensity (Flashlight Effect)
      const threshold = 450;

      // Define Max Radius based on target type
      // Index 0 is Central Logo -> 2x larger (1200px)
      // Index 5 is Bottom Square -> 10x smaller (60px)
      // Others are normal buttons -> 10x button size (approx 600px)
      const baseMaxRadius = 375;
      let maxRadius = baseMaxRadius;
      if (targetIndex === 0) maxRadius = baseMaxRadius * 1.65;
      else if (targetIndex === 5) maxRadius = baseMaxRadius * 0.38;

      let radius = 0;
      let opacity = 0;

      const isFlashlightActive = isDark && currentView === "hero";

      if (isFlashlightActive && minDist < threshold && targetIndex === 0) {
        const progress = (threshold - minDist) / threshold;

        // Radius expansion: nonlinear
        radius = Math.pow(progress, 2.5) * maxRadius;

        // Intensity: Fades in
        opacity = Math.min(progress * 1.5, 1);
      }

      // Update Overlay Style
      if (overlayRef.current) {
        overlayRef.current.style.width = `${radius * 2}px`;
        overlayRef.current.style.height = `${radius * 2}px`;
        overlayRef.current.style.top = `${clientY}px`;
        overlayRef.current.style.left = `${clientX}px`;
        overlayRef.current.style.transform = "translate(-50%, -50%)";

        // Opacity manages the "intensify" effect
        overlayRef.current.style.opacity = opacity.toFixed(2);
      }

      // Calculate Shadows & Opacity for Floating Elements
      const elementPositions = [
        { x: w * 0.18, y: h * 0.42 }, // 0: Sobre
        { x: w * 0.82, y: h * 0.37 }, // 1: Projetos
        { x: w * 0.125, y: h * 0.46 }, // 2: Sq1
        { x: w * 0.875, y: h * 0.41 }, // 3: Sq2
        { x: w * 0.605, y: h * 0.81 }, // 4: Sq3
        { x: w * 0.5, y: h * 0.5 },    // 5: Central Logo (Always Lit)
        { x: 130, y: 60 },             // 6: Top Left Logo
        { x: w - 130, y: 60 },         // 7: Client Area
      ];

      elementsRef.current.forEach((el, index) => {
        if (!el || !elementPositions[index]) return;
        const pos = elementPositions[index];
        const dx = pos.x - clientX;
        const dy = pos.y - clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Determine if element is "Lit" (inside flashlight radius)
        const isLit = isFlashlightActive && dist < radius;

        // --- Opacity Logic ---
        // If Flashlight is inactive (Light Mode), ensure full visibility
        if (!isFlashlightActive) {
          // Check if element should be hidden based on active view
          let isHidden = false;
          // 0: Sobre Btn, 2: Sobre Square
          if ((index === 0 || index === 2) && currentView === "about") isHidden = true;
          // 1: Projetos Btn, 3: Projetos Square
          if ((index === 1 || index === 3) && currentView === "projects_hub") isHidden = true;
          // 4: Contato Square (Btn is index 8 and not in loop)
          if (index === 4 && currentView === "contact") isHidden = true;

          el.style.opacity = isHidden ? "0" : "1";
        } else {
          // Dark Mode Logic
          if (index >= 2 && index <= 5) {
            el.style.opacity = "1";
          } else {
            el.style.opacity = isLit ? "1" : "0.1";
          }
          el.style.transition = "opacity 0.3s ease, text-shadow 0.3s ease, box-shadow 0.3s ease";
        }

        // --- Shadow Logic (Only 0-4) ---
        if (isLit) {
          // Shadow projects away from light
          const factor = 0.08;
          const moveX = dx * factor;
          const moveY = dy * factor;
          const shadowColor = "rgba(0,0,0,0.6)";

          if (index < 2) {
            // Text Buttons
            el.style.textShadow = `${moveX}px ${moveY}px 5px ${shadowColor}`;
          } else if (index < 5) {
            // Squares
            el.style.boxShadow = `${moveX}px ${moveY}px 10px ${shadowColor}`;
          }
          // 5, 6, 7 No Shadow
        } else {
          // Reset shadow if outside light
          if (index < 2) {
            el.style.textShadow = "none";
          } else if (index < 5) {
            el.style.boxShadow = "none";
          }
        }
      }); // Close forEach

      /* Sound logic removed */
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHovering, isDark, currentView]);

  return (
    <>
      <style jsx global>{`
        @keyframes pulse-scale {
          0% { transform: scale(0.8); }
          50% { transform: scale(1.2); }
          100% { transform: scale(0.8); }
        }

        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        @keyframes mask-wipe {
          0% { mask-position: 0 0; -webkit-mask-position: 0 0; }
          100% { mask-position: 100% 0; -webkit-mask-position: 100% 0; }
        }

        @keyframes square-drop {
          0% { transform: translateY(-30%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }

        @keyframes logo-reveal-franca {
          0% { clip-path: inset(40% 0 0 100%); }
          100% { clip-path: inset(40% 0 0 45%); }
        }

      `}</style>

      {/* Radial Inversion Overlay */}
      <div
        ref={overlayRef}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          width: "0px",
          height: "0px",
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)", // Maximum transparency/softness
          mixBlendMode: "difference",
          pointerEvents: "none",
          zIndex: 1100, // Above Nav (1000) so it inverts nav elements too
          transform: "translate(-50%, -50%)",
          transition: "width 0.2s ease-out, height 0.2s ease-out", // Reverted to faster speed
        }}
      />

      <main
        style={{
          minHeight: "100vh",
          width: "100%",
          position: "relative",
          transition: "filter 0.5s ease",
          filter: (isDark && currentView === "hero") ? "invert(1)" : "none",
        }}
      >

        <Suspense>
          <Navbar transparent={currentView === "hero"} />
        </Suspense>

        {/* Hero View */}
        <section className="hero" style={{ height: "100vh", width: "100%", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-primary)" }}>
          {/* Center Content Wrapper */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "3rem", width: "100%", zIndex: 10 }}>

            {/* Central Logo - Click to Invert */}
            <div
              ref={(el) => { elementsRef.current[5] = el; }}
              onClick={() => { setIsDark(!isDark); }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="hero-logo-container"
              style={{ width: "55%", maxWidth: "650px", position: "relative", aspectRatio: "3.5/1", cursor: "pointer", left: "12px" }}
            >
              {/* 1. Band Layer (Delay 1.0s - Advanced) */}
              <div style={{
                position: 'absolute', inset: 0, zIndex: 1,
                maskImage: 'linear-gradient(to right, transparent 34%, black 66%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 34%, black 66%)',
                maskSize: '300% 100%',
                WebkitMaskSize: '300% 100%',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: isReturningVisit ? '100% 0' : '0 0',
                WebkitMaskPosition: isReturningVisit ? '100% 0' : '0 0',
                animation: isReturningVisit ? 'none' : 'mask-wipe 3s ease-in-out 1.0s forwards'
              }}>
                <Image src="/ref2-band.webp" alt="Band" fill style={{ objectFit: "contain" }} priority />
              </div>

              {/* 2. Daniel Text Layer (Fade In - Perfectly Synced Easing) */}
              <div style={{
                position: 'absolute', inset: 0, zIndex: 2,
                opacity: isReturningVisit ? 1 : 0,
                animation: isReturningVisit ? 'none' : 'fade-in 4s ease-in-out 0s forwards'
              }}>
                <Image src="/ref2-daniel.webp" alt="Daniel França" fill style={{ objectFit: "contain" }} priority />
              </div>

              {/* 3. Drop Square or Video Animation */}
              {/* Layer 3A: Dark Mode Video (Always mounted but hidden/paused when light) */}
              <div style={{
                position: 'absolute',
                left: 'calc(14.5% - 46px)',
                top: 'calc(22% - 70px)',
                width: '12.04%',
                zIndex: 3,
                opacity: isDark ? 0.8 : 0, // Hide when not dark, but keep in DOM to preserve state
                pointerEvents: isDark ? "auto" : "none",
                display: "block" // Always render to keep state
              }}>
                <video
                  ref={(el) => {
                    if (el) {
                      if (isDark) {
                        el.play().catch(() => { }); // Ignore autoplay policies
                      } else {
                        el.pause();
                      }
                    }
                  }}
                  src="/0001.mp4"
                  muted
                  playsInline
                  onEnded={() => {
                    // Optional: logic when it ends naturally, if needed. 
                    // Currently just stops on last frame naturally without loop.
                  }}
                  style={{ width: "100%", height: "auto", objectFit: "contain" }}
                />
              </div>

              {/* Layer 3B: Light Mode Interactive Elements (Only show when NOT dark) */}
              {!isDark && (
                !hasLeftHero ? (
                  // Initial Load: Drop Animation
                  <div style={{
                    position: 'absolute', inset: 0, zIndex: 3,
                    opacity: 0,
                    animation: 'square-drop 3.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.5s forwards'
                  }}>
                    <Image src="/ref2-square.webp" alt="Square" fill style={{ objectFit: "contain" }} priority />
                  </div>
                ) : clickVideoPlaying ? (
                  // Click Interaction: Play Click Video
                  <div style={{
                    position: 'absolute',
                    left: 'calc(14.5% - 46px)',
                    top: 'calc(22% - 70px)',
                    width: '12.04%',
                    zIndex: 3
                  }}>
                    <video
                      src="/hero-square-click.mp4"
                      autoPlay
                      muted
                      playsInline
                      onEnded={() => setClickVideoPlaying(false)}
                      style={{ width: "100%", height: "auto", objectFit: "contain", opacity: 0.8 }}
                    />
                  </div>
                ) : !videoFinished ? (
                  // Returning: Play Return Video
                  <div style={{
                    position: 'absolute',
                    left: 'calc(14.5% - 46px)',
                    top: 'calc(22% - 70px)',
                    width: '12.04%',
                    zIndex: 3
                  }}>
                    <video
                      src="/hero-square-anim.mp4"
                      autoPlay
                      muted
                      playsInline
                      onEnded={() => setVideoFinished(true)}
                      style={{ width: "100%", height: "auto", objectFit: "contain", opacity: 0.8 }}
                    />
                  </div>
                ) : (
                  // Static State: Image + Invisible Click Trigger
                  <>
                    <div style={{
                      position: 'absolute', inset: 0, zIndex: 3
                    }}>
                      <Image src="/ref2-square.webp" alt="Square" fill style={{ objectFit: "contain" }} priority />
                    </div>

                    {/* Specific Click Trigger */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        setClickVideoPlaying(true);
                        // triggerSwitch(); // Sound removed
                      }}
                      style={{
                        position: 'absolute',
                        left: 'calc(14.5% - 46px)',
                        top: 'calc(22% - 70px)',
                        width: '12.04%',
                        aspectRatio: "1/1",
                        zIndex: 10,
                        cursor: "pointer",
                        background: "transparent"
                      }}
                    />
                  </>
                )
              )}

              {/* 4. Dot (Delay 3.0s) */}
              <div style={{
                position: 'absolute', inset: 0, zIndex: 3,
                opacity: isReturningVisit ? 1 : 0,
                animation: isReturningVisit ? 'none' : 'fade-in 1s ease 3.0s forwards'
              }}>
                <Image src="/ref2-dot.webp" alt="Dot" fill style={{ objectFit: "contain" }} priority />
              </div>

              {/* 5. Arquitetura (Delay 4.0s) */}
              <div style={{
                position: 'absolute', inset: 0, zIndex: 3,
                opacity: isReturningVisit ? 1 : 0,
                animation: isReturningVisit ? 'none' : 'fade-in 2s ease 4.0s forwards'
              }}>
                <Image src="/ref2-arq.webp" alt="Arquitetura" fill style={{ objectFit: "contain" }} priority />
              </div>
            </div>

            {/* Subtitle Text */}
            <div className="hero-subtitles" style={{
              width: "auto",
              gap: "2rem",
              display: "flex",
              justifyContent: "center",
              color: "#888",
              fontSize: "0.6rem", // Slightly smaller to fit
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              opacity: isReturningVisit ? 1 : 0,
              // Fade in last, after the logo is mostly built
              animation: isReturningVisit ? "none" : "fade-in 2s ease 4.5s forwards",
              fontWeight: 300,
              position: "relative",
              left: "6px"
            }}>
              <span>{t.hero.architecture}</span>
              <span>|</span>
              <span>{t.hero.interiors}</span>
              <span>|</span>
              <span>{t.hero.visualization}</span>
            </div>
          </div>

          {/* Scroll Indicator */}
          {currentView === "hero" && (
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              opacity: 0.5,
              animation: 'pulse-scale 2s infinite'
            }}>
              <ArrowRight className="text-black" size={20} style={{ transform: "rotate(90deg)" }} />
            </div>
          )}
        </section>

        {/* SECTION: Philosophy & Projects Navigation (Moved phrase here) */}
        {currentView === "hero" && (
          <section
            id="comparison-section"
            style={{
              width: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            {/* Header Area */}
            <div style={{
              padding: "4rem 2rem",
              textAlign: "center",
              color: "white",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              maxWidth: "1200px"
            }}>
              <h2 style={{
                fontFamily: "Arial, sans-serif",
                fontSize: "13px",
                fontWeight: 300,
                marginBottom: "2rem",
                maxWidth: "800px",
                lineHeight: "1.6",
                opacity: 0.9,
                letterSpacing: "0.01em"
              }}>
                {t.hero.comparisonTitle}
              </h2>

              <div style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap", justifyContent: "center" }}>
                <button
                  onClick={() => router.push("/arquitetura")}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    padding: "1rem 3rem",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "white",
                    fontSize: "0.7rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    borderRadius: "2px",
                    opacity: 0.9
                  }}
                  className="hover:bg-white hover:text-black"
                >
                  {t.hero.viewArchitecture}
                </button>
                <button
                  onClick={() => router.push("/visualizacao")}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    padding: "1rem 3rem",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "white",
                    fontSize: "0.7rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    borderRadius: "2px",
                    opacity: 0.9
                  }}
                  className="hover:bg-white hover:text-black"
                >
                  {t.hero.viewVisualization}
                </button>
              </div>
            </div>

            {/* Interactive Image Comparison Container */}
            <div
              style={{
                width: "100%",
                position: "relative",
                cursor: "col-resize",
                overflow: "hidden",
                touchAction: "none",
                filter: (isDark && currentView === "hero") ? "invert(1)" : "none"
              }}
              onMouseDown={() => { isDraggingRef.current = true; }}
              onMouseUp={() => { isDraggingRef.current = false; }}
              onMouseLeave={() => { isDraggingRef.current = false; }}
              onMouseMove={(e) => {
                if (!isDraggingRef.current) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
                const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));

                const slider = document.getElementById("compare-slider-overlay");
                const handle = document.getElementById("compare-handle");
                if (slider && handle) {
                  slider.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
                  handle.style.left = `${percent}%`;
                }
              }}
              onTouchStart={() => { isDraggingRef.current = true; }}
              onTouchEnd={() => { isDraggingRef.current = false; }}
              onTouchMove={(e) => {
                if (!isDraggingRef.current) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const touch = e.touches[0];
                const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
                const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));

                const slider = document.getElementById("compare-slider-overlay");
                const handle = document.getElementById("compare-handle");
                if (slider && handle) {
                  slider.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
                  handle.style.left = `${percent}%`;
                }
              }}
            >
              {/* Background Image (AFTER - RENDER) */}
              <img
                src={isDark ? "/render-casa-arcos-v07.webp" : "/render-casa-arcos-v04.webp"}
                alt="Render Final"
                style={{ width: "100%", height: "auto", display: "block" }}
                draggable="false"
              />

              {/* Foreground Image (BEFORE - BASE) - Clipped */}
              <div
                id="compare-slider-overlay"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  overflow: "hidden",
                  clipPath: "inset(0 85.72% 0 0)",
                  pointerEvents: "none"
                }}
              >
                <Image
                  src="/before-state.webp"
                  alt="Base"
                  fill
                  style={{ objectFit: "cover" }}
                  draggable="false"
                />
              </div>

              {/* Slider Handle */}
              <div
                id="compare-handle"
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: "14.28%",
                  width: "2px",
                  background: "rgba(255,255,255,0.8)",
                  pointerEvents: "none",
                  boxShadow: "0 0 10px rgba(0,0,0,0.5)",
                  zIndex: 10
                }}
              >
                <div style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "40px",
                  height: "40px",
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(4px)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "black",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.3)"
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18-6-6 6-6" />
                    <path d="m15 6 6 6-6 6" />
                  </svg>
                </div>
              </div>

              {/* Arraste Hint (Moved to bottom of image area) */}
              <div style={{
                position: "absolute",
                bottom: "5%",
                left: 0,
                width: "100%",
                textAlign: "center",
                pointerEvents: "none",
                zIndex: 20
              }}>
                <p style={{
                  fontSize: "0.7rem",
                  color: "white",
                  opacity: 0.4,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase"
                }}>
                  {t.hero.dragHint}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Overlays / Pages */}
        {currentView === "about" && (
          <section style={{ position: "fixed", inset: 0, background: "var(--bg-primary)", zIndex: 50, overflow: "hidden" }}>
            <div className="container h-full flex flex-col md:flex-row items-center justify-center p-8 gap-24 about-container" style={{ maxWidth: "1200px", margin: "0 auto", gap: "8rem" }}>
              <div className="about-text no-scrollbar" style={{
                flex: 1,
                maxWidth: "600px",
                maxHeight: "85vh",
                overflowY: "auto",
                paddingRight: "1rem",
                WebkitOverflowScrolling: "touch"
              }}>
                <br /><br /><br /><br /><br /><br /><br /><br />
                <h2 style={{ fontSize: "0.75rem", marginBottom: "3rem", fontWeight: 300, letterSpacing: "0.4em", color: "#999", textTransform: "uppercase" }}>{t.about.title}</h2>

                <div style={{ lineHeight: 1.8, fontSize: "12px", fontWeight: 300, letterSpacing: "0.05em", color: "#555", opacity: 0.85 }}>
                  <p style={{ marginBottom: "1.5rem" }}>
                    {t.about.p1}
                  </p>
                  <p style={{ marginBottom: "1.5rem" }}>
                    {t.about.p2}
                  </p>
                  <p style={{ marginBottom: "1rem" }}>
                    {t.about.p3}
                  </p>
                </div>

                <div style={{ marginBottom: "1rem", opacity: 0.9 }}>
                  <Image
                    src="/signature.webp"
                    alt={t.about.signatureAlt}
                    width={300}
                    height={150}
                    style={{ height: "180px", width: "auto" }}
                  />
                </div>

                <div style={{ marginTop: "1rem", borderTop: "1px solid #f0f0f0", paddingTop: "3rem" }}>
                  <h2 style={{ fontSize: "0.75rem", marginBottom: "0.8rem", fontWeight: 300, letterSpacing: "0.4em", color: "#999", textTransform: "uppercase" }}>{t.about.name}</h2>
                  <h3 style={{ fontSize: "0.65rem", marginBottom: "3rem", fontWeight: 300, letterSpacing: "0.5em", textTransform: "uppercase", color: "#bbb" }}>{t.about.role}</h3>

                  <div style={{ lineHeight: 1.8, fontSize: "12px", fontWeight: 300, letterSpacing: "0.05em", color: "#555", opacity: 0.85 }}>
                    <p style={{ marginBottom: "1.5rem" }} dangerouslySetInnerHTML={{ __html: t.about.bio1 }} />
                    <p style={{ marginBottom: "1.5rem" }} dangerouslySetInnerHTML={{ __html: t.about.bio2 }} />
                    <p dangerouslySetInnerHTML={{ __html: t.about.bio3 }} />
                  </div>
                </div>
              </div>

              <div
                className="about-media-col no-scrollbar"
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "1.75rem",
                  maxHeight: "85vh",
                  overflowY: "auto",
                  padding: "0.5rem 0"
                }}
              >
                <div
                  className="about-image"
                  style={{
                    position: "relative",
                    width: "100%",
                    maxWidth: "360px",
                    aspectRatio: "3/4",
                    flexShrink: 0,
                    overflow: "hidden",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
                    animation: "fade-in 1s ease-out 0.2s backwards"
                  }}
                >
                  <Image
                    src="/daniel-profile.webp"
                    alt="Daniel França"
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: "center 20%",
                      filter: "grayscale(100%)",
                      transform: "scale(1.1)"
                    }}
                  />
                </div>
                
                <button
                  onClick={() => router.push("/portfolio")}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="hover-underline-animation"
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#888",
                    fontSize: "0.75rem",
                    fontWeight: 300,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    padding: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    flexShrink: 0
                  }}
                >
                  {t.about.portfolio} <ArrowRight size={14} />
                </button>

                <div
                  style={{
                    marginTop: "0.25rem",
                    paddingTop: "1.5rem",
                    borderTop: "1px solid #f0f0f0",
                    width: "100%",
                    maxWidth: "360px",
                    display: "flex",
                    alignItems: "center",
                    gap: "1.25rem",
                    flexShrink: 0,
                    animation: "fade-in 1s ease-out 0.35s backwards"
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "76px",
                      height: "76px",
                      flexShrink: 0
                    }}
                  >
                    <Image
                      src="/aha-shortlist-2026.webp"
                      alt="Shortlist Architecture Hunter Awards 2026"
                      fill
                      sizes="76px"
                      style={{ objectFit: "contain", mixBlendMode: "multiply" }}
                    />
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <p
                      style={{
                        fontSize: "0.65rem",
                        fontWeight: 300,
                        letterSpacing: "0.35em",
                        textTransform: "uppercase",
                        color: "#999",
                        marginBottom: "0.35rem"
                      }}
                    >
                      {t.about.awardLabel}
                    </p>
                    <p
                      style={{
                        fontSize: "11px",
                        fontWeight: 300,
                        lineHeight: 1.6,
                        letterSpacing: "0.03em",
                        color: "#555",
                        opacity: 0.85
                      }}
                      dangerouslySetInnerHTML={{ __html: t.about.awardDesc }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Projects Hub (Selection Screen) */}




        {(currentView === "gallery_academic" || currentView === "gallery_projects") && (
          <section style={{
            position: "fixed",
            inset: 0,
            background: "#ffffff",
            zIndex: 50,
            overflowY: "auto",
            overflowX: "hidden",
            padding: "8rem 2rem 4rem"
          }}>
            <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
              {currentView === "gallery_academic" ? (
                <>
                  <div style={{ marginBottom: "4rem", textAlign: "center" }}>
                    <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.2em", color: "var(--text-secondary)", fontWeight: 300 }}>
                      {t.projects.academic}
                    </h3>
                  </div>
                  <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "4rem" }}>
                    {projectsData.filter(p => p.category === "Acadêmico").map(project => (
                      <div
                        key={project.id}
                        className="project-card"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          if (project.id === 100 || project.id === 11 || project.id === 12) {
                            setSelectedProject(project);
                          }
                        }}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", marginBottom: "1rem", overflow: "hidden", background: "#f5f5f5" }}>
                          <Image
                            src={project.src}
                            alt={project.title}
                            fill
                            style={{
                              objectFit: "cover",
                              objectPosition: "center",
                              transition: "transform 0.5s ease"
                            }}
                            className="project-img"
                          />
                        </div>
                        <h4 style={{ fontSize: "0.9rem", fontWeight: 400, marginBottom: "0.2rem" }}>{project.title}</h4>
                        <p style={{ fontSize: "0.75rem", color: "#888", textTransform: "uppercase", letterSpacing: "0.1em" }}>{project.year}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* Category 1: Selected Projects (Horizontal Scrollable Roll) */}
                  <div style={{ marginBottom: "3rem", textAlign: "center" }}>
                    <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.2em", color: "var(--text-secondary)", fontWeight: 300 }}>
                      {t.projects.selected}
                    </h3>
                  </div>
                  <div style={{ position: "relative", marginBottom: "8rem" }}>
                    {/* Left Gradient Blur Overlay (when first card is scrolled/clipped) */}
                    {projectsRollEdges.left && (
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: "90px",
                          zIndex: 8,
                          pointerEvents: "none",
                          background: "linear-gradient(to right, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.7) 45%, rgba(255,255,255,0) 100%)",
                          backdropFilter: "blur(5px)",
                          WebkitBackdropFilter: "blur(5px)",
                          maskImage: "linear-gradient(to right, black 35%, transparent 100%)",
                          WebkitMaskImage: "linear-gradient(to right, black 35%, transparent 100%)",
                          transition: "opacity 0.3s ease"
                        }}
                      />
                    )}

                    {projectsRollEdges.left && (
                      <button
                        type="button"
                        aria-label="Anterior"
                        onClick={() => scrollHorizontal(projectsRollRef, "left")}
                        style={{
                          position: "absolute",
                          left: "0.5rem",
                          top: "38%",
                          transform: "translateY(-50%)",
                          zIndex: 10,
                          background: "rgba(255,255,255,0.92)",
                          border: "1px solid rgba(0,0,0,0.08)",
                          borderRadius: "50%",
                          width: "36px",
                          height: "36px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          color: "#333",
                          boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                          transition: "opacity 0.2s, transform 0.2s"
                        }}
                      >
                        <ChevronLeft size={18} strokeWidth={1.5} />
                      </button>
                    )}

                    <div
                      ref={projectsRollRef}
                      onScroll={updateProjectsRollEdges}
                      onWheel={handleHorizontalWheel}
                      className="no-scrollbar"
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "2.5rem",
                        overflowX: "auto",
                        overflowY: "hidden",
                        scrollSnapType: "x proximity",
                        paddingBottom: "0.5rem"
                      }}
                    >
                      {projectsData.filter(p => ["Residencial", "Comercial", "Institucional"].includes(p.category)).map(project => (
                        <div key={project.id} className="horizontal-project-item">
                          <ProjectCard
                            project={{
                              ...project,
                              title: project.id === 13 ? t.projects.details.observatorioAraxas.title : project.title
                            }}
                            onSelect={setSelectedProject}
                            handleMouseEnter={handleMouseEnter}
                            handleMouseLeave={handleMouseLeave}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Right Gradient Blur Overlay (when 4th card peeks/is clipped) */}
                    {projectsRollEdges.right && (
                      <div
                        style={{
                          position: "absolute",
                          right: 0,
                          top: 0,
                          bottom: 0,
                          width: "110px",
                          zIndex: 8,
                          pointerEvents: "none",
                          background: "linear-gradient(to left, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.7) 45%, rgba(255,255,255,0) 100%)",
                          backdropFilter: "blur(5px)",
                          WebkitBackdropFilter: "blur(5px)",
                          maskImage: "linear-gradient(to left, black 35%, transparent 100%)",
                          WebkitMaskImage: "linear-gradient(to left, black 35%, transparent 100%)",
                          transition: "opacity 0.3s ease"
                        }}
                      />
                    )}

                    {projectsRollEdges.right && (
                      <button
                        type="button"
                        aria-label="Próximo"
                        onClick={() => scrollHorizontal(projectsRollRef, "right")}
                        style={{
                          position: "absolute",
                          right: "0.5rem",
                          top: "38%",
                          transform: "translateY(-50%)",
                          zIndex: 10,
                          background: "rgba(255,255,255,0.92)",
                          border: "1px solid rgba(0,0,0,0.08)",
                          borderRadius: "50%",
                          width: "36px",
                          height: "36px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          color: "#333",
                          boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                          transition: "opacity 0.2s, transform 0.2s"
                        }}
                      >
                        <ChevronRight size={18} strokeWidth={1.5} />
                      </button>
                    )}
                  </div>

                  {/* Category 2: Visualization */}
                  <div style={{ marginBottom: "4rem", textAlign: "center" }}>
                    <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.2em", color: "var(--text-secondary)", fontWeight: 300 }}>
                      {t.hero.visualization}
                    </h3>
                  </div>
                  <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "4rem" }}>
                    {projectsData.filter(p => p.category === "Visualização").map(project => (
                      <ProjectCard 
                        key={project.id} 
                        project={project} 
                        onSelect={setSelectedProject} 
                        handleMouseEnter={handleMouseEnter} 
                        handleMouseLeave={handleMouseLeave} 
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {/* Contact View */}
        {currentView === "contact" && (
          <section style={{ position: "fixed", inset: 0, background: "var(--bg-primary)", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: "100%", maxWidth: "1000px", padding: "2rem", display: "flex", flexDirection: "row", gap: "6rem", alignItems: contactStatus === "success" ? "center" : "flex-start", flexWrap: "wrap" }}>

              {/* Left: Form */}
              <div style={{ flex: "1 1 400px" }}>
                <div ref={formRef} style={{ display: "flex", flexDirection: "column", gap: "2rem", width: "100%" }}>
                  {contactStatus === "success" ? (
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      justifyContent: "center",
                      animation: "fade-in 1s ease both",
                      height: "120px" // Match signature height to help alignment
                    }}>
                      <h2 style={{
                        fontSize: "12px",
                        fontWeight: 300,
                        letterSpacing: "0.05em",
                        color: "#555",
                        opacity: 0.85,
                        textAlign: "left",
                        lineHeight: 1.4,
                        marginBottom: "0.2rem"
                      }}>
                        Obrigado pelo contato! Logo retornaremos.
                      </h2>
                      <button onClick={() => { setContactStatus("idle"); setPulsePos(null); }} style={{ fontSize: "12px", fontWeight: 300, letterSpacing: "0.1em", textTransform: "uppercase", color: "#333", opacity: 0.85, background: "none", border: "none", cursor: "pointer", borderBottom: "1px solid #ddd", paddingBottom: "2px" }}>Enviar outra mensagem</button>
                    </div>
                  ) : (
                    <>
                      <h2 style={{ textAlign: "left", marginBottom: "3rem", fontSize: "0.8rem", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "#888" }}>{t.contact.title}</h2>
                      <input type="text" name="name" placeholder={t.contact.namePlaceholder} style={{ background: "transparent", border: "none", borderBottom: "1px solid #ddd", padding: "1rem 0", fontSize: "12px", outline: "none", letterSpacing: "0.1em", color: "#333", opacity: 0.85 }} />
                      <input type="email" name="email" placeholder={t.contact.emailPlaceholder} style={{ background: "transparent", border: "none", borderBottom: "1px solid #ddd", padding: "1rem 0", fontSize: "12px", outline: "none", letterSpacing: "0.1em", color: "#333", opacity: 0.85 }} />
                      <textarea name="message" placeholder={t.contact.messagePlaceholder} rows={1} style={{ background: "transparent", border: "none", borderBottom: "1px solid #ddd", padding: "1rem 0", fontSize: "12px", outline: "none", letterSpacing: "0.1em", resize: "none", color: "#333", opacity: 0.85 }} />

                      {contactStatus === "error" && <span style={{ color: "red", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "1rem" }}>{contactError}</span>}

                      <button
                        type="button"
                        onClick={handleContactSubmit}
                        disabled={contactStatus === "submitting"}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        style={{ marginTop: "1rem", padding: "1rem 2rem", background: "none", border: "1px solid #ddd", color: "#333", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", cursor: "pointer", alignSelf: "flex-start", transition: "all 0.3s ease", opacity: contactStatus === "submitting" ? 0.5 : 1 }}
                      >
                        {contactStatus === "submitting" ? "Enviando..." : t.contact.sendButton}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* No pulse here */}

              {/* Right: Info */}
              <div style={{ flex: "1 1 300px", paddingTop: contactStatus === "success" ? "0rem" : "5rem", display: "flex", flexDirection: "column", gap: "0.4rem", alignItems: "flex-end", position: "relative" }}>
                {contactStatus === "success" ? (
                  <div style={{ opacity: 0.9, animation: "fade-in 1.5s ease both" }}>
                    <Image
                      src="/signature.webp"
                      alt={t.about.signatureAlt}
                      width={250}
                      height={120}
                      style={{ height: "140px", width: "auto" }}
                    />
                  </div>
                ) : (
                  <>
                    <a
                      href="mailto:info@dfranca.arq.br"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      style={{ fontSize: "12px", fontWeight: 300, color: "#555", opacity: 0.85, letterSpacing: "0.05em", textDecoration: "none" }}
                    >
                      info@dfranca.arq.br
                    </a>
                    <a
                      href="tel:+5534999232927"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      style={{ fontSize: "12px", fontWeight: 300, color: "#555", opacity: 0.85, letterSpacing: "0.05em", textDecoration: "none" }}
                    >
                      (34) 9 9923 2927
                    </a>
                    <a
                      href="https://instagram.com/dafrarq"
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                      style={{ fontSize: "12px", fontWeight: 300, color: "#555", opacity: 0.85, letterSpacing: "0.05em", textDecoration: "none" }}
                    >
                      @dafrarq
                    </a>
                  </>
                )}
                <video
                  src="/project-header-anim.mp4"
                  autoPlay
                  muted
                  playsInline
                  onLoadedMetadata={(e) => { e.currentTarget.currentTime = 1; }}
                  style={{
                    position: "absolute",
                    right: "-160px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    marginTop: "33px",
                    width: "135px",
                    height: "auto",
                    opacity: 0.8,
                    mixBlendMode: "multiply",
                    pointerEvents: "none"
                  }}
                />
              </div>

            </div>
          </section>
        )}

        {/* Project Detail Overlay */}
        {selectedProject && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "#ffffff",
              zIndex: 100, // Higher than everything
              overflowY: "auto",
              padding: "12rem 2rem",
              animation: "fade-in 0.5s ease-out"
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: "fixed",
                top: "2rem",
                right: "2rem",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                zIndex: 101,
                fontSize: "1.5rem",
                color: "#1a1a1a",
                fontWeight: 300
              }}
            >
              ✕
            </button>

            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              {/* Header */}
              <div style={{ marginBottom: "6rem", textAlign: "center" }}>
                <h2 style={{
                  fontSize: "2.5rem",
                  fontWeight: 300,
                  letterSpacing: "-0.03em",
                  marginBottom: "0.5rem",
                  textTransform: "uppercase"
                }}>
                  {selectedProject.id === 13 ? t.projects.details.observatorioAraxas.title : selectedProject.title}
                </h2>
                <p style={{
                  fontSize: "0.9rem",
                  color: "#666",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase"
                }}>
                  {t.projects.categories[{
                    "Residencial": "residential",
                    "Comercial": "commercial",
                    "Institucional": "institutional",
                    "Acadêmico": "academic"
                  }[selectedProject.category as string] as keyof typeof t.projects.categories] || selectedProject.category} | {selectedProject.year}
                </p>
              </div>

              {/* Gallery Content - Specific for Loft A */}
              {selectedProject.id === 100 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6rem", marginTop: "6rem" }}>

                  {/* 1. Cover Image (Vista 1_4) */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative" }}>
                    <img
                      src="/loft-a-cover.webp?v=2"
                      alt="Capa"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/loft-a-cover.webp?v=2"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                  </div>

                  {/* 2. Description (Conceptual Text) */}
                  <div style={{ display: "flex", gap: "2rem", margin: "6rem 0 0 0" }}>
                    <div style={{ flex: 3, textAlign: "left", lineHeight: "1.8", color: "#555", fontSize: "12px", fontWeight: 300, opacity: 0.85 }}>
                      <p style={{ marginBottom: "2rem" }}>
                        {t.projects.details.loftA.desc1}
                      </p>
                      <p>
                        {t.projects.details.loftA.desc2}
                      </p>
                    </div>
                    <div style={{ flex: 4 }} />
                  </div>

                  {/* 3. Implantação & Corte */}
                  <div style={{ display: "flex", gap: "2rem", alignItems: "center", margin: "20rem 0 calc(20rem - 30px) 0" }}>
                    <div style={{ flex: 3, aspectRatio: "4/3", position: "relative" }}>
                      <img
                        src="/loft-a-plan.webp?v=2"
                        alt="Implantação"
                        onClick={(e) => { e.stopPropagation(); setLightboxImage("/loft-a-plan.webp?v=2"); }}
                        style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "left", transform: "scale(2.3)", transformOrigin: "left center", cursor: "zoom-in" }}
                      />
                    </div>

                    <div style={{ flex: 4, aspectRatio: "16/9", position: "relative" }}>
                      <img
                        src="/loft-a-section.webp?v=2"
                        alt="Corte"
                        onClick={(e) => { e.stopPropagation(); setLightboxImage("/loft-a-section.webp?v=2"); }}
                        style={{ width: "100%", height: "100%", objectFit: "contain", transform: "translate(200px, 200px)", cursor: "zoom-in" }}
                      />
                    </div>
                  </div>

                  {/* Two Column Grid for Renders */}
                  {/* 4. Full Width Renders (Vista 2 & 3) */}
                  <div style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-end",
                    gap: "80px",
                    width: "100vw",
                    position: "relative",
                    left: "50%",
                    transform: "translateX(-50%)",
                    marginTop: "4rem"
                  }}>
                    <img
                      src="/loft-a-view2.webp?v=3"
                      alt="Vista 2"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/loft-a-view2.webp?v=3"); }}
                      style={{ height: "65vh", width: "auto", maxWidth: "48vw", objectFit: "contain", cursor: "zoom-in", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                    <img
                      src="/loft-a-view3-v3.webp?v=2"
                      alt="Vista 3"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/loft-a-view3-v3.webp?v=2"); }}
                      style={{ height: "45vh", width: "auto", maxWidth: "48vw", objectFit: "contain", cursor: "zoom-in", marginBottom: "80px", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                  </div>

                </div>
              )}

              {/* Gallery Content - Specific for Casa Arcos (ID 11) */}
              {/* Gallery Content - Specific for Casa Arcos (ID 11) */}
              {selectedProject.id === 11 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6rem", marginTop: "6rem" }}>

                  {/* 1. Cover Image (Now Facade) */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative" }}>
                    <img
                      src="/casa-arcos/fachada.webp"
                      alt="Fachada Casa Arcos"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/casa-arcos/fachada.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "contain", position: "absolute", top: 0, left: 0, cursor: "zoom-in", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                  </div>

                  {/* 2. Description (Conceptual Text) */}
                  <div style={{ display: "flex", gap: "2rem", margin: "6rem 0 0 0" }}>
                    <div style={{ flex: 3, textAlign: "left", lineHeight: "1.8", color: "#555", fontSize: "12px", fontWeight: 300, opacity: 0.85 }}>
                      <p style={{ marginBottom: "2rem" }}>
                        {t.projects.details.casaArcos.desc1}
                      </p>
                      <p>
                        {t.projects.details.casaArcos.desc2}
                      </p>
                    </div>
                    <div style={{ flex: 4 }} />
                  </div>

                  {/* 3. Main Image (Moved here) */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative", marginTop: "4rem" }}>
                    <img
                      src="/casa-arcos/main.webp"
                      alt="Capa Casa Arcos"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/casa-arcos/main.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                  </div>

                  {/* 4. Implantação (Fachada removed) */}
                  <div style={{ display: "flex", gap: "2rem", alignItems: "center", margin: "10rem 0 4rem 0", justifyContent: "center" }}>
                    <div style={{ width: "82.5%", aspectRatio: "4/3", position: "relative" }}>
                      <img
                        src="/casa-arcos/planta.webp"
                        alt="Planta"
                        onClick={(e) => { e.stopPropagation(); setLightboxImage("/casa-arcos/planta.webp"); }}
                        style={{ width: "100%", height: "100%", objectFit: "contain", cursor: "zoom-in" }}
                      />
                    </div>
                  </div>

                  {/* 5. Stacked Renders (View 3 & 4) - Moved Here */}
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8rem",
                    width: "100%",
                    marginTop: "4rem",
                    marginBottom: "8rem"
                  }}>
                    <img
                      src="/casa-arcos/view3.webp"
                      alt="Vista 3"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/casa-arcos/view3.webp"); }}
                      style={{ height: "auto", width: "80%", maxWidth: "1200px", objectFit: "contain", cursor: "zoom-in", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                    <img
                      src="/casa-arcos/view4.webp"
                      alt="Vista 4"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/casa-arcos/view4.webp"); }}
                      style={{ height: "auto", width: "80%", maxWidth: "1200px", objectFit: "contain", cursor: "zoom-in", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                  </div>

                  {/* 6. Renders Grid (View 2 & 5) */}
                  <div style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-end",
                    gap: "80px",
                    width: "100vw",
                    position: "relative",
                    left: "50%",
                    transform: "translateX(-50%)",
                    marginTop: "4rem"
                  }}>
                    <img
                      src="/casa-arcos/view2.webp"
                      alt="Vista 2"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/casa-arcos/view2.webp"); }}
                      style={{ height: "50vh", width: "auto", maxWidth: "48vw", objectFit: "contain", cursor: "zoom-in", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))" }}
                    />
                    <img
                      src="/casa-arcos/view5.webp"
                      alt="Vista 5"
                  onClick={(e) => { e.stopPropagation(); setLightboxImage("/casa-arcos/view5.webp"); }}
                      style={{ height: "35vh", width: "auto", maxWidth: "48vw", objectFit: "contain", cursor: "zoom-in", marginBottom: "80px", filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.15))", clipPath: "inset(0 0 0 14.28%)", marginLeft: "-4vw" }}
                    />
                  </div>

                </div>
              )}

              {/* Gallery Content - Specific for Quarta Esquina (ID 12) */}
              {selectedProject.id === 12 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6rem", marginTop: "6rem" }}>

                  {/* 1. Cover Image */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative" }}>
                    <img
                      src="/quarta-esquina/main-v2.webp"
                      alt="Capa Quarta Esquina"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/quarta-esquina/main-v2.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 2. Description (Conceptual Text) */}
                  <div style={{ display: "flex", gap: "2rem", margin: "6rem 0 0 0" }}>
                    <div style={{ flex: 3, textAlign: "left", lineHeight: "1.8", color: "#555", fontSize: "12px", fontWeight: 300, opacity: 0.85 }}>
                      <p style={{ marginBottom: "2rem" }}>
                        {t.projects.details.quartaEsquina.desc1}
                      </p>
                      <p>
                        {t.projects.details.quartaEsquina.desc2}
                      </p>
                    </div>
                    <div style={{ flex: 4 }} />
                  </div>

                  {/* 3. Stacked Images - Drawings */}
                  <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8rem",
                    width: "100%",
                    marginTop: "4rem",
                    marginBottom: "8rem"
                  }}>
                    <img
                      src="/quarta-esquina/implantacao.webp?v=2"
                      alt="Implantação"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/quarta-esquina/implantacao.webp?v=2"); }}
                      style={{ height: "auto", width: "80%", maxWidth: "1200px", objectFit: "contain", cursor: "zoom-in" }}
                    />


                  </div>

                  {/* 4. Full Width Render */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative", marginTop: "4rem" }}>
                    <img
                      src="/quarta-esquina/view2.webp"
                      alt="Vista 02"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/quarta-esquina/view2.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 5. Elevação QE */}
                  <div style={{ display: "flex", justifyContent: "center", width: "100%", marginTop: "4rem" }}>
                    <img
                      src="/quarta-esquina/elevacao-qe.webp"
                      alt="Elevação QE"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/quarta-esquina/elevacao-qe.webp"); }}
                      style={{ width: "100%", maxWidth: "1200px", height: "auto", objectFit: "contain", cursor: "zoom-in" }}
                    />
                  </div>

                </div>
              )}

              {/* Gallery Content - Specific for Observatório da Terra: Estação dos Araxás (ID 13) */}
              {selectedProject.id === 13 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "6rem", marginTop: "6rem" }}>

                  {/* 1. Opening Image (000) */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative" }}>
                    <img
                      src="/observatorio-araxas/000.webp"
                      alt="Observatório da Terra - Vista 000"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/000.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 2. Text 1 — Project Concept + Award Badge */}
                  <div className="project-detail-split" style={{ display: "flex", gap: "4rem", margin: "4rem 0 0 0", alignItems: "center" }}>
                    <div style={{ flex: 3, textAlign: "left", lineHeight: "1.8", color: "#555", fontSize: "12px", fontWeight: 300, opacity: 0.85 }}>
                      <p>
                        {t.projects.details.observatorioAraxas.concept}
                      </p>
                    </div>
                    <div style={{ flex: 4, display: "flex", justifyContent: "flex-end" }}>
                      <div
                        style={{
                          width: "100%",
                          maxWidth: "380px",
                          display: "flex",
                          alignItems: "center",
                          gap: "1.25rem",
                          padding: "1.5rem 0",
                          borderTop: "1px solid #f0f0f0",
                          borderBottom: "1px solid #f0f0f0"
                        }}
                      >
                        <div
                          style={{
                            position: "relative",
                            width: "76px",
                            height: "76px",
                            flexShrink: 0
                          }}
                        >
                          <Image
                            src="/aha-shortlist-2026.webp"
                            alt="Shortlist Architecture Hunter Awards 2026"
                            fill
                            sizes="76px"
                            style={{ objectFit: "contain", mixBlendMode: "multiply" }}
                          />
                        </div>
                        <div style={{ textAlign: "left" }}>
                          <p
                            style={{
                              fontSize: "0.65rem",
                              fontWeight: 300,
                              letterSpacing: "0.35em",
                              textTransform: "uppercase",
                              color: "#999",
                              marginBottom: "0.35rem"
                            }}
                          >
                            {t.about.awardLabel}
                          </p>
                          <p
                            style={{
                              fontSize: "11px",
                              fontWeight: 300,
                              lineHeight: 1.6,
                              letterSpacing: "0.03em",
                              color: "#555",
                              opacity: 0.85
                            }}
                            dangerouslySetInnerHTML={{ __html: t.about.awardDesc }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3. Image 00 */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative", marginTop: "2rem" }}>
                    <img
                      src="/observatorio-araxas/00.webp"
                      alt="Observatório da Terra - Vista 00"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/00.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 4. Image 1 */}
                  <div style={{ display: "flex", justifyContent: "center", width: "100%", margin: "2rem 0" }}>
                    <img
                      src="/observatorio-araxas/1.webp"
                      alt="Observatório da Terra - Vista 1"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/1.webp"); }}
                      style={{ width: "85%", maxWidth: "1100px", height: "auto", objectFit: "contain", cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 5. Text 2 — Complex & Three Cores */}
                  <div className="project-detail-split" style={{ display: "flex", gap: "2rem", margin: "2rem 0" }}>
                    <div className="project-detail-split-spacer" style={{ flex: 4 }} />
                    <div style={{ flex: 3, textAlign: "left", lineHeight: "1.8", color: "#555", fontSize: "12px", fontWeight: 300, opacity: 0.85 }}>
                      <p>
                        {t.projects.details.observatorioAraxas.program}
                      </p>
                    </div>
                  </div>

                  {/* 6. Images 4.1 & 5 (Staggered Duo like Loft A / Casa Arcos) */}
                  <div className="project-detail-duo" style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-end",
                    gap: "5rem",
                    width: "100%",
                    marginTop: "2rem"
                  }}>
                    <img
                      src="/observatorio-araxas/4.1.webp"
                      alt="Observatório da Terra - Vista 4.1"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/4.1.webp"); }}
                      style={{ width: "48%", height: "auto", objectFit: "contain", cursor: "zoom-in" }}
                    />
                    <img
                      src="/observatorio-araxas/5.webp"
                      alt="Observatório da Terra - Vista 5"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/5.webp"); }}
                      style={{ width: "42%", height: "auto", objectFit: "contain", cursor: "zoom-in", marginBottom: "4rem" }}
                    />
                  </div>

                  {/* 7. Image 6.1 */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative", marginTop: "2rem" }}>
                    <img
                      src="/observatorio-araxas/6.1.webp"
                      alt="Observatório da Terra - Vista 6.1"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/6.1.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 8. Text 3 — Materiality, Circulation & Academic Credits */}
                  <div className="project-detail-split" style={{ display: "flex", gap: "2rem", margin: "2rem 0" }}>
                    <div style={{ flex: 3, textAlign: "left", lineHeight: "1.8", color: "#555", fontSize: "12px", fontWeight: 300, opacity: 0.85 }}>
                      <p style={{ marginBottom: "1.5rem" }}>
                        {t.projects.details.observatorioAraxas.materiality}
                      </p>
                      <p style={{ fontSize: "11px", color: "#888", letterSpacing: "0.03em" }}>
                        {t.projects.details.observatorioAraxas.credits}
                      </p>
                    </div>
                    <div className="project-detail-split-spacer" style={{ flex: 4 }} />
                  </div>

                  {/* 9. Image 7 (Cover Image) */}
                  <div style={{ width: "100%", aspectRatio: "16/9", position: "relative" }}>
                    <img
                      src="/observatorio-araxas/7.webp"
                      alt="Observatório da Terra - Vista 7 (Capa)"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/7.webp"); }}
                      style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 10. Images 11.1 & 27 */}
                  <div className="project-detail-duo" style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-end",
                    gap: "5rem",
                    width: "100%",
                    marginTop: "2rem"
                  }}>
                    <img
                      src="/observatorio-araxas/11.1.webp"
                      alt="Observatório da Terra - Vista 11.1"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/11.1.webp"); }}
                      style={{ width: "44%", height: "auto", objectFit: "contain", cursor: "zoom-in", marginBottom: "3rem" }}
                    />
                    <img
                      src="/observatorio-araxas/27.webp"
                      alt="Observatório da Terra - Vista 27"
                      onClick={(e) => { e.stopPropagation(); setLightboxImage("/observatorio-araxas/27.webp"); }}
                      style={{ width: "48%", height: "auto", objectFit: "contain", cursor: "zoom-in" }}
                    />
                  </div>

                  {/* 11. All 35 Images in a Single Horizontal Scrollable Roll */}
                  <div style={{ marginTop: "6rem", paddingTop: "4rem", borderTop: "1px solid #f0f0f0" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
                      <h3 style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.3em", color: "#999", fontWeight: 300 }}>
                        {t.projects.details.observatorioAraxas.allImagesTitle}
                      </h3>
                      <span style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.2em", color: "#bbb", fontWeight: 300 }}>
                        {t.projects.details.observatorioAraxas.scrollHint}
                      </span>
                    </div>

                    <div style={{ position: "relative" }}>
                      <button
                        type="button"
                        aria-label="Rolar galeria para esquerda"
                        onClick={() => scrollHorizontal(observatorioRollRef, "left")}
                        style={{
                          position: "absolute",
                          left: "-0.75rem",
                          top: "50%",
                          transform: "translateY(-50%)",
                          zIndex: 10,
                          background: "rgba(255,255,255,0.9)",
                          border: "1px solid #ececec",
                          borderRadius: "50%",
                          width: "36px",
                          height: "36px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          color: "#333",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
                        }}
                      >
                        <ChevronLeft size={18} strokeWidth={1.5} />
                      </button>

                      <div
                        ref={observatorioRollRef}
                        onWheel={handleHorizontalWheel}
                        className="horizontal-roll-strip"
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          gap: "1.5rem",
                          overflowX: "auto",
                          overflowY: "hidden",
                          paddingBottom: "1.25rem",
                          scrollSnapType: "x proximity"
                        }}
                      >
                        {OBSERVATORIO_ARAXAS_IMAGES.map((imgSrc, idx) => (
                          <div
                            key={imgSrc}
                            onClick={(e) => { e.stopPropagation(); setLightboxImage(imgSrc); }}
                            style={{
                              flex: "0 0 auto",
                              height: "clamp(190px, 28vh, 270px)",
                              cursor: "zoom-in",
                              scrollSnapAlign: "start",
                              overflow: "hidden",
                              backgroundColor: "#f7f7f7"
                            }}
                          >
                            <img
                              src={imgSrc}
                              alt={`Observatório da Terra - Imagem ${idx + 1}`}
                              loading="lazy"
                              style={{
                                height: "100%",
                                width: "auto",
                                display: "block",
                                objectFit: "contain",
                                transition: "transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)"
                              }}
                              className="hover-scale"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        aria-label="Rolar galeria para direita"
                        onClick={() => scrollHorizontal(observatorioRollRef, "right")}
                        style={{
                          position: "absolute",
                          right: "-0.75rem",
                          top: "50%",
                          transform: "translateY(-50%)",
                          zIndex: 10,
                          background: "rgba(255,255,255,0.9)",
                          border: "1px solid #ececec",
                          borderRadius: "50%",
                          width: "36px",
                          height: "36px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          color: "#333",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
                        }}
                      >
                        <ChevronRight size={18} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                </div>
              )}

              {/* Gallery Content - Renderizações Realistas (ID 201) */}
              {selectedProject.id === 201 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "4rem", alignItems: "flex-start" }}>
                  <BeforeAfterSlider 
                    after="/visualizacao/renderizacoes-realistas/_1.webp" 
                    before="/visualizacao/renderizacoes-realistas/_1 base.webp" 
                    onLightbox={setLightboxImage} 
                    label="Perspectiva 01"
                  />
                  
                  <BeforeAfterSlider 
                    after="/visualizacao/renderizacoes-realistas/_3.webp" 
                    before="/visualizacao/renderizacoes-realistas/_3 base.webp" 
                    onLightbox={setLightboxImage} 
                    label="Perspectiva 02"
                  />

                  <ProjectExtras 
                    images={RENDER_REALISTAS_IMAGES.filter(s => s.toLowerCase().includes("extra"))} 
                    onLightbox={setLightboxImage} 
                  />
                </div>
              )}

              {/* Gallery Content - Perspectivas Artísticas (ID 202) */}
              {selectedProject.id === 202 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "4rem", alignItems: "flex-start" }}>
                  <BeforeAfterSlider 
                    after="/visualizacao/perspectivas-artisticas/_1.webp" 
                    before="/visualizacao/perspectivas-artisticas/_1 base.webp" 
                    onLightbox={setLightboxImage} 
                    label="Croqui de Fachada"
                  />
                  
                  <BeforeAfterSlider 
                    after="/visualizacao/perspectivas-artisticas/_2.webp" 
                    before="/visualizacao/perspectivas-artisticas/_2 base.webp" 
                    onLightbox={setLightboxImage} 
                    label="Composição de Jardim"
                  />

                  <ProjectExtras 
                    images={PERSPECTIVAS_ARTISTICAS_IMAGES.filter(s => s.toLowerCase().includes("extra"))} 
                    onLightbox={setLightboxImage} 
                  />
                </div>
              )}

              {/* Gallery Content - Peças Gráficas e Diagramação (ID 203) */}
              {selectedProject.id === 203 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "4rem", alignItems: "flex-start" }}>
                  {/* 2 Main Large Images */}
                  {PECAS_GRAFICAS_MAIN_IMAGES.map((imgSrc, idx) => (
                    <div
                      key={imgSrc}
                      style={{
                        width: "100%",
                        maxWidth: "1200px",
                        marginBottom: "6rem",
                        border: "1px solid #f0f0f0",
                        background: "#ffffff",
                        cursor: "zoom-in",
                        overflow: "hidden"
                      }}
                    >
                      <img
                        src={imgSrc}
                        alt={`Peças Gráficas e Diagramação - Principal ${idx + 1}`}
                        onClick={(e) => { e.stopPropagation(); setLightboxImage(imgSrc); }}
                        style={{
                          width: "100%",
                          height: "auto",
                          display: "block",
                          objectFit: "contain"
                        }}
                      />
                    </div>
                  ))}

                  {/* Remaining Smaller Images Below (No drop-shadow) */}
                  <div style={{ width: "100%", maxWidth: "1200px", marginTop: "4rem" }}>
                    <h3 style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "3rem", opacity: 0.6, fontWeight: 300 }}>
                      Plantas, Cortes e Diagramas
                    </h3>
                    <div
                      className="gallery-grid"
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "2.5rem",
                        width: "100%"
                      }}
                    >
                      {PECAS_GRAFICAS_GRID_IMAGES.map((imgSrc, idx) => (
                        <div
                          key={imgSrc}
                          style={{
                            width: "100%",
                            aspectRatio: "16/9",
                            overflow: "hidden",
                            cursor: "zoom-in",
                            background: "#ffffff",
                            border: "1px solid #f5f5f5",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                        >
                          <img
                            src={imgSrc}
                            alt={`Peça Gráfica ${idx + 1}`}
                            onClick={(e) => { e.stopPropagation(); setLightboxImage(imgSrc); }}
                            className="hover-scale"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                              transition: "transform 0.6s ease"
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </main >

      <style jsx>{`
        .project-card:hover .card-nav {
          opacity: 1 !important;
        }
        .project-img {
          transition: transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1) !important;
        }
        .project-card:hover .project-img {
          transform: scale(1.05);
        }
      `}</style>

      {/* Lightbox Overlay (ArchDaily Style with Navigation & Side Slide Transition) */}
      {lightboxImage && (
        <div
          onClick={() => {
            setLightboxImage(null);
            setPrevLightboxImage(null);
            setLightboxDirection(null);
            setIsLightboxAnimating(false);
          }}
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (Math.abs(deltaX) > 40) {
              if (deltaX < 0) navigateLightbox("next");
              else navigateLightbox("prev");
            }
          }}
          style={{
            position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
            backgroundColor: "rgba(255, 255, 255, 0.7)", // Milky glass effect
            backdropFilter: "blur(50px)",
            zIndex: 99999,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "default",
            animation: "fadeIn 0.3s ease-out",
            overflow: "hidden"
          }}
        >
          {/* Navigation Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox("prev");
            }}
            style={{
              position: "absolute", left: "2rem", top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer", padding: "1rem",
              color: "#333", opacity: 0.7, transition: "opacity 0.2s", zIndex: 110
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
            onMouseLeave={(e) => e.currentTarget.style.opacity = "0.7"}
          >
            <ChevronLeft size={48} strokeWidth={1} />
          </button>

          {/* Slide Viewport */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: "100vw",
              height: "100vh",
              overflow: "hidden",
              pointerEvents: "none"
            }}
          >
            {/* Outgoing Image */}
            {prevLightboxImage && lightboxDirection && (
              <div
                key={`prev-lb-${prevLightboxImage}`}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100vw",
                  height: "100vh",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "auto",
                  animation: lightboxDirection === "next"
                    ? "slideOutToLeft 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards"
                    : "slideOutToRight 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards",
                  willChange: "transform"
                }}
              >
                {renderLightboxContent(prevLightboxImage)}
              </div>
            )}

            {/* Current / Incoming Image */}
            <div
              key={`curr-lb-${lightboxImage}`}
              style={{
                position: "absolute",
                inset: 0,
                width: "100vw",
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "auto",
                animation: lightboxDirection === "next"
                  ? "slideInFromRight 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards"
                  : lightboxDirection === "prev"
                    ? "slideInFromLeft 0.45s cubic-bezier(0.25, 1, 0.5, 1) forwards"
                    : "none",
                willChange: "transform"
              }}
            >
              {renderLightboxContent(lightboxImage)}
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox("next");
            }}
            style={{
              position: "absolute", right: "2rem", top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer", padding: "1rem",
              color: "#333", opacity: 0.7, transition: "opacity 0.2s", zIndex: 110
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
            onMouseLeave={(e) => e.currentTarget.style.opacity = "0.7"}
          >
            <ChevronRight size={48} strokeWidth={1} />
          </button>
        </div>
      )}
    <style jsx global>{`
      .project-card:hover .card-nav {
        opacity: 1 !important;
      }
      .project-card:hover .project-img {
        transform: scale(1.05);
      }
      @keyframes square-drop {
        0% { transform: translateY(-50px); opacity: 0; }
        100% { transform: translateY(0); opacity: 1; }
      }
      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      .hover-opacity-100:hover {
        opacity: 1 !important;
      }
      @media (max-width: 768px) {
        .hero-subtitles {
          flex-direction: column !important;
          align-items: flex-end !important;
          gap: 0.6rem !important;
          width: 65% !important;
          max-width: 650px !important;
          padding-right: 0rem;
          left: 12px !important;
        }
        .hero-subtitles span:nth-child(even) {
          display: none !important;
        }
        .gallery-grid {
          grid-template-columns: 1fr !important;
          gap: 3rem !important;
          padding: 0 1rem;
        }
      }
    `}</style>
    </>
);
}
