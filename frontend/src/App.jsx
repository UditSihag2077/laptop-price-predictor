import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    Company: 'Dell',
    TypeName: 'Notebook',
    CPU_Brand: 'Intel',
    CPU_Type: 'Core i7',
    GPU_Brand: 'Nvidia',
    OS: 'Windows',
    Ram: 16,
    Weight: 2.1,
    Inches: 15.6,
    Resolution: '1920x1080',
    Touchscreen: false,
    IPS: false,
    SSD: 512,
    HDD: 0
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPrediction(null);

    
    const [xRes, yRes] = formData.Resolution.split('x').map(Number);
    const ppi = Math.sqrt(Math.pow(xRes, 2) + Math.pow(yRes, 2)) / parseFloat(formData.Inches);

    const payload = {
      "Company": formData.Company,
      "TypeName": formData.TypeName,
      "CPU Brand": formData.CPU_Brand,
      "CPU Type": formData.CPU_Type,
      "GPU Brand": formData.GPU_Brand,
      "Operating System": formData.OS,
      "Inches": parseFloat(formData.Inches),
      "Ram": parseInt(formData.Ram),
      "Weight": parseFloat(formData.Weight),
      "Touchscreen": formData.Touchscreen ? 1 : 0,
      "IPS": formData.IPS ? 1 : 0,
      "PPI": ppi,
      "SSD": parseInt(formData.SSD),
      "HDD": parseInt(formData.HDD)
    };

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      
      if (response.ok) {
        setPrediction(data.price);
      } else {
        setError(data.error || 'Failed to fetch prediction');
      }
    } catch (err) {
      setError('Cannot connect to the Flask server. Ensure it is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Laptop Price Predictor</h1>
        <p>Machine Learning Based Laptop Price Predictor</p>
      </header>

      <main className="main-content">
        <div className="left-panel">
          <form onSubmit={handleSubmit} className="prediction-form">
            <div className="form-grid">
              
              {/* Categorical Dropdowns */}
              <div className="input-group">
                <label>Company</label>
                <select name="Company" value={formData.Company} onChange={handleChange}>
                  {['Apple', 'HP', 'Acer', 'Asus', 'Dell', 'Lenovo', 'Chuwi', 'MSI', 'Microsoft', 'Toshiba', 'Huawei', 'Xiaomi', 'Vero', 'Razer', 'Mediacom', 'Samsung', 'Google', 'Fujitsu', 'LG'].map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              <div className="input-group">
                <label>Type</label>
                <select name="TypeName" value={formData.TypeName} onChange={handleChange}>
                  {['Ultrabook', 'Notebook', 'Netbook', 'Gaming', '2 in 1 Convertible', 'Workstation'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="input-group">
                <label>CPU Brand</label>
                <select name="CPU_Brand" value={formData.CPU_Brand} onChange={handleChange}>
                  {['Intel', 'AMD', 'Samsung'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="input-group">
                <label>CPU Type</label>
                <select name="CPU_Type" value={formData.CPU_Type} onChange={handleChange}>
                  {['Core i3', 'Core i5', 'Core i7', 'Ryzen', 'Pentium', 'Celeron', 'Other Intel', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="input-group">
                <label>GPU Brand</label>
                <select name="GPU_Brand" value={formData.GPU_Brand} onChange={handleChange}>
                  {['Intel', 'Nvidia', 'AMD'].map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              <div className="input-group">
                <label>Operating System</label>
                <select name="OS" value={formData.OS} onChange={handleChange}>
                  {['Windows', 'Mac', 'Linux', 'Others'].map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div className="input-group">
                <label>Resolution</label>
                <select name="Resolution" value={formData.Resolution} onChange={handleChange}>
                  {['1366x768', '1600x900', '1920x1080', '2560x1440', '2560x1600', '2880x1800', '3200x1800', '3840x2160'].map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              {/* Numerical Inputs */}
              <div className="input-group">
                <label>RAM (GB)</label>
                <input type="number" name="Ram" value={formData.Ram} onChange={handleChange} min="2" max="64" step="2" />
              </div>

              <div className="input-group">
                <label>Weight (kg)</label>
                <input type="number" name="Weight" value={formData.Weight} onChange={handleChange} min="0.5" max="5.0" step="0.1" />
              </div>

              <div className="input-group">
                <label>Screen Size (Inches)</label>
                <input type="number" name="Inches" value={formData.Inches} onChange={handleChange} min="10" max="18" step="0.1" />
              </div>

              <div className="input-group">
                <label>SSD (GB)</label>
                <input type="number" name="SSD" value={formData.SSD} onChange={handleChange} step="128" />
              </div>

              <div className="input-group">
                <label>HDD (GB)</label>
                <input type="number" name="HDD" value={formData.HDD} onChange={handleChange} step="256" />
              </div>
            </div>

            {/* Checkboxes */}
            <div className="checkbox-group">
              <label>
                <input type="checkbox" name="Touchscreen" checked={formData.Touchscreen} onChange={handleChange} />
                Touchscreen Enabled
              </label>
              <label>
                <input type="checkbox" name="IPS" checked={formData.IPS} onChange={handleChange} />
                IPS Panel Display
              </label>
            </div>

            <button type="submit" className="predict-btn" disabled={loading}>
              {loading ? 'Analyzing Data...' : 'Predict Price'}
            </button>
          </form>
        </div>

        {/* Right Sidebar for Results and Metadata */}
        <div className="right-panel">
          <div className="result-card">
            <h3>Predicted Price</h3>
            {error ? (
              <p className="error-text">{error}</p>
            ) : prediction ? (
              <>
                <h2 className="price-primary">€{prediction.toLocaleString()}</h2>
                <h4 className="price-secondary">≈ ₹{(prediction * 90).toLocaleString('en-IN')}</h4>
              </>
            ) : (
              <p className="placeholder-text">Awaiting specifications...</p>
            )}
          </div>

          <div className="info-cards">
            <div className="card">
              <h4>Model Architecture</h4>
              <p><strong>Algorithm:</strong> Random Forest Regressor</p>
              <p><strong>Deployment:</strong> Scikit-Learn Pipeline</p>
              <p><strong>Tuning:</strong> RandomizedSearchCV</p>
            </div>

            <div className="card">
              <h4>Training Dataset</h4>
              <p><strong>Volume:</strong> 1,303 Laptops</p>
              <p><strong>Diversity:</strong> 11 Global Brands</p>
              <p><strong>Source:</strong> 2017 Market Pricing</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Made with ❤️ using <strong>React</strong>, <strong>Flask</strong>, and <strong>Scikit-Learn</strong></p>
      </footer>
    </div>
  );
}

export default App;