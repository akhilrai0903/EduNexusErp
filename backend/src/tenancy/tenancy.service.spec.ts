import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { TenancyService } from './tenancy.service';
import { Tenant } from './entities/tenant.entity';
import { School } from './entities/school.entity';
import { Subscription } from './entities/subscription.entity';
import { SubscriptionStatus } from './enums/subscription-status.enum';
import { SubscriptionPlan } from './enums/subscription-plan.enum';

describe('TenancyService', () => {
  let service: TenancyService;
  let tenantRepository: Repository<Tenant>;
  let schoolRepository: Repository<School>;
  let subscriptionRepository: Repository<Subscription>;

  const mockTenant = {
    id: 'tenant-1',
    name: 'Test Tenant',
    subdomain: 'test',
    domain: 'test.com',
    contactEmail: 'test@test.com',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockSchool = {
    id: 'school-1',
    tenantId: 'tenant-1',
    name: 'Test School',
    address: 'Test Address',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockSubscription = {
    id: 'sub-1',
    tenantId: 'tenant-1',
    plan: SubscriptionPlan.STANDARD,
    status: SubscriptionStatus.ACTIVE,
    studentLimit: 500,
    staffLimit: 50,
    storageLimit: 20,
    features: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TenancyService,
        {
          provide: getRepositoryToken(Tenant),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            softDelete: jest.fn(),
            createQueryBuilder: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(School),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            softDelete: jest.fn(),
            createQueryBuilder: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Subscription),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            count: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<TenancyService>(TenancyService);
    tenantRepository = module.get<Repository<Tenant>>(getRepositoryToken(Tenant));
    schoolRepository = module.get<Repository<School>>(getRepositoryToken(School));
    subscriptionRepository = module.get<Repository<Subscription>>(getRepositoryToken(Subscription));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createTenant', () => {
    it('should create a new tenant', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(null);
      jest.spyOn(tenantRepository, 'create').mockReturnValue(mockTenant as any);
      jest.spyOn(tenantRepository, 'save').mockResolvedValue(mockTenant as any);

      const result = await service.createTenant({
        name: 'Test Tenant',
        subdomain: 'test',
        domain: 'test.com',
        contactEmail: 'test@test.com',
      });

      expect(result).toEqual(mockTenant);
      expect(tenantRepository.save).toHaveBeenCalled();
    });

    it('should throw ConflictException if subdomain exists', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(mockTenant as any);

      await expect(
        service.createTenant({
          name: 'Test Tenant',
          subdomain: 'test',
          domain: 'test.com',
          contactEmail: 'test@test.com',
        })
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findOneTenant', () => {
    it('should return a tenant', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(mockTenant as any);

      const result = await service.findOneTenant('tenant-1');

      expect(result).toEqual(mockTenant);
    });

    it('should throw NotFoundException if tenant not found', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(null);

      await expect(service.findOneTenant('tenant-1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('createSchool', () => {
    it('should create a new school', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(mockTenant as any);
      jest.spyOn(schoolRepository, 'create').mockReturnValue(mockSchool as any);
      jest.spyOn(schoolRepository, 'save').mockResolvedValue(mockSchool as any);

      const result = await service.createSchool({
        tenantId: 'tenant-1',
        name: 'Test School',
        address: 'Test Address',
      } as any);

      expect(result).toEqual(mockSchool);
      expect(schoolRepository.save).toHaveBeenCalled();
    });

    it('should throw BadRequestException if tenant is inactive', async () => {
      const inactiveTenant = { ...mockTenant, isActive: false };
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(inactiveTenant as any);

      await expect(
        service.createSchool({
          tenantId: 'tenant-1',
          name: 'Test School',
          address: 'Test Address',
        } as any)
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('createSubscription', () => {
    it('should create a new subscription', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(mockTenant as any);
      jest.spyOn(subscriptionRepository, 'create').mockReturnValue(mockSubscription as any);
      jest.spyOn(subscriptionRepository, 'save').mockResolvedValue(mockSubscription as any);

      const result = await service.createSubscription({
        tenantId: 'tenant-1',
        plan: SubscriptionPlan.STANDARD,
        startDate: new Date(),
        endDate: new Date(),
        amount: 1000,
      } as any);

      expect(result).toEqual(mockSubscription);
      expect(subscriptionRepository.save).toHaveBeenCalled();
    });

    it('should set default limits based on plan', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(mockTenant as any);
      jest.spyOn(subscriptionRepository, 'create').mockReturnValue(mockSubscription as any);
      jest.spyOn(subscriptionRepository, 'save').mockResolvedValue(mockSubscription as any);

      const result = await service.createSubscription({
        tenantId: 'tenant-1',
        plan: SubscriptionPlan.PREMIUM,
        startDate: new Date(),
        endDate: new Date(),
        amount: 5000,
      } as any);

      expect(subscriptionRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          studentLimit: 2000,
          staffLimit: 200,
          storageLimit: 100,
        })
      );
    });
  });

  describe('hasActiveSubscription', () => {
    it('should return true if tenant has active subscription', async () => {
      jest.spyOn(subscriptionRepository, 'findOne').mockResolvedValue(mockSubscription as any);

      const result = await service.hasActiveSubscription('tenant-1');

      expect(result).toBe(true);
    });

    it('should return false if subscription is expired', async () => {
      const expiredSub = {
        ...mockSubscription,
        endDate: new Date('2020-01-01'),
      };
      jest.spyOn(subscriptionRepository, 'findOne').mockResolvedValue(expiredSub as any);
      jest.spyOn(subscriptionRepository, 'save').mockResolvedValue(expiredSub as any);

      const result = await service.hasActiveSubscription('tenant-1');

      expect(result).toBe(false);
    });

    it('should return false if no subscription found', async () => {
      jest.spyOn(subscriptionRepository, 'findOne').mockResolvedValue(null);

      const result = await service.hasActiveSubscription('tenant-1');

      expect(result).toBe(false);
    });
  });

  describe('getTenantStatistics', () => {
    it('should return tenant statistics', async () => {
      jest.spyOn(tenantRepository, 'findOne').mockResolvedValue(mockTenant as any);
      jest.spyOn(schoolRepository, 'find').mockResolvedValue([mockSchool, { ...mockSchool, isActive: false }] as any);
      jest.spyOn(subscriptionRepository, 'findOne').mockResolvedValue(mockSubscription as any);

      const result = await service.getTenantStatistics('tenant-1');

      expect(result).toEqual({
        totalSchools: 2,
        activeSchools: 1,
        hasActiveSubscription: true,
        subscriptionPlan: SubscriptionPlan.STANDARD,
        subscriptionExpiresAt: mockSubscription.endDate,
      });
    });
  });
});
