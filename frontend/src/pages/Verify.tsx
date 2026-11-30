import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QrCode, CheckCircle, Clock, AlertCircle, Download } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/common';

interface VerificationResult {
  batchNumber: string;
  farmName: string;
  cropType: string;
  status: 'verified' | 'pending' | 'expired';
  verifiedAt: string;
  traceEvents: Array<{
    timestamp: string;
    event: string;
    actor: string;
  }>;
}

const Verify: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [verification, setVerification] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    const verifyBatch = async () => {
      if (!token) {
        setError('Invalid verification token');
        setLoading(false);
        return;
      }

      try {
        // In a real app, this would call the actual API
        // const result = await apiClient.get(`/traceability/verify/${token}`);
        const result: VerificationResult = {
          batchNumber: 'BT-2024-001',
          farmName: 'Sunrise Organic Farms',
          cropType: 'Organic Rice',
          status: 'verified',
          verifiedAt: new Date().toISOString(),
          traceEvents: [
            { timestamp: '2024-01-15T08:00:00Z', event: 'Batch Created', actor: 'Farmer' },
            { timestamp: '2024-01-16T10:00:00Z', event: 'Pesticide Applied', actor: 'Farmer' },
            { timestamp: '2024-01-20T14:00:00Z', event: 'Harvested', actor: 'Farmer' },
            { timestamp: '2024-01-21T09:00:00Z', event: 'Verified', actor: 'Exporter' },
          ],
        };
        setVerification(result);
      } catch (err) {
        setError('Failed to verify batch');
      } finally {
        setLoading(false);
      }
    };

    verifyBatch();
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background-cream flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-slate-600">Verifying batch...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background-cream flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <div className="text-center p-6">
            <AlertCircle size={32} className="text-red-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Verification Failed</h2>
            <p className="text-slate-600 mb-4">{error}</p>
            <Link to="/">
              <Button variant="primary">Go Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  if (!verification) {
    return (
      <div className="min-h-screen bg-background-cream flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <div className="text-center p-6">
            <QrCode size={32} className="text-secondary mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">No Verification Data</h2>
            <p className="text-slate-600 mb-4">No batch information found for this token.</p>
            <Link to="/">
              <Button variant="primary">Go Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const getStatusBadge = () => {
    switch (verification.status) {
      case 'verified':
        return <Badge variant="success">Verified</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'expired':
        return <Badge variant="destructive">Expired</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background-cream p-4">
      <div className="max-w-2xl mx-auto">
        <Card className="mb-6">
          <div className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Batch Verified</h1>
            <div className="mb-4">{getStatusBadge()}</div>
            <p className="text-slate-600 mb-6">
              Batch <strong>{verification.batchNumber}</strong> has been verified successfully.
            </p>
            <Link to="/traceability/reports/{verification.batchNumber}">
              <Button variant="secondary" className="inline-flex items-center gap-2">
                <Download size={18} />
                Download Full Report
              </Button>
            </Link>
          </div>
        </Card>

        <Card className="mb-6">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Batch Details</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-500">Farm Name</p>
                <p className="font-medium">{verification.farmName}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Crop Type</p>
                <p className="font-medium">{verification.cropType}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Batch Number</p>
                <p className="font-medium font-mono">{verification.batchNumber}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Verified At</p>
                <p className="font-medium">
                  {new Date(verification.verifiedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Traceability Events</h2>
            <div className="space-y-3">
              {verification.traceEvents.map((event, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {event.event === 'Verified' ? (
                      <CheckCircle size={16} className="text-green-600" />
                    ) : event.event === 'Harvested' ? (
                      <CheckCircle size={16} className="text-blue-600" />
                    ) : (
                      <Clock size={16} className="text-slate-600" />
                    )}
                    <div>
                      <p className="font-medium">{event.event}</p>
                      <p className="text-xs text-slate-500">by {event.actor}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500">
                    {new Date(event.timestamp).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Verify;