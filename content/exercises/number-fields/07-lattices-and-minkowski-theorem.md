---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, 문제 절, problem [China TST 1998] alg-NT/classgrp.tex:1142–1149 — 문제 '차가 모두 격자에 드는 m + 1 개의 점'의 1과 같은 발상(넓이가 n 보다 큰 다각형을 옮겨 격자점을 n + 1 개 넘게 담는 것)"
added: 2026-12-23
---

:::exercise[합동식 하나와 둘이 정하는 ℝ³ 의 격자]
$$
\begin{aligned}
H = \{&x \in \mathbb{Z}^3 : \\
&7 \mid x_1 + 2x_2 + 3x_3\}
\end{aligned}
$$
이라 하자.

1. $H$가 격자임을 보이고 $\mathbb{Z}$-기저와 여부피를 구하여라. $\mathbb{Z}^3$에서 $H$의 지표는 얼마인가?
2. $H' = \{x \in H : x_1 \equiv x_2 \pmod 2\}$의 여부피를 구하여라.
:::

:::solution
**1.** $x \in H$이면 $x_1 = -2x_2 - 3x_3 + 7k$인 정수 $k$가 있으므로
$$
\begin{aligned}
x = {}&k\,(7, 0, 0) + x_2\,(-2, 1, 0) \\
&+ x_3\,(-3, 0, 1)
\end{aligned}
$$
이다. 거꾸로 세 벡터는 모두 $H$에 속하고 $H$는 덧셈으로 닫혀 있으므로 $H$는 세 벡터의 정수 계수 일차결합 전체이다. 세 벡터를 열로 하는 행렬은 위삼각이고 행렬식은 $7$이다. [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (1)의 (iii)에 의해 $H$는 격자이고 세 벡터는 $\mathbb{Z}$-기저이며 여부피는 $7$이다. $\mathbb{Z}^3$의 여부피는 $1$이므로 같은 항목의 (2)의 (i)에 의해 지표는 $7$이다.

**2.** $x \in H$에 $[x_1 - x_2] \in \mathbb{Z}_2$를 대응시키는 함수는 군 준동형이고 핵이 $H'$이다. $(7, 0, 0) \in H$의 값이 $[1]$이므로 전사이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $H/H'$은 $\mathbb{Z}_2$와 동형이므로 $H$에서 $H'$의 지표는 $2$이다. 따라서 격자 항목의 (2)의 (i)에 의해 $H'$은 격자이고 여부피는 $2 \cdot 7 = 14$이다.
:::

:::exercise[유리수 벡터가 생성한 부분군]
$v_1, \dots, v_k \in \mathbb{R}^n$의 성분이 모두 유리수이고, $G$는 $v_1, \dots, v_k$의 정수 계수 일차결합 전체라 하자.

1. $G$가 이산임을 보여라. $v_1, \dots, v_k$ 가운데 $\mathbb{R}^n$의 기저를 이루는 $n$개가 있으면 $G$가 격자임을 보여라.
2. $n = 2$이고 세 벡터가
   $$
   \Bigl(\frac{1}{2}, \frac{1}{3}\Bigr),\ \Bigl(\frac{1}{3}, \frac{1}{2}\Bigr),\ \Bigl(\frac{1}{6}, \frac{1}{6}\Bigr)
   $$
   일 때 $G$의 여부피를 구하여라.
3. 2의 앞의 두 벡터만으로 생성한 부분군 $G_0$의 여부피와, $G$에서 $G_0$의 지표를 구하여라.
:::

:::solution
**1.** $v_1, \dots, v_k$의 모든 성분에 자연수 $N$을 곱하면 정수가 되도록 공통분모 $N$을 잡는다. $g \in G$이면 $Ng \in \mathbb{Z}^n$이다. $g \ne 0$이면 $Ng$의 성분 가운데 절댓값이 $1$ 이상인 것이 있으므로 $\lVert g \rVert \ge \frac{1}{N}$이다. 따라서 [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (1)에 $\varepsilon = \frac{1}{N}$을 쓰면 $G$는 이산이다. $G$의 원소로 된 $\mathbb{R}^n$의 기저가 있으면 같은 항목의 (4)에 의해 $G$는 격자이다.

**2.** $6G = \{6g : g \in G\}$는 $(3, 2)$, $(2, 3)$, $(1, 1)$이 생성한다.
$$
\begin{aligned}
(3, 2) - 2\,(1, 1) &= (1, 0), \\
(2, 3) - 2\,(1, 1) &= (0, 1)
\end{aligned}
$$
이므로 $6G = \mathbb{Z}^2$이다. 곧 $G$는 $\mathbb{Z}^2$을 $\frac{1}{6}$배 한 것이다. $\frac{1}{6}$배의 행렬식은 $\frac{1}{36}$이므로 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (4)에 의해 $G$의 여부피는 $\frac{1}{36}$이다.

**3.** 두 벡터를 열로 하는 행렬의 행렬식은 $\frac{1}{4} - \frac{1}{9} = \frac{5}{36}$이다. $0$이 아니므로 격자 항목의 (1)의 (iii)에 의해 $G_0$은 여부피가 $\frac{5}{36}$인 격자이고, (2)의 (i)에 의해 지표는 $\frac{5}{36} \cdot 36 = 5$이다.
:::

:::exercise[차가 모두 격자에 드는 m + 1 개의 점]
$\mathfrak{L}$이 $\mathbb{R}^n$의 격자이고 $S \subseteq \mathbb{R}^n$이 조르당 가측이며 $m$이 자연수라 하자.

1. $\operatorname{vol}(S) > m\operatorname{covol}(\mathfrak{L})$이면, 어느 둘의 차도 $\mathfrak{L}$에 드는 서로 다른 $m + 1$개의 점이 $S$에 있음을 보여라. (도움말: [[blichfeldt-principle|블리히펠트 원리]]의 (1)에 나오는 집합들의 지시함수를 더하고 적분하여라.)
2. $\operatorname{vol}(S) = m\operatorname{covol}(\mathfrak{L})$이지만 그런 $m + 1$개의 점이 없는 $S$를, $\mathfrak{L} = \mathbb{Z}^n$일 때 모든 $m$에서 찾아라.
:::

:::solution
**1.** $\mathfrak{L}$의 $\mathbb{Z}$-기저 하나의 기본 칸을 $F$라 하고, 블리히펠트 원리의 (1)의 유한집합 $A$와 $a \in A$에 대하여 $S_a = (S - a) \cap F$라 하자. 그 (1)에 의해 $S_a$는 조르당 가측이고
$$
\sum_{a \in A} \operatorname{vol}(S_a) = \operatorname{vol}(S)
$$
이다. $y \in F$에 대하여 $y \in S_a$인 $a \in A$의 개수를 $N(y)$라 하자. 모든 $y \in F$에서 $N(y) \le m$이라고 해 보자. $F$를 포함하는 비퇴화 닫힌 상자 $R$를 잡으면, $R$의 모든 점에서
$$
\sum_{a \in A} \chi_{S_a} \le m\,\chi_F
$$
이다. [[jordan-measurable-set|조르당 가측 집합과 부피]]의 부피의 정의와 [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1), (2)를 $R$에 쓰면
$$
\begin{aligned}
\operatorname{vol}(S) &= \int_R \sum_{a \in A} \chi_{S_a} \\
&\le m \operatorname{vol}(F) = m \operatorname{covol}(\mathfrak{L})
\end{aligned}
$$
이다. 마지막 등호는 [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (5)의 (ii)이다. 이것은 가정과 어긋나므로 $N(y) \ge m + 1$인 $y \in F$가 있다. 서로 다른 $a_0, \dots, a_m \in A$에서 $y \in S_{a_k}$라 하면, $x_k = y + a_k$는 $S$의 서로 다른 $m + 1$개의 점이고 $x_j - x_k = a_j - a_k \in \mathfrak{L}$이다.

**2.** 첫째 좌표가 $0 \le x_1 < m$이고 나머지 좌표가 $0 \le x_k < 1$인 점 전체를 $S$라 하자. 이것은 $me_1, e_2, \dots, e_n$이 정하는 격자의 기본 칸이므로 격자 항목의 (5)의 (ii)에 의해 조르당 가측이고 부피는 $m$이다. $S$의 점들이 어느 둘의 차도 $\mathbb{Z}^n$에 든다고 하자. 둘째 좌표부터는 차가 절댓값이 $1$보다 작은 정수이므로 서로 같다. 첫째 좌표는 $0 \le x_1 < m$ 안에서 서로 정수만큼 다르므로 $m$개보다 많을 수 없다. 따라서 1의 부등호 $>$는 $\ge$로 바꿀 수 없다.
:::

:::exercise[x² + dy² 의 값과 소수]
$p$는 소수이고 $d$는 자연수이며, $u$는 $u^2 \equiv -d \pmod p$인 정수라 하자. 원주율에 대해서는 $\pi > 3$만 쓴다.

1. $p \mid x^2 + dy^2$이고
   $$
   0 < x^2 + dy^2 \le \frac{4\sqrt{d}}{\pi}\,p
   $$
   인 정수 $x$, $y$가 있음을 보여라.
2. $d = 2$이면 $p = x^2 + 2y^2$인 정수 $x$, $y$가 있음을 보여라.
3. $d = 3$이고 $p$가 홀수이면 $p = x^2 + 3y^2$인 정수 $x$, $y$가 있음을 보여라.
4. $d = 5$이면 $p$와 $2p$ 가운데 적어도 하나는 $x^2 + 5y^2$의 꼴임을 보여라. $p = 7$에서는 $p$가 이 꼴이 아님을 확인하여라.
:::

:::solution
**1.** [[minkowski-theorem-examples|민코프스키 정리로 얻는 정수해]]의 (2)에 의해
$$
\begin{aligned}
\mathfrak{L}_{p,u} = \{&x \in \mathbb{Z}^2 : \\
&x_1 \equiv u x_2 \!\!\pmod p\}
\end{aligned}
$$
는 여부피가 $p$인 격자이다. $x \in \mathfrak{L}_{p,u}$이면 $x_1^2 + d x_2^2 \equiv (u^2 + d)x_2^2 \equiv 0 \pmod p$이다. $T(x_1, x_2) = (x_1, \sqrt{d}\,x_2)$로 정한 선형사상은 행렬식이 $\sqrt{d}$이므로, [[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (4)에 의해 $T(\mathfrak{L}_{p,u})$는 여부피가 $\sqrt{d}\,p$인 격자이다.

$t > 0$이면 $\mathsf{X}_{0,1}(t)$는 $\lVert z \rVert \le \frac{t}{2}$인 점 전체이고, [[volume-of-norm-body|절댓값의 합이 정하는 볼록체의 부피]]의 (1)에 의해 그 부피는 $\frac{\pi}{4}t^2$이다. $\frac{\pi}{4}t^2 = 4\sqrt{d}\,p$인 $t$를 잡는다. [[norm-body|절댓값의 합이 정하는 볼록체]]의 (1)의 (ii)와 (4)에 의해 이 집합은 콤팩트이고 볼록이고 원점에 대해 대칭이며 조르당 가측이므로, [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 (2)에 의해 $0$이 아닌 $x \in \mathfrak{L}_{p,u}$가 있어 $T(x) \in \mathsf{X}_{0,1}(t)$이다. 이때
$$
\begin{aligned}
0 < x_1^2 + d x_2^2 &= \lVert T(x) \rVert^2 \\
&\le \frac{t^2}{4} = \frac{4\sqrt{d}}{\pi}\,p
\end{aligned}
$$
이다.

**2.** $\sqrt{2} < 1.42$이므로 $\frac{4\sqrt{2}}{\pi} < \frac{5.68}{3} < 2$이다. 1의 값은 $p$의 배수이고 $0$보다 크고 $2p$보다 작으므로 $p$이다.

**3.** $\sqrt{3} < 1.74$이므로 $\frac{4\sqrt{3}}{\pi} < \frac{6.96}{3} < 3$이다. 1의 값은 $p$이거나 $2p$이다. $p$가 홀수이면 $2p \equiv 2 \pmod 4$이다. 그런데 $x^2 + 3y^2 \equiv x^2 - y^2 \pmod 4$이고 제곱수는 법 $4$로 $0$이거나 $1$이므로 이 값은 $0, 1, 3$ 가운데 하나와 합동이다. 따라서 $2p$일 수 없고 $p = x^2 + 3y^2$이다.

**4.** $\sqrt{5} < 2.24$이므로 $\frac{4\sqrt{5}}{\pi} < \frac{8.96}{3} < 3$이고, 1의 값은 $p$이거나 $2p$이다. $p = 7$이면 $3^2 = 9 \equiv -5 \pmod 7$이므로 $u = 3$이 가정을 만족한다. $x^2 + 5y^2 = 7$이면 $y^2 \le 1$이고 $x^2$은 $7$이거나 $2$인데 이것은 제곱수가 아니다. 이때는 $14 = 3^2 + 5 \cdot 1^2$이다.
:::

:::exercise[두 실수를 같은 분모로 근사하기]
$a$, $b$는 실수이고 $N$은 자연수이다.

1. $1 \le q \le N^2$이고
   $$
   \begin{aligned}
   |qa - p_1| &\le \frac{1}{N}, \\
   |qb - p_2| &\le \frac{1}{N}
   \end{aligned}
   $$
   인 정수 $q$, $p_1$, $p_2$가 있음을 보여라.
2. $a = \sqrt{2}$, $b = \sqrt{3}$, $N = 3$일 때 1을 만족하는 $q$ 가운데 가장 작은 것을 구하여라.
3. $a$가 무리수이면, $q \ge 1$이고
   $$
   \begin{aligned}
   \Bigl|a - \frac{p_1}{q}\Bigr| &\le \frac{1}{q\sqrt{q}}, \\
   \Bigl|b - \frac{p_2}{q}\Bigr| &\le \frac{1}{q\sqrt{q}}
   \end{aligned}
   $$
   인 정수의 세쌍 $(q, p_1, p_2)$가 무한히 많음을 보여라.
:::

:::solution
**1.** $N = 1$이면 $q = 1$로 두고 $a$, $b$에 가장 가까운 정수를 $p_1$, $p_2$로 잡으면 된다. $N \ge 2$라 하자.
$$
M = \begin{pmatrix} -1 & 0 & a \\ 0 & -1 & b \\ 0 & 0 & 1 \end{pmatrix}
$$
의 행렬식은 $1$이고 $\frac{1}{N} \cdot \frac{1}{N} \cdot N^2 = 1$이다. [[minkowski-theorem-examples|민코프스키 정리로 얻는 정수해]]의 (1)에 의해 $0$이 아닌 $(p_1, p_2, q) \in \mathbb{Z}^3$이 있어 $|qa - p_1| \le \frac{1}{N}$, $|qb - p_2| \le \frac{1}{N}$, $|q| \le N^2$이다. $q = 0$이면 $|p_1|, |p_2| \le \frac{1}{N} < 1$에서 $p_1 = p_2 = 0$이 되어 모순이다. $q < 0$이면 세 수의 부호를 모두 바꾼다.

**2.** $1.41 < \sqrt{2} < 1.42$이고 $1.73 < \sqrt{3} < 1.74$이다. $q = 1$이면 $\sqrt{2}$에서 가장 가까운 정수까지의 거리가 $0.41$보다 크고, $q = 2$이면 $3.46 < 2\sqrt{3} < 3.48$에서 그 거리가 $0.46$보다 크다. 둘 다 $\frac{1}{3}$보다 크다. $q = 3$이면
$$
\begin{gathered}
4.23 < 3\sqrt{2} < 4.26, \\
5.19 < 3\sqrt{3} < 5.22
\end{gathered}
$$
이므로 $p_1 = 4$, $p_2 = 5$에서 두 차가 모두 $\frac{1}{3}$보다 작다. 가장 작은 $q$는 $3$이다.

**3.** 1의 세쌍에서는 $\sqrt{q} \le N$이므로 $\frac{1}{N} \le \frac{1}{\sqrt{q}}$이고, $q$로 나누면 두 부등식이 나온다. 그런 세쌍이 유한 개뿐이라 하자. $a$가 무리수이므로 그 모든 세쌍에서 $|qa - p_1| > 0$이고, 이 유한 개의 값보다 $\frac{1}{N}$이 작은 자연수 $N$이 있다. 이 $N$에 1을 쓰면 $|qa - p_1| \le \frac{1}{N}$인 세쌍이 나오는데, 이것도 두 부등식을 만족하므로 모순이다.
:::

:::exercise[좌표의 곱이 작은 격자점]
$\mathfrak{L}$은 $\mathbb{R}^3$의 격자이고 $V = \operatorname{covol}(\mathfrak{L})$이다.

1. $|x_1 x_2 x_3| \le \frac{2}{9}V$인 $0$이 아닌 $x \in \mathfrak{L}$이 있음을 보여라.
2. 상자 $|x_1|, |x_2|, |x_3| \le c$를 써서 같은 논법을 하면 $\frac{2}{9}V$ 대신 무엇이 나오는가?
3. $|x_1|(x_2^2 + x_3^2) \le \frac{16}{9\pi}V$인 $0$이 아닌 $x \in \mathfrak{L}$이 있음을 보여라.
4. $\mathfrak{L} = \mathbb{Z}^3$일 때 1의 논법으로 얻는 점은 무엇인가? 그 점에서 곱의 값은 얼마인가?
:::

:::solution
**1.** [[volume-of-norm-body|절댓값의 합이 정하는 볼록체의 부피]]의 (1)에서 $\operatorname{vol}(\mathsf{X}_{3,0}(t)) = \frac{8t^3}{6}$이다. $t^3 = 6V$로 두면 부피는 $2^3 V$이다. $\mathsf{X}_{3,0}(t)$는 [[norm-body|절댓값의 합이 정하는 볼록체]]의 (1)의 (ii)와 (4)에 의해 [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 (2)의 가정을 만족하므로 $0$이 아닌 $x \in \mathfrak{L}$을 원소로 갖는다. 볼록체 항목의 (3)에 의해
$$
|x_1 x_2 x_3| \le \Bigl(\frac{t}{3}\Bigr)^3 = \frac{6V}{27} = \frac{2}{9}V
$$
이다.

**2.** 상자의 부피는 $8c^3$이므로 $c^3 = V$로 둔다. 상자의 점에서는 $|x_1 x_2 x_3| \le c^3 = V$만 나온다. 같은 부피에서 좌표의 곱을 더 작게 누르는 것은 상자가 아니라 $\mathsf{X}_{3,0}(t)$이다.

**3.** 같은 항목들에서 $\operatorname{vol}(\mathsf{X}_{1,1}(t)) = 2 \cdot \frac{\pi}{2} \cdot \frac{t^3}{6} = \frac{\pi t^3}{6}$이다. $t^3 = \frac{48V}{\pi}$로 두면 부피는 $8V$이고, $0$이 아닌 $x \in \mathfrak{L} \cap \mathsf{X}_{1,1}(t)$에서
$$
\begin{aligned}
|x_1|(x_2^2 + x_3^2) &\le \Bigl(\frac{t}{3}\Bigr)^3 \\
&= \frac{48V}{27\pi} = \frac{16}{9\pi}V
\end{aligned}
$$
이다.

**4.** $V = 1$이고 $t^3 = 6 < 8$이므로 $1 < t < 2$이다. $\mathsf{X}_{3,0}(t)$에 드는 정수점은 $|x_1| + |x_2| + |x_3| \le 1$인 것이므로, $0$이 아닌 것은 $e_1, e_2, e_3$과 그 부호를 바꾼 것뿐이다. 이 점들에서 곱은 $0$이다. 곧 민코프스키 정리는 점이 $0$이 아니라는 것만 주고 좌표의 곱이 $0$이 아니라는 것은 주지 않는다.
:::

:::exercise[볼록체 안의 격자점 여러 쌍]
$\mathfrak{L}$이 $\mathbb{R}^n$의 격자이고 $S \subseteq \mathbb{R}^n$이 조르당 가측이고 볼록이며 원점에 대해 대칭이라 하자. $m$은 자연수이다.

1. $\operatorname{vol}(S) > 2^n m \operatorname{covol}(\mathfrak{L})$이면 $S$에 $0$이 아닌 $\mathfrak{L}$의 점이 적어도 $2m$개 있음을 보여라. (도움말: 앞의 문제 '차가 모두 격자에 드는 m + 1 개의 점'의 1을 $S$를 반으로 줄인 집합에 쓰고, 얻은 점 가운데 하나를 잘 골라 빼라.)
2. 1의 $>$를 $\ge$로 바꾼 주장은 어떤 $m$에서도 성립하지 않음을 보여라.
:::

:::solution
**1.** $S_0 = \{\frac{1}{2}x : x \in S\}$는 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 조르당 가측이고 부피는 $2^{-n}\operatorname{vol}(S) > m\operatorname{covol}(\mathfrak{L})$이다. 앞의 문제에 의해 서로 다른 $y_0, \dots, y_m \in S_0$이 있어 어느 둘의 차도 $\mathfrak{L}$에 든다. 두 점을 처음으로 다른 좌표의 크기로 견주는 순서에서 가장 작은 것이 $y_0$이 되도록 번호를 바꾼다. $1 \le k \le m$에 대하여 $a_k = y_k - y_0$이라 하자.

- $a_k \in \mathfrak{L}$이고 $a_k \ne 0$이며 $a_1, \dots, a_m$은 서로 다르다.
- $2y_k \in S$이고, 대칭이므로 $-2y_0 \in S$이다. $a_k = \frac{1}{2}(2y_k) + \frac{1}{2}(-2y_0)$이고 $S$는 볼록이므로 $a_k \in S$이다. 대칭이므로 $-a_k \in S$이다.
- $y_0$을 고른 방법에 의해 $a_k$의 $0$이 아닌 첫 좌표는 양수이다. $-a_j$의 $0$이 아닌 첫 좌표는 음수이므로 모든 $j$, $k$에서 $a_k \ne -a_j$이다.

따라서 $a_1, -a_1, \dots, a_m, -a_m$은 $S$에 드는 $0$이 아닌 $\mathfrak{L}$의 서로 다른 $2m$개의 점이다.

**2.** $\mathfrak{L} = \mathbb{Z}^n$이고, $|x_1| < m$이며 $k \ge 2$에서 $|x_k| < 1$인 점 전체를 $S$라 하자. [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 (3)의 $W$는 조르당 가측이고 볼록이며 대칭이고 부피가 $2^n$이다. $S$는 $W$의 첫째 좌표에 $m$을 곱한 것이므로 역시 조르당 가측이고 볼록이며 대칭이고 부피는 $2^n m$이다. $S$에 드는 정수점은 둘째 좌표부터 모두 $0$이고 첫째 좌표가 $-(m - 1)$ 이상 $m - 1$ 이하인 것이므로, $0$이 아닌 것은 $2(m - 1)$개뿐이다.
:::
