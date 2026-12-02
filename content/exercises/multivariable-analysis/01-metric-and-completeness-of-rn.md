---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, 연습문제 5.1.27, trench_real_analysis.tex:21451–21457 — 문제 '두 닫힌 공을 이어 붙인 집합'의 1과 같은 발상(ℝⁿ 의 두 콤팩트 집합의 점을 이어 붙인 집합이 콤팩트)"
added: 2026-12-02
---

:::exercise[직선 위의 점 (t, 2t, 2)]
실수 $t$마다 $\mathbb{R}^3$의 점 $x_t = (t, 2t, 2)$를 생각한다.

1. 모든 실수 $t$, $s$에서 $d(x_t, x_s) = \sqrt{5}\,|t - s|$임을 보여라.
2. $x_t$가 닫힌 공 $C(0_{\mathbb{R}^3}, 3)$에 드는 실수 $t$를 모두 구하라.
3. 어떤 $x_t$도 열린 공 $B(0_{\mathbb{R}^3}, 2)$에 들지 않음을 보여라.
:::

:::solution
아래에서 $d$는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]이고, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호, "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이며, (K…)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. 공 $B(p, r)$, $C(p, r)$는 [[open-ball]]의 것이다.

**1.** $a = (0, 0, 2)$, $v = (1, 2, 0)$으로 두면 성분마다 $0 + t \cdot 1 = t$, $0 + t \cdot 2 = 2t$, $2 + t \cdot 0 = 2$이므로((K4), (K9)) $x_t = a + tv$이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (ii)에 의해 $\lVert x_t - x_s \rVert = |t - s|\,\lVert v \rVert$이고, 노름 (8)에 의해 $\lVert v \rVert = \sqrt{1 + 4 + 0} = \sqrt{5}$이다. 유클리드 거리의 정의에 의해 $d(x_t, x_s) = \lVert x_t - x_s \rVert = \sqrt{5}\,|t - s|$이다.

**2.** 유클리드 거리의 (2)에 의해 $d(x_t, 0_{\mathbb{R}^3}) = \lVert x_t \rVert$이고, [[standard-inner-product|표준내적]]의 (1)에 의해
$$
\begin{aligned}
\langle x_t, x_t \rangle &= tt + (2t)(2t) + 2 \cdot 2 \\
&= 5tt + 4
\end{aligned}
$$
이다((K1)–(K3)). $\lVert 3e_1 \rVert = 3$이고 $\langle 3e_1, 3e_1 \rangle = 9$이므로, 노름 (2)에 의해 $\lVert x_t \rVert \le 3$인 것은 정확히 $5tt + 4 \le 9$일 때, 곧 순서 (2)의 (ii)에 의해 $5tt \le 5$일 때이고, 순서 (6)의 (iv)에 의해 $tt \le 1$일 때이다. [[absolute-value|절댓값]]의 (5)에 의해 $tt = |t|\,|t|$이고 $0 \le |t|$이므로, 순서 (7)의 (ii), (iii)에 의해 $|t|\,|t| \le 1 \cdot 1$인 것은 정확히 $|t| \le 1$일 때이다. 절댓값의 (7)에 의해 이것은 $-1 \le t \le 1$과 같다. 따라서 $x_t \in C(0_{\mathbb{R}^3}, 3)$인 $t$는 정확히 닫힌구간 $[-1, 1]$의 원소이다.

**3.** 순서 (5)의 (iii)에 의해 $0 \le tt$이고, 순서 (4)의 (iii)에 의해 $0 \le 5tt$이므로 순서 (2)의 (i)에 의해 $4 \le 5tt + 4$이다. $\langle 2e_1, 2e_1 \rangle = 4$이므로 노름 (2)에 의해 $2 = \lVert 2e_1 \rVert \le \lVert x_t \rVert = d(x_t, 0_{\mathbb{R}^3})$이고, 순서 (1)의 (i)에 의해 $d(x_t, 0_{\mathbb{R}^3}) < 2$는 성립하지 않는다. 곧 모든 $t$에서 $x_t \notin B(0_{\mathbb{R}^3}, 2)$이다. 1의 직선은 원점에서 거리가 $2$ 이상인 곳만 지나고, $t = 0$에서 $x_0 = (0, 0, 2)$가 거리 $2$로 가장 가깝다.
:::

:::exercise[수렴하는 수열의 노름과 선형사상의 상]
$n$, $m$은 자연수이고 $(x_j)$는 $\mathbb{R}^n$의 수열이다.

