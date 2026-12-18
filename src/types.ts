export type ActiveTab = 
  | 'dashboard'
  | 'xml'
  | 'three'
  | 'presets'
  | 'tools'
  | 'academy'
  | 'photo'
  | 'audio'
  | 'export';

export interface XmlFile {
  name: string;
  content: string;
  size: number;
  lastModified: number;
}

export interface PresetItem {
  id: string;
  title: string;
  category: 'Cinematic' | 'Cyberpunk' | 'Gaming' | 'Ultra Smooth';
  description: string;
  author: string;
  downloads: number;
  rating: number;
  settings: Record<string, any>;
}

export interface TutorialItem {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  category: string;
  content: string;
  videoUrl?: string;
}

export interface ToolItem {
  name: string;
  version: string;
  compatibility: string;
  description: string;
  officialUrl: string;
  category: string;
}
