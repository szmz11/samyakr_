import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  } as React.CSSProperties,

  terminalWindow: {
    width: 1280,
    height: 1000,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.1), 0 22px 70px 4px rgba(0, 0, 0, 0.25), 0 0 0 0.5px rgba(0, 0, 0, 0.1) inset',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  } as React.CSSProperties,

  titleBar: {
    height: 52,
    background: 'linear-gradient(180deg, #e8e8e8 0%, #d8d8d8 100%)',
    borderBottom: '1px solid #b8b8b8',
    display: 'flex',
    alignItems: 'center',
    padding: '0 16px',
    position: 'relative',
  } as React.CSSProperties,

  windowControls: {
    display: 'flex',
    gap: 8,
    zIndex: 1,
  } as React.CSSProperties,

  windowButton: {
    width: 12,
    height: 12,
    borderRadius: '50%',
    border: '0.5px solid rgba(0, 0, 0, 0.12)',
  } as React.CSSProperties,

  closeButton: {
    background: 'linear-gradient(180deg, #ff6058 0%, #e5463f 100%)',
  } as React.CSSProperties,

  minimizeButton: {
    background: 'linear-gradient(180deg, #ffbe2f 0%, #dea123 100%)',
  } as React.CSSProperties,

  maximizeButton: {
    background: 'linear-gradient(180deg, #29ce42 0%, #1eab2f 100%)',
  } as React.CSSProperties,

  title: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: 13,
    fontWeight: 500,
    color: '#4d4d4d',
    textShadow: '0 1px 0 rgba(255, 255, 255, 0.5)',
  } as React.CSSProperties,

  terminalContent: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: '12px 16px',
    fontFamily: 'Menlo, Monaco, "SF Mono", Consolas, monospace',
    fontSize: 14,
    lineHeight: 1.5,
    color: '#000000',
    overflowY: 'auto',
  } as React.CSSProperties,

  promptLine: {
    display: 'flex',
    alignItems: 'center',
  } as React.CSSProperties,

  lastLogin: {
    color: '#666666',
    marginBottom: 4,
  } as React.CSSProperties,

  user: {
    color: '#0066cc',
  } as React.CSSProperties,

  path: {
    color: '#6a00ff',
  } as React.CSSProperties,

  dollar: {
    color: '#000000',
    marginRight: 8,
  } as React.CSSProperties,

  cursor: {
    display: 'inline-block',
    width: 8,
    height: 17,
    backgroundColor: '#000000',
    verticalAlign: 'text-bottom',
  } as React.CSSProperties,
};

export const MacOSTerminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Blinking cursor: 1 second cycle (on for 0.5s, off for 0.5s)
  const blinkCycle = fps; // frames per blink cycle
  const frameInCycle = frame % blinkCycle;
  const cursorOpacity = frameInCycle < blinkCycle / 2 ? 1 : 0;

  return (
    <AbsoluteFill style={styles.container}>
      <div style={styles.terminalWindow}>
        <div style={styles.titleBar}>
          <div style={styles.windowControls}>
            <div style={{ ...styles.windowButton, ...styles.closeButton }} />
            <div style={{ ...styles.windowButton, ...styles.minimizeButton }} />
            <div style={{ ...styles.windowButton, ...styles.maximizeButton }} />
          </div>
          <span style={styles.title}>Terminal — bash — 80×24</span>
        </div>
        <div style={styles.terminalContent}>
          <div style={styles.lastLogin}>Last login: Fri Jan 24 10:32:15 on ttys000</div>
          <div style={styles.promptLine}>
            <span>
              <span style={styles.user}>user</span>
              <span>@</span>
              <span style={styles.user}>MacBook-Pro</span>
              <span> </span>
              <span style={styles.path}>~</span>
              <span> </span>
              <span style={styles.dollar}>$</span>
            </span>
            <span style={{ ...styles.cursor, opacity: cursorOpacity }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
