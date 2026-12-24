---
title: SL₂(ℤ) 의 기본 영역의 넓이
title_en: Area of the Fundamental Domain of SL₂(ℤ)
aliases: [기본 영역의 쌍곡 넓이, 모듈러 군의 기본 영역의 넓이, hyperbolic area of the fundamental domain, area of the modular fundamental domain]
kind: theorem
field: geometry
msc: ["51M25", "11F06"]
level: undergrad
summary: "정수 행렬의 군 SL₂(ℤ) 의 기본 영역은 각이 60도, 60도, 0 인 채운 쌍곡 삼각형이고 쌍곡 넓이는 원주율의 3분의 1 이다. 어떤 높이에서 자른 조각의 넓이, 허수축으로 나눈 두 반쪽의 넓이를 구하고, 기본 영역을 군의 원소로 옮긴 것끼리는 겹치는 부분의 넓이가 0 임을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, finite-sum-of-reals, definition-of-pi, inverse-cosine, trigonometric-values-and-pi-estimates, complex-number, complex-conjugate, modulus-of-complex-number, additivity-of-the-integral, extended-complex-plane, cayley-transform, group-action, special-linear-group, moebius-action-on-upper-half-plane, half-plane-automorphisms, fundamental-domain-of-sl2z, equivalent-points-in-fundamental-domain, hyperbolic-isometry, hyperbolic-line, hyperbolic-angle, hyperbolic-area, invariance-of-hyperbolic-area, area-of-a-hyperbolic-triangle]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.2.2 Finite polyhedra, Lemma 3.2.7, p.79; 3.2.3 Polygons, Proposition 3.2.9, p.80; 3.4.1 Fundamental and Dirichlet domains, Figure 3.15, Definition 3.4.1, Exercise 3.4.3, p.90"
    checked: original
    note: "출처의 명제는 이상 꼭짓점의 각을 0 으로 세어 다각형의 넓이를 각으로 적는다. 각이 π/3, π/3, 0 인 삼각형에 쓰면 (2)의 π/3 이 나온다. Figure 3.15 와 Exercise 3.4.3 은 이상 꼭짓점이 하나인 이 삼각형이 PSL₂(ℤ) 의 기본 영역이라는 것이고, (1)이 그 삼각형을 적는다. Lemma 3.2.7 은 horosphere 의 조각 위로 뻗은 뿔의 부피에 관한 식으로, 평면에서는 (3)의 1/c 을 준다."
  - ref: girondo-munoz-triangle-groups
    loc: "2 Preliminaries, p.4"
    checked: original
    note: "출처는 바깥 군의 기본 영역을 k개 옮겨 합친 것이 지표가 k 인 부분군의 기본 영역이라는 것과 넓이의 비로 k 를 셈한다. (5)의 마지막 식이 SL₂(ℤ) 에서 옮긴 조각들의 넓이를 더하는 것이다."
  - ref: cohen-introduction-modular-forms
    loc: "3.3 The Scalar Product, p.14–15"
    checked: original
    note: "출처는 모듈러 군에서 변하지 않는 함수를 dxdy/y² 으로 적분할 때 기본 영역 위의 적분으로 적는다. (2)는 그 함수가 1 인 경우의 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
기본 영역 $\mathbf{F} = \{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2},\ |z| \ge 1\}$은 [[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]], 점 $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 것이다. $\rho$와 $\rho + 1$은 $\mathbf{F}$의 점이다. $\gamma \in SL_2(\mathbb{Z})$와 $z \in \mathfrak{H}$에 대한 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이고, $\gamma \cdot \mathbf{F} = \{\gamma \cdot z : z \in \mathbf{F}\}$로 쓴다. $\operatorname{area}_{\mathfrak{H}}$는 [[hyperbolic-area|쌍곡 넓이]], 채운 쌍곡 삼각형 $\operatorname{Fill}(X, Y, Z)$와 그 꼭짓점의 각은 [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]], 이상점 $[1 : 0]$은 [[hyperbolic-line|쌍곡 직선]]의 것이다. 유한 합 $\sum$은 [[finite-sum-of-reals]]의 것이다.

