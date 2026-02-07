/**
 * Message Types
 */

/**
 * Message types
 */
export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  FILE = 'file',
  LOCATION = 'location',
}

/**
 * Media attachment
 */
export interface Media {
  /** Media type */
  type: MessageType;
  
  /** Media URL */
  url: string;
  
  /** MIME type */
  mimeType?: string;
  
  /** File size in bytes */
  size?: number;
  
  /** Width (for images/videos) */
  width?: number;
  
  /** Height (for images/videos) */
  height?: number;
  
  /** Duration in seconds (for audio/video) */
  duration?: number;
}

/**
 * Message sender
 */
export interface Sender {
  /** Sender ID */
  id: string;
  
  /** Sender display name */
  displayName?: string;
  
  /** Sender avatar URL */
  avatarUrl?: string;
}

/**
 * Message recipient
 */
export interface Recipient {
  /** Recipient type */
  type: 'user' | 'group' | 'channel';
  
  /** Recipient ID */
  id: string;
}
