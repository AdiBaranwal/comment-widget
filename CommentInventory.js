import React, { useState, useEffect } from 'react';
import _uniqueId from 'lodash/uniqueId';
import Comment from './Comment';
import styles from './styles.scss';

const CommentInventory = ({ commentList }) => {
  const [inputText, setInputText] = useState('');
  const [commentData, setCommentData] = useState(commentList);

  useEffect(() => {
    console.log('mounted');
    console.log(commentData);
    return () => {
      console.log('unmounted');
    };
  }, [commentData]);

  const handleSubmit = (setData, inputText, setInputText) => {
    setData((prev) => [
      ...prev,
      {
        text: inputText,
        id: _uniqueId(),
        children: [],
      },
    ]);

    setInputText('');
  };

  const handleDelete = (idx, data, setData) => {
    const newData = data.filter((comment) => comment.id !== idx);
    setData(newData);
  };

  const handleEdit = (idx, isEdit, setIsEdit, data, setData, commentText) => {
    setIsEdit((prev) => !prev);

    if (isEdit) return;

    const newData = data.map((comment) =>
      comment.id === idx ? { ...comment, text: commentText } : comment
    );
    setData(newData);
  };

  return (
    <div className="container">
      <h3 className="title">Comment Inventory</h3>

      <div className="inputBox">
        <input
          className="input"
          type="text"
          value={inputText}
          placeholder="Write a comment..."
          onChange={(e) => setInputText(e.target.value)}
        />
        <button
          className="btn primary"
          onClick={() => handleSubmit(setCommentData, inputText, setInputText)}
          disabled={!inputText.length}
        >
          Comment
        </button>
      </div>

      <div className="commentList">
        {commentData.map((comment) => (
          <Comment
            key={comment.id}
            comment={comment}
            commentData={commentData}
            setCommentData={setCommentData}
            handleSubmit={handleSubmit}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default CommentInventory;
