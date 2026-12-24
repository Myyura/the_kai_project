---
sidebar_label: 2022年2月実施 基礎科目 問題2 電気回路
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Transformer-Equivalent-Circuit
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---
# 東北大学 工学研究科 電気・情報系 2022年2月実施 基礎科目 問題2 電気回路

## **Author**
[蛋黄猫物理 (xhs: 94162357270)](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7?xsec_token=YBaJbvO4qazzvNUB-8gkqSwFa4usRBcKTQe93j6tfxtPw=)

## **Description**
Fig.2 に示す回路について、以下の問に答えよ。交流電源の電圧は $E$ \[V\] , 電源の角周波数は $\omega$ \[rad/s\] , 抵抗は $R_1,R_2 [\Omega]$ , 自己インダクタンスは $L_1,L_2$ \[H\] , 相互インダクタンスは $M$ \[H\] , インピーダンスの素子は $Z \ [\Omega]$ である。また、端子 c-d 間の電圧は $V_2$ \[V\] であり、 $1$ 次回路側, $2$ 次回路側を流れる電流をそれぞれ $I_1,I_2$ \[A\] とする。

(1) $T$ 形等価回路を示せ。

(2) $2$ 次回路側の端子 c-d 間を短絡したとき、電流 $I_1$ に対する電流 $I_2$ の電流比 $|I_2|/|I_1|$ を $\omega,L_2,M,R_2$ で表わせ。また、$\omega = 0$ \[rad/s\] のときの $|I_2|/|I_1|$ の値を求めよ。

(3) $2$ 次回路側の端子 c-d 間について、$Z$ を取り除いて開放したとき、電源電圧 $E$ に対する開放電圧 $V_2$ の電圧比 $|V_2|/|E|$ を求めよ。ただし、$R_1 = 10 \ [\Omega]$, $R_2 = 5\ [\Omega]$, $L_1 = 10 \ [\text{mH}]$, $L_2 = 5 \ [\text{mH}]$, $M = 5\ [\text{mH}]$, $\omega = 1000\ [\text{rad/s}]$ である。

(4) 端子 a-b 間から見た入力インピーダンス $Z_{ab} = E/I_1$ を $\omega,L_1,L_2,M,R_1,R_2,Z$ で表わせ。

(5) $2$ 次回路側の $Z$ が理想的なキャパシタ $C$ \[F\] であり, $1$ 次回路側の交流電源の角周波数が $\omega_0 = 1/\sqrt{L_2C}$ \[rad/s\] であるとき、
$Z_{ab}$ を $\omega_0,L_1,M,R_1,R_2$ で表わせ。ならびに、$I_1$ と $I_2$ の位相差が $\pi/2$ \[rad\] であることを導け。

<figure style="text-align:center;">
  <img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2022/ecei_202202_kiso_2_electrical_circuit.png" width="500"/>
</figure>

### 题目描述

图 2 为两个具有互感的线圈电路。电源电压和角频率为 $E,\omega$，一次、二次侧电阻为 $R_1,R_2$，自感为 $L_1,L_2$，互感为 $M$，二次侧负载为 $Z$；电流分别为 $I_1,I_2$，端口 c–d 电压为 $V_2$。

1. 画出该耦合电路的 T 形等效电路。
2. 将二次侧 c–d 短路，用 $\omega,L_2,M,R_2$ 表示电流幅值比 $|I_2|/|I_1|$，并求 $\omega=0$ 时的值。
3. 移除 $Z$ 并将 c–d 开路。当

   $$
   R_1=10\,\Omega,\ R_2=5\,\Omega,\ L_1=10\,\mathrm{mH},\
   L_2=M=5\,\mathrm{mH},\ \omega=1000\,\mathrm{rad/s}
   $$

   时，求开路电压比 $|V_2|/|E|$。
4. 用 $\omega,L_1,L_2,M,R_1,R_2,Z$ 表示从 a–b 看入的阻抗

   $$
   Z_{ab}=E/I_1.
   $$

5. 当负载为理想电容 $C$，且

   $$
   \omega_0=\frac1{\sqrt{L_2C}},
   $$

   用 $\omega_0,L_1,M,R_1,R_2$ 表示 $Z_{ab}$，并证明 $I_1,I_2$ 的相位差为 $\pi/2$。

## **Kai**

### (1)

両電流を同名端子に流れ込む向きにとる。T 形の中央の枝には $I_1+I_2$ が流れるため、左右の直列部分からそれぞれ $j\omega M$ を引く。

![T形等価回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2022/ecei_202202_answer.svg)

### (2)

