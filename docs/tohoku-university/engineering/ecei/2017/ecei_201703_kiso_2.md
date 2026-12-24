---
sidebar_label: "2017年3月実施 基礎科目 問題2 電気回路"
tags:
  - Tohoku-University
  - Electrical-Electronic.Circuits.Transmission-Line-and-Impedance-Matching
  - Electrical-Electronic.Circuits.Phasor-and-Impedance-Analysis
---

# 東北大学 工学研究科 電気・情報系 2017年3月実施 基礎科目 問題2 電気回路

## **Author**

祭音Myyura (Based on [蛋黄猫物理's answer](https://www.xiaohongshu.com/user/profile/67173192000000001e009fa7) refined with GPT 6 Astra)

## **Description**

(1) Fig. 2(a) に示す回路について、角周波数 $\omega$（$\omega^2=1/(LC)$）における端子間のインピーダンスを求めよ。

(2) 伝送線路について以下の問に答えよ。

(a) Fig. 2(b) は分布定数線路の微小区間 $\Delta x$ の等価回路である。この線路が無損失である場合に、線路の微小区間等価回路、特性インピーダンス $Z_1$ および位相定数 $\beta_1$ を示せ。ただし、$R,G,L$ および $C$ は、それぞれ線路の単位長当たりの抵抗、コンダクタンス、インダクタンス、および容量である。

(b) Fig. 2(c) に示すように、長さ $3\lambda/2$ の無損失線路の端子対 (2-2′) に負荷 $Z_L$ が接続されている。端子対 (1-1′) から見たインピーダンス $Z_2$ を求めよ。ただし、線路上の波長、線路の特性インピーダンスおよび位相定数を、それぞれ $\lambda,Z$ および $\beta$ とする。

(c) Fig. 2(d) に示すように、線路 X の端子対 (2-2′) に負荷 $Z_L$ が接続されている。別の線路 Y を端子対 (1-1′) に接続し、端子対 (3-3′) を短絡する。端子対 (1-1′) から見たインピーダンスが線路 Y に影響されない場合、線路 Y の長さ $\ell$ を $\lambda$ を用いて示せ。ただし、線路上の波長、線路の特性インピーダンスおよび位相定数を、それぞれ $\lambda,Z$ および $\beta$ とする。また、どちらの線路も無損失である。

![Fig. 2](https://raw.githubusercontent.com/Myyura/the_kai_project_assets/main/kakomon/tohoku-university/engineering/ecei/2017/ecei_201703_kiso_2.png)

### 题目描述

(1) 对图 2(a)，求角频率 $\omega$ 满足 $\omega^2=1/(LC)$ 时的端口阻抗。

(2) 回答传输线问题。

(a) 图 2(b) 是分布参数传输线微段 $\Delta x$ 的等效电路。$R,G,L,C$ 分别为单位长度的电阻、电导、电感和电容。给出无损时的微段等效电路、特性阻抗 $Z_1$ 及相位常数 $\beta_1$。

(b) 图 2(c) 中，长 $3\lambda/2$ 的无损线在端口 (2-2′) 接负载 $Z_L$。求从 (1-1′) 看入的阻抗 $Z_2$。线上的波长、特性阻抗和相位常数依次为 $\lambda,Z,\beta$。

(c) 图 2(d) 中，线 X 的 (2-2′) 接负载 $Z_L$，将另一条线 Y 接到 (1-1′)，并将 (3-3′) 短路。若从 (1-1′) 看入的阻抗不受线 Y 影响，用 $\lambda$ 表示 Y 的长度 $\ell$。两线均无损，波长、特性阻抗和相位常数分别为 $\lambda,Z,\beta$。

## **Kai**

### (1)

$X=\omega L=1/(\omega C)$ とおく。上側の三角形を Y 形に変換する。三辺の和が $r$ なので、上、左、右の枝は順に

$$
\frac r9+\frac{X^2}r,\qquad \frac r9+\frac{jX}3,\qquad \frac r9-\frac{jX}3.
$$

左右に下側の素子を足すと $2r/9\pm4jX/3$。この二つを並列にして上の枝を足せば

$$
Z_{\rm in}=\frac r9+\frac{X^2}r+\frac{(2r/9)^2+(4X/3)^2}{4r/9}=\frac{2r}9+\frac{5L}{rC}.
$$

### (2)

(a) $R=G=0$ だから図 (b) の抵抗を短絡し、コンダクタンスを開放する。直列に $L\Delta x$、出力端に並列に $C\Delta x$ が残る。

$$
V'=-j\omega LI,\quad I'=-j\omega CV,\quad V''=-\omega^2LCV.
$$

進行波の電圧と電流の比から $Z_1=\sqrt{L/C}$、波の式から $\beta_1=\omega\sqrt{LC}$。

(b) $\beta(3\lambda/2)=3\pi$。半波長ごとに同じインピーダンスになるから $Z_2=Z_L$。

(c) 並列の線路 Y の入力アドミタンスを $0$ にすればよい。短絡端なので $Z_{\rm Y}=jZ\tan(\beta\ell)$。したがって $\ell=(2k+1)\lambda/4$（$k=0,1,\ldots$）。

## **Reference**

- [東北大学 入試問題（PDF 3–4 ページ）](https://www.ecei.tohoku.ac.jp/ecei_web/files/admission/201703kiso.pdf#page=3)
