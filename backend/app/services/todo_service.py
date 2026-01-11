from sqlmodel import Session, select
from app.models.todo import Todo, TodoBase
from app.models.user import User
from typing import List, Optional
from fastapi import HTTPException, status

class TodoService:
    @staticmethod
    def get_user_todos(session: Session, user_id: int) -> List[Todo]:
        statement = select(Todo).where(Todo.user_id == user_id)
        return session.exec(statement).all()

    @staticmethod
    def get_todo_by_id(session: Session, todo_id: int, user_id: int) -> Optional[Todo]:
        statement = select(Todo).where(Todo.id == todo_id, Todo.user_id == user_id)
        return session.exec(statement).first()

    @staticmethod
    def create_todo(session: Session, todo: TodoBase, user_id: int) -> Todo:
        db_todo = Todo(
            title=todo.title,
            description=todo.description,
            is_completed=todo.is_completed,
            user_id=user_id
        )
        session.add(db_todo)
        session.commit()
        session.refresh(db_todo)
        return db_todo

    @staticmethod
    def update_todo(session: Session, todo_id: int, todo: TodoBase, user_id: int) -> Optional[Todo]:
        db_todo = TodoService.get_todo_by_id(session, todo_id, user_id)
        
        if not db_todo:
            return None
        
        # Update the todo
        db_todo.title = todo.title
        db_todo.description = todo.description
        db_todo.is_completed = todo.is_completed
        
        session.add(db_todo)
        session.commit()
        session.refresh(db_todo)
        return db_todo

    @staticmethod
    def delete_todo(session: Session, todo_id: int, user_id: int) -> bool:
        db_todo = TodoService.get_todo_by_id(session, todo_id, user_id)
        
        if not db_todo:
            return False
        
        session.delete(db_todo)
        session.commit()
        return True

    @staticmethod
    def toggle_todo_completion(session: Session, todo_id: int, user_id: int) -> Optional[Todo]:
        db_todo = TodoService.get_todo_by_id(session, todo_id, user_id)
        
        if not db_todo:
            return None
        
        # Toggle completion status
        db_todo.is_completed = not db_todo.is_completed
        
        session.add(db_todo)
        session.commit()
        session.refresh(db_todo)
        return db_todo