二次側では $(R_2+j\omega L_2+Z)I_2=-j\omega MI_1$。$Z=0$ とすると

$$
\frac{|I_2|}{|I_1|}=\frac{\omega M}{\sqrt{R_2^2+\omega^2L_2^2}}.
$$

$\omega=0$ では $0$ である。

### (3)

開放時は $I_2=0$ だから、$V_2=j\omega MI_1$。よって

$$
\left|\frac{V_2}{E}\right|=\frac{\omega M}{|R_1+j\omega L_1|}=\frac5{|10+10j|}=\frac{\sqrt2}{4}.
$$

### (4)

$E=(R_1+j\omega L_1)I_1+j\omega MI_2$ に (2) の式を代入すると

$$
Z_{ab}=R_1+j\omega L_1+\frac{\omega^2M^2}{R_2+j\omega L_2+Z}.
$$

### (5)

$j\omega_0 L_2+1/(j\omega_0 C)=0$ となるので

$$
Z_{ab}=R_1+j\omega_0L_1+\frac{\omega_0^2M^2}{R_2},\qquad \frac{I_2}{I_1}=-j\frac{\omega_0 M}{R_2}.
$$

したがって $I_2$ は $I_1$ より $\pi/2$ 遅れる。

### 中文解答

#### (1)

以两侧电流均流入同名端为参考，线圈的阻抗关系为

$$
\binom{V_{L1}}{V_{L2}}=j\omega
\begin{pmatrix}L_1&M\\M&L_2\end{pmatrix}\binom{I_1}{I_2}.
$$

对应 T 形等效电路如下，两侧下端接公共参考点：

```mermaid
flowchart LR
 a[a] --- R1["R₁"] --- L1["jω(L₁−M)"] --- o((" "))
 o --- L2["jω(L₂−M)"] --- R2["R₂"] --- c[c]
 o --- M["jωM"] --- g["b=d：公共参考点"]
 c --- Z["Z"] --- g
```

中间支路电流为 $I_1+I_2$，故左端电压为 $j\omega(L_1-M)I_1+j\omega M(I_1+I_2)$，右端同理，恰与上述阻抗矩阵一致。

#### (2)
并联分流：

$$
I_2 = -I_1 \cdot \frac{j\omega M}{j\omega L_2 + R_2}
$$

$$
\frac{|I_2|}{|I_1|} = \bigg|\frac{j\omega M}{R_2 + j\omega L_2}\bigg| = \frac{\omega M}{\sqrt{R_2^2 + \omega^2L_2^2}}
$$

$$
\omega = 0: \frac{|I_2|}{|I_1|} = 0
$$

#### (3)

$$
V_2 = E \cdot \frac{j\omega M}{R_1 + j\omega L_1}
$$

$$
\frac{|V_2|}{|E|} = \frac{\omega M}{\sqrt{R_1^2 + \omega^2L_1^2}} = \frac{5}{10\sqrt{2}} = \frac{\sqrt{2}}{4}
$$

#### (4)

$$
\begin{aligned}
Z_{ab} &= R_1 + j\omega(L_1 - M) + \frac{j\omega M [j\omega(L_2 - M) + R_2 + Z]}{j\omega L_2 + R_2 + Z} \\
&= R_1 + j\omega L_1 + \frac{\omega^2 M^2}{j\omega L_2 + R_2 + Z}
\end{aligned}
$$

#### (5)

$$
\begin{aligned}
Z_{ab} &= R_1 + j\omega L_1 + \frac{\omega^2M^2}{j\omega L_2 + R_2 + \frac{1}{j\omega C}} \\
&= \frac{\omega^2(M^2 - L_1L_2) + R_1R_2 + \frac{L_1}{C} + j\omega(R_1L_2 + R_2L_1) + \frac{R_1}{j\omega C}}{j\omega L_2 + R_2 + \frac{1}{j\omega C}}
\end{aligned}
$$

代入：$\omega = \frac{1}{\sqrt{L_2C}}$

$$
\boxed{Z_{ab}=R_1+\frac{\omega_0^2M^2}{R_2}+j\omega_0L_1}
$$

$$
I_2 = -I_1 \cdot \frac{j\omega M}{j\omega L_2 + R_2 + \frac{1}{j\omega C}} = -j\frac{\omega M}{R_2} \cdot I_1
$$

$$
\arg\left(\frac{I_2}{I_1}\right) = \arg(-j) = -\frac{\pi}{2}
$$

得证

## **Reference**

- [東北大学 入試問題（PDF 4 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/202203kiso.pdf#page=4)
