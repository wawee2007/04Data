
-- Add bookingCode temporarily as nullable
ALTER TABLE `bookings`
ADD COLUMN `bookingCode` VARCHAR(20) NULL;

-- Fill unique booking codes for existing records
UPDATE `bookings`
SET `bookingCode` = CASE `id`
    WHEN 1 THEN 'BK001'
    WHEN 2 THEN 'BK002'
    WHEN 3 THEN 'BK003'
    WHEN 4 THEN 'BK004'
    WHEN 5 THEN 'BK005'
    WHEN 6 THEN 'BK006'
    WHEN 7 THEN 'BK007'
    WHEN 8 THEN 'BK008'
    WHEN 9 THEN 'BK009'
    WHEN 10 THEN 'BK010'
END
WHERE `id` BETWEEN 1 AND 10;

-- Make bookingCode required
ALTER TABLE `bookings`
MODIFY COLUMN `bookingCode` VARCHAR(20) NOT NULL;

-- Add unique constraint
CREATE UNIQUE INDEX `bookings_bookingCode_key`
ON `bookings`(`bookingCode`);
