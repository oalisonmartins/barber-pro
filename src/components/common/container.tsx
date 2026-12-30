interface ContainerProps {
  children: React.ReactNode;
}

export function Container({ children }: ContainerProps) {
  return <main className="flex size-full flex-col">{children}</main>;
}
