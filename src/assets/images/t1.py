import os

# 假设你的图片存放在这个路径
directory = '/Users/hao/Project/进行中项目/temp-manage-webnew/temp-manage-web/src/assets/images/'
# 遍历指定目录
for filename in os.listdir(directory):
    print(filename)
    if filename.startswith("附件1.1 欧盟碳关税通讯表格填报指南_") and filename.endswith(".png"):
        # 提取编号部分
        number = filename.split('_')[-1]
        # 生成新的文件名
        new_filename = f'tgs_{number}'
        # 获取完整的旧文件路径和新文件路径
        old_path = os.path.join(directory, filename)
        new_path = os.path.join(directory, new_filename)
        # 重命名文件
        os.rename(old_path, new_path)
        print(f'Renamed "{filename}" to "{new_filename}"')

print("All files have been renamed.")

