import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';
import { 
  getConversations, 
  getConversationById, 
  createConversation, 
  updateConversation, 
  deleteConversation,
  addMemberToGroup,
  addBotToGroup,
  addTagToConversation,
  removeTagFromConversation,
  getBotRoles,
  getConversationByIdValidation,
  addTagToConversationValidation,
  removeTagFromConversationValidation,
  createConversationValidation,
  updateConversationValidation,
  deleteConversationValidation,
  addMemberToGroupValidation,
  addBotToGroupValidation
} from '../controllers/conversationController';

const router = Router();

// 注意：具体路由必须放在参数路由之前，否则会被错误匹配
router.get('/bots/roles', authenticateToken, getBotRoles);
router.get('/', authenticateToken, getConversations);
router.post('/', createConversationValidation, authenticateToken, createConversation);
router.get('/:id', getConversationByIdValidation, authenticateToken, getConversationById);
router.put('/:id', updateConversationValidation, authenticateToken, updateConversation);
router.delete('/:id', deleteConversationValidation, authenticateToken, deleteConversation);
router.post('/:id/members', addMemberToGroupValidation, authenticateToken, addMemberToGroup);
router.post('/:id/bots', addBotToGroupValidation, authenticateToken, addBotToGroup);
router.post('/:id/tags', addTagToConversationValidation, authenticateToken, addTagToConversation);
router.delete('/:id/tags', removeTagFromConversationValidation, authenticateToken, removeTagFromConversation);

export default router;