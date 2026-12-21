import { Component, ReactNode } from 'react';

interface SceneBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface SceneBoundaryState {
  hasError: boolean;
}

export class SceneBoundary extends Component<
  SceneBoundaryProps,
  SceneBoundaryState
> {
  state: SceneBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
