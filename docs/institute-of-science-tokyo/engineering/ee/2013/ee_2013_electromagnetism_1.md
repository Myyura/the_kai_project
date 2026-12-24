---
sidebar_label: "平成25年 電磁気学1"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Gauss-Law
  - Physics.Electromagnetism.Dielectrics-and-Boundary-Conditions
  - Physics.Electromagnetism.Electric-Potential-and-Field
---
# 東京工業大学 電気電子系 平成25年 電磁気学1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

積層されたコンデンサについて考えるため，面積 $S$ で $n+1$ 枚（ただし $n$ は偶数）の導体板（厚さ $p/n$）と，面積 $S$，誘電率 $\varepsilon$ で $n$ 枚の誘電体板（厚さ $p/n$）を交互に組み合わせた。導体板の各層を下から $\mathrm M_0,\mathrm M_1,\mathrm M_2,\ldots,\mathrm M_n$，誘電体の各層を下から $\mathrm D_1,\mathrm D_2,\ldots,\mathrm D_n$ と呼ぶこととする。以下の問いに答えよ。なお，導体板および誘電体板の外側には電界はなく，端部効果等を考慮する必要はない。

1) $n=2$ の場合を図 1.1 に示す。$\mathrm M_0$ を接地し最上部の導体板である $\mathrm M_2$ に電圧 $V$ を印加した時の導体板 $\mathrm M_1$ の電位と誘電体各層内での電界の大きさを示せ。各導体板は帯電していないとする。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electromagnetism_1_fig1_1.png" width="222" alt="図1.1 2層のコンデンサ" />

2) $n=4$ の場合を図 1.2 に示す。このとき $\mathrm M_1$ のみに $+q/2$ の電荷を与えたとする。$\mathrm M_0$ を接地し，最上部の導体板である $\mathrm M_4$ に電圧 $V$ を印加した時の導体板 $\mathrm M_1,\mathrm M_2,\mathrm M_3$ の電位と誘電体各層内での電界の大きさを示せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electromagnetism_1_fig1_2.png" width="225" alt="図1.2 4層のコンデンサ" />

3) $n=4$ の場合に，$\mathrm M_1,\mathrm M_2,\mathrm M_3$ の各層に $+q/4$ の電荷を与えたとする。$\mathrm M_0$ および $\mathrm M_4$ を接地した時の導体板 $\mathrm M_1,\mathrm M_2,\mathrm M_3$ の電位と誘電体各層内での電界の大きさを示せ。

4) $\mathrm M_0$ および $\mathrm M_n$ 以外の導体板すべてに $+q/n$ の電荷を与え，$\mathrm M_0$ および $\mathrm M_n$ を接地する。導体板各層の電位と誘電体各層内での電界の大きさを $n$ を用いて示せ。

5) 問 4) において，$n$ を無限大としたときに，この構造内の電位分布はどのような形状になるかを図で描け。その最大値も記入せよ。

### 题目描述

考虑叠层电容器。将 $n+1$ 块面积为 $S$、厚度为 $p/n$ 的导体板和 $n$ 块面积为 $S$、厚度为 $p/n$、介电常数为 $\varepsilon$ 的介质板交替叠放，其中 $n$ 为偶数。导体板自下而上记作 $\mathrm M_0,\ldots,\mathrm M_n$，介质层自下而上记作 $\mathrm D_1,\ldots,\mathrm D_n$。回答下列问题。板外无电场，忽略边缘效应等。

1) 如图 1.1，$n=2$。将 $\mathrm M_0$ 接地，在最上方的 $\mathrm M_2$ 施加电压 $V$。求 $\mathrm M_1$ 的电势和各介质层中的电场大小。设各导体板原先不带电。

2) 如图 1.2，$n=4$。仅给 $\mathrm M_1$ 电荷 $+q/2$。将 $\mathrm M_0$ 接地，在最上方的 $\mathrm M_4$ 施加电压 $V$。求 $\mathrm M_1,\mathrm M_2,\mathrm M_3$ 的电势和各介质层中的电场大小。

3) $n=4$ 时，分别给 $\mathrm M_1,\mathrm M_2,\mathrm M_3$ 电荷 $+q/4$。将 $\mathrm M_0,\mathrm M_4$ 同时接地。求这三块导体板的电势和各介质层中的电场大小。

4) 除 $\mathrm M_0,\mathrm M_n$ 外，给所有导体板各加电荷 $+q/n$，将 $\mathrm M_0,\mathrm M_n$ 接地。用 $n$ 表示各导体板电势和各介质层电场大小。

5) 画出 4) 中 $n$ 趋于无穷大时结构内部的电势分布，并标明最大值。

## **Kai**

導体板の電位を $V_k$，各層で下向きを正とした電界を $E_k$ とする。電界の大きさは $|E_k|$ である。

### 1)

対称性より $V_1=V/2$，$E_1=E_2=V/p$。

### 2)

中性の板を挟む両側の電界は等しいので $E_2=E_3=E_4=E'$。電位差とガウスの法則から

$$
E_1+3E'=\frac{4V}{p},\qquad E_1-E'=\frac{q}{2\varepsilon S}.
$$

よって $E_1=V/p+3q/(8\varepsilon S)$，$E'=V/p-q/(8\varepsilon S)$。下から電位差を足すと

$$
V_k=\frac p4[E_1+(k-1)E']=\frac{kV}4+\frac{(4-k)pq}{32\varepsilon S}\quad(k=1,2,3).
$$

### 3)

今度は両端が接地されているから $\sum_{k=1}^4 E_k=0$。隣同士の差が $q/(4\varepsilon S)$ なので，

$$
\begin{aligned}(E_1,E_2,E_3,E_4)&=\frac q{8\varepsilon S}(3,1,-1,-3),\\(V_1,V_2,V_3)&=\frac{pq}{32\varepsilon S}(3,4,3).\end{aligned}
$$

### 4)

$E_k-E_{k+1}=q/(n\varepsilon S)$，$\sum_{k=1}^n E_k=0$ より

$$
\begin{aligned}E_k&=\frac{q(n+1-2k)}{2n\varepsilon S}\quad(1\le k\le n),\\V_k&=\frac pn\sum_{i=1}^kE_i=\frac{pq\,k(n-k)}{2n^2\varepsilon S}\quad(0\le k\le n).\end{aligned}
$$

### 5)

下端からの高さを $z$ とすると，極限では $k/n=z/(2p)$。したがって

$$
V(z)=\frac{pq}{2\varepsilon S}\frac{z}{2p}\left(1-\frac{z}{2p}\right).
$$

両端でゼロになる上に凸の放物線で，中央 $z=p$ で最大値 $pq/(8\varepsilon S)$ をとる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2013/ee_2013_electromagnetism_1_answer.svg" width="540" alt="両端を接地した積層コンデンサの電位" />

## **Reference**

- 東京工業大学 電磁気学1（問題用紙）
