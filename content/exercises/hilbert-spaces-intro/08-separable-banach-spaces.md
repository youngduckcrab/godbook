---
written_by: Claude
status: reviewed
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.9 (p.63) — 문제 '노름을 지키는 연장이 하나인 경우와 여럿인 경우'와 같은 발상(ℓ¹ 의 한 좌표축에서 정한 범함수의 노름을 지키는 연장을 모두 찾는다)"
added: 2026-12-23
---

:::exercise[노름을 지키는 연장이 하나인 경우와 여럿인 경우]
$X = \mathbb{R}^2$에 노름 $\lVert (x_1, x_2) \rVert_X = \max\{|x_1|, |x_2|\}$를 준다.

1. $F(x_1, x_2) = \alpha x_1 + \beta x_2$이면 $\lVert F \rVert_{\mathrm{op}} = |\alpha| + |\beta|$임을 보여라.
2. $M_1 = \{(t, 0) : t \in \mathbb{R}\}$ 위의 $f_1(t, 0) = t$와 $M_2 = \{(t, t) : t \in \mathbb{R}\}$ 위의 $f_2(t, t) = t$에 대하여, 노름을 지키는 $X$ 위의 연장을 각각 모두 구하라.
3. [[hahn-banach-theorem|한–바나흐 정리]]의 (1)의 식을 $M_2$, $f_2$, $v = (1, 0)$에 쓰면 2의 연장 가운데 어느 것이 나오는가?
:::

:::solution
**1.** $|F(x_1, x_2)| \le |\alpha|\,|x_1| + |\beta|\,|x_2| \le (|\alpha| + |\beta|)\,\lVert (x_1, x_2) \rVert_X$이다. $x_1$과 $x_2$를 각각 $\alpha$와 $\beta$의 부호에 맞춰 $1$이나 $-1$로 잡으면 노름이 $1$이고 값이 $|\alpha| + |\beta|$이다.

**2.** 두 경우 모두 $|f_j(m)| = \lVert m \rVert_X$이므로 $\lVert f_j \rVert_{\mathrm{op}} = 1$이다.

$F$가 $f_1$의 연장인 것은 $\alpha = 1$이라는 것이다. 노름이 $1$이려면 $1 + |\beta| = 1$, 곧 $\beta = 0$이다. 연장은 $F(x_1, x_2) = x_1$ 하나이다.

$F$가 $f_2$의 연장인 것은 $\alpha + \beta = 1$이라는 것이다. 이때 $|\alpha| + |\beta| \ge 1$이고, 등호는 정확히 $\alpha \ge 0$, $\beta \ge 0$일 때 성립한다. 연장은 $0 \le \beta \le 1$인 실수 $\beta$마다 하나씩 있는
$$
F(x_1, x_2) = (1 - \beta)x_1 + \beta x_2
$$
들이다.

**3.** $m = (t, t)$이면 $m - v = (t - 1, t)$이므로 식의 상한은
$$
\sup\{t - \max\{|t - 1|, |t|\} : t \in \mathbb{R}\}
$$
이다. $t \ge \frac{1}{2}$이면 $|t - 1| \le t$이므로 값은 $0$이고, $t < \frac{1}{2}$이면 $|t - 1| = 1 - t > |t|$이므로 값은 $2t - 1 < 0$이다. 상한은 $0$이다. $(x_1, x_2) = x_2(1, 1) + (x_1 - x_2)(1, 0)$이므로 나오는 연장은
$$
\begin{aligned}
&g(x_1, x_2) \\
&\quad = f_2(x_2, x_2) + (x_1 - x_2) \cdot 0 \\
&\quad = x_2
\end{aligned}
$$
이다. 2에서 $\beta = 1$인 것이다.
:::

:::exercise[0 으로 가는 모든 수열과의 곱의 급수가 수렴하는 수열]
$y : \mathbb{N} \to \mathbb{K}$가 함수라 하자.

1. 모든 $x \in \mathrm{c}_0(\mathbb{N})$에서 $x(k)\,y(k)$의 급수가 수렴하면 $y \in \ell^1(\mathbb{N})$임을 보여라.
2. $y(k) = \frac{1}{k}$일 때 급수가 수렴하지 않는 $x \in \mathrm{c}_0(\mathbb{N})$을 하나 적어라.
3. 1에서 $\mathrm{c}_0(\mathbb{N})$을 $\mathrm{c}_{00}(\mathbb{N})$으로 바꾸면 어떻게 되는가?
:::

