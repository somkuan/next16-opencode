import { User } from "@/types/user";

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <div className="bg-card border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          <span className="text-primary font-semibold">
            {user.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <h3 className="font-semibold text-foreground">{user.name}</h3>
          <p className="text-sm text-muted-foreground">@{user.username}</p>
        </div>
      </div>
      
      <div className="space-y-2">
        <p className="text-sm text-foreground">
          <span className="font-medium">Email:</span> {user.email}
        </p>
        
        {user.phone && (
          <p className="text-sm text-foreground">
            <span className="font-medium">Phone:</span> {user.phone}
          </p>
        )}
        
        {user.website && (
          <p className="text-sm text-foreground">
            <span className="font-medium">Website:</span> {user.website}
          </p>
        )}
        
        {user.company && (
          <p className="text-sm text-foreground">
            <span className="font-medium">Company:</span> {user.company.name}
          </p>
        )}
        
        {user.address && (
          <div className="text-sm text-foreground">
            <span className="font-medium">Address:</span>
            <p className="text-muted-foreground">
              {user.address.street}, {user.address.city}, {user.address.zipcode}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}