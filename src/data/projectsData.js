export const PROJECTS_DATA = [
  {
    id: "money-printer-turbo",
    title: "MoneyPrinterTurbo — AI Content Automation Engine",
    subtitle: "Multi-LLM Orchestration & Prompt Chaining Pipeline",
    category: "ai",
    roles: ["AI Specialist", "Backend Developer"],
    path: "C:\\Users\\ffram\\MoneyPrinterTurbo",
    description: "ระบบอัตโนมัติสร้างวิดีโอและคอนเทนต์โดยใช้เทคโนโลยี Generative AI โดยเน้นการจัดลำดับการทำงาน (Prompt Chaining) และการต่อ API จากหลายค่าย",
    details: "ออกแบบระบบเพื่อบริหารจัดการ LLM APIs จาก OpenAI, Gemini, Claude และ Ollama (Local LLM) ร่วมกับการทำ Custom Prompt Engineering สำหรับสร้างสคริปต์ ปรับแต่งโทนเสียง และสร้างสื่อแบบอัตโนมัติบน Docker Container",
    techStack: ["Python", "LLM API", "Prompt Engineering", "Docker", "Streamlit", "AsyncIO"],
    highlights: [
      "เชื่อมต่อและ Orchestrate LLM APIs หลายค่ายพร้อมกัน",
      "ออกแบบ Prompt Chaining สำหรับสกัดและปรับแต่งสคริปต์วิดีโอ",
      "Containerize ด้วย Docker & Docker Compose สำหรับการใช้งานบน Server",
      "มี WebUI สำหรับควบคุมและตรวจสอบสถานะการสร้างวิดีโอ"
    ],
    codeSnippet: `# Multi-LLM Orchestration & Video Script Engine
import google.generativeai as genai
from app.config import config

def generate_video_script(topic: str, provider: str = "gemini"):
    system_prompt = """
    You are a viral video scriptwriter. 
    Output JSON with format: {"title": "", "scenes": [{"narration": "", "duration": 5}]}
    """
    if provider == "gemini":
        genai.configure(api_key=config.GEMINI_API_KEY)
        model = genai.GenerativeModel('gemini-1.5-pro')
        response = model.generate_content(f"{system_prompt}\\nTopic: {topic}")
        return parse_script_json(response.text)
        
    elif provider == "ollama":
        # Fallback to local LLM when offline
        return call_local_ollama(system_prompt, topic)`,
    metrics: [
      { label: "LLM Providers", value: "4 (Gemini/OpenAI/Claude/Ollama)" },
      { label: "Pipeline Latency", value: "< 2.5s Script Gen" },
      { label: "Deployment", value: "Docker / Docker Compose" }
    ],
    attachmentType: "GitHub Repo & Code",
    attachInstruction: "แนบ GitHub Link ของโปรเจกต์ โชว์ทักษะ Prompt Engineering & Multi-LLM Backend"
  },
  {
    id: "atlas-smc-trading-bot",
    title: "Atlas SMC & Forex Ensemble Trading System",
    subtitle: "Machine Learning Trade Execution & Volatility Filtering",
    category: "quant",
    roles: ["AI Specialist", "Backend Developer"],
    path: "C:\\BotTrade & Desktop\\Atlas_Ultimate_SMC_Engine.txt",
    description: "ระบบบอทเทรดอัตโนมัติด้วย Machine Learning Ensemble Model ร่วมกับกลยุทธ์ Smart Money Concepts (SMC) และ real-time MT5 execution",
    details: "ประกอบด้วย 2 ส่วนหลัก: 1) AI Engine (Random Forest / Meta-Labeler) คัดกรองสัญญาณเทรดและประเมิน Confidence Score พร้อม Volatility Filter (ADX > 25) 2) Atlas Ultimate SMC Engine (PineScript v6) ระบุโครงสร้างตลาด (BOS, CHoCH, Fair Value Gap) อัตโนมัติ",
    techStack: ["Python", "Machine Learning (Ensemble)", "MetaTrader 5 API", "PineScript v6", "Pandas", "Scikit-Learn"],
    highlights: [
      "ระบบ AI Prediction กรองสัญญาณด้วย Meta-Labeling ลด False Positive",
      "เชื่อมต่อ MetaTrader 5 API ดึงราคาเรียลไทม์ (copy_rates_from_pos)",
      "คำนวณ Risk-to-Reward Ratio (RR 1:2 / 1:3) และ ATR Dynamic Stop Loss",
      "มี Script Live Diagnosis (diagnose_live.py) ตรวจสอบสภาวะระบบสด"
    ],
    codeSnippet: `# Live Signal Diagnosis & MT5 API Execution Filter
from ml_core.forex_ensemble import ForexEnsembleModel
import MetaTrader5 as mt5

def diagnose_and_execute(symbol: str):
    rates = mt5.copy_rates_from_pos(symbol, mt5.TIMEFRAME_H1, 0, 100)
    feat_df = ForexFeatureGenerator().generate(rates)
    
    # AI Ensemble Prediction & Confidence Score
    signal, conf_score = ensemble.predict(feat_df)
    min_score = get_min_score(symbol)
    adx_volatility = feat_df.iloc[-1]['ADX']

    if conf_score * 100 >= min_score and adx_volatility >= 25.0:
        return execute_order(symbol, signal, sl_ratio=1.5, tp_ratio=3.0)
    return {"status": "FILTERED", "reason": f"Low Volatility or Confidence ({conf_score:.2f})"}`,
    metrics: [
      { label: "Target RR", value: "1:2 - 1:3 Dynamic" },
      { label: "Execution Time", value: "< 200ms via MT5 API" },
      { label: "Filter System", value: "ADX + Meta-Labeler" }
    ],
    attachmentType: "Code Snippets & PineScript Gist",
    attachInstruction: "แนบ Code Snippet + PineScript Code โชว์การทำ Time-Series ML & Real-time API Execution"
  },
  {
    id: "cvat-enterprise-backend",
    title: "CVAT — Computer Vision Data Annotation Backend",
    subtitle: "Enterprise REST API, Role-Based Access Control & PostgreSQL",
    category: "backend",
    roles: ["Backend Developer"],
    path: "C:\\Users\\ffram\\cvat",
    description: "ระบบหลังบ้านบริหารจัดการข้อมูลภาพและวิดีโอระดับ Enterprise พร้อมโครงสร้างสิทธิ์การใช้งานที่เข้มงวด",
    details: "ระบบจัดการ Task & Dataset ขนาดใหญ่ด้วย Django REST Framework และ PostgreSQL พร้อมระบบยืนยันตัวตน สิทธิ์ตามบทบาท (RBAC) และการจัดการ Microservices ด้วย Docker",
    techStack: ["Python (Django)", "PostgreSQL", "Docker", "REST API", "Redis", "RBAC Auth"],
    highlights: [
      "ออกแบบและบริหารจัดการ PostgreSQL Database Schema",
      "ระบบจัดการสิทธิ์ผู้ใช้งาน (Role-Based Access Control - RBAC)",
      "พัฒนา RESTful APIs สำหรับรับ-ส่งข้อมูลภาพและคำสั่งประมวลผล",
      "จัดโครงสร้าง Microservices บน Docker / Docker Compose"
    ],
    codeSnippet: `# Role-Based Access Control (RBAC) & Task ViewSet
from rest_framework import viewsets, permissions
from cvat.apps.engine.models import Task

class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all().select_related('owner', 'project')
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated, HasProjectAccess]

    def get_queryset(self):
        # Enforce multi-tenant organization filtering
        user = self.request.user
        return self.queryset.filter(organization=user.active_organization)`,
    metrics: [
      { label: "Database", value: "PostgreSQL Relational Schema" },
      { label: "Security", value: "RBAC + JWT Authentication" },
      { label: "Infrastructure", value: "Docker Microservices" }
    ],
    attachmentType: "GitHub Repository",
    attachInstruction: "แนบเป็นตัวอย่างประสบการณ์ทำ Enterprise Backend, PostgreSQL & Security Auth"
  },
  {
    id: "unspoken-bond-quiz",
    title: "Unspoken Bond — Type-Safe Fullstack App",
    subtitle: "TypeScript API Engine, Zod Validation & Dynamic Scoring",
    category: "backend",
    roles: ["Backend Developer"],
    path: "C:\\Users\\ffram\\Downloads\\unspoken-bond-quiz",
    description: "เว็บแอปพลิเคชันระบบประเมินผลแบบ Interactive Quiz ที่มีโครงสร้าง TypeScript ปลอดภัยตลอดทั้งระบบ",
    details: "พัฒนา RESTful API ด้วย Express.js + TypeScript ร่วมกับ Zod Schema Validation เพื่อตรวจสอบความถูกต้องของ Payload ก่อนคำนวณผลคะแนนแบบ Dynamic",
    techStack: ["TypeScript", "Node.js", "Express.js", "Zod", "React 19", "Vite", "TailwindCSS"],
    highlights: [
      "เขียน Backend ด้วย TypeScript เพิ่มความปลอดภัยของ Type (Type Safety)",
      "ใช้ Zod Schema ตรวจสอบความถูกต้องของ Client Request (Payload Validation)",
      "อัลกอริทึมคำนวณผลคะแนนประเมินและจัดหมวดหมู่คำตอบเรียลไทม์",
      "จัดโครงสร้างโค้ดแบบ Modular สอดคล้องกับมาตรฐานอุตสาหกรรม"
    ],
    codeSnippet: `// Type-Safe Express Route with Zod Validation
import { z } from 'zod';
import express from 'express';

const QuizSubmitSchema = z.object({
  userEmail: z.string().email(),
  answers: z.array(z.number().min(1).max(4)).length(10),
});

export const submitQuizHandler = async (req: express.Request, res: express.Response) => {
  const parsed = QuizSubmitSchema.parse(req.body);
  const calculatedResult = computeAssessmentScore(parsed.answers);
  
  return res.json({ success: true, profile: calculatedResult });
};`,
    metrics: [
      { label: "Language", value: "100% Fullstack TypeScript" },
      { label: "Validation", value: "Zod Schema Enforcement" },
      { label: "Frontend-Backend", value: "Express REST + Vite React" }
    ],
    attachmentType: "GitHub Repo & Vercel Link",
    attachInstruction: "แนบลิงก์ GitHub / Live Vercel Link แสดงทักษะ TypeScript Backend & API Validation"
  },
  {
    id: "movie-data-engineering",
    title: "Movie Review Data Engineering & Graph Analytics",
    subtitle: "Automated Scraping, Text Mining & Network Recommendation Graph",
    category: "data",
    roles: ["Data Engineer", "AI Specialist"],
    path: "C:\\Users\\ffram\\Downloads\\1101243 Project Group 6",
    description: "โปรเจกต์วิเคราะห์รีวิวภาพยนตร์ ก่อร่าง Data Pipeline และสร้างโครงข่ายความสัมพันธ์ (Network Graph) สำหรับระบบแนะนำ",
    details: "พัฒนาสคริปต์ดึงข้อมูลรีวิว (Web Scraping) ทำ Data Cleaning ด้วย Pandas แล้วสร้าง Network Graph (Gephi) เพื่อหาความเชื่อมโยงของภาพยนตร์สำหรับการแนะนำคอร์ส/คอนเทนต์",
    techStack: ["Python", "Web Scraping", "NetworkX / Gephi", "Pandas", "NLP Text Mining", "Jupyter"],
    highlights: [
      "เขียน Automated Web Scraping รวบรวมข้อมูลรีวิวภาพยนตร์ขนาดใหญ่",
      "ประมวลผลและทำความสะอาดข้อมูลข้อความ (Text Preprocessing & Mining)",
      "สร้าง Network Graph Analysis สกัดภาพรวมความสัมพันธ์ของข้อมูล",
      "สรุปผลการวิเคราะห์เป็นรายงานฉบับสมบูรณ์ (PDF Document & Presentation)"
    ],
    codeSnippet: `# Data Cleaning & Network Edge Extraction
import pandas as pd
import networkx as nx

df_reviews = pd.read_csv('master_all_movies.csv')
# Clean review text & calculate co-occurrence matrix
co_occurrence = build_co_occurrence_matrix(df_reviews['clean_text'])

G = nx.from_pandas_adjacency(co_occurrence)
edges_df = nx.to_pandas_edgelist(G)
edges_df.to_csv('gephi_edges.csv', index=False)`,
    metrics: [
      { label: "Data Processed", value: "1,000,000+ Review Tokens" },
      { label: "Deliverable", value: "PDF Report + Gephi Graphs" },
      { label: "Application", value: "Recommendation Engine Base" }
    ],
    attachmentType: "PDF Document & YouTube Link",
    attachInstruction: "แนบไฟล์ PDF 'รายงานการวิเคราะห์ข้อมูล G06.pdf' หรือลิงก์ YouTube พรีเซนต์งาน"
  },
  {
    id: "mbti-personality-analytics",
    title: "MBTI Student Profiling & NLP Classification",
    subtitle: "Text Feature Extraction & Vector Space Personality Model",
    category: "ai",
    roles: ["AI Specialist"],
    path: "C:\\Users\\ffram\\Downloads\\MBTI2",
    description: "โมเดลวิเคราะห์บุคลิกภาพ (Student/User Profile) จากข้อความด้วยเทคนิค Natural Language Processing & Vector Space Model",
    details: "พัฒนา Pipeline สำหรับสกัดคุณลักษณะข้อความด้วย TF-IDF Vectorizer และปรับแต่งโมเดล Machine Learning จำแนกประเภทบุคลิกภาพผู้เรียน ซึ่งตรงกับความต้องการของตำแหน่ง AI Specialist ในการทำ Student Profile",
    techStack: ["Python", "TF-IDF Vectorizer", "Scikit-Learn", "NLP", "Pickle", "Matplotlib"],
    highlights: [
      "ใช้ TF-IDF Vectorization แปลงข้อความให้อยู่ในรูปแบบ Vector Representation",
      "เทรนโมเดล Machine Learning เพื่อพยากรณ์มิติบุคลิกภาพ (Personality Profiling)",
      "ประเมินประสิทธิภาพโมเดลด้วย Confusion Matrix และ Classification Metrics",
      "จัดทำ Visualization ประกอบการวิเคราะห์พฤติกรรมผู้เรียน"
    ],
    codeSnippet: `# Vector Space Modeling & Personality Classifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
import pickle

vectorizer = TfidfVectorizer(max_features=5000, stop_words='english')
X_vectors = vectorizer.fit_transform(corpus_text)

model = RandomForestClassifier(n_estimators=100)
model.fit(X_vectors, y_labels)

# Export model & vectorizer for production API
with open('tfidf_vectorizer.pkl', 'wb') as f:
    pickle.dump(vectorizer, f)`,
    metrics: [
      { label: "Vector Features", value: "5,000 Dimensions (TF-IDF)" },
      { label: "Dataset", value: "700MB+ Cleaned Text Corpus" },
      { label: "Use Case", value: "Student Profiling & Smart Search" }
    ],
    attachmentType: "Jupyter Notebook & Report",
    attachInstruction: "แนบเป็นผลงานด้าน Student Profiling, NLP & Vectorization"
  },
  {
    id: "automatic-metro-cv",
    title: "AutomaticMetro — YOLOv8 Computer Vision Pipeline",
    subtitle: "Real-time Vehicle Detection & Automated Dataset Annotation",
    category: "ai",
    roles: ["AI Specialist"],
    path: "C:\\Users\\ffram\\Downloads\\AutomaticMetro",
    description: "ระบบตรวจจับวัตถุในวิดีโอเรียลไทม์ด้วย YOLOv8 พร้อม Pipeline ทำเครื่องหมายข้อมูลอัตโนมัติ (Auto-Labeling)",
    details: "พัฒนา AI Vision Pipeline สำหรับประมวลผลไฟล์วิดีโอ การตรวจจับยานพาหนะ และระบบ Auto-labeling เพื่อลดเวลาการทำ Dataset ด้วย PyTorch และ YOLOv8",
    techStack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Roboflow API", "CUDA"],
    highlights: [
      "Fine-tune โมเดล YOLOv8 สำหรับการตรวจจับเฉพาะทาง",
      "พัฒนาสคริปต์ Auto-labeling ข้อมูลภาพความเร็วสูง (`auto_label_flat_log.txt`)",
      "ระบบประมวลผลไฟล์วิดีโอพร้อมบันทึกสถิติแบบ Batch Processing"
    ],
    codeSnippet: `# Automated Vision Detection & Labeling Loop
from ultralytics import YOLO
import cv2

model = YOLO('best.pt') # Custom trained YOLOv8 weights

def process_video_stream(video_path: str):
    cap = cv2.VideoCapture(video_path)
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret: break
        
        results = model(frame, conf=0.6)
        # Process bounding boxes & update tracking metadata
        annotated_frame = results[0].plot()`,
    metrics: [
      { label: "Model Baseline", value: "YOLOv8 Dynamic Weights" },
      { label: "Auto-Labeling", value: "6,000+ Images Automated" }
    ],
    attachmentType: "Python Script & Weights Demo",
    attachInstruction: "แนบตัวอย่างผลงาน AI Computer Vision & Automation Pipeline"
  },
  {
    id: "sdoqap-data-governance",
    title: "SDOQAP Enterprise Data Governance & Process Design",
    subtitle: "Data Lifecycle, Governance Protocol & System Architecture",
    category: "data",
    roles: ["Backend Developer", "Data Architect"],
    path: "C:\\Users\\ffram\\Downloads\\SDOQAP.pdf",
    description: "เอกสารออกแบบกระบวนการจัดการข้อมูลระดับองค์กร (Data Management Process Design Specification)",
    details: "ออกแบบและจัดทำข้อกำหนดระบบจัดการข้อมูล ครอบคลุม ETL Process Flow, Data Quality Validation Rules และโครงสร้าง Data Governance สรุปเป็นเอกสารระดับทางการ",
    techStack: ["Data Governance", "System Architecture", "ETL Process Design", "Technical Writing"],
    highlights: [
      "ออกแบบวงจรชีวิตของข้อมูล (Data Lifecycle Management)",
      "กำหนดมาตรฐาน Data Quality & Validation Guidelines",
      "เอกสารระดับมืออาชีพ (`เอกสารการออกแบบกระบวนการจัดการข้อมูล SDOQAP.pdf`)"
    ],
    codeSnippet: `/* Data Management Governance Architecture Standard */
1. Data Ingestion Protocol: API Stream & Batch Ingestion Validation
2. Data Quality Checks: Schema Enforcement, Null Checks, Deduplication Rules
3. Access Security: Role-based Data Masking & Audit Trail Logging
4. Storage Strategy: Hot PostgreSQL Storage & Cold Archive Partitioning`,
    metrics: [
      { label: "Document Format", value: "Formal PDF Specification" },
      { label: "Scope", value: "Enterprise Data Governance" }
    ],
    attachmentType: "PDF Document Attachment",
    attachInstruction: "แนบไฟล์ PDF 'เอกสารการออกแบบกระบวนการจัดการข้อมูล SDOQAP.pdf'"
  }
];

