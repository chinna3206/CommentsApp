import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    nameInput: '',
    commentInput: '',
    commentsList: [],
  }

  onChangeName = event => {
    this.setState({nameInput: event.target.value})
  }

  onChangeComment = event => {
    this.setState({commentInput: event.target.value})
  }

  onAddComment = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state

    // random color pick chestam
    const randomBgClass =
      initialContainerBackgroundClassNames[
        Math.floor(Math.random() * initialContainerBackgroundClassNames.length)
      ]

    const newComment = {
      id: uuidv4(),
      name: nameInput,
      comment: commentInput,
      isLiked: false,
      date: new Date(),
      initialClassName: randomBgClass, // store background class
    }

    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      nameInput: '',
      commentInput: '',
    }))
  }

  toggleLike = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(each =>
        each.id === id ? {...each, isLiked: !each.isLiked} : each,
      ),
    }))
  }

  deleteComment = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(each => each.id !== id),
    }))
  }

  render() {
    const {nameInput, commentInput, commentsList} = this.state

    return (
      <div className="app-container">
        <h1 className="heading">Comments</h1>
        {/* Form part */}
        <div className="comments-top">
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
            className="comments-img"
          />
          <form className="form" onSubmit={this.onAddComment}>
            <p className="form-heading">Say something about 4.0 Technologies</p>
            <input
              type="text"
              placeholder="Your Name"
              className="input"
              value={nameInput}
              onChange={this.onChangeName}
            />
            <textarea
              placeholder="Your Comment"
              className="textarea"
              value={commentInput}
              onChange={this.onChangeComment}
            />
            <button type="submit" className="add-btn">
              Add Comment
            </button>
          </form>
        </div>

        <hr className="separator" />

        <p className="comments-count">
          <span className="count">{commentsList.length}</span> Comments
        </p>

        <ul className="comments-list">
          {commentsList.map(each => (
            <CommentItem
              key={each.id}
              commentDetails={each}
              toggleLike={this.toggleLike}
              deleteComment={this.deleteComment}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default Comments
