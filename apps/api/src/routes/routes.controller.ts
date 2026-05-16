import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUser as CurrentUserType } from '../common/current-user.decorator';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { CreateRouteDto, UpdateRouteDto } from './dto/routes.dto';
import { RoutesService } from './routes.service';

@ApiBearerAuth()
@ApiTags('routes')
@UseGuards(JwtAuthGuard)
@Controller('routes')
export class RoutesController {
  constructor(private readonly routes: RoutesService) {}

  /** SRS: RF-12, RF-13, RF-14, RF-15, RF-16, RF-17, RF-20, RF-25, RF-33 */
  @Get()
  list(@CurrentUser() user: CurrentUserType, @Query('page') page = '1', @Query('search') search = '') {
    return this.routes.list(user.id, Number(page), search);
  }

  /** SRS: RF-29, RF-34, RF-36, RF-37, RF-40, RF-41 */
  @Post()
  create(@CurrentUser() user: CurrentUserType, @Body() dto: CreateRouteDto) {
    return this.routes.create(user.id, dto);
  }

  /** SRS: RF-18, RF-60, RF-61, RF-62, RF-63 */
  @Get(':id')
  get(@CurrentUser() user: CurrentUserType, @Param('id') id: string) {
    return this.routes.getById(user.id, id);
  }

  @Patch(':id')
  update(@CurrentUser() user: CurrentUserType, @Param('id') id: string, @Body() dto: UpdateRouteDto) {
    return this.routes.update(user.id, id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: CurrentUserType, @Param('id') id: string) {
    return this.routes.remove(user.id, id);
  }

  /** SRS: RF-42 a RF-59 */
  @Post(':id/generate')
  generate(@CurrentUser() user: CurrentUserType, @Param('id') id: string) {
    return this.routes.generate(user.id, id);
  }

  /** SRS: RF-18, RF-60 a RF-65 */
  @Get(':id/lessons')
  lessons(@CurrentUser() user: CurrentUserType, @Param('id') id: string) {
    return this.routes.getLessons(user.id, id);
  }
}
