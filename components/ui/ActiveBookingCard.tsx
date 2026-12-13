import React from 'react';
import { BookingCard } from './BookingCard';

export const ActiveBookingCard = ({
  booking,
  onPress,
}: {
  booking: any;
  onPress: () => void;
}) => <BookingCard booking={booking} compact onPress={onPress} />;
