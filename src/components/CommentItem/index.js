import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleLike, deleteComment} = props
  const {id, name, comment, isLiked, date, initialClassName} = commentDetails

  const initial = name[0].toUpperCase()

  const onClickLike = () => {
    toggleLike(id)
  }

  const onClickDelete = () => {
    deleteComment(id)
  }

  return (
    <li className="comment-item">
      <div className="comment-top">
        {/* random bg color class apply chestam */}
        <div className={`comment-initial ${initialClassName}`}>{initial}</div>
        <div className="comment-body">
          <h1 className="username">{name}</h1>
          <p className="time">
            {formatDistanceToNow(new Date(date), {addSuffix: true})}
          </p>
          <p className="comment-text">{comment}</p>
        </div>
      </div>
      <div className="comment-actions">
        <button type="button" className="like-btn" onClick={onClickLike}>
          <img
            src={
              isLiked
                ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
            }
            alt="like"
          />
          Like
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={onClickDelete}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-img"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