다음이 성립한다.

1. (**삼각형으로 보기**) $\mathbf{F} = \operatorname{Fill}(\rho, \rho + 1, [1 : 0])$이고, 그 각은 $\rho$와 $\rho + 1$에서 $\pi/3$, $[1 : 0]$에서 $0$이다.
2. (**넓이**)
   $$
   \operatorname{area}_{\mathfrak{H}}(\mathbf{F}) = \frac{\pi}{3}
   $$
   이다.
3. (**높이로 자르기**) $c \ge 1$인 실수 $c$에 대하여, $\operatorname{Im} z \le c$인 $z \in \mathbf{F}$ 전체의 집합은 콤팩트이고 그 쌍곡 넓이는 $\dfrac{\pi}{3} - \dfrac{1}{c}$이다. $c \le \operatorname{Im} z$인 $z \in \mathbf{F}$ 전체의 집합의 쌍곡 넓이는 $\dfrac{1}{c}$이다.
4. (**두 반쪽**) $\operatorname{Re} z \le 0$인 $z \in \mathbf{F}$ 전체의 집합은 $\operatorname{Fill}(\rho, i, [1 : 0])$이고, $0 \le \operatorname{Re} z$인 것 전체의 집합은 $\operatorname{Fill}(\rho + 1, i, [1 : 0])$이다. 두 삼각형의 각은 모두 $i$에서 $\pi/2$, $[1 : 0]$에서 $0$, 나머지 꼭짓점에서 $\pi/3$이고, 쌍곡 넓이는 모두 $\pi/6$이다.
5. (**옮긴 조각들**) $\gamma \in SL_2(\mathbb{Z})$이면 $\gamma \cdot \mathbf{F}$의 쌍곡 넓이는 $\pi/3$이다. $\gamma$가 $I_2$도 $-I_2$도 아니면 $\mathbf{F} \cap (\gamma \cdot \mathbf{F})$의 쌍곡 넓이는 $0$이다. 따라서 $N$이 자연수이고 $\gamma_1, \dots, \gamma_N \in SL_2(\mathbb{Z})$이며 $j \ne k$일 때마다 $\gamma_j$가 $\gamma_k$도 $-\gamma_k$도 아니면
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}\bigl((\gamma_1 \cdot \mathbf{F}) \cup \dots \cup (\gamma_N \cdot \mathbf{F})\bigr) \\
   &\quad = \frac{N\pi}{3}
   \end{aligned}
   $$
   이다.
:::

:::english
The fundamental domain $\mathbf{F} = \{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2},\ |z| \ge 1\}$, the point $\rho = \exp(2\pi i/3)$, the action $\gamma \cdot z$ of $\gamma \in SL_2(\mathbb{Z})$ on $\mathfrak{H}$, $\operatorname{area}_{\mathfrak{H}}$, the filled hyperbolic triangle $\operatorname{Fill}(X, Y, Z)$ with the angles at its vertices, and the ideal point $[1 : 0]$ are those of their entries. We write $\gamma \cdot \mathbf{F} = \{\gamma \cdot z : z \in \mathbf{F}\}$.

The following hold.

1. (**As a triangle**) $\mathbf{F} = \operatorname{Fill}(\rho, \rho + 1, [1 : 0])$, with angles $\pi/3$ at $\rho$ and $\rho + 1$, and $0$ at $[1 : 0]$.
2. (**Area**)
   $$
   \operatorname{area}_{\mathfrak{H}}(\mathbf{F}) = \frac{\pi}{3}.
   $$
