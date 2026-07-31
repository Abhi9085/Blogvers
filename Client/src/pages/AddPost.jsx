import React from 'react'
import { PostForm, Container } from '../components/index'

function AddPost() {
  return (
    <div className="py-8 min-h-[calc(100vh-80px)] bg-gray-50 dark:bg-gray-900/50 transition-colors duration-200">
      <Container>
        <PostForm />
      </Container>
    </div>
  )
}

export default AddPost