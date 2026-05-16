import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUser as CurrentUserType } from '../common/current-user.decorator';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { CreateSourceDto } from './dto/sources.dto';
import { SourcesService } from './sources.service';

@ApiBearerAuth()
@ApiTags('sources')
@UseGuards(JwtAuthGuard)
@Controller('routes/:routeId/sources')
export class SourcesController {
  constructor(private readonly sources: SourcesService) {}

  /** SRS: RF-21 a RF-32, RF-46 */
  @Post()
  create(@CurrentUser() user: CurrentUserType, @Param('routeId') routeId: string, @Body() dto: CreateSourceDto) {
    return this.sources.create(user.id, routeId, dto);
  }

  /** SRS: RF-25 */
  @Get()
  list(@CurrentUser() user: CurrentUserType, @Param('routeId') routeId: string) {
    return this.sources.list(user.id, routeId);
  }
}
