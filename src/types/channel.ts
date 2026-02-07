/**
 * Channel SDK Types
 */

/**
 * Channel interface
 */
export interface Channel {
  /** Channel ID */
  id: string;
  
  /** Channel name */
  name: string;
  
  /** Send a message */
  send(message: ChannelMessage): Promise<SendResult>;
  
  /** Receive messages */
  onMessage(callback: MessageCallback): void;
  
  /** Start the channel */
  start(): Promise<void>;
  
  /** Stop the channel */
  stop(): Promise<void>;
}

/**
 * Channel message
 */
export interface ChannelMessage {
  /** Message ID */
  id: string;
  
  /** Sender information */
  sender: {
    id: string;
    name?: string;
  };
  
  /** Message content */
  content: {
    text: string;
    type?: 'text' | 'image' | 'video' | 'audio' | 'file';
  };
  
  /** Timestamp */
  timestamp: number;
  
  /** Metadata */
  metadata?: Record<string, unknown>;
}

/**
 * Send result
 */
export interface SendResult {
  /** Message ID */
  messageId: string;
  
  /** Success status */
  success: boolean;
  
  /** Error if failed */
  error?: string;
}

/**
 * Message callback
 */
export type MessageCallback = (message: ChannelMessage) => void;
