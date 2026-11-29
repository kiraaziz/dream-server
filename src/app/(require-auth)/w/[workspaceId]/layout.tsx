"use client"
import { usePathname, useParams } from "next/navigation"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { FlickeringGrid } from "@/components/ui/flickering-grid"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
} from "@/components/ui/sidebar"
import Logo from "@/components/global/Logo"
import { HugeiconsIcon } from "@hugeicons/react"
import {
    Home01Icon,
    FileUploadIcon,
    ComputerTerminal01Icon,
    File01Icon,
    ServerStack01Icon,
    Settings01Icon,
    Key01Icon,
    NetworkIcon,
    Delete02Icon,
    CommandLineIcon,
    Shield01Icon,
    UserGroupIcon,
    GitBranchIcon,
    Github01Icon,
    GitlabIcon,
    Folder01Icon,
    Hammer01Icon,
    Activity01Icon,
    Globe02Icon,
    CodeIcon,
    Analytics01Icon,
    FolderOpenIcon,
    LayoutGridIcon,
    Database01Icon,
    Table01Icon,
    FlashIcon,
} from "@hugeicons/core-free-icons"
import { cn } from "cn"

const routers = [
    {
        groupName: "Overview",
        paths: [
            { name: "home", link: "/", logo: Home01Icon },
            { name: "deploy from file", link: "/deploy/file", logo: FileUploadIcon },
            { name: "cli / cmd", link: "/cmd", logo: ComputerTerminal01Icon },
            { name: "logs", link: "/logs", logo: File01Icon }
        ]
    },
    {
        groupName: "Servers",
        paths: [
            { name: "servers", link: "/servers", logo: ServerStack01Icon },
            { name: "setup", link: "/servers/setup", logo: Settings01Icon },
            { name: "ssh keys", link: "/ssh-key/new", logo: Key01Icon },
            { name: "networking", link: "/servers/networking", logo: NetworkIcon },
            { name: "docker cleanup", link: "/servers/docker/cleanup", logo: Delete02Icon },
            { name: "terminal", link: "/servers/terminal", logo: CommandLineIcon },
            { name: "logs", link: "/servers/logs", logo: File01Icon }
        ]
    },
    {
        groupName: "Platform",
        paths: [
            { name: "auth", link: "/platform/auth", logo: Shield01Icon },
            { name: "members", link: "/platform/members", logo: UserGroupIcon },
            { name: "logs", link: "/platform/logs", logo: File01Icon }
        ]
    },
    {
        groupName: "Providers",
        paths: [
            { name: "providers", link: "/providers", logo: GitBranchIcon },
            { name: "github", link: "/providers/github", logo: Github01Icon },
            { name: "github app", link: "/providers/github/app", logo: Github01Icon },
            { name: "github repos", link: "/providers/github/repos", logo: Github01Icon },
            { name: "gitlab", link: "/providers/gitlab", logo: GitlabIcon },
            { name: "gitbucket", link: "/providers/gitbucket", logo: Folder01Icon },
            { name: "gitea", link: "/providers/gitea", logo: GitBranchIcon }
        ]
    },
    {
        groupName: "Projects",
        paths: [
            { name: "projects", link: "/projects", logo: Folder01Icon },
            { name: "provider", link: "/projects/provider", logo: GitBranchIcon },
            { name: "build strategy", link: "/projects/build", logo: Hammer01Icon },
            { name: "terminal", link: "/projects/terminal", logo: CommandLineIcon },
            { name: "deploy logs", link: "/projects/logs/deploy", logo: File01Icon },
            { name: "runtime logs", link: "/projects/logs/runtime", logo: Activity01Icon },
            { name: "domains", link: "/projects/domains", logo: Globe02Icon },
            { name: "env variables", link: "/projects/env", logo: CodeIcon },
            { name: "monitoring", link: "/projects/monitoring", logo: Analytics01Icon },
            { name: "file system", link: "/projects/files", logo: FolderOpenIcon }
        ]
    },
    {
        groupName: "Templates",
        paths: [
            { name: "templates", link: "/templates", logo: LayoutGridIcon },
            { name: "postgresql", link: "/templates/postgresql", logo: Database01Icon },
            { name: "postgresql tables", link: "/templates/postgresql/tables", logo: Table01Icon },
            { name: "postgresql logs", link: "/templates/postgresql/logs", logo: File01Icon },
            { name: "redis", link: "/templates/redis", logo: FlashIcon },
            { name: "redis keys / data", link: "/templates/redis/data", logo: Database01Icon },
            { name: "redis logs", link: "/templates/redis/logs", logo: File01Icon },
            { name: "mysql", link: "/templates/mysql", logo: Database01Icon },
            { name: "mysql tables", link: "/templates/mysql/tables", logo: Table01Icon },
            { name: "mysql logs", link: "/templates/mysql/logs", logo: File01Icon }
        ]
    }
]