export const TECHNICAL_SKILLS = {
  backend: [
    { name: "Node.js / Express.js", level: 90, desc: "RESTful APIs, Middleware, TypeScript Integration" },
    { name: "Python / Django / FastAPI", level: 88, desc: "Backend Development, Async Tasks, REST APIs" },
    { name: "PostgreSQL & Relational DBs", level: 85, desc: "Schema Design, Complex Queries, Indexing" },
    { name: "Docker & Containerization", level: 82, desc: "Dockerfile, Docker Compose, Microservices" },
    { name: "TypeScript", level: 88, desc: "Strict Typing, Interfaces, Zod Validation" },
    { name: "API Security & Auth", level: 85, desc: "JWT, OAuth2, RBAC Permission Models" }
  ],
  ai: [
    { name: "Python & Data Science", level: 92, desc: "NumPy, Pandas, Scikit-Learn, PyTorch" },
    { name: "LLM API & Prompt Engineering", level: 90, desc: "OpenAI, Gemini, Claude, Ollama, LangChain" },
    { name: "Vectorization & Semantic Search", level: 85, desc: "TF-IDF, Vector Embeddings, Similarity Mining" },
    { name: "Machine Learning & Ensemble", level: 86, desc: "RandomForest, XGBoost, Meta-Labeling" },
    { name: "Computer Vision & YOLO", level: 80, desc: "YOLOv8, OpenCV, Image Annotation" },
    { name: "Quant & Algorithmic Trading", level: 85, desc: "MT5 API Integration, Technical Indicator Extraction" }
  ]
};
