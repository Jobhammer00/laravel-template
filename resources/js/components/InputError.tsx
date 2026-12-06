export default function InputError({ message }: { message?: string }) {
    return (
        <div hidden={!message}>
            <p className="text-sm text-red-600 dark:text-red-500">{message}</p>
        </div>
    );
}
