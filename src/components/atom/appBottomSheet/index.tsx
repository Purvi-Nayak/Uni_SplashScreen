import React, { ReactElement, forwardRef, memo, useMemo } from 'react';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';

import { useBottomSheetBackHandler } from './useBottomSheetBackHandler';
import { AppBottomSheetProps } from './types';
import useStyles from './styles';

const AppBottomSheet = forwardRef(
  (
    { height, children, ...rest }: AppBottomSheetProps,
    ref: any,
  ): ReactElement => {
    const styles = useStyles();

    const snapPoints = useMemo((): string[] | number[] => height, [height]);

    // const { handleSheetPositionChange } = useBottomSheetBackHandler(ref);

    return (
      <BottomSheet
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        // onChange={handleSheetPositionChange}
        backgroundStyle={styles.backgroundStyle}
        enablePanDownToClose={false}
        handleStyle={styles.handleStyle}
        handleIndicatorStyle={styles.handleIndicatorStyle}
        {...rest}
      >
        <BottomSheetView style={{ flex: 1 }}>{children}</BottomSheetView>
      </BottomSheet>
    );
  },
);

export default memo(AppBottomSheet);
