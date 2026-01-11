from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from app.database import get_session
from app.models.todo import Todo, TodoBase
from app.models.user import User
from app.auth.jwt_handler import get_current_user
from app.services.todo_service import TodoService
from typing import List

router = APIRouter()

@router.get("/", response_model=List[Todo])
def get_todos(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Get todos for the current user only
    todos = TodoService.get_user_todos(session, current_user.id)
    return todos

@router.post("/", response_model=Todo)
def create_todo(
    todo: TodoBase,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Create a new todo for the current user
    return TodoService.create_todo(session, todo, current_user.id)

@router.get("/{todo_id}", response_model=Todo)
def get_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Get a specific todo for the current user
    todo = TodoService.get_todo_by_id(session, todo_id, current_user.id)

    if not todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return todo

@router.put("/{todo_id}", response_model=Todo)
def update_todo(
    todo_id: int,
    todo: TodoBase,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Update a specific todo for the current user
    updated_todo = TodoService.update_todo(session, todo_id, todo, current_user.id)

    if not updated_todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return updated_todo

@router.delete("/{todo_id}")
def delete_todo(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Delete a specific todo for the current user
    success = TodoService.delete_todo(session, todo_id, current_user.id)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return {"message": "Todo deleted successfully"}

@router.patch("/{todo_id}/complete")
def toggle_todo_completion(
    todo_id: int,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    # Toggle completion status of a specific todo for the current user
    updated_todo = TodoService.toggle_todo_completion(session, todo_id, current_user.id)

    if not updated_todo:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Todo not found"
        )

    return {"id": updated_todo.id, "is_completed": updated_todo.is_completed}