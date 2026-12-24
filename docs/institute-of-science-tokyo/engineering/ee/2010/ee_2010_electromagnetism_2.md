---
sidebar_label: "平成22年 電磁気学2（問5）"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Skin-Effect
  - Physics.Electromagnetism.Maxwell-Equations
  - Physics.Electromagnetism.Conduction-and-Displacement-Current
---

# 東京工業大学 電気電子工学専攻・電子物理工学専攻 平成22年 電磁気学2（問5）

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

2．次の問に答えよ。ただし，磁界を $\boldsymbol H$，電界を $\boldsymbol E$，磁束密度（誘磁界）を $\boldsymbol B$，電流密度を $\boldsymbol i$，物質中あるいは真空の誘電率および透磁率をそれぞれ $\varepsilon_0$ および $\mu_0$，導体の導電率を $\kappa$，そして $\sqrt{-1}$ を $j$ で表す。

5) 導体の導電率が十分に高いと交流電流は導体内部をほとんど流れない（表皮効果）。この現象について次の問に答えよ。ただし，角周波数を $\omega$ で表し，$\kappa\gg\omega\varepsilon_0$ とする。

a) この現象をアンペアの周回積分の法則およびファラデーの電磁誘導の法則を用いて定性的に説明せよ。

b) $\boldsymbol B=\mu_0\boldsymbol H$，$\boldsymbol i=\kappa\boldsymbol E$ として 1) および 2) で答えた式を用いて演算記号 $\nabla\times$ を含む $\boldsymbol i$ についての方程式を導き出して書け。

c) 導体内部の電流分布を図 2.3 のモデルを用いて考える。直交座標系を用い，$z\geq 0$ が導体，$z<0$ は真空とする。導体表面 $z=0$ は無限に広がっている。電流密度 $\boldsymbol i$ を $(i,0,0)$ として $x$ 成分 $i$ についての微分方程式を導き出して書け。ただし $i$ は $x,y$ に依存せず，時間 $t$ には $\exp(j\omega t)$ で依存するとせよ。また $\nabla\times\nabla\times\boldsymbol i=\nabla(\nabla\cdot\boldsymbol i)-\nabla^2\boldsymbol i$ および $\nabla\cdot\boldsymbol i=0$ を用いてよい。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2010/ee_2010_electromagnetism_2_fig2_3.png" width="261" alt="図 2.3 導体表面と電流密度の向き" />

d) c) で導き出した方程式を解き関数 $i(z,t)$ を書け。ただし $z=0$ での電流密度振幅を $i_0$ とせよ。

e) d) の結果を用いて a) の定性的説明に定量的説明を追加せよ。追加する内容だけを書け。

> b) の 1)，2) は，それぞれアンペアの周回積分の法則とファラデーの電磁誘導の法則を微分形式でも書く設問である。

### 题目描述

2．回答下列问题。磁场强度、电场强度、磁通密度和电流密度分别记作 $\boldsymbol H,\boldsymbol E,\boldsymbol B,\boldsymbol i$。物质中或真空中的介电常数和磁导率分别记作 $\varepsilon_0,\mu_0$，导体的电导率记作 $\kappa$，$\sqrt{-1}$ 记作 $j$。

5) 电导率足够高时，交流电流几乎不流经导体深处，这称为集肤效应。回答下列问题。设角频率为 $\omega$，且 $\kappa\gg\omega\varepsilon_0$。

a) 用安培环路定律和法拉第电磁感应定律定性解释这一现象。

b) 设 $\boldsymbol B=\mu_0\boldsymbol H$，$\boldsymbol i=\kappa\boldsymbol E$。用第 1)、2) 问中写出的公式，推导含旋度算符 $\nabla\times$ 的电流密度 $\boldsymbol i$ 的方程。

c) 采用图 2.3 的模型研究导体内部的电流分布。在直角坐标系中，$z\geq0$ 为导体，$z<0$ 为真空，导体表面 $z=0$ 无限延伸。设电流密度为 $\boldsymbol i=(i,0,0)$，推导其 $x$ 分量 $i$ 的微分方程。设 $i$ 与 $x,y$ 无关，随时间 $t$ 按 $\exp(j\omega t)$ 变化。可以使用 $\nabla\times\nabla\times\boldsymbol i=\nabla(\nabla\cdot\boldsymbol i)-\nabla^2\boldsymbol i$ 和 $\nabla\cdot\boldsymbol i=0$。

