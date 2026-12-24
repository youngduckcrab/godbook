---
written_by: Claude
status: reviewed
sources:
  - ref: nica-spectral-graph-theory
    loc: "11절, Proposition 11.9 (p.78)"
added: 2026-12-23
---

:::exercise[고리가 있는 세 점의 두 사상]
$V = \{1, 2, 3\}$이고 대칭 무게 $a$는
$$
\begin{gathered}
a(1, 1) = 1, \quad a(1, 2) = 2, \\
a(1, 3) = 0, \quad a(2, 2) = 2, \\
a(2, 3) = 2, \quad a(3, 3) = 3
\end{gathered}
$$
이다. $f \in \mathbb{R}^V$를 $(f(1), f(2), f(3))$으로 적는다.

1. $a_1$, $a_2$, $a_3$을 구하고, $(1, 2, 2)$, $(2, 1, -2)$, $(2, -2, 1)$이 $\mathrm{M}_a$의 고유벡터임을 확인하여 $\lambda^\downarrow_1(\mathrm{M}_a)$, $\lambda^\downarrow_2(\mathrm{M}_a)$, $\lambda^\downarrow_3(\mathrm{M}_a)$를 구하라.
2. $\lVert f \rVert = 1$이고 $f(1) + 2f(2) + 2f(3) = 0$인 $f$에서 $\langle \mathrm{M}_a f, f \rangle$의 최댓값과 최솟값을 구하라.
3. $\lambda^\uparrow_1(\mathrm{L}_a)$, $\lambda^\uparrow_2(\mathrm{L}_a)$, $\lambda^\uparrow_3(\mathrm{L}_a)$를 구하라.
:::

:::solution
**(1)** $a_1 = 1 + 2 + 0 = 3$, $a_2 = 2 + 2 + 2 = 6$, $a_3 = 0 + 2 + 3 = 5$이다. $\mathrm{M}_a f$의 세 값은
$$
\begin{gathered}
f(1) + 2f(2), \\
2f(1) + 2f(2) + 2f(3), \\
2f(2) + 3f(3)
\end{gathered}
$$
이다. 세 함수를 넣으면
$$
\begin{aligned}
(1, 2, 2) &\ \text{에서}\ (5, 10, 10), \\
(2, 1, -2) &\ \text{에서}\ (4, 2, -4), \\
(2, -2, 1) &\ \text{에서}\ (-2, 2, -1)
\end{aligned}
$$
이므로 차례로 $5$배, $2$배, $-1$배이다. $\dim \mathbb{R}^V = 3$이고 서로 다른 고윳값이 셋이므로 [[ordered-eigenvalues|크기순 고윳값]]의 (2)의 (i)에 의해 $\lambda^\downarrow_1(\mathrm{M}_a) = 5$, $\lambda^\downarrow_2(\mathrm{M}_a) = 2$, $\lambda^\downarrow_3(\mathrm{M}_a) = -1$이다. 합 $6$은 $a(1, 1) + a(2, 2) + a(3, 3)$과 같다.

**(2)** 조건은 $f$가 $\lambda^\downarrow_1(\mathrm{M}_a)$에 속하는 고유벡터 $(1, 2, 2)$와 직교한다는 것이다. 크기순 고윳값의 (6)의 (iii)에 의해 최댓값은 $\lambda^\downarrow_2(\mathrm{M}_a) = 2$이다. 같은 곳의 부등식에서 값은 $-1$ 이상이고, $(2, -2, 1)$은 $(1, 2, 2)$와 직교하므로 $f = \frac{1}{3}(2, -2, 1)$에서 값 $-1$이 된다. 최솟값은 $-1$이다.

