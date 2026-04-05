import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', color: 'red', background: '#fff', minHeight: '100vh', zIndex: 9999, position: 'relative' }}>
          <h2 style={{fontSize: '24px', fontWeight: 'bold'}} >Something went wrong in React.</h2>
          <p style={{marginTop: '10px', fontSize: '16px'}}>Please copy the error below and send it to me:</p>
          <div style={{ background: '#f5f5f5', padding: '20px', marginTop: '20px', borderRadius: '8px', border: '1px solid #ccc', overflowX: 'auto' }}>
            <div style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>
              {this.state.error && this.state.error.toString()}
              <br />
              {this.state.errorInfo && this.state.errorInfo.componentStack}
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
