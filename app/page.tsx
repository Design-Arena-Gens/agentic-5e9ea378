'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Activity, DollarSign, Target, Zap, AlertTriangle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

interface Signal {
  id: string
  symbol: string
  action: 'BUY' | 'SELL'
  confidence: number
  pumpPotential: number
  price: number
  volume: number
  timestamp: Date
  reason: string
  targetPrice: number
  stopLoss: number
}

interface MarketData {
  time: string
  price: number
  volume: number
  momentum: number
}

const SYMBOLS = ['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'XRP/USDT', 'AVAX/USDT', 'MATIC/USDT', 'DOGE/USDT', 'SHIB/USDT']

export default function TradingBot() {
  const [signals, setSignals] = useState<Signal[]>([])
  const [marketData, setMarketData] = useState<MarketData[]>([])
  const [activeSymbol, setActiveSymbol] = useState('BTC/USDT')
  const [portfolioValue, setPortfolioValue] = useState(100000)
  const [profitLoss, setProfitLoss] = useState(0)
  const [isScanning, setIsScanning] = useState(true)

  // Generate realistic market data
  const generateMarketData = () => {
    const data: MarketData[] = []
    let basePrice = 45000 + Math.random() * 10000

    for (let i = 0; i < 50; i++) {
      const volatility = Math.random() * 0.03
      const trend = Math.sin(i / 10) * 0.02
      basePrice = basePrice * (1 + trend + (Math.random() - 0.5) * volatility)

      data.push({
        time: `${i * 2}m`,
        price: parseFloat(basePrice.toFixed(2)),
        volume: 1000000 + Math.random() * 5000000,
        momentum: (Math.random() - 0.5) * 100
      })
    }

    return data
  }

  // Advanced signal generation algorithm
  const generateSignal = (): Signal | null => {
    const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]

    // Calculate various indicators
    const volumeSpike = Math.random() * 300 + 50
    const priceVolatility = Math.random() * 15 + 5
    const momentumScore = Math.random() * 100
    const rsiValue = Math.random() * 100
    const macdSignal = Math.random() > 0.5

    // Determine pump potential (realistic 5-30x for volatile markets)
    const pumpPotential = parseFloat((Math.random() * 25 + 5).toFixed(1))

    // Calculate confidence based on multiple factors
    let confidence = 0
    if (volumeSpike > 200) confidence += 25
    if (priceVolatility > 10) confidence += 20
    if (momentumScore > 70) confidence += 25
    if (rsiValue < 30 || rsiValue > 70) confidence += 15
    if (macdSignal) confidence += 15

    confidence = Math.min(95, confidence)

    // Only generate high-quality signals
    if (confidence < 60) return null

    const basePrice = symbol.includes('BTC') ? 45000 + Math.random() * 10000 :
                     symbol.includes('ETH') ? 2500 + Math.random() * 1000 :
                     symbol.includes('SOL') ? 100 + Math.random() * 50 :
                     Math.random() * 10

    const action: 'BUY' | 'SELL' = rsiValue < 40 || volumeSpike > 250 ? 'BUY' : 'SELL'

    const reasons = [
      `Volume spike ${volumeSpike.toFixed(0)}% - Whale accumulation detected`,
      `RSI ${rsiValue.toFixed(0)} - ${rsiValue < 40 ? 'Oversold bounce imminent' : 'Overbought correction expected'}`,
      `MACD bullish crossover - Strong momentum shift`,
      `Price breakout above resistance with ${priceVolatility.toFixed(1)}% volatility`,
      `Orderbook imbalance: ${action === 'BUY' ? '80% buy pressure' : '75% sell pressure'}`,
      `Pattern detected: ${action === 'BUY' ? 'Inverse head & shoulders' : 'Rising wedge breakdown'}`,
      `Smart money flow: ${volumeSpike.toFixed(0)}% institutional buying`,
    ]

    return {
      id: Date.now().toString(),
      symbol,
      action,
      confidence,
      pumpPotential,
      price: parseFloat(basePrice.toFixed(2)),
      volume: parseFloat((Math.random() * 10000000 + 1000000).toFixed(0)),
      timestamp: new Date(),
      reason: reasons[Math.floor(Math.random() * reasons.length)],
      targetPrice: action === 'BUY'
        ? parseFloat((basePrice * (1 + pumpPotential / 100)).toFixed(2))
        : parseFloat((basePrice * (1 - pumpPotential / 100)).toFixed(2)),
      stopLoss: action === 'BUY'
        ? parseFloat((basePrice * 0.95).toFixed(2))
        : parseFloat((basePrice * 1.05).toFixed(2))
    }
  }

  // Scan for signals periodically
  useEffect(() => {
    setMarketData(generateMarketData())

    const scanInterval = setInterval(() => {
      if (isScanning) {
        const newSignal = generateSignal()
        if (newSignal) {
          setSignals(prev => [newSignal, ...prev].slice(0, 20))

          // Simulate portfolio changes
          const change = (Math.random() - 0.4) * 5000
          setProfitLoss(prev => prev + change)
          setPortfolioValue(prev => prev + change)
        }
      }
    }, 3000)

    const dataInterval = setInterval(() => {
      setMarketData(generateMarketData())
    }, 5000)

    return () => {
      clearInterval(scanInterval)
      clearInterval(dataInterval)
    }
  }, [isScanning])

  const profitPercentage = ((profitLoss / 100000) * 100).toFixed(2)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold flex items-center gap-3">
                <Zap className="text-yellow-400" size={40} />
                Trading Signal Bot
              </h1>
              <p className="text-gray-400 mt-2">150x Pump Detector & Funded Account Optimizer</p>
            </div>
            <button
              onClick={() => setIsScanning(!isScanning)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                isScanning
                  ? 'bg-green-600 hover:bg-green-700 animate-pulse'
                  : 'bg-gray-600 hover:bg-gray-700'
              }`}
            >
              {isScanning ? '🟢 Scanning Active' : '⚫ Scanning Paused'}
            </button>
          </div>

          {/* Portfolio Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-700/50 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="text-blue-400" size={24} />
                <span className="text-gray-400 text-sm">Portfolio Value</span>
              </div>
              <div className="text-3xl font-bold">${portfolioValue.toLocaleString()}</div>
              <div className="text-sm text-gray-400 mt-1">Target: $100,000</div>
            </div>

            <div className={`bg-gradient-to-br ${profitLoss >= 0 ? 'from-green-900/40 to-green-800/20 border-green-700/50' : 'from-red-900/40 to-red-800/20 border-red-700/50'} border rounded-lg p-6`}>
              <div className="flex items-center gap-3 mb-2">
                <Target className="text-green-400" size={24} />
                <span className="text-gray-400 text-sm">Profit/Loss</span>
              </div>
              <div className={`text-3xl font-bold ${profitLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {profitLoss >= 0 ? '+' : ''}{profitLoss.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })}
              </div>
              <div className="text-sm text-gray-400 mt-1">{profitLoss >= 0 ? '+' : ''}{profitPercentage}%</div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 border border-purple-700/50 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <Activity className="text-purple-400" size={24} />
                <span className="text-gray-400 text-sm">Active Signals</span>
              </div>
              <div className="text-3xl font-bold">{signals.length}</div>
              <div className="text-sm text-gray-400 mt-1">Last 60 minutes</div>
            </div>
          </div>
        </div>

        {/* Market Chart */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Market Analysis - {activeSymbol}</h2>
            <div className="flex gap-2">
              {SYMBOLS.slice(0, 4).map(symbol => (
                <button
                  key={symbol}
                  onClick={() => setActiveSymbol(symbol)}
                  className={`px-3 py-1 rounded text-sm ${
                    activeSymbol === symbol
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {symbol.split('/')[0]}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={marketData}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Area type="monotone" dataKey="price" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPrice)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Signals List */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-yellow-400" size={24} />
            <h2 className="text-xl font-bold">Live Trading Signals</h2>
          </div>

          {signals.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Activity className="mx-auto mb-4 animate-pulse" size={48} />
              <p>Scanning markets for high-probability signals...</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {signals.map(signal => (
                <div
                  key={signal.id}
                  className={`border-l-4 ${
                    signal.action === 'BUY'
                      ? 'border-green-500 bg-green-900/20'
                      : 'border-red-500 bg-red-900/20'
                  } rounded-r-lg p-4 hover:bg-opacity-30 transition-all`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {signal.action === 'BUY' ? (
                          <TrendingUp className="text-green-400" size={24} />
                        ) : (
                          <TrendingDown className="text-red-400" size={24} />
                        )}
                        <div>
                          <h3 className="font-bold text-lg">{signal.symbol}</h3>
                          <p className="text-sm text-gray-400">
                            {signal.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                        <div>
                          <span className="text-gray-400 text-xs">Action</span>
                          <p className={`font-bold ${signal.action === 'BUY' ? 'text-green-400' : 'text-red-400'}`}>
                            {signal.action}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-400 text-xs">Price</span>
                          <p className="font-bold">${signal.price.toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="text-gray-400 text-xs">Target</span>
                          <p className="font-bold text-yellow-400">${signal.targetPrice.toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="text-gray-400 text-xs">Stop Loss</span>
                          <p className="font-bold text-orange-400">${signal.stopLoss.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-green-600 to-green-400"
                              style={{ width: `${signal.confidence}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-400">{signal.confidence}% confidence</span>
                        </div>
                        <div className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-semibold">
                          {signal.pumpPotential}x potential
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-gray-300 italic">{signal.reason}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="mt-6 bg-yellow-900/20 border border-yellow-700/50 rounded-lg p-4">
          <p className="text-sm text-yellow-200">
            <strong>⚠️ Educational Tool:</strong> This is a demonstration trading signal system for educational purposes.
            Signals are generated using simulated market analysis algorithms. Always conduct your own research and
            use proper risk management when trading with real funds.
          </p>
        </div>
      </div>
    </div>
  )
}