**(3)** [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (2)의 (iii)에 의해 고리는 $\mathrm{L}_a$에 영향을 주지 않는다. $\mathrm{L}_a f$의 세 값은
$$
\begin{gathered}
2\bigl(f(1) - f(2)\bigr), \\
2\bigl(2f(2) - f(1) - f(3)\bigr), \\
2\bigl(f(3) - f(2)\bigr)
\end{gathered}
$$
이다. $(1, 1, 1)$은 $0$배, $(1, 0, -1)$은 $2$배, $(1, -2, 1)$은 $6$배가 된다. (1)과 같은 까닭으로 세 값은 차례로 $0$, $2$, $6$이다. $a_x$가 모두 같지는 않으므로 (1)의 값에서 크기순 고윳값의 (4)의 (iii)으로 얻을 수는 없다.
:::

:::exercise[길이 4인 닫힌 걸음과 공통 이웃]
$G = (V, E)$가 그래프이고 $\mathrm{M} = \mathrm{M}_{a^G}$라 하자. $G$의 길이 $4$인 닫힌 걸음의 개수를 $N$으로 쓴다.

1. 다음을 보여라. 둘째 합은 $x \ne y$인 순서쌍 $(x, y) \in V \times V$에 걸친 합이다.
   $$
   \begin{aligned}
   N = {} & \sum_{x \in V} \deg_G(x)^2 \\
   & + \sum_{x \ne y} |\Gamma_G(x) \cap \Gamma_G(y)|^2
   \end{aligned}
   $$
2. $N \ge 2\sum_{x \in V} \deg_G(x)^2 - 2|E|$임을 보이고, 등호인 것은 정확히 서로 다른 두 꼭짓점의 공통 이웃이 늘 $1$개 이하일 때임을 보여라.
3. $V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{1, 4\}$, $\{1, 5\}$, $\{4, 5\}$일 때 $\sum_{k=1}^{5} \lambda^\downarrow_k(G)^4$을 구하라.
:::

:::solution
**(1)** [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 (3)에 의해 $N = \sum_{x \in V} (\mathrm{M}^4 e_x)(x)$이다. $\mathrm{M}$은 자기수반이므로([[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (2))
$$
\begin{aligned}
(\mathrm{M}^4 e_x)(x) &= \langle \mathrm{M}^4 e_x, e_x \rangle \\
&= \langle \mathrm{M}^2 e_x, \mathrm{M}^2 e_x \rangle \\
&= \sum_{y \in V} \bigl((\mathrm{M}^2 e_x)(y)\bigr)^2
\end{aligned}
$$
이다. 인접행렬과 걸음의 개수의 (2)에 의해 $(\mathrm{M}^2 e_x)(y)$는 $y = x$이면 $\deg_G(x)$이고 $y \ne x$이면 $|\Gamma_G(x) \cap \Gamma_G(y)|$이다. $x$에 대하여 더하면 된다.

**(2)** $x \ne y$일 때 $t_{x,y} = |\Gamma_G(x) \cap \Gamma_G(y)|$로 쓰자. $t_{x,y}$의 합은 $x \ne y$이고 $x, y \in \Gamma_G(z)$인 $(x, y, z)$의 개수이다. $z$를 먼저 정하면 $\deg_G(z)(\deg_G(z) - 1)$개이므로, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (2)에 의해
$$
\begin{aligned}
\sum_{x \ne y} t_{x,y} &= \sum_{z \in V} \deg_G(z)^2 \\
&\quad - 2|E|
\end{aligned}
$$
이다. $t_{x,y}$는 $0$ 이상인 정수이므로 $t_{x,y}^2 \ge t_{x,y}$이고, 등호인 것은 정확히 $t_{x,y} \le 1$일 때이다. (1)에 넣으면 부등식과 등호의 조건이 나온다.

**(3)** 차수는 $4, 2, 2, 2, 2$이고 제곱의 합은 $32$이다. 꼭짓점 $1$과 다른 꼭짓점 $x$의 공통 이웃은 $x$가 든 삼각형의 나머지 한 점뿐이다. $2$와 $3$의 공통 이웃, $4$와 $5$의 공통 이웃, $\{2, 3\}$의 점과 $\{4, 5\}$의 점의 공통 이웃은 모두 $1$뿐이다. 그러므로 (2)의 등호가 성립하고 $N = 2 \cdot 32 - 2 \cdot 6 = 52$이다. [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (2)에 의해 구하는 합은 $52$이다.
:::

:::exercise[같은 번호의 인접 고윳값과 라플라스 고윳값의 합]
$G = (V, E)$가 그래프이고 $n = |V|$, $\mathrm{L} = \mathrm{L}_{a^G}$라 하자. $\delta$와 $\Delta$는 $G$의 차수 가운데 가장 작은 것과 가장 큰 것이다. $1 \le k \le n$일 때 $s_k = \lambda^\uparrow_k(\mathrm{L}) + \lambda^\downarrow_k(G)$로 둔다.

1. 모든 $k$에서 $\delta \le s_k \le \Delta$임을 보여라.
2. 꼭짓점이 $1, 2, 3$이고 변이 $\{1, 2\}$, $\{2, 3\}$인 그래프에서 $s_1$, $s_2$, $s_3$을 구하라.
3. $s_1 = s_2 = \cdots = s_n$인 것은 정확히 모든 꼭짓점의 차수가 같을 때임을 보여라.
:::

:::solution
**(1)** $\mathrm{M} = \mathrm{M}_{a^G}$라 하고, $\mathrm{D}f(x) = \deg_G(x) f(x)$로 정한 사상 $\mathrm{D} : \mathbb{R}^V \to \mathbb{R}^V$를 생각하자. $\langle \mathrm{D}f, g \rangle = \sum_x \deg_G(x) f(x) g(x)$이므로 $\mathrm{D}$는 자기수반이고, 모든 $f$에서 $\delta \lVert f \rVert^2 \le \langle \mathrm{D}f, f \rangle \le \Delta \lVert f \rVert^2$이다. [[ordered-eigenvalues|크기순 고윳값]]의 (3)에 의해 $\lambda^\downarrow_n(\mathrm{D}) \ge \delta$이고 $\lambda^\downarrow_1(\mathrm{D}) \le \Delta$이다.

[[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (2)에 의해 $\mathrm{L} = -\mathrm{M} + \mathrm{D}$이다. [[weyl-inequalities-for-eigenvalues|고윳값의 바일 부등식]]의 (2)의 (i)을 $\lambda^\uparrow_k$로 쓰면
$$
\begin{aligned}
\lambda^\uparrow_k(-\mathrm{M}) + \delta &\le \lambda^\uparrow_k(\mathrm{L}) \\
&\le \lambda^\uparrow_k(-\mathrm{M}) + \Delta
\end{aligned}
$$
이다. 크기순 고윳값의 (4)의 (ii)에 의해 $\lambda^\uparrow_k(-\mathrm{M}) = -\lambda^\downarrow_k(\mathrm{M}) = -\lambda^\downarrow_k(G)$이므로 $\delta \le s_k \le \Delta$이다.

**(2)** $\mathrm{M}$은 $(1, \sqrt{2}, 1)$, $(1, 0, -1)$, $(1, -\sqrt{2}, 1)$을 $\sqrt{2}$배, $0$배, $-\sqrt{2}$배로 보내고, $\mathrm{L}$은 $(1, 1, 1)$, $(1, 0, -1)$, $(1, -2, 1)$을 $0$배, $1$배, $3$배로 보낸다. 따라서 $s_1 = \sqrt{2}$, $s_2 = 1$, $s_3 = 3 - \sqrt{2}$이다. 셋 모두 $\delta = 1$ 이상, $\Delta = 2$ 이하이다.

**(3)** 모든 차수가 $d$이면 $\delta = \Delta = d$이므로 (1)에 의해 모든 $s_k$가 $d$이다.

거꾸로 모든 $s_k$가 같은 수 $c$라 하자. 대칭 무게가 정하는 두 사상의 (7)과 크기순 고윳값의 (5)에서
$$
\begin{aligned}
nc &= \operatorname{tr} \mathrm{L} + \operatorname{tr} \mathrm{M} \\
&= \sum_{x \in V} \deg_G(x)
\end{aligned}
$$
이다. 또 대칭 무게가 정하는 두 사상의 (3)의 (iii)에 의해 $\langle \mathrm{L}f, f \rangle \ge 0$이고 $\mathrm{L}e_V = 0$이므로, 크기순 고윳값의 (3)에 의해 $\lambda^\uparrow_1(\mathrm{L}) = 0$이다. 그러므로 $\lambda^\downarrow_1(G) = s_1 = c$이다. 그런데
$$
\begin{aligned}
\langle \mathrm{M}e_V, e_V \rangle &= \sum_{x \in V} \deg_G(x) \\
&= nc = c\, \lVert e_V \rVert^2
\end{aligned}
$$
이므로, 크기순 고윳값의 (3)의 등호의 조건에 의해 $\mathrm{M}e_V = c\, e_V$이다. $\mathrm{M}e_V(x) = \deg_G(x)$이므로 모든 차수가 $c$이다.
:::

:::exercise[가장 작은 고윳값이 지나지 않는 구간]
$G = (V, E)$가 그래프이고 $n = |V|$라 하자. 다음 셋이 서로 동치임을 보여라.

- (i) $\lambda^\downarrow_n(G) > -\sqrt{2}$이다.
- (ii) $\{x, y\} \in E$, $\{y, z\} \in E$이고 $x \ne z$인 모든 $x, y, z \in V$에서 $\{x, z\} \in E$이다.
- (iii) $\lambda^\downarrow_n(G) \ge -1$이다.

특히 $-\sqrt{2} < \lambda^\downarrow_n(G) < -1$인 그래프는 없다.
:::

:::solution
**(i)이면 (ii)이다.** (ii)가 성립하지 않는다고 하자. $\{x, y\}, \{y, z\} \in E$이고 $x \ne z$, $\{x, z\} \notin E$인 $x, y, z$가 있다. $S = \{x, y, z\}$라 하면 $G[S]$의 변은 $\{x, y\}$와 $\{y, z\}$뿐이다. $x$와 $z$에서 $1$, $y$에서 $-\sqrt{2}$인 $f \in \mathbb{R}^S$를 $\mathrm{M}_{a^{G[S]}}$로 보내면 $x$와 $z$에서 $-\sqrt{2}$, $y$에서 $2$이므로 $f$는 $-\sqrt{2}$배가 된다. $-\sqrt{2}$가 고윳값이므로 $\lambda^\downarrow_3(G[S]) \le -\sqrt{2}$이다([[ordered-eigenvalues|크기순 고윳값]]의 (3)). [[cauchy-interlacing-theorem|코시의 끼임 정리]]의 (2)에서 $m = k = 3$으로 두면
$$
\lambda^\downarrow_n(G) \le \lambda^\downarrow_3(G[S]) \le -\sqrt{2}
$$
이다. 이것은 (i)이 아니라는 뜻이다.

**(ii)이면 (iii)이다.** $x = y$이거나 $\{x, y\} \in E$인 것을 $x \sim y$로 쓰자. $\sim$은 반사적이고 대칭적이며, (ii)에 의해 추이적이다. 동치류를 $V_1, \dots, V_r$이라 하자. $f \in \mathbb{R}^V$이면
$$
\begin{aligned}
&\langle \mathrm{M}_{a^G} f, f \rangle + \lVert f \rVert^2 \\
&= \sum_{x \in V} \sum_{y \sim x} f(x) f(y) \\
&= \sum_{j=1}^{r} \Bigl( \sum_{x \in V_j} f(x) \Bigr)^2 \ge 0
\end{aligned}
$$
이다. 첫 등식은 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (3)의 (i)이다. 곧 모든 $f$에서 $\langle \mathrm{M}_{a^G} f, f \rangle \ge -\lVert f \rVert^2$이고, 크기순 고윳값의 (3)에 의해 $\lambda^\downarrow_n(G) \ge -1$이다.

**(iii)이면 (i)이다.** $-1 > -\sqrt{2}$이다.

마지막 문장은 (i)과 (iii)이 동치라는 말이다.
:::

:::exercise[변 하나로 이은 두 완전그래프의 큰 두 고윳값]
$V = \{1, \dots, 8\}$, $S_1 = \{1, 2, 3, 4\}$, $S_2 = \{5, 6, 7, 8\}$이라 하자. $H$는 $S_1$의 서로 다른 두 점과 $S_2$의 서로 다른 두 점을 모두 이은 그래프이고, $G = H + \{1, 5\}$이다.

1. $S_1$과 $S_2$로 묶어 $\lambda^\downarrow_1(G) \ge \frac{13}{4}$, $\lambda^\downarrow_2(G) \ge \frac{11}{4}$임을 보여라.
2. $\lambda^\downarrow_1(G) \le 4$, $\lambda^\downarrow_2(G) \le 3$, $\lambda^\downarrow_3(G) \le 0$임을 보여라.
3. $\lambda^\downarrow_1(G)$와 $\lambda^\downarrow_2(G)$를 구하라.
:::

:::solution
**(1)** $a = a^G$라 하자. $a(S_1, S_1) = a(S_2, S_2) = 4 \cdot 3 = 12$이고 $a(S_1, S_2) = 1$이므로 [[cauchy-interlacing-theorem|코시의 끼임 정리]]의 (3)의 행렬은
$$
B = \begin{pmatrix} 3 & \frac{1}{4} \\[2pt] \frac{1}{4} & 3 \end{pmatrix}
$$
이다. $B$는 $(1, 1)$을 $\frac{13}{4}$배, $(1, -1)$을 $\frac{11}{4}$배로 보낸다. 같은 (3)에 의해 $\lambda^\downarrow_1(G) \ge \frac{13}{4}$, $\lambda^\downarrow_2(G) \ge \frac{11}{4}$이다.

**(2)** $S = \mathrm{M}_{a^H}$라 하고, $b(1, 5) = b(5, 1) = 1$이고 나머지 값이 $0$인 무게로 $T = \mathrm{M}_b$라 하면 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (7)에 의해 $\mathrm{M}_{a^G} = S + T$이다.

$S$는 $e_{S_1}$과 $e_{S_2}$를 $3$배로 보내고, $S_1$ 위의 합과 $S_2$ 위의 합이 모두 $0$인 함수를 $-1$배로 보낸다. 뒤의 함수들의 공간은 차원이 $3 + 3 = 6$이다. $2 + 6 = 8$이므로 $S$의 크기순 고윳값은 $3$이 두 번, $-1$이 여섯 번이다([[ordered-eigenvalues|크기순 고윳값]]의 (2)의 (i)).

$T$는 $e_1 + e_5$를 $1$배, $e_1 - e_5$를 $-1$배, 나머지 여섯 점의 $e_x$를 $0$배로 보내므로 $\lambda^\downarrow_1(T) = 1$, $\lambda^\downarrow_2(T) = 0$이다. [[weyl-inequalities-for-eigenvalues|고윳값의 바일 부등식]]의 (1)에서
$$
\begin{aligned}
\lambda^\downarrow_1(S + T) &\le \lambda^\downarrow_1(S) + \lambda^\downarrow_1(T) = 4, \\
\lambda^\downarrow_2(S + T) &\le \lambda^\downarrow_1(S) + \lambda^\downarrow_2(T) = 3, \\
\lambda^\downarrow_3(S + T) &\le \lambda^\downarrow_3(S) + \lambda^\downarrow_1(T) = 0
\end{aligned}
$$
이다.

**(3)** (2)에 의해 양수인 고윳값은 많아야 둘이다. 두 개를 찾으면 된다.

$1$과 $5$에서 $t$, 나머지에서 $1$인 함수를 $\mathrm{M}_{a^G}$로 보내면 나머지 점에서 $t + 2$, $1$과 $5$에서 $3 + t$이다. 이것이 $\mu$배가 되려면 $\mu = t + 2$이고 $3 + t = \mu t$이면 된다. $t = \mu - 2$를 넣으면 $\mu^2 - 3\mu - 1 = 0$이고, 양수인 근은 $\frac{3 + \sqrt{13}}{2}$이다.

$1$에서 $t$, $2, 3, 4$에서 $1$, $5$에서 $-t$, $6, 7, 8$에서 $-1$인 함수에서는 $\mu = t + 2$, $3 - t = \mu t$가 조건이고, $\mu^2 - \mu - 5 = 0$에서 양수인 근은 $\frac{1 + \sqrt{21}}{2}$이다.

$\sqrt{21} < 4.6 < 2 + 3 < 2 + \sqrt{13}$이므로 앞의 것이 더 크다. 따라서
$$
\begin{gathered}
\lambda^\downarrow_1(G) = \frac{3 + \sqrt{13}}{2}, \\
\lambda^\downarrow_2(G) = \frac{1 + \sqrt{21}}{2}
\end{gathered}
$$
이다. 어림하면 $3.303$과 $2.791$이고 (1), (2)와 맞는다.
:::

:::exercise[멀리 떨어진 두 집합과 둘째로 작은 라플라스 고윳값]
$V$가 유한집합이고 $a$가 $V$ 위의 대칭 무게이며 모든 $x, y \in V$에서 $a(x, y) \ge 0$이라 하자. 공집합이 아닌 $S \subseteq V$에 대하여 $q(S) = \dfrac{a(S, V - S)}{|S|}$로 둔다.

1. $S$와 $T$가 $V$의 공집합이 아닌 서로소인 부분집합이고 $a(S, T) = 0$이면
   $$
   \lambda^\uparrow_2(\mathrm{L}_a) \le \max\{q(S), q(T)\}
   $$
   임을 보여라.
2. $d$가 자연수이고 $G$가 $d$-정칙 그래프이며, $G$에서 이어져 있고 거리가 $4$ 이상인 두 꼭짓점이 있다고 하자. 다음을 보여라.
   $$
   \lambda^\uparrow_2(\mathrm{L}_{a^G}) \le \frac{d(d - 1)}{d + 1}
   $$
3. (1)에서 가정 $a(S, T) = 0$을 빼면 거짓이 되는 예를 들어라.
:::

:::solution
**(1)** $c = \max\{q(S), q(T)\}$라 하자. $e_S$와 $e_T$는 영벡터가 아니고 서로 직교하므로 $U = \operatorname{span}(e_S, e_T)$의 차원은 $2$이다. $f = se_S + te_T$이면
$$
\begin{aligned}
\langle \mathrm{L}_a f, f \rangle = {} & s^2 \langle \mathrm{L}_a e_S, e_S \rangle \\
& + 2st \langle \mathrm{L}_a e_S, e_T \rangle \\
& + t^2 \langle \mathrm{L}_a e_T, e_T \rangle
\end{aligned}
$$
이다. [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (3)의 (ii)에 의해 첫 항과 셋째 항은 $s^2 q(S)|S|$와 $t^2 q(T)|T|$이다. $S \cap T = \emptyset$이므로 같은 항목의 (2)와 (3)의 (i)에 의해 $\langle \mathrm{L}_a e_S, e_T \rangle = -a(S, T) = 0$이다. 그러므로
$$
\begin{aligned}
\langle \mathrm{L}_a f, f \rangle &\le c\,(s^2|S| + t^2|T|) \\
&= c\, \lVert f \rVert^2
\end{aligned}
$$
이고, [[courant-fischer-theorem|쿠란트–피셔 정리]]의 (5)의 (i)에서 $k = 2$로 두면 된다.

**(2)** 두 꼭짓점을 $x$, $y$라 하고 $S = \{x\} \cup \Gamma_G(x)$, $T = \{y\} \cup \Gamma_G(y)$라 하자. $|S| = |T| = d + 1$이다. $S$의 점 $u$와 $T$의 점 $v$가 같거나 인접하면 $x$에서 $u$, $v$를 거쳐 $y$로 가는 길이 $3$ 이하인 걸음이 있어 $\operatorname{dist}_G(x, y) \ge 4$에 어긋난다. 따라서 $S \cap T = \emptyset$이고 $a^G(S, T) = 0$이다.

$x$의 이웃은 모두 $S$에 있고, $S$의 나머지 $d$개의 점은 $x$와 인접하므로 $V - S$에 이웃을 $d - 1$개 이하로 갖는다. 그러므로 $a^G(S, V - S) \le d(d - 1)$이고 $T$도 같다. (1)에 의해 부등식이 성립한다.

**(3)** $V = \{1, 2\}$이고 $a(1, 2) = a(2, 1) = 1$, $a(1, 1) = a(2, 2) = 0$이라 하자. $S = \{1\}$, $T = \{2\}$이면 $q(S) = q(T) = 1$이다. 그러나 $\mathrm{L}_a$는 $(1, 1)$을 $0$배, $(1, -1)$을 $2$배로 보내므로 $\lambda^\uparrow_2(\mathrm{L}_a) = 2 > 1$이다. 여기서 $a(S, T) = 1$이다.
:::

:::exercise[몇 꼭짓점에 붙은 변만 바꾼 두 그래프]
$G$와 $G'$이 꼭짓점 집합이 $V$인 두 그래프이고 $n = |V|$라 하자. $S$는 $V$의 부분집합이고 $r = |S|$, $1 \le r \le n - 1$이며 $G[V - S] = G'[V - S]$라 하자. 곧 두 그래프는 $S$의 점에 붙은 변만 다르다.

1. $1 \le k \le n - r$인 모든 $k$에서 $\lambda^\downarrow_{k+r}(G') \le \lambda^\downarrow_k(G)$임을 보여라.
2. $r$이 자연수일 때, (1)의 $k + r$을 $k + r - 1$로 바꾸면 거짓이 되는 $G$, $G'$, $S$의 예를 들어라.
3. $C$가 실수일 때, $r = 1$이고 $\lambda^\downarrow_1(G') - \lambda^\downarrow_1(G) > C$인 예가 있음을 보여라.
:::

:::solution
**(1)** $W = V - S$, $H = G[W] = G'[W]$라 하자. $|W| = n - r$이다. [[cauchy-interlacing-theorem|코시의 끼임 정리]]의 (2)를 $G'$과 $W$에 쓰면 왼쪽 부등식에서 $\lambda^\downarrow_{k+r}(G') \le \lambda^\downarrow_k(H)$이고, $G$와 $W$에 쓰면 오른쪽 부등식에서 $\lambda^\downarrow_k(H) \le \lambda^\downarrow_k(G)$이다. 둘을 이으면 된다.

**(2)** $V = \{1, \dots, 2r\}$, $S = \{1, \dots, r\}$이라 하고, $G$는 변이 없는 그래프, $G'$은 변이 $\{j, r + j\}$($1 \le j \le r$)인 그래프라 하자. $V - S$ 안에는 어느 쪽에도 변이 없으므로 가정이 성립한다. $\mathrm{M}_{a^{G'}}$은 $e_j + e_{r+j}$를 $1$배, $e_j - e_{r+j}$를 $-1$배로 보내고 이 $2r$개의 함수는 서로 직교한다. 그러므로 $\lambda^\downarrow_r(G') = 1$이다([[ordered-eigenvalues|크기순 고윳값]]의 (2)의 (i)). 한편 $\mathrm{M}_{a^G} = 0$이므로 $\lambda^\downarrow_1(G) = 0$이다. $k = 1$에서 $\lambda^\downarrow_{k+r-1}(G') \le \lambda^\downarrow_k(G)$가 거짓이다.

**(3)** $n \ge 2$이고 $\sqrt{n - 1} > C$인 $n$을 잡는다. $V = \{1, \dots, n\}$, $S = \{1\}$이라 하고, $G$는 변이 없는 그래프, $G'$은 $1$을 나머지 모든 점과 이은 그래프라 하자. $1$에서 $\sqrt{n - 1}$이고 나머지에서 $1$인 함수를 $\mathrm{M}_{a^{G'}}$으로 보내면 $1$에서 $n - 1$, 나머지에서 $\sqrt{n - 1}$이므로 $\sqrt{n - 1}$배이다. 그러므로 $\lambda^\downarrow_1(G') \ge \sqrt{n - 1}$이고, $\lambda^\downarrow_1(G) = 0$이므로 차이는 $C$보다 크다. 번호를 $r$만큼 밀지 않으면 고윳값의 차이를 $r$만으로 어림할 수 없다.
:::
