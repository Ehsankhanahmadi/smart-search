
import asyncio

from app.services.ai_service import create_chat_completion


async def main():
    print("Sending request to GapGPT...")

    response = await create_chat_completion(
        messages=[
            {
                "role": "user",
                "content": "سلام! فقط با یک جمله کوتاه خودت رو معرفی کن."
            }
        ]
    )

    print("\nAI Response:")
    print(response.choices[0].message.content)

    print("\nModel:", response.model)
    print("Tokens:", response.usage.total_tokens if response.usage else "Unknown")


if __name__ == "__main__":
    asyncio.run(main())
