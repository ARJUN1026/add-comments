import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleIsLiked, deleteComment} = props
  const {id, name, comment, time, isLiked} = commentDetails

  const likeImgSrc = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const postedTime = formatDistanceToNow(time, {addSuffix: true})

  const onClickLike = () => {
    toggleIsLiked(id)
  }

  const onDeleteComment = () => {
    deleteComment(id)
  }

  return (
    <li className="comment-item">
      <div className="comment-header">
        <div className="comment-author-time">
          <p className="comment-author">{name}</p>
          <p className="comment-time">{postedTime}</p>
        </div>
        <div className="comment-actions">
          <button className="like-button" type="button" onClick={onClickLike}>
            <img src={likeImgSrc} alt="like" className="like-img" />
            <span className={`like-text ${isLiked ? 'liked' : ''}`}>
              {isLiked ? 'Liked' : 'Like'}
            </span>
          </button>
          <button
            className="delete-button"
            type="button"
            data-testid="delete"
            onClick={onDeleteComment}
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
              alt="delete"
            />
          </button>
        </div>
      </div>
      <hr className="comment-divider" />
      <p className="comment-text">{comment}</p>
    </li>
  )
}

export default CommentItem