1. $(x_j)$가 $L \in \mathbb{R}^n$으로 수렴하면, $j$번째 항이 $\lVert x_j \rVert$인 실수열은 $\lVert L \rVert$로 수렴함을 보여라.
2. $(x_j)$가 $L$로 수렴하고 $T : \mathbb{R}^n \to \mathbb{R}^m$이 선형사상이면, $j$번째 항이 $Tx_j$인 $\mathbb{R}^m$의 수열은 $TL$로 수렴함을 보여라.
3. $(x_j)$가 코시 수열이기만 하면 $j$번째 항이 $\lVert x_j \rVert$인 실수열이 수렴함을 보여라.
:::

:::solution
$\mathbb{R}^n$, $\mathbb{R}^m$에는 [[euclidean-metric-on-rn|유클리드 거리]] $d$를, $\mathbb{R}$에는 보통 거리를 준다. 립시츠는 [[lipschitz-map|립시츠 사상]]의 것이고, 수렴은 [[convergence-in-metric-spaces|거리공간의 수렴]]의 (1)로 판정한다.

**한 가지 판정.** $(X, d_X)$, $(Y, d_Y)$가 거리공간이고 $f : X \to Y$가 $K$-립시츠이며 $X$의 수열 $(y_j)$가 $p$로 수렴하면, $j$번째 항이 $f(y_j)$인 $Y$의 수열은 $f(p)$로 수렴한다. 양의 실수 $\varepsilon$을 잡으면 립시츠 사상의 (3)에 의해 $\delta = \varepsilon(K + 1)^{-1}$은 양수이고 $d_X(y, p) < \delta$이면 $d_Y(f(y), f(p)) < \varepsilon$이다. 거리공간의 수렴의 (1)을 $\delta$에 쓰면 자연수 $M$이 있어 $j \ge M$인 모든 $j$에서 $d_X(y_j, p) < \delta$이고, 따라서 $d_Y(f(y_j), f(p)) < \varepsilon$이다. 다시 거리공간의 수렴의 (1)에 의해 $(f(y_j))$는 $f(p)$로 수렴한다.

