import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div>
      <h1>Landing Page Builder - BASE</h1>
      <p>Welcome to the BASE project</p>
    </div>
  )
}
