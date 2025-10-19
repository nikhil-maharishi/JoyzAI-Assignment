import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TreeNode } from "../common-resources/component/tree-node/tree-node";



@Component({
  selector: 'app-root',
  imports: [CommonModule, TreeNode],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('JoyzAI-assignment');

  tree = {
    "a": ["b", "c"],
    "b": ["d", "e"],
    "c": ["f", "g"],
    "e": ["h", "i"],
    "f": ["j", "k"]
  };

  treeArr: any[] = []

  ngOnInit(): void {
    this.treeArr = this.createTreeData(this.tree)
  }

  createTreeData(tree: Record<string, string[]>) {
    const nodes: Record<string, tree> = {};
    const childrenSet = new Set<string>();

    for (let key in tree) {
      if (!nodes[key]) nodes[key] = { name: key };
      const childrens = tree[key];
      nodes[key].children = childrens.map(child => {
        childrenSet.add(child);
        if (!nodes[child]) nodes[child] = { name: child };
        return nodes[child];
      });
    }
    const mainNode = Object.keys(nodes)
      .filter(name => !childrenSet.has(name))
      .map(name => nodes[name]);

    return mainNode;
  }


}