3. (**Cutting at a height**) Let $c \ge 1$ be real. The set of all $z \in \mathbf{F}$ with $\operatorname{Im} z \le c$ is compact and has hyperbolic area $\dfrac{\pi}{3} - \dfrac{1}{c}$. The set of all $z \in \mathbf{F}$ with $c \le \operatorname{Im} z$ has hyperbolic area $\dfrac{1}{c}$.
4. (**The two halves**) The set of all $z \in \mathbf{F}$ with $\operatorname{Re} z \le 0$ is $\operatorname{Fill}(\rho, i, [1 : 0])$, and the set of those with $0 \le \operatorname{Re} z$ is $\operatorname{Fill}(\rho + 1, i, [1 : 0])$. In both triangles the angle is $\pi/2$ at $i$, $0$ at $[1 : 0]$ and $\pi/3$ at the remaining vertex, and both have hyperbolic area $\pi/6$.
5. (**Translates**) If $\gamma \in SL_2(\mathbb{Z})$, then $\gamma \cdot \mathbf{F}$ has hyperbolic area $\pi/3$. If $\gamma$ is neither $I_2$ nor $-I_2$, then $\mathbf{F} \cap (\gamma \cdot \mathbf{F})$ has hyperbolic area $0$. Hence, if $N$ is a natural number, $\gamma_1, \dots, \gamma_N \in SL_2(\mathbb{Z})$, and $\gamma_j$ is neither $\gamma_k$ nor $-\gamma_k$ whenever $j \ne k$, then
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}\bigl((\gamma_1 \cdot \mathbf{F}) \cup \dots \cup (\gamma_N \cdot \mathbf{F})\bigr) \\
   &\quad = \frac{N\pi}{3}.
   \end{aligned}
   $$
:::

## 직관

$\mathbf{F}$는 두 세로 직선과 단위원으로 둘러싸여 있습니다. 셋은 모두 쌍곡 직선이므로 $\mathbf{F}$는 꼭짓점 하나가 이상점인 쌍곡 삼각형입니다. 위로 끝없이 뻗는데도 넓이가 유한한 것은, 높이가 커질수록 가로 폭 $1$이 쌍곡 거리로는 점점 좁아지기 때문입니다. (3)은 높이 $c$ 위쪽에 남은 넓이가 $1/c$뿐이라고 말합니다.

넓이는 각만 알면 나옵니다. 아래쪽 두 꼭짓점의 각이 $\pi/3$이므로 $\pi - \tfrac{\pi}{3} - \tfrac{\pi}{3} = \tfrac{\pi}{3}$입니다.

$SL_2(\mathbb{Z})$의 원소로 옮긴 조각 $\gamma \cdot \mathbf{F}$는 상반평면을 덮습니다. 실수축에 가까운 조각은 그림에서 아주 작아 보이지만 쌍곡 넓이는 모두 같고, 서로 다른 조각은 경계에서만 만나므로 넓이가 그대로 더해집니다. 상반평면 전체가 쌍곡 넓이를 갖지 않는다는 것과도 맞습니다.

## 증명

:::idea
$\mathbf{F}$를 정하는 세 부등식이 세 쌍곡 직선의 닫힌 쪽임을 읽고 각을 $\operatorname{Cay}$의 식으로 구한 뒤 삼각형의 넓이 공식을 쓴다. 옮긴 조각은 $\mathbf{F}$에서 $\mathbf{F}$로 가는 점이 세 직선 위에만 있다는 사실로 다룬다.
:::

:::hint
각 $\angle_\rho(\rho + 1, [1 : 0])$에서 $[1 : 0]$을 향한 방향은 $1$이다. $\operatorname{Cay}_\rho(\rho + 1)$은 얼마인가?
:::

:::hint
$z \in \mathbf{F}$이고 $\gamma \cdot z \in \mathbf{F}$이면 $\gamma \cdot z$는 어디에 있는가?
:::