export default function Layout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const { id } = useParams<{ id: string }>()
    const prefix = `/w/${id}`
    const current = pathname.slice(prefix.length) || "/"

    return (
        <div className="h-svh w-svw relative bg-sidebar">
            <SidebarProvider>
                <Sidebar className="border-0!">
                    <SidebarHeader className="pt-4">
                        <Logo />
                    </SidebarHeader>
                    <SidebarContent>
                        {routers.map((group, i) => (
                            <SidebarGroup key={group.groupName}>
                                <SidebarGroupLabel className="uppercase">{group.groupName}</SidebarGroupLabel>
                                <SidebarMenu>
                                    {group.paths.map((item, index) => {
                                        const isActive = index === 1 && i === 0
                                        const href = item.link === "/" ? prefix : `${prefix}${item.link}`
                                        return (
                                            <SidebarMenuItem key={item.link}>
                                                <SidebarMenuButton asChild className={cn(isActive && "overflow-visible bg-linear-to-r from-sidebar-primary/20 via-transparent", "relative")}>
                                                    <a href={href}>
                                                        {isActive && <span className="absolute h-5 w-1 -left-0.5 rounded-full">
                                                            <div className="absolute h-full w-full bg-primary rounded-full blur" />
                                                            <div className="absolute h-full w-full bg-primary rounded-full" />
                                                        </span>}
                                                        <HugeiconsIcon icon={item.logo}  className="scale-110"/>
                                                        <span>{item.name}</span>
                                                    </a>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        )
                                    })}
                                </SidebarMenu>
                            </SidebarGroup>
                        ))}
                    </SidebarContent>
                    <SidebarFooter />
                </Sidebar>
                <main className="w-full overflow-hidden ">
                    <div className="w-full h-16 bg-sidebar flex items-center px-4">
                        <SidebarTrigger />
                    </div>
                    <div className="w-full flex-1  h-[calc(100svh-4rem)] rounded-tl-2xl overflow-auto border-t border-l relative">
                        <div className="top-0 left-0 z-10 absolute h-full w-full p-5">
                            {children}
                        </div>
                        <div className="h-full w-full absolute top-0 left-0 overflow-hidden opacity-60">
                            <div className="absolute h-full w-full bg-linear-to-b from-background via-background to-background/70" />
                            <FlickeringGrid
                                squareSize={5}
                                gridGap={6}
                                color="#ffffff"
                                maxOpacity={0.4}
                                flickerChance={0.2}
                            />
                        </div>
                    </div>
                    <div className="bottom-0 blur w-full scale-105 z-10 opa">
                        <div className="fixed blur-2xl bottom-8 h-7 w-full mx-auto bg-orange-500 left-0 right-0" />
                        <div className="fixed blur-lg bottom-3 h-5 w-full mx-auto bg-orange-300 left-0 right-0" />
                        <div className="fixed blur w-full bottom-0 h-2 mx-auto bg-white left-0 right-0" />
                    </div>
                </main>
            </SidebarProvider>
        </div>
    )
}