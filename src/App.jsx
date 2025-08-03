import React, { useState, useEffect } from 'react';
import { Clock, Gavel, Trophy, User, DollarSign } from 'lucide-react';

const SimpleAuction = () => {
  const [auctions, setAuctions] = useState([
    {
      id: 1,
      title: "Vintage Guitar",
      description: "1965 Fender Stratocaster in excellent condition",
      startingBid: 500,
      currentBid: 500,
      endTime: Date.now() + 300000, // 5 minutes from now
      bids: [],
      status: 'active',
      winner: null,
      image: "🎸"
    },
    {
      id: 2,
      title: "Rare Book Collection",
      description: "First edition classics including Shakespeare and Dickens",
      startingBid: 200,
      currentBid: 200,
      endTime: Date.now() + 180000, // 3 minutes from now
      bids: [],
      status: 'active',
      winner: null,
      image: "📚"
    },
    {
      id: 3,
      title: "Antique Pocket Watch",
      description: "Gold-plated pocket watch from the 1920s",
      startingBid: 150,
      currentBid: 150,
      endTime: Date.now() + 600000, // 10 minutes from now
      bids: [],
      status: 'active',
      winner: null,
      image: "⌚"
    }
  ]);

  const [bidderName, setBidderName] = useState('');
  const [bidAmounts, setBidAmounts] = useState({});

  // Timer effect to check for auction endings
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      setAuctions(prevAuctions => 
        prevAuctions.map(auction => {
          if (auction.status === 'active' && now >= auction.endTime) {
            const winner = auction.bids.length > 0 
              ? auction.bids[auction.bids.length - 1] 
              : null;
            return {
              ...auction,
              status: 'ended',
              winner
            };
          }
          return auction;
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (endTime) => {
    const remaining = Math.max(0, endTime - Date.now());
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const placeBid = (auctionId) => {
    if (!bidderName.trim()) {
      alert('Please enter your name to bid');
      return;
    }

    const bidAmount = parseFloat(bidAmounts[auctionId]);
    const auction = auctions.find(a => a.id === auctionId);

    if (!bidAmount || bidAmount <= auction.currentBid) {
      alert(`Bid must be higher than current bid of $${auction.currentBid}`);
      return;
    }

    if (auction.status !== 'active') {
      alert('This auction has ended');
      return;
    }

    const newBid = {
      bidder: bidderName,
      amount: bidAmount,
      timestamp: Date.now()
    };

    setAuctions(prevAuctions =>
      prevAuctions.map(a =>
        a.id === auctionId
          ? {
              ...a,
              currentBid: bidAmount,
              bids: [...a.bids, newBid]
            }
          : a
      )
    );

    setBidAmounts(prev => ({ ...prev, [auctionId]: '' }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'ended': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Gavel className="h-8 w-8 text-purple-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">Simple Auction</h1>
          </div>
          <p className="text-gray-600 text-lg">Bid on amazing items and win great deals!</p>
        </div>

        {/* Bidder Name Input */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center mb-4">
            <User className="h-5 w-5 text-purple-600 mr-2" />
            <label className="text-lg font-semibold text-gray-700">Your Name:</label>
          </div>
          <input
            type="text"
            value={bidderName}
            onChange={(e) => setBidderName(e.target.value)}
            placeholder="Enter your name to start bidding..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Auctions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {auctions.map(auction => (
            <div key={auction.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              {/* Item Image */}
              <div className="h-48 bg-gradient-to-r from-purple-100 to-blue-100 flex items-center justify-center">
                <span className="text-6xl">{auction.image}</span>
              </div>

              {/* Auction Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{auction.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(auction.status)}`}>
                    {auction.status.toUpperCase()}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{auction.description}</p>

                {/* Current Bid */}
                <div className="flex items-center mb-3">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-lg font-semibold text-gray-800">
                    Current Bid: ${auction.currentBid}
                  </span>
                </div>

                {/* Timer */}
                {auction.status === 'active' ? (
                  <div className="flex items-center mb-4">
                    <Clock className="h-5 w-5 text-orange-600 mr-2" />
                    <span className="text-orange-600 font-semibold">
                      Time Left: {formatTime(auction.endTime)}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center mb-4">
                    <Trophy className="h-5 w-5 text-yellow-600 mr-2" />
                    <span className="text-gray-800 font-semibold">
                      {auction.winner 
                        ? `Winner: ${auction.winner.bidder} - $${auction.winner.amount}`
                        : 'No bids placed'
                      }
                    </span>
                  </div>
                )}

                {/* Bid Section */}
                {auction.status === 'active' && (
                  <div className="border-t pt-4">
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={bidAmounts[auction.id] || ''}
                        onChange={(e) => setBidAmounts(prev => ({ ...prev, [auction.id]: e.target.value }))}
                        placeholder={`Min: $${auction.currentBid + 1}`}
                        min={auction.currentBid + 1}
                        step="1"
                        className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <button
                        onClick={() => placeBid(auction.id)}
                        disabled={!bidderName.trim()}
                        className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                      >
                        Bid
                      </button>
                    </div>
                  </div>
                )}

                {/* Bid History */}
                {auction.bids.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Recent Bids:</h4>
                    <div className="max-h-20 overflow-y-auto">
                      {auction.bids.slice(-3).reverse().map((bid, index) => (
                        <div key={index} className="text-xs text-gray-600 mb-1">
                          {bid.bidder}: ${bid.amount}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p>Happy bidding! Winners are automatically selected when auctions end.</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleAuction;