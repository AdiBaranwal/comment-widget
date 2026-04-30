import React, { useState } from 'react';
import styles from './styles.scss';

const Comment = ({
  comment,
  commentData,
  setCommentData,
  handleSubmit,
  handleDelete,
  handleEdit,
}) => {
  const children = comment.children;
  const [commentText, setCommentText] = useState(comment.text);
  const [isEdit, setIsEdit] = useState(false);
  const [showReply, setShowReply] = useState(false);
  const [inputText, setInputText] = useState('');
  const [childrenData, setChildrenData] = useState(children);

  return (
    <div className="commentCard">
      <div className="commentContent">
        {isEdit ? (
          <input
            className="input"
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
        ) : (
          <p>{commentText}</p>
        )}
      </div>

      <div className="actions">
        <button className="btn" onClick={() => setShowReply((prev) => !prev)}>
          {showReply ? 'Hide' : 'Reply'}
        </button>

        <button
          className="btn secondary"
          onClick={() =>
            handleEdit(
              comment.id,
              isEdit,
              setIsEdit,
              commentData,
              setCommentData,
              commentText
            )
          }
        >
          {isEdit ? 'Save' : 'Edit'}
        </button>

        <button
          className="btn danger"
          onClick={() => handleDelete(comment.id, commentData, setCommentData)}
        >
          Delete
        </button>
      </div>

      {showReply && (
        <div className="replyBox">
          <input
            className="input"
            type="text"
            value={inputText}
            placeholder="Write a reply..."
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            className="btn primary"
            onClick={() =>
              handleSubmit(setChildrenData, inputText, setInputText)
            }
            disabled={!inputText.length}
          >
            Reply
          </button>

          <div className="children">
            {childrenData.map((child) => (
              <Comment
                key={child.id}
                comment={child}
                commentData={childrenData}
                setCommentData={setChildrenData}
                handleSubmit={handleSubmit}
                handleDelete={handleDelete}
                handleEdit={handleEdit}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(Comment);
