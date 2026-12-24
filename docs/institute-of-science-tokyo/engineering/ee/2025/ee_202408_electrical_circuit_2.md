---
sidebar_label: "2024年8月実施 電気回路2"
tags:
  - institute-of-science-tokyo
  - Electrical-Electronic.Circuits.Three-Phase-Circuit
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---
# 東京工業大学 工学院 電気電子系 2024年8月実施 電気回路2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

三相交流負荷回路について以下の問に答えよ。時間 $t$，角周波数 $\omega$ とする。また，虚数単位 $j$ とし，各小問で指示された記号以外に使ってよい。全ての解答において考え方または導出過程を示せ。(100 点)

1) 図2.1 の回路は $Y$ 型と $\Delta$ 型の回路の重ね合わせとなっている。 $\Delta$ 型の部分の各枝には抵抗 $R$ とインダクタンス $L$ が直列に接続されている。この回路を，図2.2 に示すような各枝に直列の抵抗 $R_Y$ とインダクタンス $L_Y$ をもつ等価な $Y$ 型回路に書き換えたとき， $R_Y$ と $L_Y$ をそれぞれ $R$， $L$ を用いて表せ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electrical_circuit_2_fig2_1_2_2.png" width="614" alt="図2.1-2.2 三相負荷と等価Y型回路" />

2) 問1)の条件のもとで，図2.2 の回路の一相分の枝のインピーダンスを $R$， $L$， $C$， $\omega$ を用いて表せ。

3) 問2)の負荷の力率が1 となる(負荷インピーダンスの虚部が0 となる)キャパシタンス $C$ の条件を求め， $R$， $L$， $\omega$ を用いて表せ。

4) 図2.2 の回路に図2.3 で示される各相の線間電圧の実効値が $V$ である三相交流電源を接続する場合を考える。図2.2 と図2.3 の $a$–$a'$, $b$–$b'$, $c$–$c'$ をそれぞれ接続するものとする。図2.2 の回路の中性点 $n$ からみた $a$， $b$， $c$ の各端子にかかる複素電圧をそれぞれ $V_a(t)$， $V_b(t)$， $V_c(t)$ とし， $V_b(t)$ の位相は $V_a(t)$ から $2\pi /3$ [rad] 遅れ， $V_c(t)$ の位相は $V_a(t)$ から $2\pi /3$ [rad] 進んでいるとする。 $V_a(t)$ が $V_Y$ を振幅として $V_a(t)=V_Ye^{j\omega t}$ と表されるとき， $V_b(t)$ および $V_c(t)$ を $V_a(t)$ と同様に表記せよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2025/ee_202408_electrical_circuit_2_fig2_3.png" width="290" alt="図2.3 三相交流電源" />

5) 問4)の状態において，図2.2 の回路の中性点 $n$ と端子 $a$ の間につながる負荷にかかる電圧の実効値を $V$ を用いて表せ。

6) 問4)の状態において，問3)の条件における図2.2の負荷の三相分の消費電力の総和を $V$， $C$， $R$， $L$ を用いて表せ。

### 题目描述

回答下列三相交流负载电路的问题。设时间为 $t$，角频率为 $\omega$，虚数单位为 $j$。除各小问指定的符号外，也可使用这些符号。所有答案均需说明思路或写出推导过程。（100 分）

1) 图 2.1 的电路由 Y 形和 $\Delta$ 形电路叠加而成。$\Delta$ 形部分的每条支路都串联电阻 $R$ 和电感 $L$。将该电路改写为图 2.2 所示、各支路串联电阻 $R_Y$ 和电感 $L_Y$ 的等效 Y 形电路。分别用 $R,L$ 表示 $R_Y,L_Y$。

2) 在 1) 的条件下，用 $R,L,C,\omega$ 表示图 2.2 电路中一相支路的阻抗。

3) 求使 2) 中负载功率因数为 1（负载阻抗虚部为零）的电容 $C$ 的条件，用 $R,L,\omega$ 表示。

4) 将图 2.3 所示各线电压有效值为 $V$ 的三相交流电源接到图 2.2 的电路，分别连接 $a$ 与 $a'$、$b$ 与 $b'$、$c$ 与 $c'$。设图 2.2 中各端子 $a,b,c$ 相对于中性点 $n$ 的复电压依次为 $V_a(t),V_b(t),V_c(t)$，其中 $V_b(t)$ 比 $V_a(t)$ 滞后 $2\pi/3$ [rad]，$V_c(t)$ 比 $V_a(t)$ 超前 $2\pi/3$ [rad]。若 $V_a(t)$ 的振幅为 $V_Y$，写作 $V_a(t)=V_Y e^{j\omega t}$，用同样形式写出 $V_b(t),V_c(t)$。

5) 在 4) 的状态下，用 $V$ 表示图 2.2 中接在中性点 $n$ 与端子 $a$ 之间的负载两端电压的有效值。

6) 在 4) 的状态和 3) 的条件下，用 $V,C,R,L$ 表示图 2.2 中三相负载消耗的总功率。

## **Kai**

### 1)

平衡した $\Delta$ 型を Y 型に変換すると，各枝のインピーダンスは $1/3$ になる。したがって

$$
R_Y=\frac R3,\qquad L_Y=\frac L3.
$$

### 2)

直列の $R_Y,L_Y$ と $C$ が並列なので，

$$
Z=\left(\frac3{R+j\omega L}+j\omega C\right)^{-1}.
$$

### 3)

アドミタンスを実部と虚部に分けると，

$$
\frac1Z=\frac{3R}{R^2+\omega^2L^2}+j\omega\left(C-\frac{3L}{R^2+\omega^2L^2}\right).
$$

虚部をゼロとすれば $\displaystyle C=\frac{3L}{R^2+\omega^2L^2}$。

### 4)

位相の遅れは負，進みは正なので，

$$
V_b(t)=V_Ye^{j(\omega t-2\pi/3)},\qquad V_c(t)=V_Ye^{j(\omega t+2\pi/3)}.
$$

### 5)

線間電圧の実効値は $\displaystyle V=\frac{V_Y}{\sqrt2}|1-e^{-j2\pi/3}|=\sqrt3\frac{V_Y}{\sqrt2}$。よって相電圧の実効値は $\displaystyle\frac V{\sqrt3}$。

### 6)

3) のとき $1/Z=RC/L$。三相分を合わせると

$$
P=3\left(\frac V{\sqrt3}\right)^2\frac{RC}{L}=\frac{V^2RC}{L}.
$$

## **Reference**

- [東京工業大学 電気電子系 2024年実施問題（PDF 10 ページ）](https://admissions.isct.ac.jp/plugins/cms/component_download_file.php?contentsDataId=&contentsId=&fileName=exam_ee_20248&key=7d4ffaea867353b8da9f3d54be53f080.pdf&pageId=3186&prevId=&type=1#page=10)