d) 解 c) 中的方程，写出 $i(z,t)$。设表面 $z=0$ 处的电流密度振幅为 $i_0$。

e) 利用 d) 的结果，为 a) 中的定性解释补充定量说明。只写补充内容。

> b) 所指的第 1)、2) 问分别要求写出安培环路定律和法拉第电磁感应定律的积分形式与微分形式。

## **Kai**

### 5)

#### a)

アンペアの法則より，交流電流のまわりには時間とともに変わる磁界ができる。するとファラデーの法則より，磁束の変化を妨げる向きに電界が生じる。電流が増えるとき，この電界は導体の内部で電流を弱め，表面近くで強める。そのため電流は表面付近に集中する。

#### b)

一様な導体で $\boldsymbol E=\boldsymbol i/\kappa$ だから，ファラデーの法則より

$$
\nabla\times\boldsymbol i
=-\kappa\mu_0\frac{\partial\boldsymbol H}{\partial t}.
$$

両辺の回転をとる。変位電流も含めると，アンペアの法則は

$$
\nabla\times\boldsymbol H
=\boldsymbol i+\frac{\varepsilon_0}{\kappa}
\frac{\partial\boldsymbol i}{\partial t}
$$

となるので，

$$
\begin{aligned}
\nabla\times(\nabla\times\boldsymbol i)
&=-\mu_0\kappa\frac{\partial\boldsymbol i}{\partial t}\\
&\quad-\mu_0\varepsilon_0\frac{\partial^2\boldsymbol i}{\partial t^2}.
\end{aligned}
$$

右辺の第 2 項と第 1 項の大きさの比は $\omega\varepsilon_0/\kappa\ll1$ なので，第 2 項は無視できる。

#### c)

$\nabla\cdot\boldsymbol i=0$ より，左辺の $x$ 成分は $-\partial^2 i/\partial z^2$ となる。$i(z,t)=I(z)e^{j\omega t}$ を代入すると

$$
\frac{d^2 I}{dz^2}
=(j\omega\mu_0\kappa-\omega^2\mu_0\varepsilon_0)I
\simeq j\omega\mu_0\kappa I.
$$

#### d)

$\beta^2=j\omega\mu_0\kappa-\omega^2\mu_0\varepsilon_0$ とし，実部が正の根をとる。一般解は $I(z)=Ae^{\beta z}+Be^{-\beta z}$。$z\to\infty$ で発散しないので $A=0$。表面で位相を $0$ とすれば $B=i_0$ だから

$$
i(z,t)=i_0 e^{-\beta z}e^{j\omega t}.
$$

$\beta=a+jb$ とおくと，実際の電流密度は

$$
\operatorname{Re}i(z,t)=i_0 e^{-az}\cos(\omega t-bz).
$$

#### e)

$\beta^2$ の実部と虚部を比べると

$$
a^2-b^2=-\omega^2\mu_0\varepsilon_0,\qquad
2ab=\omega\mu_0\kappa.
$$

これより $a^2+b^2=\omega\mu_0\sqrt{\kappa^2+\omega^2\varepsilon_0^2}$ だから

$$
\begin{aligned}
a^2&=\frac{\omega\mu_0}{2}
\left(\sqrt{\kappa^2+\omega^2\varepsilon_0^2}
-\omega\varepsilon_0\right)\\
&\simeq\frac{\omega\mu_0\kappa}{2}.
\end{aligned}
$$

振幅が表面の $1/e$ になる深さは

$$
\delta=\frac1a\simeq\sqrt{\frac{2}{\omega\mu_0\kappa}}.
$$

したがって，周波数や導電率が高いほど電流の流れる層は薄くなる。

## **Reference**

- 東京工業大学 大学院修士課程入試問題「22 大修」電磁気学（午後）第 2 問 5)『H22-pm.pdf』（PDF 4–5 ページ，問題用紙 3–4 ページ）
