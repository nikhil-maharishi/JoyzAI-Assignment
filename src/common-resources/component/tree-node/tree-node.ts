import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tree-node',
  imports: [],
  templateUrl: './tree-node.html',
  styleUrl: './tree-node.scss'
})
export class TreeNode {
  @Input() node!: tree;
}
