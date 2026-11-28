import sqlite3
import json

from pathlib import Path
from datetime import datetime


# ==========================================
# 1. CẤU HÌNH DATABASE
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

DATABASE_PATH = BASE_DIR / "chat_history.db"

MAX_HISTORY_MESSAGES = 30


# ==========================================
# 2. KẾT NỐI DATABASE
# ==========================================

def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)

    connection.row_factory = sqlite3.Row

    return connection


# ==========================================
# 3. KHỞI TẠO BẢNG
# ==========================================

def initialize_database():

    with get_connection() as connection:

        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS chat_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                conversation_id TEXT NOT NULL,
                message_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )

        connection.execute(
            """
            CREATE INDEX IF NOT EXISTS
            idx_conversation_id
            ON chat_messages(conversation_id)
            """
        )


# ==========================================
# 4. ĐỌC LỊCH SỬ HỘI THOẠI
# ==========================================

def load_history(conversation_id: str) -> list:

    with get_connection() as connection:

        rows = connection.execute(
            """
            SELECT message_json
            FROM chat_messages
            WHERE conversation_id = ?
            ORDER BY id ASC
            """,
            (conversation_id,),
        ).fetchall()

    history = []

    for row in rows:

        message = json.loads(
            row["message_json"]
        )

        history.append(message)

    return history


# ==========================================
# 5. LƯU LỊCH SỬ HỘI THOẠI
# ==========================================

def save_messages(
    conversation_id: str,
    messages: list,
):

    if not messages:
        return

    with get_connection() as connection:

        for message in messages:

            # Chuyển Ollama Message thành Dictionary
            if hasattr(message, "model_dump"):

                message = message.model_dump(
                    exclude_none=True
                )

            message_json = json.dumps(
                message,
                ensure_ascii=False,
            )

            created_at = datetime.now().isoformat()

            connection.execute(
                """
                INSERT INTO chat_messages (
                    conversation_id,
                    message_json,
                    created_at
                )
                VALUES (?, ?, ?)
                """,
                (
                    conversation_id,
                    message_json,
                    created_at,
                ),
            )

        # Chỉ giữ lại 30 message mới nhất
        connection.execute(
            """
            DELETE FROM chat_messages
            WHERE conversation_id = ?
            AND id NOT IN (
                SELECT id
                FROM chat_messages
                WHERE conversation_id = ?
                ORDER BY id DESC
                LIMIT ?
            )
            """,
            (
                conversation_id,
                conversation_id,
                MAX_HISTORY_MESSAGES,
            ),
        )


# ==========================================
# 6. XÓA LỊCH SỬ HỘI THOẠI
# ==========================================

def delete_history(conversation_id: str):

    with get_connection() as connection:

        connection.execute(
            """
            DELETE FROM chat_messages
            WHERE conversation_id = ?
            """,
            (conversation_id,),
        )


# ==========================================
# 7. KHỞI TẠO DATABASE
# ==========================================

initialize_database()