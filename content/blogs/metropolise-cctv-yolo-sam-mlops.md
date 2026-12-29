---
title: "Scaling CCTV Computer Vision Pipelines with MinIO S3, YOLOv8 + SAM GPU, and MLflow"
date: "2026-01-15"
description: "Automating 10,000+ CCTV vehicle image ingestions, 95% BBox accuracy GPU auto-labeling, and reproducible MLOps tracking for Project Metropolise."
tags: ["Computer Vision", "MLOps", "MinIO", "MLflow", "YOLOv8"]
coverImage: "/blogs/cctv-yolo-sam-mlops.png"
featured: true
readingTime: 4
---

Training reliable traffic-violation and vehicle-detection models depends far more on dataset hygiene and iteration speed than tweaking a single hyperparameter.

During my Data Engineering traineeship at **The Tiger Team Academy (Project Metropolise)**, I focused on automating the full lifecycle from live RTSP CCTV streams to reproducible model evaluation.

## 1. Self-Hosted Object Storage with MinIO S3 & CVAT

Managing 10,000+ raw and annotated CCTV frames across local drives quickly breaks team workflows. Deploying **MinIO S3** via Docker Compose on a shared network with **CVAT** allowed automated Python ingestion scripts to upload, normalize naming, verify file integrity, and expose buckets directly to annotators.

## 2. GPU Auto-Labeling with YOLOv8 + Segment Anything Model (SAM)

Manual bounding boxes across thousands of highway frames do not scale. In **AutomaticMetro**, RTSP capture streams pass through custom YOLOv8 weights paired with **SAM** on NVIDIA RTX GPUs — raising bounding-box accuracy from ~87% (CPU edge heuristics) to **~95%** at ~0.5s per image, reviewed through a lightweight Flask Capture Dashboard.

## 3. Reproducible Tracking with MLflow

Connecting **MLflow** directly to MinIO S3 artifact buckets enabled clean side-by-side comparison across Model v1, v2, and v3 runs, preserving metrics, hyperparameters, and model weights in one auditable place.