**1.** [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $y$에서의 값이 $\lVert y \rVert$인 함수 $\mathbb{R}^n \to \mathbb{R}$는 $1$-립시츠이다. 위의 판정에 의해 $(\lVert x_j \rVert)$는 보통 거리의 $\mathbb{R}$에서 $\lVert L \rVert$로 수렴하고, 거리공간의 수렴의 (3)에 의해 해석학 입문의 뜻으로도 $\lVert L \rVert$로 수렴한다.

**2.** [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (iii)에 의해 $T$는 $\lVert [T] \rVert_F$-립시츠이다. 위의 판정에 의해 $(Tx_j)$는 $TL$로 수렴한다.

**3.** [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (4)에 의해 $\mathbb{R}^n$은 완비이므로, [[complete-metric-space]]의 정의에 의해 코시 수열 $(x_j)$는 어떤 점 $L \in \mathbb{R}^n$으로 수렴한다. 1에 의해 $(\lVert x_j \rVert)$는 $\lVert L \rVert$로 수렴한다.
:::

:::exercise[ℝ³ 의 표준 단체]
$\mathbb{R}^3$의 부분집합
$$
\begin{aligned}
A = \{x \in \mathbb{R}^3 :\ &x_1 \ge 0,\ x_2 \ge 0, \\
&x_3 \ge 0, \\
&x_1 + x_2 + x_3 = 1\}
\end{aligned}
$$
을 생각한다.

1. $A$는 $\mathbb{R}^3$의 콤팩트 부분집합임을 보여라.
2. $A$는 볼록이고 연결임을 보여라.
3. $x$에서의 값이 $x_1x_2x_3$인 함수를 $A$로 제한한 함수 $f : A \to \mathbb{R}$는 최댓값을 가짐을 보이고, 그 최댓값이 $\tfrac{1}{27}$ 이상임을 보여라.
:::

:::solution
$\mathbb{R}^3$에는 [[euclidean-metric-on-rn|유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를, $A$에는 부분공간 거리를 준다. "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. $k \in \{1, 2, 3\}$마다 $c_k(x) = x_k$로 정한 $k$번째 좌표 함수 $c_k : \mathbb{R}^3 \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $1$-립시츠이고 연속이다.

**1. 닫혀 있다.** $N = \{y \in \mathbb{R} : y < 0\}$은 $\mathbb{R}$의 열린집합이다. $y \in N$이면 $r = -y$는 양수이고(순서 (3)의 (ii)), [[open-ball]]의 (5)에 의해 $B(y, r)$는 열린구간 $(2y, 0)$이므로 $B(y, r) \subseteq N$이다. 순서 (1)의 (iii)에 의해 $Z = \{y \in \mathbb{R} : 0 \le y\}$는 $\mathbb{R} - N$과 같으므로, $Z$는 [[open-set-in-metric-space]]의 닫힌집합의 정의에 의해 닫힌집합이다. 또 같은 항목의 (5)에 의해 $\{1\}$은 닫힌집합이다. $s = c_1 + c_2 + c_3$은 ℝᵐ 값 함수의 연속의 (2)를 모든 점에서 두 번 쓰면 연속이다([[continuity-in-metric-spaces|거리공간의 연속]]의 (2)). 그러면
$$
\begin{aligned}
A = {} &c_1^{-1}(Z) \cap c_2^{-1}(Z) \\
&\cap c_3^{-1}(Z) \cap s^{-1}(\{1\})
\end{aligned}
$$
이고, [[continuity-criteria|연속의 판정]]의 (1)과 [[closed-set]]의 (6)에 의해 네 역상은 $\mathbb{R}^3$의 닫힌집합이며, [[closed-set]]의 (2)에 의해 그 교집합 $A$는 닫힌집합이다.

**1. 유계이다.** $x \in A$이면 모든 $k$에서 $0 \le x_k$이고, 나머지 두 성분이 $0$ 이상이므로 순서 (2)의 (iii)에 의해 $x_k \le x_1 + x_2 + x_3 = 1$이다. [[absolute-value|절댓값]]의 (1)에 의해 $|x_k| = x_k \le 1$이다. 따라서 $A$는 모든 성분의 절댓값이 $1$ 이하인 점 전체의 집합에 들고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 유계이다. 같은 항목의 (3)에 의해 $A$는 콤팩트 부분집합이다.

**2.** $x, y \in A$이고 $0 \le t \le 1$이며 $z = (1 - t)x + ty$라 하자. 순서 (3)의 (i)에 의해 $0 \le 1 - t$이고, 순서 (4)의 (iv)와 (2)의 (iii)에 의해 모든 $k$에서 $z_k = (1 - t)x_k + ty_k \ge 0$이다. 또 (K1)–(K3)에 의해
$$
\begin{aligned}
z_1 + z_2 + z_3 &= (1 - t)(x_1 + x_2 + x_3) \\
&\quad + t(y_1 + y_2 + y_3) \\
&= (1 - t) + t = 1
\end{aligned}
$$
이다. 따라서 $z \in A$이고, [[convex-set|볼록집합]]의 정의에 의해 $A$는 볼록이다. 볼록집합의 (5)에 의해 $A$는 $\mathbb{R}^3$의 연결 부분집합이다.

**3.** [[lipschitz-map|립시츠 사상]]의 (5)에 의해 $c_k$를 $A$로 제한한 함수는 $1$-립시츠이고, 같은 항목의 (3)에 의해 연속이다. ℝᵐ 값 함수의 연속의 (2)를 거리공간 $A$ 위에서 모든 점에서 두 번 쓰면 $f$, 곧 세 제한의 곱은 연속이다. $p = (\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3})$은 성분이 양수이고 성분의 합이 $1$이므로 $A$의 점이고, 그래서 $A$는 공집합이 아니다. 1과 하이네–보렐 정리의 (4)에 의해 모든 $x \in A$에서 $f(x) \le f(c)$인 점 $c \in A$가 있고, $f(c)$가 $f$의 최댓값이다. 특히 $f(c) \ge f(p) = \tfrac{1}{27}$이다.
:::

:::exercise[두 닫힌 공을 이어 붙인 집합]
$n$, $m$은 자연수이고, $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 이어 붙인 벡터이다.
$$
\begin{aligned}
K = \{x \frown y :\ &x \in \mathbb{R}^n,\ y \in \mathbb{R}^m, \\
&\lVert x \rVert \le 1,\ \lVert y \rVert \le 2\}
\end{aligned}
$$
로 둔다.

1. $K$는 $\mathbb{R}^{n+m}$의 콤팩트 부분집합이고 볼록임을 보여라.
2. $K \subseteq C(0_{\mathbb{R}^{n+m}}, \sqrt{5})$임을 보이고, $\lVert z \rVert = \sqrt{5}$인 $z \in K$가 있음을 보여라.
3. $K \ne C(0_{\mathbb{R}^{n+m}}, \sqrt{5})$임을 보여라.
:::

:::solution
"이어 붙이기 (4)"는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)이고, "노름 (n)"은 [[norm-in-inner-product-space|노름]]의 번호이다. [[euclidean-metric-on-rn|유클리드 거리]]의 (2)에 의해 $d(x, 0_{\mathbb{R}^n}) = \lVert x \rVert$이므로 $\{x \in \mathbb{R}^n : \lVert x \rVert \le 1\} = C(0_{\mathbb{R}^n}, 1)$이고, 같은 까닭으로 $\{y \in \mathbb{R}^m : \lVert y \rVert \le 2\} = C(0_{\mathbb{R}^m}, 2)$이다. 따라서 $K = \{x \frown y : x \in C(0_{\mathbb{R}^n}, 1),\ y \in C(0_{\mathbb{R}^m}, 2)\}$이다.

**1. 콤팩트.** [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $C(0_{\mathbb{R}^n}, 1)$과 $C(0_{\mathbb{R}^m}, 2)$는 각각 $\mathbb{R}^n$, $\mathbb{R}^m$의 콤팩트 부분집합이다. 이어 붙이기 (4)의 (vii)에 의해 $K$는 $\mathbb{R}^{n+m}$의 콤팩트 부분집합이다.

**1. 볼록.** $z, z' \in K$이고 $0 \le t \le 1$이라 하자. $K$의 정의에 의해 $z = x \frown y$, $z' = x' \frown y'$인 $x, x' \in C(0_{\mathbb{R}^n}, 1)$과 $y, y' \in C(0_{\mathbb{R}^m}, 2)$가 있다. 이어 붙이기 (4)의 (ii)에 의해
$$
\begin{aligned}
&(1 - t)z + tz' \\
&\quad = \bigl((1 - t)x + tx'\bigr) \\
&\qquad \frown \bigl((1 - t)y + ty'\bigr)
\end{aligned}
$$
이다. [[convex-set|볼록집합]]의 (3)에 의해 두 닫힌 공은 볼록이므로 $(1 - t)x + tx' \in C(0_{\mathbb{R}^n}, 1)$, $(1 - t)y + ty' \in C(0_{\mathbb{R}^m}, 2)$이고, 따라서 $(1 - t)z + tz' \in K$이다. 볼록의 정의에 의해 $K$는 볼록이다.

**2.** $z = x \frown y \in K$이면 이어 붙이기 (4)의 (iii)에 의해 $\lVert z \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이다. $0 \le \lVert x \rVert \le 1$, $0 \le \lVert y \rVert \le 2$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (ii)와 (2)의 (iii)에 의해 $\lVert z \rVert^2 \le 1 + 4 = 5$이다. $w = \sqrt{5}\,e_1 \in \mathbb{R}^{n+m}$이면 $\langle w, w \rangle = 5$이므로 노름 (2)에 의해 $\lVert z \rVert \le \lVert w \rVert = \sqrt{5}$이고, 유클리드 거리의 (2)에 의해 $z \in C(0_{\mathbb{R}^{n+m}}, \sqrt{5})$이다.

$\mathbb{R}^n$의 $e_1$과 $\mathbb{R}^m$의 $2e_1$을 이어 붙인 $z_0 = e_1 \frown 2e_1$은 $\lVert e_1 \rVert = 1$, $\lVert 2e_1 \rVert = 2$이므로 $K$의 원소이다(노름 (3), (8)). 이어 붙이기 (4)의 (iii)에 의해 $\lVert z_0 \rVert^2 = 1 + 4 = 5$이고, $0 \le \sqrt{5}$이므로 노름 (2)에 의해 $\lVert z_0 \rVert = \sqrt{5}$이다.

**3.** $\mathbb{R}^n$의 $\sqrt{5}\,e_1$과 $0_{\mathbb{R}^m}$을 이어 붙인 $w_0 = (\sqrt{5}\,e_1) \frown 0_{\mathbb{R}^m}$을 보자. 이어 붙이기 (4)의 (iii)에 의해 $\lVert w_0 \rVert^2 = 5 + 0 = 5$이므로, 2와 같은 이유로 $w_0 \in C(0_{\mathbb{R}^{n+m}}, \sqrt{5})$이다. $w_0 \in K$라면 $w_0 = x \frown y$이고 $\lVert x \rVert \le 1$인 $x$, $y$가 있어야 한다. 이어 붙이기 (4)의 (i)에 의해 $w_0$을 이어 붙인 벡터로 쓰는 방법은 하나뿐이므로 $x = \sqrt{5}\,e_1$이고, 노름 (3), (8)에 의해 $\lVert x \rVert = \sqrt{5}$이다. 그런데 $1 < 5$이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $1 = \sqrt{1} < \sqrt{5}$이고, 이것은 $\lVert x \rVert \le 1$과 어긋난다. 따라서 $w_0 \notin K$이고 $K \ne C(0_{\mathbb{R}^{n+m}}, \sqrt{5})$이다.
:::

:::exercise[쌍곡선을 첫째 좌표로 옮긴 집합]
$H = \{x \in \mathbb{R}^2 : x_1x_2 = 1\}$로 두고, $P : \mathbb{R}^2 \to \mathbb{R}$를 $P(x) = x_1$로 정한다.

1. $H$는 $\mathbb{R}^2$의 닫힌집합이지만 유계가 아니고, 따라서 콤팩트가 아님을 보여라.
2. $P(H) = \{t \in \mathbb{R} : t \ne 0\}$임을 보이고, 이 집합이 $\mathbb{R}$의 닫힌집합이 아님을 보여라.

$P$는 연속이므로, 이 예에서는 연속함수가 닫힌집합을 닫힌집합이 아닌 집합으로 보낸다. [[continuous-image-of-compact|콤팩트 집합의 연속 상]]의 (1)에 의해 콤팩트 부분집합의 연속 상은 콤팩트이므로, 1이 보인 대로 $H$가 콤팩트가 아니라는 것이 이런 일이 생길 여지를 준다.
:::

:::solution
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를 준다. (K…)는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다.

**1. 닫혀 있다.** $g(x) = x_1x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)(두 좌표 함수의 연속)과 (2)를 모든 점에서 쓴 것과 [[continuity-in-metric-spaces|거리공간의 연속]]의 (2)에 의해 연속이다. [[open-set-in-metric-space]]의 (5)에 의해 $\{1\}$은 $\mathbb{R}$의 닫힌집합이므로, [[continuity-criteria|연속의 판정]]의 (1)과 [[closed-set]]의 (6)에 의해 $H = g^{-1}(\{1\})$은 $\mathbb{R}^2$의 닫힌집합이다.

**1. 유계가 아니다.** 양의 실수 $r$을 잡자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $r < k$인 자연수 $k$가 있다. $0 < r < k$이므로 $k \ne 0$이고, $y = (k, k^{-1})$은 (K6), (K8)에 의해 $kk^{-1} = 1$이어서 $y \in H$이다. $|y_1| = k > r$이므로 $H$는 모든 성분의 절댓값이 $r$ 이하인 점 전체의 집합에 들지 않는다. $r$은 아무 양수였으므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (2)에 의해 $H$는 유계가 아니고, 같은 항목의 (3)에 의해 콤팩트가 아니다.

**2.** $t \ne 0$이면 1과 같은 이유로 $(t, t^{-1}) \in H$이고 $P(t, t^{-1}) = t$이므로 $t \in P(H)$이다. 거꾸로 $x \in H$이면 $x_1 = 0$일 때 (K9)에 의해 $x_1x_2 = 0 \ne 1$이므로 $x_1 \ne 0$이고, $P(x) = x_1$은 $0$이 아니다. 따라서 $P(H) = \{t \in \mathbb{R} : t \ne 0\}$이다.

이 집합은 닫힌집합이 아니다. $0$은 $\mathbb{R} - P(H)$의 점이고, 양의 실수 $r$마다 $\tfrac{r}{2}$는 [[order-properties-of-reals|실수의 순서의 성질]]의 (8)에 의해 $0 < \tfrac{r}{2} < r$을 만족하므로 $\tfrac{r}{2} \ne 0$이고 $|\tfrac{r}{2} - 0| < r$이다. 곧 $\tfrac{r}{2} \in B(0, r) \cap P(H)$이고 $B(0, r) \cap P(H) \ne \emptyset$이다. [[open-set-in-metric-space]]의 (3)에 의해 $P(H)$는 닫힌집합이 아니다. $P$는 첫째 좌표 함수이므로 ℝᵐ 값 함수의 연속의 (4)의 (i)에 의해 연속이다.
:::