:::proof
"삼각형 (4)", "각 (1)", "넓이 (5)", "불변 (2)"처럼 쓴 것은 차례로 [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]], [[hyperbolic-angle|쌍곡 각]], [[hyperbolic-area|쌍곡 넓이]], [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 번호이고, "동치 (2)"처럼 쓴 것은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 번호이다. 동치 (1)에 의해
$$
\begin{aligned}
\rho &= \frac{-1 + \sqrt{3}\,i}{2}, \\
\rho + 1 &= -\overline{\rho} = \frac{1 + \sqrt{3}\,i}{2}
\end{aligned}
$$
이고 $|\rho| = |\rho + 1| = 1$이다.

**1과 4의 집합.** [[hyperbolic-line|쌍곡 직선]]의 (1)과 (5)에 의해, $\rho$와 $\rho + 1$과 $i$는 이상점이 $\jmath(-1)$, $\jmath(1)$인 쌍곡 직선 $L = \{z \in \mathfrak{H} : |z| = 1\}$의 점이고, 실수 $x_0$에 대하여 $\{z \in \mathfrak{H} : \operatorname{Re} z = x_0\}$은 $[1 : 0]$을 이상점으로 갖는 쌍곡 직선이다. $L$의 이상점은 $[1 : 0]$이 아니므로, $L$의 서로 다른 두 점과 $[1 : 0]$이 모두 놓이는 쌍곡 직선은 없다. $L$의 계수로 $(1, 0, -1)$을 쓰면 $[1 : 0]$에서의 수가 $1 > 0$이므로 $L$의 닫힌 $[1 : 0]$ 쪽은 $|z| \ge 1$이다. $P$, $Q \in L$이고 $\operatorname{Re} P < \operatorname{Re} Q$이면, 계수가 $(0, 1, -\operatorname{Re} P)$인 직선의 닫힌 $Q$ 쪽은 $\operatorname{Re} P \le \operatorname{Re} z$이고 계수가 $(0, 1, -\operatorname{Re} Q)$인 직선의 닫힌 $P$ 쪽은 $\operatorname{Re} z \le \operatorname{Re} Q$이다. 따라서 $\operatorname{Fill}(P, Q, [1 : 0])$은 $\operatorname{Re} P \le \operatorname{Re} z \le \operatorname{Re} Q$이고 $|z| \ge 1$인 $z \in \mathfrak{H}$ 전체의 집합이다. $(P, Q)$를 $(\rho, \rho + 1)$, $(\rho, i)$, $(i, \rho + 1)$로 두면 (1)과 (4)의 집합이 나온다.

**1과 4의 각.** 각 (1)에 의해 $\operatorname{aim}_P([1 : 0]) = 1$이고, $u = \operatorname{Cay}_P(Q) = (Q - P)/(Q - \overline{P})$이면 $\operatorname{aim}_P(Q) = u/|u|$이다. 그러므로 $\angle_P(Q, [1 : 0])$의 코사인은 $\operatorname{Re} u/|u|$이다. 계산하면
$$
\begin{aligned}
\operatorname{Cay}_\rho(\rho + 1) &= \frac{1}{1 + \sqrt{3}\,i} \\
&= \frac{1 - \sqrt{3}\,i}{4}, \\
\operatorname{Cay}_\rho(i) &= \frac{1 + (2 - \sqrt{3})i}{1 + (2 + \sqrt{3})i} \\
&= \frac{2 - 2\sqrt{3}\,i}{8 + 4\sqrt{3}}, \\
\operatorname{Cay}_i(\rho) &= \frac{-1 + (\sqrt{3} - 2)i}{-1 + (\sqrt{3} + 2)i} \\
&= \frac{4i}{8 + 4\sqrt{3}}
\end{aligned}
$$
이다. 앞의 두 수에서 $\operatorname{Re} u/|u| = 1/2$이고 마지막 수에서 $0$이다. $\cos(\pi/3) = 1/2$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)) $\rho$의 각은 두 경우에 모두 $\pi/3$이고, $\angle_i(\rho, [1 : 0]) = \pi/2$이다. $\operatorname{ref}_0$은 $\rho$를 $\rho + 1$로, $\rho + 1$을 $\rho$로 보내고 $i$와 $[1 : 0]$을 고정하므로, 각 (3)에 의해 $\rho + 1$의 각도 두 경우에 모두 $\pi/3$이고 $\angle_i(\rho + 1, [1 : 0]) = \pi/2$이다. $[1 : 0]$의 각은 약속에 의해 $0$이다.

