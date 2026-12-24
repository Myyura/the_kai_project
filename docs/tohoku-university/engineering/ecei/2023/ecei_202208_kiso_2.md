---
sidebar_label: 2022年8月実施 基礎科目 問題2 電気回路
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Resonance
  - Electrical-Electronic.Circuits.Mutual-Inductance
  - Electrical-Electronic.Circuits.Transformer-Equivalent-Circuit
  - Electrical-Electronic.Circuits.Alternating-Current-Power-and-Power-Factor
---
# 東北大学 工学研究科 電気・情報系 2022年8月実施 基礎科目 問題2 電気回路

## **Author**
[蛋黄猫物理 (xhs: 94162357270)](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7?xsec_token=YBaJbvO4qazzvNUB-8gkqSwFa4usRBcKTQe93j6tfxtPw=)

## **Description**
(1) Fig.2(a) に示す回路について, 以下の問に答えよ。交流電源の電圧は $V$[V], 角周波数は $\omega$ [rad/s] であり, 電源の内部抵抗は無視する。回路を流れる電流は $I$ [A], 抵抗 $R$ は $50[\Omega]$, コイル $L$ のインダクタンスは $2$ [mH], コンデンサ $C$ のキャパシタンスは $10[\mu\text{F}]$ である。

- (a) $\omega = 10^4$ [rad/s], $V = 100$ [V] のとき, 端子 a-b 間から見た入力アドミタンス $Y_{ab}$, 電流 $I$ を求めよ。また、電圧 $V$ を基準として、電圧 $V$ と電流 $I$ についてフェーザ図を描き、電流 $I$ の位相差を求めよ。必要に応じて, 関数 $\tan^{-1}$ を用いてよい。

- (b) $\omega$ を $10^0$ から $10^4$ [rad/s] まで変化させるとき, 電圧 $V$ を基準とし, 進み位相, 遅れ位相, 同相の言葉を用いて, 電流 $I$ の位相変化を説明せよ。また、共振周波数 $f_0$ を求め, 共振時に抵抗 $R$ に流れる電流を, $V,R,L,C$ のうち必要な変数を用いて表わせ。

(2) Fig.2(b) に示す回路について, 以下の問に答えよ。交流電源の電圧は $V_1$[V], 角周波数は $\omega$ [rad/s] であり, 電源の内部抵抗は無視する。$2$ つのコイルの自己インダクタンスは $L_1,L_2$ [H], 相互インダクタンスは $M$ [H], 負荷抵抗は $R[\Omega]$ である。また、$1$ 次回路側と $2$ 次回路側の, 端子 a-b 間と端子 c-d 間の電圧はそれぞれ $V_1,V_2$ [V], 流れる電流はそれぞれ $I_1,I_2$ [A] である。

- (a) 端子 a-b 間からみた入力インピーダンス $Z_{ab}$ を,$L_1,L_2,R,M,\omega$ を用いて表わせ。

- (b) コイル間の結合係数が $1$ のとき, $2$ 次回路側で消費される電力を求めよ。ただし、$V_1 = 100$ [V], $\omega = 10^6$ [rad/s], $R = 10 [\Omega]$, $L_1 = 10 [\mu\text{H}]$, $L_2 = 20[\mu\text{H}]$ である。

<figure style="text-align:center;">
  <img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2023/ecei_202208_kiso_2_electrical_circuit.png" width="400"/>
</figure>

### 题目描述

1. 图 2(a) 为并联 RLC 电路，电源电压与角频率为 $V,\omega$，忽略内阻；$R=50\,\Omega$、$L=2\,\mathrm{mH}$、$C=10\,\mu\mathrm F$。
   1. 当 $\omega=10^4\,\mathrm{rad/s}$、$V=100\,\mathrm V$ 时，求从 a–b 看入的导纳 $Y_{ab}$，以及电流 $I$。以 $V$ 为基准画出 $V,I$ 的相量图，求电流的相位差，必要时可用 $\tan^{-1}$；
   2. 当 $\omega$ 从 $10^0\,\mathrm{rad/s}$ 增大到 $10^4\,\mathrm{rad/s}$ 时，用超前、滞后、同相描述 $I$ 相位的变化；求谐振频率 $f_0$，并用必要的 $V,R,L,C$ 表示谐振时流过 $R$ 的电流。
2. 图 2(b) 为两个互感线圈连接负载 $R$ 的电路，自感为 $L_1,L_2$，互感为 $M$，一次、二次侧电压电流为 $V_1,I_1$ 与 $V_2,I_2$。
   1. 用 $L_1,L_2,R,M,\omega$ 表示从 a–b 看入的输入阻抗 $Z_{ab}$；
   2. 当耦合系数为 1，且

      $$
      V_1=100\,\mathrm V,\quad\omega=10^6\,\mathrm{rad/s},\quad
      R=10\,\Omega,\quad L_1=10\,\mu\mathrm H,\quad L_2=20\,\mu\mathrm H,
      $$

      求二次侧消耗的功率。

## **Kai**

### (1)

(a) 並列なので

$$
Y_{ab}=\frac1R+j\left(\omega C-\frac1{\omega L}\right)=(0.02+0.05j)\,\mathrm S.
$$

$I=VY_{ab}=(2+5j)\,\mathrm A$ となり、$I$ は $V$ より $\tan^{-1}(5/2)$ だけ進む。

