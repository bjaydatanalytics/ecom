"use client"

import useSeller from '@/hooks/useSeller';
import useSidebar from '@/hooks/useSidebar';
import Box from '../box';
import { usePathname } from 'next/navigation';
import React, { useEffect } from 'react';  
import { sidebar } from './sidebar.styles';
import Link from 'next/link';
import Logo from '../.../../../../../../../apps/seller-ui/src/assets/svgs/logo';
import SidebarItem from './siderbar.item';
import Home from "../../../assets/icons/home"
import SidebarMenu from './sidebars.menu';
import { BellPlus, BellRing,  CalendarPlus, ListOrdered, LogOut, Mail, PackageSearch, Settings, SquarePlus, TicketPercent } from 'lucide-react';
import Payment from '@/assets/icons/payment';


const SidebarBarWrapper = () => {
  const {activeSidebar,setActiveSidebar} = useSidebar();
  const pathName = usePathname();
  const {seller} = useSeller();


console.log(seller);
  useEffect(() => {
    setActiveSidebar(pathName);
  }, [pathName,setActiveSidebar])

  const getIconColor = (route:string) => activeSidebar == route ? "#0085ff" : "#969696"

  return (
    <Box
      style={{
        minHeight: "100%",
        zIndex: 202,
        padding: "8px",
      }}
      className= "Sidebar-wrapper"
      >
        
        <sidebar.Header>
          <Box>
            <Link href ={"/"} className= "flex justify-center text-center gap-2">
            <Logo />
            <Box>
              <h3 className="text-xl font-medium text-[#ecedee]">
              {seller?.shop?.name}
              </h3>
              <h5 className='font-medium text-xs text-[#ecedeecf] whitespace-nowrap overflow-hidden text-ellipsis max-w-[170px]'>
                {seller?.shop?.address}

              </h5>
            </Box>
            </Link>
          </Box>
          </sidebar.Header>
          <div className='block my-3 h-full'>
            <sidebar.Body className="body sidebar">
              <SidebarItem
              title='Dashboard'
              icon={<Home fill={getIconColor("/dashboard")}  />}
              isActive={activeSidebar == "/dashboard"}
              href='/dashboard'
              />
              <div className="mt-2  block">
                <SidebarMenu title="Main Menu">
                <SidebarItem
                isActive={activeSidebar == "/dashboard/orders"}
                title="Orders"
                href="/dashboard/orders"
              icon={<ListOrdered size={26} color={getIconColor("/dashboard/orders")} />
              }   
          />
          <SidebarItem
                isActive={activeSidebar == "/payments"}
                title="Payments"
                href="/dashboard/payments"
              icon={<Payment fill={getIconColor("/dashboard/payments")} />
              }   
          />
          </SidebarMenu>
          <SidebarMenu title="Product">
                <SidebarItem
                isActive={activeSidebar == "/dashboard/create-product"}
                title="Create-Product"
                href="/dashboard/Create-Product"
              icon={<SquarePlus size={24} color={getIconColor("/dashboard/create-product")} />
              }   
          />
                <SidebarItem
                isActive={activeSidebar == "/dashboard/all-products"}
                title="All Product"
                href="/dashboard/all-products"
              icon={<PackageSearch size={22} color={getIconColor("/dashboard/all-products")} />
              }   
          />
           </SidebarMenu>
          <SidebarMenu title="Events">
                <SidebarItem
                isActive={activeSidebar == "/dashboard/create-event"}
                title="Create event"
                href="/dashboard/create-event"
              icon={<CalendarPlus size={24} color={getIconColor("/dashboard/create-event")} />
              } 
              />
              <SidebarItem
                isActive={activeSidebar == "/dashboard/all-events"}
                title="All events"
                href="/dashboard/all events"
              icon={<BellPlus size={22} color={getIconColor("/dashboard/create-events")} />
              }   
          />
          </SidebarMenu>
          <SidebarMenu title="Controllers">
                <SidebarItem
                isActive={activeSidebar == "/dashboard/inbox"}
                title="inbox"
                href="/dashboard/inbox"
              icon={<Mail size={20} color={getIconColor("/dashboard/inbox")} />
              } 
              />
                <SidebarItem
                isActive={activeSidebar == "/dashboard/settings"}
                title="Settings"
                href="/dashboard/settings"
              icon={<Settings size={22} color={getIconColor("/dashboard/settings")} />
              } 
              />
              <SidebarItem
                isActive={activeSidebar == "/dashboard/notification"}
                title="Notification"
                href="/dashboard/notification"
              icon={<BellRing size={24} color={getIconColor("/dashboard/notification")} />
              } 
              />
              </SidebarMenu>
              <SidebarMenu title="Extras">
                <SidebarItem
                isActive={activeSidebar == "/dashboard/discount-codes"}
                title="Discount-codes"
                href="/dashboard/discount-codes"
              icon={<TicketPercent size={22} color={getIconColor("/dashboard/discount-codes")} />
              } 
              />
              <SidebarItem
                isActive={activeSidebar == "/logout"}
                title="Logout"
                href="/"
              icon={<LogOut size={20} color={getIconColor("/logout")} />
              } 
              />

          
          </SidebarMenu>
          </div>

              </sidebar.Body>

          </div>
    </Box>  
  );

};

export default SidebarBarWrapper;
