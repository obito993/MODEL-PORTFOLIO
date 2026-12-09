# Model Portfolio Workspace Guidelines

## Frontend & UI (React Bits)
- Stack: Vite + React 19 + TypeScript + Tailwind CSS v4 + shadcn (`base-nova`).
- **React Bits** registry is configured in `components.json` under `@react-bits`.
- Add new React Bits components using:
  ```bash
  npx shadcn@latest add @react-bits/<ComponentName>-TS-TW --yes
  ```
- Installed sample components: `src/components/SplitText.tsx`, `src/components/BlurText.tsx`, `src/components/Magnet.tsx`.

## MCP Integration (MotionSites Studio)
- Global MCP config: `~/.gemini/config/mcp_config.json` (`motionsites-studio` -> `https://studio.motionsites.ai/api/mcp`, Streamable HTTP + OAuth 2.0).

## Local AI Environment (Unsloth / PyTorch)
- Isolated Python 3.11 virtual environment: `.venv/` (use `.venv\Scripts\python.exe`).
- Hardware: Intel Core Ultra 5 225H with Intel Arc 130T GPU (8GB) on Windows 11 (no NVIDIA CUDA).
