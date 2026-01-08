import { NextRequest, NextResponse } from "next/server";
import { User } from "@/types/user";

const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    username: "johndoe",
    phone: "+1-555-0123",
    website: "johndoe.dev",
    company: {
      name: "Tech Solutions Inc.",
      catchPhrase: "Innovating tomorrow",
      bs: "synergize scalable solutions"
    },
    address: {
      street: "123 Main St",
      suite: "Apt 4B",
      city: "San Francisco",
      zipcode: "94102",
      geo: {
        lat: "37.7749",
        lng: "-122.4194"
      }
    }
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    username: "janesmith",
    phone: "+1-555-0124",
    website: "janesmith.io",
    company: {
      name: "Creative Agency",
      catchPhrase: "Design with purpose",
      bs: "empower brand experiences"
    },
    address: {
      street: "456 Oak Ave",
      suite: "Suite 200",
      city: "New York",
      zipcode: "10001",
      geo: {
        lat: "40.7128",
        lng: "-74.0060"
      }
    }
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    username: "mikej",
    phone: "+1-555-0125",
    website: "mikejohnson.tech",
    company: {
      name: "Data Systems",
      catchPhrase: "Data-driven decisions",
      bs: "leverage cloud infrastructure"
    },
    address: {
      street: "789 Pine Rd",
      suite: "Floor 5",
      city: "Austin",
      zipcode: "78701",
      geo: {
        lat: "30.2672",
        lng: "-97.7431"
      }
    }
  }
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get("id");

  if (id) {
    const user = mockUsers.find(u => u.id === id);
    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      data: user
    });
  }

  await new Promise(resolve => setTimeout(resolve, 1000));

  return NextResponse.json({
    success: true,
    data: mockUsers,
    total: mockUsers.length
  });
}