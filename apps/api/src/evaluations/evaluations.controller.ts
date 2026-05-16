import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUser as CurrentUserType } from '../common/current-user.decorator';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { AssessmentAttemptDto } from './dto/evaluations.dto';
import { EvaluationsService } from './evaluations.service';

@ApiBearerAuth()
@ApiTags('evaluations')
@UseGuards(JwtAuthGuard)
@Controller('lessons/:lessonId/assessments')
export class EvaluationsController {
  constructor(private readonly evaluations: EvaluationsService) {}

  /** SRS: RF-66, RF-73 a RF-86 */
  @Post('attempt')
  attempt(@CurrentUser() user: CurrentUserType, @Param('lessonId') lessonId: string, @Body() dto: AssessmentAttemptDto) {
    return this.evaluations.attempt(user.id, lessonId, dto);
  }
}
