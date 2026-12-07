from fastapi import APIRouter, HTTPException
from pydantic import ValidationError
from app.schemas.search import SearchRequest, SearchResponse
from app.services.search_service import process_search_query

router = APIRouter(prefix="/search", tags=["Search"])



@router.post("", response_model=SearchResponse)
async def search(request: SearchRequest):
    try:
        filters = await process_search_query(request.query)
        return SearchResponse(filters=filters,)
    except (ValueError, ValidationError) as error:
        raise HTTPException(status_code=502,detail="AI returned an invalid response.",) from error
