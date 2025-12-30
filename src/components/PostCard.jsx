import { Card, CardContent, Typography, CardActions, Button, Chip, Box } from "@mui/material";
import { Edit, Delete, Person } from "@mui/icons-material";
import { format } from 'date-fns';

export default function PostCard({ post, onEdit, onDelete, isOwner }) {
  return (
    <Card sx={{ mb: 2, borderRadius: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold', flexGrow: 1 }}>
            {post.title}
          </Typography>
          <Chip
            icon={<Person />}
            label={post.author.email}
            size="small"
            variant="outlined"
            sx={{ ml: 1 }}
          />
        </Box>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
          {post.content}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Created: {format(new Date(post.createdAt), 'PPP')}
          {post.updatedAt !== post.createdAt && (
            <> • Updated: {format(new Date(post.updatedAt), 'PPP')}</>
          )}
        </Typography>
      </CardContent>

      {isOwner && (
        <CardActions sx={{ justifyContent: 'flex-end', px: 2, pb: 2 }}>
          <Button
            size="small"
            startIcon={<Edit />}
            onClick={() => onEdit(post)}
            sx={{ mr: 1 }}
          >
            Edit
          </Button>
          <Button
            size="small"
            color="error"
            startIcon={<Delete />}
            onClick={() => onDelete(post._id)}
          >
            Delete
          </Button>
        </CardActions>
      )}
    </Card>
  );
}