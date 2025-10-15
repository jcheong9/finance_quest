import pytest
from fastapi import status
from datetime import datetime, timedelta


def test_create_goal(client, auth_headers):
    """Test creating a financial goal"""
    deadline = (datetime.utcnow() + timedelta(days=30)).isoformat()
    response = client.post(
        "/api/goals",
        json={
            "title": "Save for vacation",
            "description": "Beach trip",
            "target_amount": 5000.0,
            "deadline": deadline
        },
        headers=auth_headers
    )
    assert response.status_code == status.HTTP_201_CREATED
    data = response.json()
    assert data["title"] == "Save for vacation"
    assert data["target_amount"] == 5000.0
    assert data["current_amount"] == 0.0


def test_get_goals(client, auth_headers):
    """Test getting goals"""
    # Create a goal first
    client.post(
        "/api/goals",
        json={
            "title": "Emergency fund",
            "target_amount": 10000.0
        },
        headers=auth_headers
    )
    
    # Get goals
    response = client.get("/api/goals", headers=auth_headers)
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert len(data) >= 1


def test_update_goal_progress(client, auth_headers):
    """Test updating goal progress"""
    # Create goal
    create_response = client.post(
        "/api/goals",
        json={
            "title": "Save $1000",
            "target_amount": 1000.0
        },
        headers=auth_headers
    )
    goal_id = create_response.json()["id"]
    
    # Update progress
    response = client.put(
        f"/api/goals/{goal_id}",
        json={"current_amount": 500.0},
        headers=auth_headers
    )
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["current_amount"] == 500.0
    assert data["progress_percentage"] == 50.0


def test_complete_goal_awards_xp(client, auth_headers):
    """Test that completing a goal awards XP"""
    # Get initial XP
    user_response = client.get("/api/users/me", headers=auth_headers)
    initial_xp = user_response.json()["xp"]
    
    # Create goal
    create_response = client.post(
        "/api/goals",
        json={
            "title": "Save $100",
            "target_amount": 100.0
        },
        headers=auth_headers
    )
    goal_id = create_response.json()["id"]
    
    # Complete goal
    client.put(
        f"/api/goals/{goal_id}",
        json={"current_amount": 100.0},
        headers=auth_headers
    )
    
    # Check XP increased
    user_response = client.get("/api/users/me", headers=auth_headers)
    new_xp = user_response.json()["xp"]
    assert new_xp > initial_xp




