
import Task from '../models/Task.js'

// Create Task
export const createTask = async (req, res) => {
  try {
    const { title, description, status, color,tag  } = req.body

    // Validate title
    if (!title) {
      return res.status(400).json({
        message: 'Task title is required'
      })
    }

    // Create new task
    const task = await Task.create({
      title,
      description,
      status,
       color ,
       tag,
      user: req.user.id
    })

    res.status(201).json({
      message: 'Task created successfully',
      task
    })

  } catch (error) {
    res.status(500).json({
      message: 'Task creation failed',
      error: error.message
    })
  }
}

// Get All Tasks

export const getTasks = async (req, res) => {
  try {
    const { search, status } = req.query

    const filter = {
      user: req.user.id
    }

    // Search by title
    if (search) {
      filter.title = {
        $regex: search,
        $options: 'i'
      }
    }

    // Filter by status
    if (status) {
      filter.status = status
    }

    const tasks = await Task.find(filter)
      .sort({ createdAt: -1 })

    res.status(200).json({
      message: 'Tasks fetched successfully',
      count: tasks.length,
      tasks
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch tasks',
      error: error.message
    })
  }
}



export const updateTask = async (req, res) => {
  try {
    const { title, description, status } = req.body

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      {
        title,
        description,
        status
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      })
    }

    res.status(200).json({
      message: 'Task updated successfully',
      task
    })

  } catch (error) {
    res.status(500).json({
      message: 'Task update failed',
      error: error.message
    })
  }
}

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    })

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      })
    }

    res.status(200).json({
      message: 'Task deleted successfully'
    })

  } catch (error) {
    res.status(500).json({
      message: 'Task deletion failed',
      error: error.message
    })
  }
}
