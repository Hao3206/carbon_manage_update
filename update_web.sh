#!/bin/bash
npm run build

#定义变量

local_dir="/Users/hao/Project/进行中项目/temp-manage-web11.13/temp-manage-web/dist"
remote_host="101.35.43.81"
remote_user="root"
remote_dir="/var/www/your_frontend"

#备份旧文件夹
ssh "$remote_user@$remote_host" "mv $remote_dir $remote_dir.backup"

#传输文件夹
scp -r "$local_dir" "$remote_user@$remote_host:$remote_dir"

#删除备份文件夹
ssh "$remote_user@$remote_host" "rm -rf $remote_dir.backup"
