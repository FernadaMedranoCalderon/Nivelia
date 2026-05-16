import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUser as CurrentUserType } from '../common/current-user.decorator';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { LessonsService } from './lessons.service';

@ApiBearerAuth()
@ApiTags('lessons')
@UseGuards(JwtAuthGuard)
@Controller('lessons')
export class LessonsController {
  constructor(private readonly lessons: LessonsService) {}

  /** SRS: RF-63, RF-64, RF-65 */
  @Get(':id')
  get(@CurrentUser() user: CurrentUserType, @Param('id') id: string) {
    return this.lessons.get(user.id, id);
  }

  /** SRS: RF-71, RF-72 */
  @Post(':id/complete')
  complete(@CurrentUser() user: CurrentUserType, @Param('id') id: string) {
    return this.lessons.complete(user.id, id);
  }
}
