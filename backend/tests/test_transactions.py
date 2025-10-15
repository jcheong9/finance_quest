import pytest
from fastapi import status


def test_create_transaction(client, auth_headers):
    """Test creating a transaction"""
    response = client.post(
        "/api/transactions",
        json={
            "amount": 1000.0,
            "type": "income",
            "category": "salary",
            "description": "Monthly salary"
        },
        headers=auth_headers
    )
    assert response.status_code == status.HTTP_201_CREATED
    data = response.json()
    assert data["amount"] == 1000.0
    assert data["type"] == "income"
    assert data["category"] == "salary"


def test_get_transactions(client, auth_headers):
    """Test getting transactions"""
    # Create a transaction first
    client.post(
        "/api/transactions",
        json={
            "amount": 50.0,
            "type": "expense",
            "category": "food",
            "description": "Lunch"
        },
        headers=auth_headers
    )
    
    # Get transactions
    response = client.get("/api/transactions", headers=auth_headers)
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert len(data) >= 1


def test_create_transaction_awards_xp(client, auth_headers):
    """Test that creating a transaction awards XP"""
    # Get initial user stats
    user_response = client.get("/api/users/me", headers=auth_headers)
    initial_xp = user_response.json()["xp"]
    
    # Create transaction
    client.post(
        "/api/transactions",
        json={
            "amount": 100.0,
            "type": "expense",
            "category": "food",
            "description": "Groceries"
        },
        headers=auth_headers
    )
    
    # Check XP increased
    user_response = client.get("/api/users/me", headers=auth_headers)
    new_xp = user_response.json()["xp"]
    assert new_xp > initial_xp


def test_update_transaction(client, auth_headers):
    """Test updating a transaction"""
    # Create transaction
    create_response = client.post(
        "/api/transactions",
        json={
            "amount": 100.0,
            "type": "expense",
            "category": "food",
            "description": "Original"
        },
        headers=auth_headers
    )
    transaction_id = create_response.json()["id"]
    
    # Update transaction
    response = client.put(
        f"/api/transactions/{transaction_id}",
        json={"description": "Updated"},
        headers=auth_headers
    )
    assert response.status_code == status.HTTP_200_OK
    assert response.json()["description"] == "Updated"


def test_delete_transaction(client, auth_headers):
    """Test deleting a transaction"""
    # Create transaction
    create_response = client.post(
        "/api/transactions",
        json={
            "amount": 100.0,
            "type": "expense",
            "category": "food",
            "description": "Test"
        },
        headers=auth_headers
    )
    transaction_id = create_response.json()["id"]
    
    # Delete transaction
    response = client.delete(
        f"/api/transactions/{transaction_id}",
        headers=auth_headers
    )
    assert response.status_code == status.HTTP_204_NO_CONTENT





