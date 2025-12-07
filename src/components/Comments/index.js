import {Component} from 'react'
import CommentItem from '../CommentItem'
import './index.css'

class Comments extends Component {
  state = {
    name: '',
    comment: '',
    commentsList: [],
  }

  onChangeName = event => {
    this.setState({name: event.target.value})
  }

  onChangeComment = event => {
    this.setState({comment: event.target.value})
  }

  addComment = event => {
    event.preventDefault()
    const {name, comment} = this.state
    const newComment = {
      id: Date.now(),
      name,
      comment,
      time: new Date(),
      isLiked: false,
    }
    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      name: '',
      comment: '',
    }))
  }

  toggleIsLiked = commentId => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(eachComment => {
        if (eachComment.id === commentId) {
          return {...eachComment, isLiked: !eachComment.isLiked}
        }
        return eachComment
      }),
    }))
  }

  deleteComment = commentId => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(
        comment => comment.id !== commentId,
      ),
    }))
  }

  render() {
    const {name, comment, commentsList} = this.state

    return (
      <div className="comments-app-container">
        {/* ADD THIS IMAGE - REQUIRED FOR TESTS */}
        <img
          src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
          alt="comments"
          className="comments-image"
        />

        <h1 className="comments-title">Comments</h1>
        <p>Say Something about 4.0 Technologies</p>
        <form className="add-comment-form" onSubmit={this.addComment}>
          <div className="input-container">
            <input
              type="text"
              className="name-input"
              placeholder="Your Name"
              value={name}
              onChange={this.onChangeName}
            />
            <textarea
              className="comment-input"
              placeholder="Your Comment"
              value={comment}
              onChange={this.onChangeComment}
              rows="3"
            />
          </div>
          <button
            type="submit"
            className="add-button"
            disabled={!name || !comment}
          >
            Add Comment
          </button>
        </form>

        <div className="comments-section">
          <p className="comments-count">{commentsList.length} Comments</p>
          <ul className="comments-list">
            {commentsList.length === 0 ? (
              <p className="no-comments">No Comments Yet</p>
            ) : (
              commentsList.map(eachComment => (
                <CommentItem
                  key={eachComment.id}
                  commentDetails={eachComment}
                  toggleIsLiked={this.toggleIsLiked}
                  deleteComment={this.deleteComment}
                />
              ))
            )}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
