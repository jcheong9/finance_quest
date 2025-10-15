import { useState, useEffect } from 'react';
import { goalAPI } from '../lib/api';
import Layout from '../components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { PlusCircle, Target, CheckCircle, Trash2, Edit } from 'lucide-react';

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [goalForm, setGoalForm] = useState({
    title: '',
    description: '',
    target_amount: '',
    deadline: '',
  });

  const loadGoals = async () => {
    try {
      const response = await goalAPI.getAll();
      setGoals(response.data);
    } catch (error) {
      console.error('Failed to load goals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const goalData = {
        ...goalForm,
        target_amount: parseFloat(goalForm.target_amount),
        deadline: goalForm.deadline ? new Date(goalForm.deadline).toISOString() : null,
      };

      if (editingGoal) {
        await goalAPI.update(editingGoal.id, goalData);
      } else {
        await goalAPI.create(goalData);
      }

      setIsDialogOpen(false);
      setEditingGoal(null);
      setGoalForm({
        title: '',
        description: '',
        target_amount: '',
        deadline: '',
      });
      loadGoals();
    } catch (error) {
      console.error('Failed to save goal:', error);
    }
  };

  const handleUpdateProgress = async (goalId, currentAmount) => {
    const newAmount = prompt('Enter current amount saved:', currentAmount);
    if (newAmount !== null) {
      try {
        await goalAPI.update(goalId, {
          current_amount: parseFloat(newAmount),
        });
        loadGoals();
      } catch (error) {
        console.error('Failed to update goal progress:', error);
      }
    }
  };

  const handleDelete = async (goalId) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      try {
        await goalAPI.delete(goalId);
        loadGoals();
      } catch (error) {
        console.error('Failed to delete goal:', error);
      }
    }
  };

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    setGoalForm({
      title: goal.title,
      description: goal.description || '',
      target_amount: goal.target_amount.toString(),
      deadline: goal.deadline ? new Date(goal.deadline).toISOString().split('T')[0] : '',
    });
    setIsDialogOpen(true);
  };

  const openNewGoalDialog = () => {
    setEditingGoal(null);
    setGoalForm({
      title: '',
      description: '',
      target_amount: '',
      deadline: '',
    });
    setIsDialogOpen(true);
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
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold flex items-center">
              <Target className="mr-3 h-8 w-8 text-primary" />
              Financial Goals
            </h1>
            <p className="text-muted-foreground">Set and track your savings targets</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openNewGoalDialog}>
                <PlusCircle className="mr-2 h-4 w-4" />
                New Goal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingGoal ? 'Edit Goal' : 'Create New Goal'}</DialogTitle>
                <DialogDescription>
                  Set a financial target to work towards
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Goal Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Emergency Fund"
                    value={goalForm.title}
                    onChange={(e) => setGoalForm({ ...goalForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Input
                    id="description"
                    placeholder="Why is this goal important?"
                    value={goalForm.description}
                    onChange={(e) => setGoalForm({ ...goalForm, description: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="target_amount">Target Amount</Label>
                  <Input
                    id="target_amount"
                    type="number"
                    step="0.01"
                    placeholder="10000.00"
                    value={goalForm.target_amount}
                    onChange={(e) => setGoalForm({ ...goalForm, target_amount: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Deadline (Optional)</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={goalForm.deadline}
                    onChange={(e) => setGoalForm({ ...goalForm, deadline: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full">
                  {editingGoal ? 'Update Goal' : 'Create Goal'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Goals Grid */}
        {goals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal) => (
              <Card key={goal.id} className={goal.is_completed ? 'border-green-500 bg-green-50' : ''}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="flex items-center">
                        {goal.is_completed && (
                          <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
                        )}
                        {goal.title}
                      </CardTitle>
                      {goal.description && (
                        <CardDescription className="mt-2">{goal.description}</CardDescription>
                      )}
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(goal)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(goal.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{goal.progress_percentage.toFixed(1)}%</span>
                    </div>
                    <Progress value={goal.progress_percentage} className="h-3" />
                    <div className="flex justify-between text-sm mt-2">
                      <span className="font-medium">${goal.current_amount.toFixed(2)}</span>
                      <span className="text-muted-foreground">of ${goal.target_amount.toFixed(2)}</span>
                    </div>
                  </div>

                  {goal.deadline && (
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium">Deadline:</span>{' '}
                      {new Date(goal.deadline).toLocaleDateString()}
                    </div>
                  )}

                  {!goal.is_completed && (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => handleUpdateProgress(goal.id, goal.current_amount)}
                    >
                      Update Progress
                    </Button>
                  )}

                  {goal.is_completed && (
                    <div className="bg-green-100 text-green-800 text-center py-2 rounded-md font-medium">
                      🎉 Goal Completed!
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Target className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No goals yet</h3>
              <p className="text-muted-foreground mb-6">Create your first financial goal to get started!</p>
              <Button onClick={openNewGoalDialog}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Your First Goal
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}





