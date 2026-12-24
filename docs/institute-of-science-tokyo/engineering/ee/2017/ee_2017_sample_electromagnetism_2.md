---
sidebar_label: "2017年度 想定問題 電磁気学2"
tags:
  - institute-of-science-tokyo
  - Physics.Electromagnetism.Ampere-Law
  - Physics.Electromagnetism.Coaxial-Capacitor-and-Line
  - Physics.Electromagnetism.Electromagnetic-Induction-and-Inductance
---
# 東京工業大学 工学院 電気電子系 2017年度 想定問題 電磁気学2

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

図 2.1 のように，半径 $a$ の円柱状の内部導体と厚さを無視できる半径 $b$ の円筒状の外部導体で構成される無限長の同軸線路がある。内部導体では $+z$ 方向に，外部導体では $-z$ 方向に電流 $I$ が流れる往復回路であり，各導体内では電流は一様に流れている。ただし，内部導体の透磁率は $\mu_i$ とし，内部導体以外の透磁率は真空の透磁率 $\mu_0$ とする。中心軸からの距離を $r$ として，以下の問に答えよ。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electromagnetism_2_fig2_1.png" width="643" alt="図2.1 往復電流が流れる同軸線路" />

1) 内部導体中の電流密度の大きさ $J$ を示せ。

2) 中心軸からの距離 $r$ における磁界の大きさ $H$ を $r$ の関数 $H(r)$ として示せ。

3) $\mu_i=2\mu_0$ として磁束密度の大きさ $B$ を $r$ の関数 $B(r)$ としてグラフに表せ。

4) 中心軸からの距離 $r$ が $a<r<b$ となる領域での長さ $\ell$ あたりの磁束 $\Phi_e$ を求めよ。

5) 中心軸からの距離 $r$ が $0<r<a$ となる内部導体部分の領域で電流と鎖交する長さ $\ell$ あたりの磁束 $\Phi_i$ を求めよ。

6) この同軸線路の長さ $\ell$ あたりの自己インダクタンス $L$ を求めよ。

### 题目描述

如图 2.1，无限长同轴线由半径 $a$ 的圆柱形内导体和厚度可忽略、半径 $b$ 的圆筒形外导体构成。电流 $I$ 在内导体中沿 $+z$ 方向，在外导体中沿 $-z$ 方向，形成回路，在各导体内均匀分布。内导体的磁导率为 $\mu_i$，其他部分的磁导率为真空磁导率 $\mu_0$。设到中心轴的距离为 $r$，回答下列问题。

1) 写出内导体中电流密度的大小 $J$。

2) 将距离中心轴 $r$ 处的磁场强度大小写成 $r$ 的函数 $H(r)$。

3) 设 $\mu_i=2\mu_0$，画出磁感应强度的大小 $B$ 随 $r$ 变化的图像。

4) 求距离中心轴 $a<r<b$ 的区域内长度为 $\ell$ 的一段所对应的磁通量 $\Phi_e$。

5) 求内导体中 $0<r<a$ 区域内长度为 $\ell$ 的一段与电流交链的磁通量 $\Phi_i$。

6) 求长度为 $\ell$ 的同轴线的自感 $L$。

## **Kai**

### 1)

電流は一様なので $J=I/(\pi a^2)$。

### 2)

半径 $r$ の円にアンペールの法則を使う。円内の電流は順に $I r^2/a^2,\ I,\ I-I=0$ なので

$$
H(r)=\begin{cases}Ir/(2\pi a^2)&(0\le r<a),\\I/(2\pi r)&(a<r<b),\\0&(b<r).\end{cases}
$$

### 3)

$B=\mu H$ より $r=a$ のすぐ内側では $\mu_0I/(\pi a)$，すぐ外側ではその半分になる。$r=b$ の外側では 0 になる。

<img src="https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/institute-of-science-tokyo/engineering/ee/2017/ee_2017_sample_electromagnetism_2_answer.svg" width="540" alt="内部導体と外部導体の境界における磁束密度の変化" />

### 4)

$$
\Phi_e=\ell\int_a^b\frac{\mu_0I}{2\pi r}\,dr=\frac{\mu_0 I\ell}{2\pi}\log\frac ba.
$$

### 5)

半径 $r$ の微小部分を通る磁束と鎖交する電流は，全電流の $r^2/a^2$ 倍である。したがって

$$
\Phi_i=\ell\int_0^a\frac{r^2}{a^2}\frac{\mu_iIr}{2\pi a^2}\,dr=\frac{\mu_iI\ell}{8\pi}.
$$

### 6)

$$
L=\frac{\Phi_e+\Phi_i}I=\frac{\mu_0\ell}{2\pi}\log\frac ba+\frac{\mu_i\ell}{8\pi}.
$$

3) と同じ $\mu_i=2\mu_0$ の場合は $L=\dfrac{\mu_0\ell}{2\pi}\left(\log\dfrac ba+\dfrac12\right)$。

## **Reference**

- [東京工業大学 平成29年4月入学及び平成28年9月入学 工学院 電気電子系 筆答専門試験科目 想定問題（PDF 12 ページ）](https://www.titech.ac.jp/graduate_school/news/pdf/17_H2904.H2809_sotei_denkidenshi.pdf#page=12)
