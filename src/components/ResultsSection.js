import React from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import './SectionStyles.css';
import './ResultsSection.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const ResultsSection = () => {
  // RPM vs Time Data
  const rpmTimeData = {
    labels: ['0', '5', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55', '60'],
    datasets: [
      {
        label: 'RPM',
        data: [0, 2000, 4000, 6000, 8000, 9500, 10000, 10000, 10000, 9500, 7000, 4000, 0],
        borderColor: '#1a5490',
        backgroundColor: 'rgba(26, 84, 144, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3
      }
    ]
  };

  const rpmTimeOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'RPM vs Time',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#1a5490'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'RPM',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Time (seconds)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      }
    }
  };

  // RCF vs RPM Data
  const rcfRpmData = {
    labels: ['0', '2000', '4000', '6000', '8000', '10000', '12000'],
    datasets: [
      {
        label: 'Relative Centrifugal Force (RCF)',
        data: [0, 500, 2000, 4500, 5000, 7000, 8500],
        borderColor: '#2e7bc4',
        backgroundColor: 'rgba(46, 123, 196, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3
      }
    ]
  };

  const rcfRpmOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Relative Centrifugal Force (RCF) vs RPM',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#1a5490'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'RCF (g)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'RPM',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      }
    }
  };

  // Separation Efficiency vs Time
  const efficiencyData = {
    labels: ['0', '5', '10', '15', '20', '25', '30'],
    datasets: [
      {
        label: 'Separation Efficiency (%)',
        data: [0, 25, 55, 75, 88, 95, 98],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3
      }
    ]
  };

  const efficiencyOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Separation Efficiency vs Time',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#1a5490'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Efficiency (%)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Time (seconds)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      }
    }
  };

  // Vibration Amplitude vs Rotational Speed
  const vibrationData = {
    labels: ['0', '2000', '4000', '6000', '8000', '10000'],
    datasets: [
      {
        label: 'Vibration Amplitude (mm)',
        data: [0, 0.1, 0.3, 0.5, 0.7, 0.8],
        backgroundColor: 'rgba(239, 68, 68, 0.6)',
        borderColor: '#ef4444',
        borderWidth: 2
      }
    ]
  };

  const vibrationOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Vibration Amplitude vs Rotational Speed',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#1a5490'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Vibration (mm)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'RPM',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      }
    }
  };

  // Motor Temperature vs Operating Time
  const temperatureData = {
    labels: ['0', '10', '20', '30', '40', '50', '60'],
    datasets: [
      {
        label: 'Motor Temperature (°C)',
        data: [25, 32, 38, 42, 45, 47, 48],
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3
      }
    ]
  };

  const temperatureOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Motor Temperature vs Operating Time',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#1a5490'
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 20,
        title: {
          display: true,
          text: 'Temperature (°C)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Time (seconds)',
          font: {
            size: 14,
            weight: 'bold'
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      }
    }
  };

  return (
    <section id="results" className="section">
      <div className="container">
        <h2 className="section-title">Experimental & Simulation Results</h2>
        <p className="section-content">
          These graphs demonstrate stable acceleration and deceleration, predictable force behavior, and effective separation within short time intervals.
        </p>

        <div className="charts-grid">
          <div className="chart-container">
            <Line data={rpmTimeData} options={rpmTimeOptions} />
          </div>

          <div className="chart-container">
            <Line data={rcfRpmData} options={rcfRpmOptions} />
          </div>

          <div className="chart-container">
            <Line data={efficiencyData} options={efficiencyOptions} />
          </div>

          <div className="chart-container">
            <Bar data={vibrationData} options={vibrationOptions} />
          </div>

          <div className="chart-container">
            <Line data={temperatureData} options={temperatureOptions} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;

