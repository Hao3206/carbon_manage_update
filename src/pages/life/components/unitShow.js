export const getParentsByLabel = (list, label) => {
    for (let i in list) {
      if (list[i].label == label) {//这里的list[i].id中的id根据你的需求可进行改变
        //查询到就返回该数组对象的value
        return [list[i].label];
      }
      if (list[i].children) {
        let node = getParentsByLabel(list[i].children, label);
        if (node !== undefined) {
          //查询到把父节把父节点加到数组前面
          node.unshift(list[i].label);
          return node;
        }
      }
    }
}