**2의 증명과 4의 넓이.** 삼각형 (4)의 (i)에 의해 $\mathbf{F}$의 넓이는 $\pi - \tfrac{\pi}{3} - \tfrac{\pi}{3} = \tfrac{\pi}{3}$이고, 두 반쪽의 넓이는 $\pi - \tfrac{\pi}{3} - \tfrac{\pi}{2} = \tfrac{\pi}{6}$이다.

**3의 증명.** $[-\tfrac{1}{2}, \tfrac{1}{2}]$에서 $g(x) = \sqrt{1 - x^2}$으로 두면 $0 < g(x) \le 1 \le c$이고, $\mathbf{F}$는 넓이 (5)에서 $a = -\tfrac{1}{2}$, $b = \tfrac{1}{2}$로 둔 $S_g$이다. 그 (i)을 $h = c$인 상수함수에 쓰면 첫 집합은 콤팩트이고 넓이가
$$
\int_{-1/2}^{1/2} \frac{1}{g(x)}\,dx - \frac{1}{c}
$$
이다. 넓이 (5)의 (ii)와 (2)에 의해 이 적분은 $\tfrac{\pi}{3}$이다. $c \ge 1$이고 $\operatorname{Im} z \ge c$이면 $|z| \ge 1$이므로 둘째 집합은 $g$ 자리에 상수함수 $c$를 둔 $S_c$이고, 넓이 (5)의 (ii)에 의해 넓이는 $\tfrac{1}{c}$이다.