:::solution
**1.** 자연수 $n$마다 $T_nx = \sum_{k=1}^{n} x(k)\,y(k)$로 $T_n : \mathrm{c}_0(\mathbb{N}) \to \mathbb{K}$를 정한다. $n$ 이하에서 $y$와 같고 그 뒤에서 $0$인 함수는 $\ell^1(\mathbb{N})$의 원소이므로, [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 (4)에 의해 $T_n$은 유계 범함수이고
$$
\lVert T_n \rVert_{\mathrm{op}} = \sum_{k=1}^{n} |y(k)|
$$
이다. $\mathrm{c}_0(\mathbb{N})$은 가분 바나흐 공간이고([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (4), (7)), 가정에 의해 모든 $x$에서 $(T_nx)$가 수렴한다. [[uniform-boundedness-principle|고른 유계 원리]]의 (4)의 (i)에 의해 모든 $n$에서 $\lVert T_n \rVert_{\mathrm{op}} \le C$인 실수 $C$가 있다. 곧 $\sum_{k=1}^{n} |y(k)| \le C$가 모든 $n$에서 성립하므로 $y \in \ell^1(\mathbb{N})$이다.

**2.** $2^{m-1} \le k < 2^m$인 자연수 $m$에 대하여 $x(k) = \frac{1}{m}$이라 하자. $x$는 $0$으로 수렴한다. $2^{m-1} \le k < 2^m$인 $k$는 $2^{m-1}$개이고 $\frac{1}{k} > 2^{-m}$이므로
$$
\sum_{k=2^{m-1}}^{2^m - 1} \frac{x(k)}{k} \ge \frac{1}{m} \cdot 2^{m-1} \cdot 2^{-m} = \frac{1}{2m}
$$
이다. 그래서 $2^m - 1$번째까지의 부분합은 $\frac{1}{2}\sum_{j=1}^{m} \frac{1}{j}$ 이상이고, 이것은 위로 유계가 아니다([[harmonic-series-diverges|조화급수의 발산]]의 (3)). 급수는 수렴하지 않는다.

**3.** 아무 $y$나 가정을 만족한다. $x \in \mathrm{c}_{00}(\mathbb{N})$이면 $x(k)\,y(k)$가 어느 번호부터 $0$이기 때문이다. 예를 들어 $y(k) = k$는 $\ell^1(\mathbb{N})$에 들지 않는다. 고른 유계 원리에서 공간이 바나흐 공간이라는 가정이 1에 쓰였다.
:::

:::exercise[점마다 수렴하는 작용소들의 합성]
$X$, $Z$가 $\mathbb{K}$ 위의 노름공간이고 $Y$가 가분 바나흐 공간이며, $T_n, T \in \mathscr{L}(X, Y)$, $S_n, S \in \mathscr{L}(Y, Z)$라 하자.

1. 모든 $x \in X$에서 $(T_nx)$가 $Tx$로, 모든 $y \in Y$에서 $(S_ny)$가 $Sy$로 수렴하면, 모든 $x \in X$에서 $(S_nT_nx)$가 $STx$로 수렴함을 보여라.
2. $\ell^2(\mathbb{N})$에서 $T_n = \mathsf{S}_{+}^n$, $S_n = \mathsf{S}_{-}^n$이라 하자. 모든 $x$에서 $(T_nx)$는 $0$으로 약하게, $(S_nx)$는 $0$으로 노름으로 수렴함을 보이고, $(S_nT_nx)$의 극한을 구하라.
3. $H$가 가분 힐베르트 공간이고 $A_n \in \mathscr{L}(H)$이며, 모든 $x \in H$에서 $(A_nx)$가 어떤 벡터로 약하게 수렴한다고 하자. 그 약한 극한을 $Ax$라 하면 $A \in \mathscr{L}(H)$임을 보여라.
:::

:::solution
**1.** [[uniform-boundedness-principle|고른 유계 원리]]의 (4)의 (i)에 의해 모든 $n$에서 $\lVert S_n \rVert_{\mathrm{op}} \le C$인 실수 $C$가 있다. 그러므로
$$
\begin{aligned}
&\lVert S_nT_nx - STx \rVert_Z \\
&\ \le \lVert S_n(T_nx - Tx) \rVert_Z \\
&\quad + \lVert (S_n - S)Tx \rVert_Z \\
&\ \le C\,\lVert T_nx - Tx \rVert_Y \\
&\quad + \lVert S_n(Tx) - S(Tx) \rVert_Z
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다.

**2.** $(\mathsf{S}_{-}^nx)$가 $0$으로 수렴한다는 것은 [[operators-on-sequence-spaces|수열공간의 곱셈 작용소와 밀기 작용소]]의 (8)이다. 같은 항목의 (5)를 $n$번 쓰면
$$
\langle \mathsf{S}_{+}^nx, y \rangle = \langle x, \mathsf{S}_{-}^ny \rangle
$$
이고 오른쪽은 $0$으로 수렴하므로 $(\mathsf{S}_{+}^nx)$는 $0$으로 약하게 수렴한다. 그런데 $\mathsf{S}_{-}\mathsf{S}_{+}$가 항등함수이므로((6)의 (ii)) $S_nT_nx = x$이고, 극한은 $x$이다. $x \ne 0$이면 $0$이 아니다. 1에서 $(T_nx)$의 노름 수렴을 약한 수렴으로 바꾸면 결론이 성립하지 않을 수 있다.

**3.** 약한 극한은 하나뿐이고 합과 스칼라배를 지키므로([[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (1)) $A$는 선형사상이다. 모든 $x, w \in H$에서 $(\langle A_nx, w \rangle)$은 수렴하므로 유계이고, [[weakly-convergent-sequences-are-bounded|약하게 수렴하는 수열은 유계]]의 (7)에 의해 모든 $n$에서 $\lVert A_n \rVert_{\mathrm{op}} \le C$인 실수 $C$가 있다. 같은 항목의 (3)에 의해
$$
\lVert Ax \rVert \le \liminf_{n \to \infty} \lVert A_nx \rVert \le C\lVert x \rVert
$$
이다. 따라서 $A$는 유계 작용소이다.
:::

:::exercise[상을 유한차원만큼 채우면 전체가 되는 작용소]
$X$, $Y$가 가분 바나흐 공간이고 $T \in \mathscr{L}(X, Y)$라 하자. $N$은 $Y$의 유한차원 부분공간이고, $Y$의 모든 원소는 $Tx + n$($x \in X$, $n \in N$)의 꼴이며, $\operatorname{Ran} T \cap N = \{0_Y\}$이다.

1. $(x, n)$을 $Tx + n$으로 보내는 사상 $R : X \times N \to Y$가 열린 사상임을 보여라.
2. $\operatorname{Ran} T$가 $Y$의 닫힌집합임을 보여라.
3. $\ell^2(\mathbb{N})$에서 $a(n) = \frac{1}{n}$일 때, $\operatorname{Ran} \mathsf{M}_a$에는 1과 2에서와 같은 유한차원 부분공간 $N$이 없음을 보여라.
:::

:::solution
**1.** $N$은 유한차원이므로 가분 바나흐 공간이다([[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3), [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)). 최대 노름을 준 $X \times N$은 가분 바나흐 공간이다([[banach-space|바나흐 공간]]의 (5), 가분 노름공간의 항목의 (6)). $R$는 선형이고
$$
\begin{aligned}
&\lVert Tx + n \rVert_Y \\
&\quad \le (\lVert T \rVert_{\mathrm{op}} + 1)\max\{\lVert x \rVert_X, \lVert n \rVert_Y\}
\end{aligned}
$$
이므로 유계이며, 가정에 의해 전사이다. [[open-mapping-theorem-for-bounded-operators|유계 작용소의 열린 사상 정리]]의 (2)에 의해 $R$는 열린 사상이다.

**2.** 같은 항목의 (1)의 (c)에 의해 실수 $c \ge 0$이 있어, 모든 $z \in Y$에 대하여 $Tx' + n' = z$, $\lVert n' \rVert_Y \le c\lVert z \rVert_Y$인 $x' \in X$, $n' \in N$이 있다.

$y$가 $\operatorname{Ran} T$의 폐포에 든다고 하고 $y = Tx + n$, $n \in N$으로 쓴다. $\varepsilon > 0$이면 $\lVert y - Tw \rVert_Y < \varepsilon$인 $w \in X$가 있다. $z = y - Tw$에 위의 $x'$, $n'$을 잡으면
$$
T(x - w) + n = z = Tx' + n'
$$
이다. $n - n' = T(x' - x + w)$는 $\operatorname{Ran} T \cap N$에 들므로 $n = n'$이고 $\lVert n \rVert_Y \le c\varepsilon$이다. $\varepsilon$은 아무 양수이므로 $n = 0_Y$이고 $y = Tx \in \operatorname{Ran} T$이다.

**3.** 그런 $N$이 있으면 2에 의해 $\operatorname{Ran} \mathsf{M}_a$가 닫힌집합이다. 모든 $n$에서 $e_n = \mathsf{M}_a(ne_n)$이므로 이 상은 $\mathrm{c}_{00}(\mathbb{N})$을 포함하고 조밀하다([[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (4)). 그러면 상은 $\ell^2(\mathbb{N})$ 전체이다. 그런데 $a \in \ell^2(\mathbb{N})$는 상에 들지 않는다. $\mathsf{M}_ax = a$이면 모든 $n$에서 $x(n) = 1$이어야 하기 때문이다. 어긋난다.
:::

:::exercise[서로를 채우는 두 닫힌 부분공간]
$X$가 가분 바나흐 공간이고, $M$과 $N$은 $M \cap N = \{0_X\}$인 $X$의 닫힌 부분공간이며, $M + N = \{m + n : m \in M,\ n \in N\}$이라 하자.

1. $M + N = X$이면 $m + n$($m \in M$, $n \in N$)을 $m$으로 보내는 사상 $P : X \to X$가 유계 작용소임을 닫힌 그래프 정리로 보여라.
2. $M + N$이 $X$의 닫힌집합이면, 실수 $c$가 있어 모든 $m \in M$, $n \in N$에서 $\lVert m \rVert_X \le c\,\lVert m + n \rVert_X$임을 보여라.
3. $\ell^2(\mathbb{N}) \times \ell^2(\mathbb{N})$에서 $D = \mathsf{M}_a$, $a(n) = \frac{1}{n}$일 때
   $$
   \begin{aligned}
   M &= \{(x, 0) : x \in \ell^2(\mathbb{N})\}, \\
   N &= \{(x, Dx) : x \in \ell^2(\mathbb{N})\}
   \end{aligned}
   $$
   이라 하자. $M + N$이 닫힌집합이 아님을 보여라.
:::

:::solution
**1.** $M \cap N = \{0_X\}$이므로 $m$과 $n$은 $m + n$에서 하나로 정해지고 $P$는 선형사상이다. [[closed-graph-theorem|닫힌 그래프 정리]]의 (4)에 의해 $P$의 그래프가 닫혀 있음을 보이면 되고, 그 항목의 (2)의 (b)를 확인한다. $x, y \in X$이고, 모든 $\varepsilon > 0$에 대하여 $\lVert x - z \rVert_X < \varepsilon$, $\lVert y - Pz \rVert_X < \varepsilon$인 $z \in X$가 있다고 하자.

$Pz \in M$이 $y$에 얼마든지 가까이 있고 $M$은 닫혀 있으므로 $y \in M$이다. 또 $z - Pz \in N$이고
$$
\lVert (x - y) - (z - Pz) \rVert_X < 2\varepsilon
$$
이므로 같은 까닭으로 $x - y \in N$이다. $x = y + (x - y)$이므로 $Px = y$이다.

**2.** $M + N$은 $X$의 닫힌 부분공간이므로 가분 바나흐 공간이다([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (5)). $M$과 $N$은 $M + N$의 닫힌 부분공간이다. 1을 $M + N$에 쓰면 $P$는 유계이고 $c = \lVert P \rVert_{\mathrm{op}}$로 두면 된다.

**3.** $\ell^2(\mathbb{N}) \times \ell^2(\mathbb{N})$은 가분 바나흐 공간이다([[banach-space|바나흐 공간]]의 (5), 가분 노름공간의 항목의 (6)). $M$은 둘째 성분을 취하는 유계 작용소의 핵이므로 닫혀 있고, $N$은 유계 작용소 $D$의 그래프이므로 닫혀 있다(닫힌 그래프 정리의 (3)). $Dx = 0$이면 $x = 0$이므로 $M \cap N = \{(0, 0)\}$이다.

이제 $m = (-e_n, 0)$, $w = (e_n, De_n)$이라 하면 $m \in M$, $w \in N$이고
$$
\begin{aligned}
\lVert m \rVert &= 1, \\
\lVert m + w \rVert &= \lVert (0, \tfrac{1}{n}e_n) \rVert = \tfrac{1}{n}
\end{aligned}
$$
이다. 여기서 노름은 곱의 노름이다. $n$은 아무 자연수이므로 2의 $c$가 없다. 2에 의해 $M + N$은 닫힌집합이 아니다.
:::

:::exercise[어느 구간에서도 단조가 아닌 연속함수]
$X = C([0, 1], \mathbb{R})$에 고른 노름을 준다. 자연수 $n$에 대하여, $0 \le j < n$인 어떤 정수 $j$에서 $f$를 $\bigl[ \frac{j}{n}, \frac{j+1}{n} \bigr]$로 제한한 것이 단조증가이거나 단조감소인 $f \in X$ 전체의 집합을 $F_n$이라 하자.

1. $F_n$은 닫힌집합임을 보여라.
2. $f \in X$, $\varepsilon > 0$이라 하자. 자연수 $m$에 대하여 $g_m(x) = f(x) + \frac{\varepsilon}{2}(\sin(\pi mx))^2$으로 두면, $n$의 배수인 어떤 $m$에서 $g_m \notin F_n$임을 보여라.
3. 길이가 양수인 어느 닫힌구간 $I \subseteq [0, 1]$에서도 단조증가도 단조감소도 아닌 연속함수 전체의 집합이 $X$에서 조밀함을 보여라.
:::

:::solution
**1.** $x \le y$인 $x, y \in [0, 1]$마다 $\{f \in X : f(x) \le f(y)\}$는 닫힌집합이다. $f$를 $f(y) - f(x)$로 보내는 사상이 연속이기 때문이다. $j$를 정하면 그 구간에서 단조증가인 $f$ 전체의 집합은 이런 집합들의 교집합이므로 닫혀 있고, 단조감소인 것도 같다. $F_n$은 이런 닫힌집합 $2n$개의 합집합이다.

**2.** $f$는 $[0, 1]$에서 고르게 연속이므로([[continuous-on-closed-interval-is-uniformly-continuous|닫힌구간 위의 연속함수는 고르게 연속이다]]), $n$의 배수 $m$을 크게 잡아 $|x - y| \le \frac{1}{m}$이면 $|f(x) - f(y)| < \frac{\varepsilon}{2}$이게 할 수 있다. 정수 $j$가 $0 \le j < m$이라 하고 $I = \bigl[ \frac{j}{m}, \frac{j+1}{m} \bigr]$의 가운데 점을 $p$라 하자. $(\sin(\pi mx))^2$은 $I$의 양 끝에서 $0$이고 $p$에서 $1$이다. $q$가 $I$의 한 끝점이면
$$
\begin{aligned}
&g_m(p) - g_m(q) \\
&\quad = \tfrac{\varepsilon}{2} + f(p) - f(q) > 0
\end{aligned}
$$
이다. 가운데에서의 값이 양 끝에서의 값보다 모두 크므로 $g_m$은 $I$에서 단조증가도 단조감소도 아니다. $m$이 $n$의 배수이므로 $\bigl[ \frac{i}{n}, \frac{i+1}{n} \bigr]$마다 이런 $I$를 포함하고, 따라서 $g_m \notin F_n$이다.

**3.** 2에서 $\lVert g_m - f \rVert_\infty \le \frac{\varepsilon}{2} < \varepsilon$이므로 $F_n$은 어떤 열린 공도 포함하지 않는다. $F_n$은 닫혀 있으므로 $\operatorname{Int} \overline{F_n} = \operatorname{Int} F_n = \emptyset$이다. $X$는 가분 바나흐 공간이므로([[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)) 가분인 완비 거리공간이고, [[baire-category-theorem|베어 범주 정리]]의 (3)에 의해 모든 $F_n$에 들지 않는 $f$ 전체의 집합은 조밀하다.

그런 $f$가 길이가 양수인 닫힌구간 $I \subseteq [0, 1]$에서 단조증가이거나 단조감소라 하자. $I$의 길이가 $\frac{2}{n}$ 이상인 $n$을 잡으면 $I$는 어떤 $\bigl[ \frac{j}{n}, \frac{j+1}{n} \bigr]$을 포함하므로 $f \in F_n$이다. 어긋난다. 거꾸로 문제의 성질을 가진 함수는 어느 $F_n$에도 들지 않으므로 두 집합은 같다.
:::

:::exercise[푸리에 급수의 부분합이 커지는 빠르기]
연속인 $2\pi$-주기함수 $\mathbb{R} \to \mathbb{C}$ 전체의 공간을 고른 노름과 함께 $C_{2\pi}$로 쓰고, 자연수 $N$에 대하여 $L_N = \frac{1}{2\pi}\int_{-\pi}^{\pi} |D_N|$이라 하자. $x_0$은 실수이다. [[continuous-function-with-divergent-fourier-series|푸리에 급수가 발산하는 연속함수]]의 (3)에 의해 $L_N > 0$이다.

1. 모든 $f \in C_{2\pi}$에서 $\dfrac{s_N(f; x_0)}{L_N}$이 $0$으로 수렴함을 보여라.
2. $w_N > 0$이고 $\dfrac{w_N}{L_N}$이 $0$으로 수렴하는 실수열 $(w_N)$이 주어졌다고 하자. $\Bigl( \dfrac{s_N(f; x_0)}{w_N} \Bigr)$이 유계가 아닌 $f \in C_{2\pi}$가 있음을 보여라.
3. $w_N = \sqrt{L_N}$이 2의 가정을 만족함을 확인하라. 1과 2를 합치면 무엇을 알 수 있는가?
:::

:::solution
$\Lambda_Nf = s_N(f; x_0)$이라 하자. 푸리에 급수가 발산하는 연속함수의 (1), (2)에 의해 $C_{2\pi}$는 가분 바나흐 공간이고 $\Lambda_N$은 유계 범함수이며 $\lVert \Lambda_N \rVert_{\mathrm{op}} = L_N$이다.

**1.** $T_N = L_N^{-1}\Lambda_N$으로 두면 $\lVert T_N \rVert_{\mathrm{op}} = 1$이다. $p$가 삼각다항식이면 어느 번호부터 $s_N(p; x_0) = p(x_0)$이고([[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)), 푸리에 급수가 발산하는 연속함수의 (3)에 의해 $L_N$은 한없이 커지므로 $(T_Np)$는 $0$으로 수렴한다. 삼각다항식 전체는 $C_{2\pi}$에서 조밀하다. [[uniform-boundedness-principle|고른 유계 원리]]의 (5)에 의해 모든 $f$에서 $(T_Nf)$가 수렴하고, 그 극한을 $Tf$라 하면 $T$는 유계 범함수이다. $T$는 조밀한 부분집합에서 $0$이므로 $T = o$이다.

**2.** $\lVert w_N^{-1}\Lambda_N \rVert_{\mathrm{op}} = \frac{L_N}{w_N}$이고, $\frac{w_N}{L_N}$이 $0$으로 수렴하는 양수의 열이므로 이 수는 어떤 실수보다도 커진다. 고른 유계 원리의 (3)을 $\{w_N^{-1}\Lambda_N : N \in \mathbb{N}\}$에 쓰면, 모든 실수 $M$에 대하여 $w_N^{-1}|\Lambda_Nf| > M$인 $N$이 있는 $f \in C_{2\pi}$가 있다.

**3.** $\frac{\sqrt{L_N}}{L_N} = \frac{1}{\sqrt{L_N}}$이고 $L_N$은 한없이 커지므로 $0$으로 수렴한다. 연속함수 하나하나의 부분합은 언제나 $L_N$보다 느리게 커진다. 그러나 $L_N$보다 느린 빠르기를 하나 미리 정해 두면, 부분합이 그 빠르기로는 눌리지 않는 연속함수가 있다. $L_N$은 모든 연속함수에 한꺼번에 통하는 어림이고, 비율로 보아 그보다 느린 것으로 바꿀 수 없다.
:::
