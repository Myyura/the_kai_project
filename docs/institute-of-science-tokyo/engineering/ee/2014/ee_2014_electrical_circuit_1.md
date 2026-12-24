---
sidebar_label: "平成26年 電気回路1"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Two-Port-Network
---
# 東京工業大学 電気電子系 平成26年 電気回路1

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

特性インピーダンス $Z_0$，長さ $2\ell$ の無損失分布定数線路において，端子対 AA′ からの距離 $x$ を図 1.1 のようにとり，$x=\ell$ の端子対 BB′ に抵抗 $R\ (=Z_0)$ を接続した。図 1.1 の太線部が分布定数線路であり，分布定数線路での伝搬速度を $c$ とする。時刻 $t=0$ においてスイッチ S をオンし，電圧 $E$ の電圧源を，抵抗 $R$ を介して端子対 AA′ に接続した。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_1_fig1_1.png" width="312" alt="図1.1 開放線路と並列抵抗" />

1) 端子対 BB′ に接続された抵抗 $R$ は図 1.2 に示すような 2 端子対回路と考えることができる。ここで，$a_1$ および $a_2$ は入射波の電圧，$b_1$ および $b_2$ は反射波の電圧である。

$$
\begin{pmatrix}b_1\\b_2\end{pmatrix}=\begin{pmatrix}S_{11}&S_{12}\\S_{21}&S_{22}\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}
$$

となる行列 $\begin{pmatrix}S_{11}&S_{12}\\S_{21}&S_{22}\end{pmatrix}$ を求めよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_1_fig1_2.png" width="196" alt="図1.2 入射波と反射波" />

2) 分布定数線路の端子対 AA′，BB′，および CC′ における電圧の反射係数をそれぞれ求めよ。

3) $x=\ell$ における電圧の時間変化を，$0\le t\le4\ell/c$ の範囲で図示せよ。電圧が変化する時刻とそのときの電圧の値を明記すること。

### 题目描述

如图 1.1，特性阻抗 $Z_0$、长 $2\ell$ 的无损分布参数线路以距 AA′ 的距离为 $x$，在 $x=\ell$ 处的 BB′ 跨接电阻 $R=Z_0$。粗线为传输线，传播速度为 $c$。在 $t=0$ 闭合 S，将电压为 $E$ 的电源经电阻 $R$ 接至 AA′。

1) 将 BB′ 处的电阻 $R$ 视为图 1.2 的二端口电路。$a_1,a_2$ 为入射波电压，$b_1,b_2$ 为反射波电压。

$$
\begin{pmatrix}b_1\\b_2\end{pmatrix}=\begin{pmatrix}S_{11}&S_{12}\\S_{21}&S_{22}\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}
$$

求满足上式的矩阵 $\begin{pmatrix}S_{11}&S_{12}\\S_{21}&S_{22}\end{pmatrix}$。

2) 分别求线路上 AA′、BB′、CC′ 处的电压反射系数。

3) 画出 $0\le t\le4\ell/c$ 内 $x=\ell$ 处电压随时间的变化，标明电压变化的时刻和电压值。

## **Kai**

### 1)

片側から見ると $Z_0$ と $R$ の並列で $Z_0/2$。反射係数は $(Z_0/2-Z_0)/(Z_0/2+Z_0)=-1/3$，透過係数は $1-1/3=2/3$。左右対称なので

$$
S=\frac13\begin{pmatrix}-1&2\\2&-1\end{pmatrix}.
$$

### 2)

AA′ は整合，CC′ は開放だから，順に $0,-1/3,1$。

### 3)

出発する波は電源抵抗で分圧されて $E/2$。$t=\ell/c$ に BB′ に着き，電圧は $(2/3)(E/2)=E/3$ となる。CC′ で全反射した $E/3$ の波が $t=3\ell/c$ に戻り，さらに $2E/9$ 加わる。したがって $5E/9$ となる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2014/ee_2014_electrical_circuit_1_answer.svg" width="540" alt="BB′における電圧の時間変化" />

## **Reference**

- 東京工業大学 電気回路1（問題用紙）
