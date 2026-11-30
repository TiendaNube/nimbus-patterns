import React, { useCallback, useRef } from "react";

import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

type Cleanup = () => void;
type ConsumerRef<T> = React.Ref<T> | undefined;

/** Callback refs may return a cleanup function from React 19 on. */
const SUPPORTS_REF_CLEANUP = Number.parseInt(React.version, 10) >= 19;

/** Sets a consumer ref; returns the cleanup a callback ref may hand back. */
const assignRef = <T>(ref: ConsumerRef<T>, node: T | null): Cleanup | null => {
  if (typeof ref === "function") {
    const cleanup: unknown = ref(node);
    return SUPPORTS_REF_CLEANUP && typeof cleanup === "function"
      ? (cleanup as Cleanup)
      : null;
  }
  if (ref) {
    Object.assign(ref, { current: node });
  }
  return null;
};

/**
 * Attaches an internal callback ref and a consumer ref to the same element.
 * The consumer ref follows the semantics of the running React version:
 * object refs are set and cleared, callback refs are called with the element
 * and then with `null`, or with their cleanup function when they return one
 * (React 19). Replacing the consumer ref releases the previous one and
 * attaches the new one without detaching the internal ref.
 */
export const useMergedRefs = <T>(
  internalRef: (node: T | null) => void,
  consumerRef: ConsumerRef<T>
) => {
  const nodeRef = useRef<T | null>(null);
  const attachedRef = useRef<ConsumerRef<T>>(consumerRef);
  const cleanupRef = useRef<Cleanup | null>(null);

  const attach = useCallback((ref: ConsumerRef<T>, node: T) => {
    cleanupRef.current = assignRef(ref, node);
  }, []);

  const release = useCallback((ref: ConsumerRef<T>) => {
    const cleanup = cleanupRef.current;
    cleanupRef.current = null;
    if (cleanup) {
      cleanup();
    } else {
      assignRef(ref, null);
    }
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (attachedRef.current === consumerRef) return;
    if (nodeRef.current) release(attachedRef.current);
    attachedRef.current = consumerRef;
    if (nodeRef.current) attach(consumerRef, nodeRef.current);
  }, [consumerRef, attach, release]);

  return useCallback(
    (node: T | null) => {
      internalRef(node);
      if (node) {
        nodeRef.current = node;
        attach(attachedRef.current, node);
      } else if (nodeRef.current) {
        release(attachedRef.current);
        nodeRef.current = null;
      }
    },
    [internalRef, attach, release]
  );
};
