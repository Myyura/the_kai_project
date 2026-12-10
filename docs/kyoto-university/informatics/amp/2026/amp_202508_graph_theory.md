---
sidebar_label: 2025年8月実施 専門科目 問題2（グラフ理論）
sidebar_position: 4
tags:
  - Kyoto-University
  - Discrete-Mathematics.Graph-Theory.Connectivity
  - Discrete-Mathematics.Graph-Algorithms.Depth-First-Search
  - Discrete-Mathematics.Graph-Algorithms.Topological-Sort
---
# 京都大学 情報学研究科 情報学専攻 数理工学コース 2025年8月実施 専門科目 問題2（グラフ理論）

## **Author**
祭音Myyura

## **Description**

頂点集合 $V$，枝集合 $A$ を持つ有向グラフ $G=(V,A)$ が与えられたものとする．$V$ に属する頂点の個数を $n$，$A$ に属する枝の本数を $m$ とする．任意の2頂点 $p,q\in V$ について，$p$ から $q$ への有向路が存在するとき，$p\leadsto q$ とする．以下の問いに答えよ．

(i) $G$ に有向閉路が存在するか否かを $O(n+m)$ 時間で判定する手順を示せ．

(ii) 以下の (a),(b),(c) の各条件について，$G$ がその条件を満たすか否かを $O(n+m)$ 時間で判定する手順をそれぞれ示せ．

- (a) どの2頂点 $p,q\in V$（$p\ne q$）についても，$p\leadsto q$ と $q\leadsto p$ の高々一方が成り立つ．
- (b) どの2頂点 $p,q\in V$（$p\ne q$）についても，$p\leadsto q$ と $q\leadsto p$ の両方が成り立つ．
- (c) どの2頂点 $p,q\in V$（$p\ne q$）についても，$p\leadsto q$ と $q\leadsto p$ の少なくとも一方が成り立つ．

### English Translation

Suppose that we are given a directed graph $G=(V,A)$ with a vertex set $V$ and an arc set $A$. We denote by $n$ the number of vertices in $V$ and by $m$ the number of arcs in $A$. For any two vertices $p,q\in V$, we write $p\leadsto q$ if there is a directed path from $p$ to $q$. Answer the following questions.

(i) Show how to decide in $O(n+m)$ time whether there is a directed cycle in $G$ or not.

(ii) For each condition of the following (a), (b) and (c), show how to decide in $O(n+m)$ time whether $G$ satisfies the condition or not.

- (a) For any two vertices $p,q\in V$ ($p\ne q$), at most one of the following conditions holds: $p\leadsto q$ and $q\leadsto p$.
- (b) For any two vertices $p,q\in V$ ($p\ne q$), both $p\leadsto q$ and $q\leadsto p$ hold.
- (c) For any two vertices $p,q\in V$ ($p\ne q$), at least one of the following conditions holds: $p\leadsto q$ and $q\leadsto p$.

### 题目描述

给定有向图 $G=(V,A)$，其中 $V$ 为顶点集，$A$ 为有向边集，$|V|=n$、$|A|=m$。若存在从顶点 $p$ 到顶点 $q$ 的有向路，记作 $p\leadsto q$。

(i) 给出在 $O(n+m)$ 时间内判定 $G$ 是否含有向环的算法。

(ii) 对下列每个条件，分别给出一个 $O(n+m)$ 时间的算法，判定 $G$ 是否满足该条件。

- (a) 对任意不同顶点 $p,q\in V$，$p\leadsto q$ 与 $q\leadsto p$ 至多一个成立。
- (b) 对任意不同顶点 $p,q\in V$，$p\leadsto q$ 与 $q\leadsto p$ 均成立。
- (c) 对任意不同顶点 $p,q\in V$，$p\leadsto q$ 与 $q\leadsto p$ 至少一个成立。

## **Kai**
### (i)
Use depth-first search with three colors.

Each vertex is colored as follows:

- white: not yet discovered;
- gray: discovered but not finished, so it is currently in the DFS recursion stack;
- black: finished.

The algorithm is as follows.

