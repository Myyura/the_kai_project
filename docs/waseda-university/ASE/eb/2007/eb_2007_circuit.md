---
sidebar_label: "2007年度入試 回路理論"
tags:
  - Waseda-University
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
  - Electrical-Electronic.Circuits.Wheatstone-Bridge
  - Electrical-Electronic.Circuits.Resistor-Inductor-Capacitor-Damping
  - Electrical-Electronic.Circuits.Circuit-Transient-Response
---

# 早稲田大学 先進理工学研究科 電気・情報生命専攻 2007年度入試 回路理論

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

### 問題番号 1

図 1，2，3 の回路について次の問いに答えよ。ただし，$R,R_1,R_2,R_3,R_4$ は抵抗，$C,C_3,C_4$ は容量，$L$ はインダクタンス，$Z_3,Z_4$ はインピーダンスとする。

(1) 図 1 の回路の合成インピーダンス $Z$ を求めよ。

(2) 図 1 の回路で合成インピーダンス $Z$ が抵抗 $R$ となるときの条件を求め，そのときの $L,C$ を $R$ と $\omega$ で表せ。

(3) 図 2 の回路で $\mathrm A$–$\mathrm A'$ 端子間に交流電圧を印加した場合，端子 $\mathrm T_1$ と端子 $\mathrm T_2$ の電圧と位相が等しくなる条件を求めよ。

(4) 図 3 の回路で (3) の条件を満たすときの $R_1,R_2,R_3,R_4,C_3,C_4$ の関係を求めよ。

![図1 定抵抗回路，図2 交流ブリッジ，図3 RC ブリッジ](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2007/eb_2007_circuit_q1.png)

### 問題番号 2

下図における RLC 直列回路のスイッチ $S$ を時刻 $t=0$ で投入する。

![問題2 直列 RLC 回路](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2007/eb_2007_circuit_q2.png)

(1) まず $L=0\ (R,C,E>0)$ の場合，$C$ の電圧 $v_c(t)$ に関して回路の振舞いを記述する方程式を書き，$v_c(t)$ を解析的に求めた上グラフの概形を描きなさい。但し $v_c(0)=0$ とする。

(2) 次に $L>0\ (R,C,E>0)$ の場合，回路を流れる電流 $i(t)$ に関して回路の振舞いを記述する方程式を書きなさい。

(3) 設問 (2) の状況で $R,L,C$ の相対的関係から $i(t)$ を 3 つの場合に分けて解析的に求め，各々 $i(t)$ のグラフの概形を描きなさい。但し $v_c(0)=0,\ i(0)=0$ とする。

### 题目描述

#### 第 1 题

图 1 至图 3 中 $R,R_1,R_2,R_3,R_4$ 为电阻，$C,C_3,C_4$ 为电容，$L$ 为电感，$Z_3,Z_4$ 为阻抗。

(1) 求图 1 的等效阻抗 $Z$。

(2) 求图 1 中 $Z=R$ 的条件，并用 $R,\omega$ 表示此时的 $L,C$。

(3) 图 2 的 $\mathrm A$、$\mathrm A'$ 间施加交流电压。求 $\mathrm T_1$ 和 $\mathrm T_2$ 处电压幅值、相位均相等的条件。

(4) 图 3 满足 (3) 时，求 $R_1,R_2,R_3,R_4,C_3,C_4$ 之间的关系。

#### 第 2 题

在 $t=0$ 闭合图中串联 RLC 回路的开关 $S$。设 $R,C,E>0$。

(1) $L=0,\ v_c(0)=0$ 时，列出电容电压 $v_c(t)$ 的方程，求解析解并画出概图。

(2) $L>0$ 时列出电流 $i(t)$ 的方程。

(3) 在 (2) 中令 $v_c(0)=i(0)=0$，依据 $R,L,C$ 之间的关系分三种情况，分别求 $i(t)$ 并画出概图。

## **Kai**

### 問題番号 1

(1) 二つの枝の並列合成より

$$
Z=\frac{(R+j\omega L)(R+1/(j\omega C))}{2R+j\omega L+1/(j\omega C)}.
$$

(2) 分子から分母の $R$ 倍を引くと $L/C-R^2$ となる。したがって必要十分条件は $L=CR^2$。この条件だけでは $L,C$ は一意に決まらない。$k>0$ とすれば

$$
L=\frac{kR}{\omega},\qquad C=\frac{k}{\omega R}.
$$

特に，二つのリアクタンスの絶対値を $R$ にそろえるなら $k=1$ である。

(3) 分圧の比が等しければよいから

$$
\frac{R_2}{R_1+R_2}=\frac{Z_4}{Z_3+Z_4},\qquad R_1Z_4=R_2Z_3.
$$

(4) $Z_3=R_3/(1+j\omega R_3C_3)$，$Z_4=R_4+1/(j\omega C_4)$ とすると

$$
\frac{R_2}{R_1}=\frac{Z_4}{Z_3}=\frac{R_4}{R_3}+\frac{C_3}{C_4}+j\left(\omega R_4C_3-\frac1{\omega R_3C_4}\right).
$$

実部と虚部を比較して

$$
\frac{R_2}{R_1}=\frac{R_4}{R_3}+\frac{C_3}{C_4},\qquad \omega^2R_3R_4C_3C_4=1.
$$

### 問題番号 2

(1) $E=RCv_c'+v_c$，$v_c(0)=0$ より，$v_c(t)=E(1-e^{-t/(RC)})$ となる。

(2) $E=Li'+Ri+v_c$，$v_c'=i/C$ なので，微分すると

$$
Li''+Ri'+\frac iC=0.
$$

(3) $i(0)=0$，$i'(0)=E/L$ である。$\alpha=R/(2L)$，$\omega_0=1/\sqrt{LC}$ とおくと，特性方程式の根は $-\alpha\pm\sqrt{\alpha^2-\omega_0^2}$。初期条件から

$$
i(t)=\frac EL e^{-\alpha t}\begin{cases}\sinh(\beta t)/\beta &R^2>4L/C,\quad \beta=\sqrt{\alpha^2-\omega_0^2},\\t&R^2=4L/C,\\\sin(\omega_d t)/\omega_d&R^2<4L/C,\quad\omega_d=\sqrt{\omega_0^2-\alpha^2}.\end{cases}
$$

過減衰，臨界減衰では一度だけ極大となり，減衰振動では正負が入れ替わる。いずれも $0$ に近づく。

![左は RC 回路の電圧，右は過減衰・臨界減衰・減衰振動の電流](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/waseda-university/ASE/eb/2007/eb_2007_circuit_plot.png)

## **Reference**

- 早稲田大学大学院 先進理工学研究科 電気・情報生命専攻 2007年度4月入学 修士課程入学試験問題，回路理論（原冊 3–4 頁）
