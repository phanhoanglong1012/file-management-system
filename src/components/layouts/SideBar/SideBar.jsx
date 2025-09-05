import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  ArchiveBoxIcon,
  BellIcon,
  Cog8ToothIcon,
  DocumentIcon,
  FilmIcon,
  FolderIcon,
  HomeIcon,
  MusicalNoteIcon,
  PhotoIcon,
  QuestionMarkCircleIcon,
  Square2StackIcon,
  TrashIcon,
  UserGroupIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  UsersIcon,
  ClipboardDocumentIcon,
} from "@heroicons/react/24/outline";

import {
  HomeIcon as HomeIconSolid,
  ClipboardDocumentIcon as ClipboardDocumentIconSolid,
  BellIcon as BellIconSolid,
  Square2StackIcon as Square2StackIconSolid,
  UsersIcon as UsersIconSolid,
  DocumentIcon as DocumentIconSolid,
  PhotoIcon as PhotoIconSolid,
  FilmIcon as FilmIconSolid,
  MusicalNoteIcon as MusicalNoteIconSolid,
  ArchiveBoxIcon as ArchiveBoxIconSolid,
  FolderIcon as FolderIconSolid,
  UserGroupIcon as UserGroupIconSolid,
  TrashIcon as TrashIconSolid,
  Cog8ToothIcon as Cog8ToothIconSolid,
  QuestionMarkCircleIcon as QuestionMarkCircleIconSolid,
} from "@heroicons/react/24/solid";

const SideBar = ({ setCurrentPage }) => {
  const [showWorkspaces, setShowWorkspaces] = useState(true);
  const [showCategories, setShowCategories] = useState(true);

  const mainItems = [
    {
      name: "Trang chủ",
      path: "/Home",
      iconDefault: HomeIcon,
      iconActive: HomeIconSolid,
    },
    {
      name: "Tài liệu của tôi",
      path: "/MyDocument",
      iconDefault: ClipboardDocumentIcon,
      iconActive: ClipboardDocumentIconSolid,
    },
    {
      name: "Thông báo",
      path: "/Notification",
      iconDefault: BellIcon,
      iconActive: BellIconSolid,
    },
  ];

  const workspaces = [
    {
      name: "Workspace A",
      path: "/WorkspaceA",
      iconDefault: UsersIcon,
      iconActive: UsersIconSolid,
    },
    {
      name: "Workspace B",
      path: "/WorkspaceB",
      iconDefault: UsersIcon,
      iconActive: UsersIconSolid,
    },
  ];

  const categories = [
    {
      name: "Tài liệu",
      path: "/Document",
      iconDefault: DocumentIcon,
      iconActive: DocumentIconSolid,
    },
    {
      name: "Hình",
      path: "/Image",
      iconDefault: PhotoIcon,
      iconActive: PhotoIconSolid,
    },
    {
      name: "Video",
      path: "/Video",
      iconDefault: FilmIcon,
      iconActive: FilmIconSolid,
    },
    {
      name: "Âm thanh",
      path: "/Audio",
      iconDefault: MusicalNoteIcon,
      iconActive: MusicalNoteIconSolid,
    },
    {
      name: "Tệp nén",
      path: "/Archive",
      iconDefault: ArchiveBoxIcon,
      iconActive: ArchiveBoxIconSolid,
    },
    {
      name: "Thư mục",
      path: "/Folder",
      iconDefault: FolderIcon,
      iconActive: FolderIconSolid,
    },
    {
      name: "Chia sẻ",
      path: "/Shared",
      iconDefault: UserGroupIcon,
      iconActive: UserGroupIconSolid,
    },
    {
      name: "Thùng rác",
      path: "/RecycleBin",
      iconDefault: TrashIcon,
      iconActive: TrashIconSolid,
    },
  ];

  const bottomItems = [
    {
      name: "Cài đặt",
      path: "/Setting",
      iconDefault: Cog8ToothIcon,
      iconActive: Cog8ToothIconSolid,
    },
    {
      name: "Trợ giúp",
      path: "/Support",
      iconDefault: QuestionMarkCircleIcon,
      iconActive: QuestionMarkCircleIconSolid,
    },
  ];

  return <div></div>;
};

export default SideBar;