![フェーザ図](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2023/ecei_202208_phasors.svg)

(b) $\omega$ を大きくすると、$Y_{ab}$ の虚部は負から正に変わる。したがって電流は遅れ位相から共振時に同相となり、その後は進み位相となる。

$$
f_0=\frac1{2\pi\sqrt{LC}}=\frac{10^4}{2\sqrt2\pi}\,\mathrm{Hz},\qquad I_R=\frac VR.
$$

### (2)

(a) 二次側の式 $(R+j\omega L_2)I_2=-j\omega MI_1$ を一次側に代入すると

$$
Z_{ab}=j\omega L_1+\frac{\omega^2M^2}{R+j\omega L_2}.
$$

(b) 抵抗は二次側だけにある。$M^2=L_1L_2$ を代入すると $1/Z_{ab}=1/(j\omega L_1)+L_2/(L_1R)$ なので

$$
P=|V_1|^2\operatorname{Re}(1/Z_{ab})=100^2\frac{20}{10\cdot10}=2000\,\mathrm W.
$$

また、完全結合では $|V_2/V_1|=\sqrt{L_2/L_1}$ だから、$P=|V_2|^2/R$ からも同じ値になる。

### 中文解答

#### (1)
##### (a)

$$
Y_{ab} = \frac{1}{R} + \frac{1}{j\omega L} + j\omega C = \frac{1}{50} - \frac{1}{20}j + 0.1j = \frac{2 - 5j + 10j}{100} = \frac{1}{50} + \frac{1}{20}j
$$

$$
I = V \cdot Y_{ab} = 100 \cdot \big(\frac{1}{50} + \frac{1}{20}j\big) = 2 + 5j
$$

$$
\arg(I/V)=\arctan\frac52
$$

##### (b)

$$
Y_{ab} = \frac{1}{50} + j \cdot (10^{-5}\omega - \frac{1}{2 \cdot 10^{-3}\omega})
$$

$$
\arg\left(\frac{I}{V}\right)=\arg Y_{ab}=\arctan\!\left[50\left(10^{-5}\omega-\frac{1}{2\cdot10^{-3}\omega}\right)\right]
$$

当角频率从 $10^0$ 升至 $10^4\,\mathrm{rad/s}$ 时，电流先滞后于电压，在谐振时与电压同相，之后超前于电压。

共振的时候，同向

$$
10^{-5}\omega - \frac{1}{2 \cdot 10^{-3}\omega} = 0
$$

$$
\omega_0 = \frac{\sqrt{2}}{2} \cdot 10^4
$$

$$
f_0 = \frac{\omega_0}{2\pi} = \frac{\sqrt{2}}{4\pi} \cdot 10^4 \text{Hz}
$$

$$
I = \frac{V}{R}
$$

#### (2)
##### (a)
T型等效

$$
Z_{ab} = j\omega(L_1 - M) + \frac{j\omega M \cdot (j\omega L_2 - j\omega M + R)}{j \omega L_2 + R}
$$

##### (b)
因为这个电路的特殊性，只有二次回路一侧有电阻，因此电阻消耗的功率就是二次线圈一侧消耗的电功率就是总的电功率（有功功率）：

$$
P = Re(V \cdot I^*) = Re(V \cdot \frac{V^*}{Z^*}) = |V|^2 \cdot Re(\frac{1}{Z^*})
$$

处理阻抗即可：

$$
\begin{aligned}
Z_{ab} &= j\omega(L_1 - M) + \frac{j\omega M \cdot (j\omega L_2 - j\omega M + R)}{j\omega L_2 + R} \\
&= j\omega L_1 + \frac{j\omega M \cdot (-j\omega M)}{j\omega L_2 + R} \\
&= \frac{j\omega L_1 R - \omega^2L_1L_2 + \omega^2M^2}{j\omega L_2 + R}
\end{aligned}
$$

$$
Re(\frac{1}{Z^*}) = Re\bigg(\frac{R - j\omega L_2}{\omega^2M^2 - \omega^2L_1L_2 - j\omega L_1R}\bigg)
$$

代入结合系数为1的条件进行化简：

$$
k = \frac{M}{\sqrt{L_1L_2}} = 1
$$

$$
Re(\frac{1}{Z^*}) = Re\bigg(\frac{R - j\omega L_2}{-j\omega L_1 R}\bigg) = \frac{L_2}{L_1R}
$$

$$
P = |V|^2 \cdot Re(\frac{1}{Z^*}) = |V|^2 \cdot \frac{L_2}{L_1R} = 10^4 \cdot \frac{2}{10} = 2000
$$

别解，利用理想变压器特性：

需要熟练的额外知识点：

完全耦合 $M^2=L_1L_2$ 时，由两个线圈的电压方程可得电压比等于匝数比，也等于自感比的平方根。有限自感仍意味着存在励磁电流，不能把整个器件直接等同于没有励磁支路的理想变压器：

$$
\frac{V_2}{V} = \sqrt\frac{L_2}{L_1} = \sqrt{2}
$$

$$
P = \frac{V_2^2}{R} = \frac{2V^2}{R} = 2000
$$

## **Reference**

- [東北大学 入試問題（PDF 4 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/202208kiso-2.pdf#page=4)