**5의 증명.** [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (3)에 의해 $z$를 $\gamma \cdot z$로 보내는 함수는 $h_\gamma$이다. 불변 (4)에 의해 $\gamma \cdot \mathbf{F}$의 넓이는 $\mathbf{F}$의 넓이와 같다.

$\gamma \ne I_2$, $-I_2$이고 $w \in \mathbf{F} \cap (\gamma \cdot \mathbf{F})$라 하자. $w = \gamma \cdot z$인 $z \in \mathbf{F}$가 있으므로 동치 (2)를 쓸 수 있다. (가)이면 $\operatorname{Re} w = \tfrac{1}{2}$, (나)이면 $\operatorname{Re} w = -\tfrac{1}{2}$, (다)이면 $|z| = 1$이고 $w = -1/z$이므로 $|w| = 1$, (라)이면 $w$는 $\rho$이거나 $\rho + 1$이므로 $|w| = 1$이다. 곧 $\mathbf{F} \cap (\gamma \cdot \mathbf{F})$는 세 쌍곡 직선 $\{\operatorname{Re} z = \tfrac{1}{2}\}$, $\{\operatorname{Re} z = -\tfrac{1}{2}\}$, $\{|z| = 1\}$의 합집합에 포함된다. 이 집합은 $\mathfrak{H}$에서 닫혀 있으므로 세 직선과의 교집합도 닫혀 있고, 넓이 (4)에 의해 그 넓이는 $0$이다. 불변 (2)의 부등식에 의해 세 교집합의 합집합인 $\mathbf{F} \cap (\gamma \cdot \mathbf{F})$의 넓이도 $0$이다.

끝으로 $j \ne k$이면
$$
\begin{aligned}
&(\gamma_j \cdot \mathbf{F}) \cap (\gamma_k \cdot \mathbf{F}) \\
&\quad = \gamma_j \cdot \bigl(\mathbf{F} \cap (\gamma_j^{-1}\gamma_k \cdot \mathbf{F})\bigr)
\end{aligned}
$$
이고 $\gamma_j^{-1}\gamma_k$는 $I_2$도 $-I_2$도 아니므로, 불변 (4)에 의해 이 교집합의 넓이는 $0$이다. 불변 (2)의 등호에 의해 합집합의 넓이는 $N$개의 $\tfrac{\pi}{3}$의 합이다.
:::

## 예시와 반례

:::example[높이 1 에서 자른 두 조각]
(3)에서 $c = 1$로 두면 아래 조각 $\{z \in \mathbf{F} : \operatorname{Im} z \le 1\}$의 넓이는 $\tfrac{\pi}{3} - 1$이고 약 $0.0472$입니다. 위 조각은 가로 폭이 $1$이고 높이 $1$부터 위로 끝없이 뻗은 띠이고 넓이는 $1$입니다. $\mathbf{F}$의 넓이는 약 $1.0472$이므로 대부분이 위 조각에 있습니다. $c = 100$이면 위에 남는 넓이는 $0.01$입니다.
:::

:::example[ρ 둘레의 세 조각]
$S = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, $T = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이면 $S \cdot z = -1/z$, $T \cdot z = z + 1$입니다. 세 원소 $I_2$, $T^{-1}$, $S$는 서로 같지도 않고 $-1$배도 아니므로, (5)에 의해 $\mathbf{F} \cup (T^{-1} \cdot \mathbf{F}) \cup (S \cdot \mathbf{F})$의 쌍곡 넓이는 $\pi$입니다. $S \cdot \mathbf{F}$는 닫힌 단위원판 안에서 실수축의 $0$에 뾰족하게 닿는 유계인 집합이지만, 위로 끝없이 뻗은 $\mathbf{F}$와 넓이가 같습니다.
:::

:::example[두 반쪽을 서로 옮기는 대칭]
$\operatorname{ref}_0(z) = -\overline{z}$는 (4)의 왼쪽 반쪽을 오른쪽 반쪽으로 보냅니다. 그런데 $SL_2(\mathbb{Z})$의 원소로는 왼쪽 반쪽을 오른쪽 반쪽으로 보낼 수 없습니다. 왼쪽 반쪽의 $-\tfrac{1}{4} + 2i$는 $|\operatorname{Re} z| < \tfrac{1}{2}$이고 $|z| > 1$인 점이어서, [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (3)에 의해 $\mathbf{F}$에서 이 점과 동치인 점은 자기뿐이기 때문입니다.
:::

:::counterexample[γ = −I₂ 일 때의 교집합]
$-I_2 \cdot z = z$이므로 $\mathbf{F} \cap (-I_2 \cdot \mathbf{F}) = \mathbf{F}$이고 그 쌍곡 넓이는 $0$이 아니라 $\tfrac{\pi}{3}$입니다. (5)의 둘째 말에서 $\gamma$가 $-I_2$인 경우를 뺀 까닭입니다. 행렬로는 다르지만 상반평면에 하는 일은 $I_2$와 같습니다.
:::

## 확인 질문

:::check[$\{z \in \mathfrak{H} : |\operatorname{Re} z| \le \tfrac{1}{2}\}$도 $SL_2(\mathbb{Z})$의 모든 궤도와 만난다. 이 집합의 쌍곡 넓이도 $\tfrac{\pi}{3}$인가?]
아닙니다. 이 세로 띠는 [[hyperbolic-area|쌍곡 넓이]]의 (6)에 의해 쌍곡 넓이를 갖지 않습니다. 단위원 아래쪽에는 $\mathbf{F}$를 옮긴 조각이 끝없이 들어 있습니다. 예컨대 자연수 $k$마다 $-1/(z + k)$로 옮긴 조각들이 그 가운데 있습니다.
:::

:::check[(3)에서 $c$가 $1$보다 작으면 식 $\tfrac{\pi}{3} - \tfrac{1}{c}$는 어떻게 되는가?]
식은 더 이상 맞지 않습니다. $c = \tfrac{\sqrt{3}}{2}$이면 $\operatorname{Im} z \le c$인 $\mathbf{F}$의 점은 $\rho$와 $\rho + 1$뿐이어서 넓이가 $0$인데, 식의 값은 $\tfrac{\pi}{3} - \tfrac{2}{\sqrt{3}}$으로 음수입니다. $c < 1$이면 높이 $c$의 가로선이 단위원 안쪽을 지나므로 위쪽 조각이 온전한 띠가 아닙니다.
:::
