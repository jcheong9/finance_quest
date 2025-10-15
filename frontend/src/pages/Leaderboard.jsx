import { useState, useEffect } from 'react';
import { userAPI } from '../lib/api';
import { useAuthStore } from '../store/useAuthStore';
import Layout from '../components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Trophy, Medal, Crown } from 'lucide-react';

export default function Leaderboard() {
  const { user } = useAuthStore();
  const [leaderboard, setLeaderboard] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const response = await userAPI.getLeaderboard(20);
        setLeaderboard(response.data);
      } catch (error) {
        console.error('Failed to load leaderboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadLeaderboard();
  }, []);

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Medal className="h-6 w-6 text-orange-600" />;
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-50 border-yellow-500';
      case 2:
        return 'bg-gray-50 border-gray-400';
      case 3:
        return 'bg-orange-50 border-orange-600';
      default:
        return '';
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Trophy className="mr-3 h-8 w-8 text-yellow-500" />
            Leaderboard
          </h1>
          <p className="text-muted-foreground">Top players in FinanceQuest</p>
        </div>

        {/* Leaderboard Card */}
        <Card>
          <CardHeader>
            <CardTitle>Top 20 Players</CardTitle>
            <CardDescription>Ranked by total XP earned</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboard.map((player, index) => {
                const rank = index + 1;
                const isCurrentUser = player.id === user?.id;

                return (
                  <div
                    key={player.id}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                      getRankColor(rank)
                    } ${isCurrentUser ? 'ring-2 ring-primary' : ''}`}
                  >
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="flex items-center justify-center w-12">
                        {getRankIcon(rank)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-lg">
                            {player.username}
                            {isCurrentUser && (
                              <span className="ml-2 text-sm text-primary">(You)</span>
                            )}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {player.email}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="flex flex-col items-end space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-bold text-primary">
                            {player.level}
                          </span>
                          <span className="text-sm text-muted-foreground">LEVEL</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {player.xp.toLocaleString()} XP
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {player.total_points.toLocaleString()} total points
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Your Stats */}
        {user && (
          <Card className="border-primary">
            <CardHeader>
              <CardTitle>Your Stats</CardTitle>
              <CardDescription>Keep earning XP to climb the ranks!</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary">{user.level}</div>
                  <div className="text-sm text-muted-foreground">Level</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">{user.xp}</div>
                  <div className="text-sm text-muted-foreground">Current XP</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">{user.total_points}</div>
                  <div className="text-sm text-muted-foreground">Total Points</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* How to Earn XP */}
        <Card>
          <CardHeader>
            <CardTitle>How to Earn XP</CardTitle>
            <CardDescription>Level up by completing these actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-2 rounded">
                  <span className="text-xl">💰</span>
                </div>
                <div>
                  <h4 className="font-semibold">Add Transactions</h4>
                  <p className="text-sm text-muted-foreground">+10 XP per transaction</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-2 rounded">
                  <span className="text-xl">🎯</span>
                </div>
                <div>
                  <h4 className="font-semibold">Complete Goals</h4>
                  <p className="text-sm text-muted-foreground">+50 XP per goal</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-2 rounded">
                  <span className="text-xl">🏆</span>
                </div>
                <div>
                  <h4 className="font-semibold">Unlock Achievements</h4>
                  <p className="text-sm text-muted-foreground">+20-200 XP per achievement</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-2 rounded">
                  <span className="text-xl">📈</span>
                </div>
                <div>
                  <h4 className="font-semibold">Save Consistently</h4>
                  <p className="text-sm text-muted-foreground">+25-30 XP for good habits</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}





