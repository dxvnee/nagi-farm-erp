using Microsoft.EntityFrameworkCore;
using NagiFarm.Api.Models;

namespace NagiFarm.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Harvest> Harvests => Set<Harvest>();
    public DbSet<HarvestItem> HarvestItems => Set<HarvestItem>();
    public DbSet<Sell> Sells => Set<Sell>();
    public DbSet<SellItem> SellItems => Set<SellItem>();
    public DbSet<Buyer> Buyers => Set<Buyer>();
    public DbSet<ExpenseTemplate> ExpenseTemplates => Set<ExpenseTemplate>();
    public DbSet<Expense> Expenses => Set<Expense>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(e =>
        {
            e.ToTable("users", t => t.HasCheckConstraint("ck_users_role", "role IN ('owner', 'worker')"));

            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(x => x.Name).IsRequired().HasMaxLength(100);
            e.Property(x => x.Username).IsRequired().HasMaxLength(50);
            e.HasIndex(x => x.Username).IsUnique();
            e.Property(x => x.PasswordHash).IsRequired();
            e.Property(x => x.Role).IsRequired().HasMaxLength(20).HasDefaultValue("worker");
            e.Property(x => x.IsActive).IsRequired().HasDefaultValue(true);
            e.Property(x => x.CreatedAt).IsRequired().HasDefaultValueSql("now()");
            e.Property(x => x.UpdatedAt).IsRequired().HasDefaultValueSql("now()");
        });

        modelBuilder.Entity<Harvest>(e =>
        {
            e.ToTable("harvests");

            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(x => x.HarvestDate).IsRequired();
            e.Property(x => x.BlockId).HasMaxLength(50);
            e.Property(x => x.Notes).HasMaxLength(500);
            e.Property(x => x.TotalWeightKg).HasPrecision(10, 2);
            e.Property(x => x.TotalFruitCount).HasDefaultValue(0);
            e.Property(x => x.CreatedAt).IsRequired().HasDefaultValueSql("now()");
            e.Property(x => x.UpdatedAt).IsRequired().HasDefaultValueSql("now()");

            e.HasMany(x => x.Items)
                .WithOne(x => x.Harvest)
                .HasForeignKey(x => x.HarvestId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<HarvestItem>(e =>
        {
            e.ToTable("harvest_items");

            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(x => x.Grade).IsRequired().HasMaxLength(10);
            e.Property(x => x.WeightKg).HasPrecision(10, 2);
            e.Property(x => x.FruitCount).HasDefaultValue(0);
        });

        modelBuilder.Entity<Sell>(e =>
        {
            e.ToTable("sells");

            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(x => x.SellDate).IsRequired();
            e.Property(x => x.BuyerId).HasMaxLength(100);
            e.Property(x => x.Notes).HasMaxLength(500);
            e.Property(x => x.TotalWeightKg).HasPrecision(10, 2);
            e.Property(x => x.Discount).HasPrecision(10, 2).HasDefaultValue(0);
            e.Property(x => x.DeliveryFee).HasPrecision(10, 2).HasDefaultValue(0);
            e.Property(x => x.TotalPrice).HasPrecision(12, 2).HasDefaultValue(0);
            e.Property(x => x.Channel).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.Status).HasConversion<string>().HasMaxLength(20);
            e.Property(x => x.CreatedAt).IsRequired().HasDefaultValueSql("now()");
            e.Property(x => x.UpdatedAt).IsRequired().HasDefaultValueSql("now()");

            e.HasMany(x => x.Items)
                .WithOne(x => x.Sell)
                .HasForeignKey(x => x.SellId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<SellItem>(e =>
        {
            e.ToTable("sell_items");

            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(x => x.Grade).IsRequired().HasMaxLength(10);
            e.Property(x => x.WeightKg).HasPrecision(10, 2);
            e.Property(x => x.PricePerKg).HasPrecision(10, 2);
            e.Property(x => x.TotalPrice).HasPrecision(12, 2);
        });

        modelBuilder.Entity<Buyer>(e =>
        {
            e.ToTable("buyers");

            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(x => x.Name).IsRequired().HasMaxLength(100);
            e.Property(x => x.PhoneNumber).HasMaxLength(20);
            e.Property(x => x.Address).HasMaxLength(500);
            e.Property(x => x.CreatedAt).IsRequired().HasDefaultValueSql("now()");
            e.Property(x => x.UpdatedAt).IsRequired().HasDefaultValueSql("now()");
        });

        modelBuilder.Entity<ExpenseTemplate>(e =>
        {
            e.ToTable("expense_templates");

            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(x => x.Description).IsRequired().HasMaxLength(200);
            e.Property(x => x.Category).IsRequired().HasMaxLength(100);
            e.Property(x => x.CostType).IsRequired().HasMaxLength(20).HasDefaultValue("Variable");
            e.Property(x => x.UnitPrice).HasPrecision(12, 2).HasDefaultValue(0);
            e.Property(x => x.Unit).IsRequired().HasMaxLength(30).HasDefaultValue("unit");
            e.Property(x => x.CreatedAt).IsRequired().HasDefaultValueSql("now()");
        });

        modelBuilder.Entity<Expense>(e =>
        {
            e.ToTable("expenses");
            e.Property(e => e.Id).HasDefaultValueSql("gen_random_uuid()");
            e.Property(e => e.CreatedAt).HasDefaultValueSql("now()");
        });
    }
}