```text
cycle_found = false
for each vertex v in V:
    color[v] = white

for each vertex v in V:
    if color[v] = white:
        DFS(v)

report cycle_found

DFS(u):
    color[u] = gray
    for each arc u -> v:
        if color[v] = gray:
            cycle_found = true
        if color[v] = white:
            DFS(v)
    color[u] = black
```

The running time is $O(n+m)$, since every vertex is visited once and every arc is examined once.

To prove correctness, first suppose that DFS finds an arc $u\to v$ such that $v$ is gray. Since $v$ is gray, $v$ is an ancestor of $u$ in the current DFS recursion stack. Hence there is already a directed path $v\leadsto u$.
Together with the arc $u\to v$, this gives a directed cycle.

Conversely, suppose that $G$ contains a directed cycle

$$
v_1\to v_2\to \cdots \to v_k\to v_1.
$$

Let $v_i$ be the first vertex on this cycle discovered by DFS. At that moment, all other vertices on the cycle are still white. Before $v_i$ becomes black, DFS explores all vertices reachable from $v_i$, in particular the rest of the cycle. Thus DFS eventually reaches the predecessor of $v_i$ on the cycle and then examines the arc back to $v_i$, while $v_i$ is still gray. Therefore DFS finds an arc to a gray vertex.

### (ii)
#### (a)
Compute the strongly connected components (SCCs) by Tarjan's or Kosaraju's algorithm. Two distinct vertices are mutually reachable exactly when they belong to the same SCC. Thus (a) holds exactly when every SCC has one vertex. This also handles self-loops, which do not violate (a). The running time is $O(n+m)$.

#### (b)
If $V$ is empty, (b) holds vacuously. Otherwise, using the same SCC computation, (b) holds exactly when $G$ has one SCC. The running time is $O(n+m)$.

#### (c)
Let the strongly connected components of $G$ be

$$
C_1,C_2,\dots,C_k.
$$

Contract each strongly connected component into one vertex. The resulting graph is called the condensation graph of $G$. It is always a DAG.

Algorithm:

1. Compute the strongly connected components of $G$.
2. Construct the condensation graph $D$.
3. Compute a topological ordering of $D$:

   $$
   C_1,C_2,\dots,C_k.
   $$

4. For each $i=1,2,\dots,k-1$, check whether $D$ contains the arc

   $$
   C_i\to C_{i+1}.
   $$

5. If all such arcs exist, output true. Otherwise, output false.

To implement step 4 in linear time, initialize `next[i] = false` for $i=1,\ldots,k-1$ and scan all arcs of $D$. For an arc $C_i\to C_j$ with $j=i+1$, set `next[i] = true`. Equivalently, scan the original arcs and record arcs between different components. Each original arc is scanned only a constant number of times, so the total running time remains $O(n+m)$.

Now we prove correctness.

First suppose that the algorithm outputs true. Then for every consecutive pair in the topological ordering, there is an arc

$$
C_i\to C_{i+1}.
$$

Hence for any $i<j$, there is a directed path

$$
C_i\to C_{i+1}\to \cdots \to C_j.
$$

Therefore every pair of components is comparable by reachability. Since vertices inside the same strongly connected component are mutually reachable, for any two vertices $p,q\in V$, at least one of $p\leadsto q$ and $q\leadsto p$ holds.

Conversely, suppose that $G$ satisfies the condition. Then any two strongly connected components of $G$ are comparable by reachability in the condensation graph $D$. Take a topological ordering

$$
C_1,C_2,\dots,C_k
$$

of $D$. For each consecutive pair $C_i,C_{i+1}$, the topological order forbids a path from $C_{i+1}$ to $C_i$. Hence, by the assumed condition, there must be a path from $C_i$ to $C_{i+1}$. Since $C_i$ and $C_{i+1}$ are consecutive in a topological ordering, this path cannot pass through any other component. Therefore the path must be a single arc

$$
C_i\to C_{i+1}.
$$

Thus the algorithm will output true.

The running time is $O(n+m)$, because SCC computation, condensation graph construction, topological sorting, and the final scan are all linear.

## **Reference**

- [京都大学大学院情報学研究科・数理工学コース 2025年8月実施 専門科目 問題2（PDF pp. 7–8）](https://www.i.kyoto-u.ac.jp/assets/pdf/admission/examarchive/km_2025_amp.pdf#page=7)
