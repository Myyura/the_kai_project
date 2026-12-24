---
sidebar_label: 2020年8月実施 基礎科目 問題2 電気回路
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Quarter-Wave-Transformer
---
# 東北大学 工学研究科 電気・情報系 2020年8月実施 基礎科目 問題2 電気回路

## **Author**
[蛋黄猫物理 (xhs: 94162357270)](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7?xsec_token=YBaJbvO4qazzvNUB-8gkqSwFa4usRBcKTQe93j6tfxtPw=)

## **Description**
(1) Fig.2(a) に示す損失のある分布定数線路(特性インピーダンス $Z_0$, 伝送定数 $\gamma$, 長さ $l$) が負荷インピーダンス $Z_r$ で終端されている際のインピーダンス $Z_{in}$ を求めよ。ただし、$\gamma$ は複素数である。また上記分布定数線路が無損失分布定数線路(位相定数 $\beta$) である場合、同様に負荷インピーダンス $Z_r$ で終端されている際のインピーダンス $Z_{in}$ を求めよ。

(2) Fig.2(b) に示すコンデンサ(静電容量 $C$)のインピーダンスと Fig.2(c) に示す終端開放の無損失分布定数線路(特性インピーダンス $Z_0$ ,位相定数 $\beta$) のインピーダンス $Z_{in}$ が等しいとして、線路長 $l_x$ を求めよ。ただし入力端子(0-0')に接続される正弦波交流電源の角周波数を $\omega$ とする。

(3) Fig.2(d) に示すように、$1$ 段の $1/4$ 波長無損失分布定数線路(特性インピーダンス $Z_{01}$ ,位相定数 $\beta$)を無損失分布定数線路(特性インピーダンス $Z_{0}$ ,位相定数 $\beta$, 長さ $l$)と負荷抵抗(実数 $R$)との間に挿入することにより接続点(1-1')におけるインピーダンスを整合したい。$Z_{01},Z_0,R$ の関係式を導け。

(4) Fig.2(e) に示すように、$2$ 段の $1/4$ 波長無損失線路(特性インピーダンス $Z_{02}，Z_{03}$ ,位相定数 $\beta$)を無損失分布定数線路(特性インピーダンス $Z_{0}$ ,位相定数 $\beta$, 長さ $l$)と負荷抵抗(実数 $R$)との間に挿入することにより接続点(2-2')におけるインピーダンスを整合したい。$Z_{02},Z_{03},Z_0,R$ の関係式を導け。また負荷抵抗 $R$ と特性インピーダンス $Z_0$ が大きく異なる場合に、$1/4$ 波長無損失線路の段数を増やすことによる効果をスミスチャート等を参考にして説明せよ。

<figure style="text-align:center;">
  <img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2021/ecei_202008_kiso_2_electrical_circuit_p1.png" width="550"/>
</figure>

### 题目描述

根据图 2 回答下列传输线问题。

1. 长度为 $l$、特性阻抗为 $Z_0$、传播常数为复数 $\gamma$ 的有损传输线以负载 $Z_r$ 终端。求输入阻抗 $Z_{\mathrm{in}}$；再令线路无损、相位常数为 $\beta$，写出相应公式。
2. 令电容 $C$ 的阻抗等于一段终端开路的无损传输线的输入阻抗。线路特性阻抗为 $Z_0$、相位常数为 $\beta$，输入正弦源角频率为 $\omega$。求所有可行线长 $l_x$。
3. 在特性阻抗 $Z_0$ 的无损线与实负载 $R$ 之间插入一段特性阻抗为 $Z_{01}$ 的四分之一波长无损线，使连接点 (1–1′) 匹配。推导 $Z_{01},Z_0,R$ 的关系。
4. 改为串联两段四分之一波长线，特性阻抗分别为 $Z_{02},Z_{03}$，使连接点 (2–2′) 匹配。推导 $Z_{02},Z_{03},Z_0,R$ 的关系；并结合 Smith 图说明当 $R$ 与 $Z_0$ 相差很大时，增加变换段数的作用。

## **Kai**

### (1)

入力からの距離を $x$ とし、進行波と反射波に分けると

$$
\begin{aligned}V(x)&=V_+e^{-\gamma x}+V_-e^{\gamma x},\\Z_0I(x)&=V_+e^{-\gamma x}-V_-e^{\gamma x}.\end{aligned}
$$

$V(l)=Z_rI(l)$ より $r=V_-/V_+=(Z_r-Z_0)e^{-2\gamma l}/(Z_r+Z_0)$。よって

$$
Z_{\rm in}=Z_0\frac{1+r}{1-r}=Z_0\frac{Z_r+Z_0\tanh(\gamma l)}{Z_0+Z_r\tanh(\gamma l)}.
$$

無損失なら $\gamma=j\beta$ なので、$\tanh(\gamma l)$ を $j\tan(\beta l)$ に置き換えればよい。

### (2)

開放端では $Z_r\to\infty$ より $-jZ_0\cot(\beta l_x)=1/(j\omega C)$。したがって

$$
l_x=\frac{\tan^{-1}(\omega CZ_0)+n\pi}{\beta}\quad(n=0,1,2,\ldots).
$$

### (3)

$\beta\lambda/4=\pi/2$ なので入力側から見ると $Z_{01}^2/R$ となる。これを $Z_0$ に等しくすれば $Z_{01}=\sqrt{Z_0R}$。

### (4)

負荷側から順に (3) を使う。中間点では $R_2=Z_{02}^2/R$、接続点では $Z_0=Z_{03}^2/R_2=R(Z_{03}/Z_{02})^2$ となる。

スミスチャート上では負荷から電源に向かって $\lambda/4$ 進むと反射係数が時計回りに半回転する。各段の特性インピーダンスを徐々に変えると、各接続点での反射を小さくできる。反射波が打ち消し合うように設計すれば、整合する周波数帯を広げられる。

### 中文解答

#### (1)
传输线上电压和电流的一般解可以写作：

$$
\begin{aligned}
V &= V_{+}e^{-\gamma x} + V_{-}e^{+\gamma x} \\
I &= \frac{V_+}{Z_0}e^{-\gamma x} - \frac{V_{-}}{Z_0}e^{+\gamma x} \\
Z_{in} &= \frac{V(0)}{I(0)} = Z_0\frac{V_+ + V_-}{V_+ - V_-} \\
\end{aligned}
$$

终端反射率决定了两个方向传播的波动的振幅之比：

$$
Z_r = \frac{V(l)}{I(l)} = \frac{V_+ e^{-\gamma l} + V_- e^{+\gamma l}}{\frac{V_+}{Z_0}e^{-\gamma l} - \frac{V_-}{Z_0} e^{+\gamma l}}
$$

有损的时候指数因子不但包含延迟还有衰减，不能随意消除：

$$
\frac{Z_r}{Z_0} = \frac{V_+ + V_- e^{2\gamma l}}{V_+ - V_- e^{2\gamma l}}
$$

$$
\bigg(\frac{Z_r}{Z_0} - 1\bigg)V_+ = \bigg(\frac{Z_r}{Z_0} + 1\bigg)V_- e^{2\gamma l}
$$

$$
r = \frac{V_-}{V_+} = \frac{\frac{Z_r}{Z_0} - 1}{\frac{Z_r}{Z_0} + 1} \cdot e^{-2\gamma l} = \frac{Z_r - Z_0}{Z_r + Z_0} \cdot e^{-2\gamma l}
$$

其中：

$$
\begin{aligned}
Z_{in} = Z_0\frac{V_+ + V_-}{V_+ - V_-} &= Z_0\frac{1 + r}{1 - r} = Z_0\frac{1 + \frac{Z_r - Z_0}{Z_r + Z_0} \cdot e^{-2\gamma l}}{1 - \frac{Z_r - Z_0}{Z_r + Z_0} \cdot e^{-2\gamma l}} \\
&= Z_0 \frac{(Z_r + Z_0)e^{\gamma l} + (Z_r - Z_0) \cdot e^{-\gamma l}}{(Z_r + Z_0)e^{\gamma l} - (Z_r - Z_0) \cdot e^{-\gamma l}} \\
&= Z_0 \cdot \frac{Z_r \cosh \gamma l + Z_0\sinh \gamma l}{Z_r \sinh \gamma l + Z_0\cosh \gamma l} \\
&= Z_0 \cdot \frac{Z_r + Z_0\tanh (\gamma l)}{Z_0 + Z_r \tanh (\gamma l)}
\end{aligned}
$$

无损的时候做以下的替换即可：

$$
\gamma = \alpha + j\beta,\alpha = 0
$$

$$
\tanh(j\beta l) = \frac{e^{j\beta l}-e^{-j\beta l}}{e^{j\beta l}+e^{-j\beta l}} = j\tan(\beta l)
$$

$$
Z_{in} = Z_0 \cdot \frac{Z_r + j Z_0 \tan(\beta l)}{Z_0 + jZ_r\tan(\beta l)}
$$

#### (2)

$$
Z_{in} = Z_0 \cdot \frac{Z_r + jZ_0 \tan(\beta l)}{Z_0 + jZ_r\tan(\beta l)} = Z_0 \cdot \frac{1}{j \tan(\beta l)} = \frac{1}{j\omega C}
$$

无损传输线的特性阻抗是一个实数：

$$
\frac{Z_0}{\tan\beta l} = \frac{1}{\omega C}
$$

$$
l = \frac{1}{\beta} \cdot \arctan(\omega C Z_0)
$$

最小的可能长度由上式确定 $l_m$

由于周期性，

$$
\beta l_m + k\pi = \beta l_x
$$

$$
l_x = l_m + \frac{k\pi}{\beta}, k = 0,1,2,\dots
$$

这些长度的线都可以满足题设

#### (3)
使得11'端口的输入阻抗为前一段的特性阻抗即可：

$$
Z_{in} = Z_{01} \cdot \frac{R + jZ_{01}\tan(\beta l)}{Z_{01} + jR\tan(\beta l)} = Z_0
$$

$$
\beta = \frac{2\pi}{\lambda}
$$

$$
\beta \cdot \frac{\lambda}{4} = \frac{\pi}{2}
$$

$$
Z_{in} = \frac{Z_{01}^2}{R} = Z_0
$$

#### (4)
连续利用（3）的结论：

$$
R_2 = \frac{Z_{02}^2}{R}
$$

$$
Z_0 = \frac{Z_{03}^2}{R_2} = \frac{Z_{03}^2}{Z_{02}^2} \cdot R
$$

在设计频率处，一段和多段四分之一波长线均可实现零反射。Smith 图中，沿无损线向源端移动时，反射系数按 $\Gamma_{\rm in}=\Gamma_L e^{-2j\beta l}$ 顺时针转动；四分之一波长对应 $180^\circ$。

若合理选择各段特性阻抗，使阻抗逐级变化，可减小相邻段的阻抗突变，并利用各界面反射的相位关系，在一段频带内降低输入反射，从而扩大匹配带宽。带宽取决于各段的具体设计，不能由 Smith 图中曲线围成的面积判断，也不能仅由“段数增加”保证。

## **Reference**

- [東北大学 入試問題（PDF 5–6 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/202008kiso.pdf#page=5)
