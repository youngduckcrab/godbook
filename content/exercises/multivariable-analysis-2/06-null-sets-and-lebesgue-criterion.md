---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.4.3 Exercises, 연습문제 10.4.10, 10.4.11 (p.122) — 문제 '대각선에서 뛰는 함수의 진동'과 같은 종류(정해진 함수의 진동을 모든 점에서 구한다). 출처의 함수는 xy/(x² + y²) 와 팝콘 함수이다"
  - ref: lebl-basic-analysis-2
    loc: "10.4.3 Exercises, 연습문제 10.4.4 (p.121), 10.4.13 (p.122) — 문제 '영집합 밖에서 같은 두 연속함수'와 같은 상황(영집합 밖에서 같은 두 함수, 적분이 0 인 0 이상의 함수)을 다룬다"
  - ref: lebl-basic-analysis-2
    loc: "10.4.3 Exercises, 연습문제 10.4.6, 10.4.7 (pp.121–122) — 문제 '적분가능한 함수에 연속함수를 합성하기'의 특별한 경우(max, min, |f| 의 적분가능성)이고, 문제 '절댓값은 적분가능하지만 자신은 아닌 함수'는 10.4.7 의 역이 성립하지 않음을 보인다"
added: 2026-12-03
---

:::exercise[대각선에서 뛰는 함수의 진동]
$R$를 $(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자라 하고, $f : R \to \mathbb{R}$를 $y_1 \le y_2$이면 $f(y) = y_1$, $y_2 < y_1$이면 $f(y) = 0$으로 정하자.

1. $0 \le t \le 1$이면 $o(f, (t, t)) = t$임을 보여라.
2. $x_1 \ne x_2$인 $R$의 점 $x$에서 $o(f, x) = 0$임을 보여라.
3. $D_f$와, $0 < r \le 1$일 때의 $S_r$을 구하고, $f$가 리만 적분가능함을 보여라.
:::

:::solution
$B_R(x, \delta)$, $o(f, x, \delta)$, $o(f, x)$, $S_r$은 [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]](아래에서 "진동")의 것이고, $D_f$는 [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]]의 것이며, $d$는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]이다. $R$의 점 $y$에서 $0 \le y_1 \le 1$이므로 $0 \le f(y) \le 1$이고 $f$는 유계이다.

**1.** $x = (t, t)$라 하자. 양수 $\delta$와 $y \in B_R(x, \delta)$에 대하여 유클리드 거리의 (3)의 (i)에 의해 $y_1 < t + \delta$이고, $f(y)$는 $0$이거나 $y_1$이므로 $0 \le f(y) < t + \delta$이다. 따라서 $o(f, x, \delta) \le t + \delta$이고, 진동의 (1)의 (ii)에 의해 모든 양수 $\delta$에서 $o(f, x) \le t + \delta$이다. $t < o(f, x)$라면 $\delta = (o(f, x) - t)/2$에서 어긋나므로 $o(f, x) \le t$이다. $t = 0$이면 진동의 (1)의 (ii)의 $0 \le o(f, x)$와 합쳐 $o(f, x) = 0$이다.

$0 < t$라 하자. 양수 $\delta$마다 $\varepsilon$을 $\delta$와 $t$ 가운데 작은 것의 절반으로 두고 $z = (t, t - \varepsilon)$이라 하면, $0 < t - \varepsilon < t \le 1$이므로 $z \in R$이고, 유클리드 거리의 (3)의 (ii)에 의해 $d(x, z) \le 0 + \varepsilon < \delta$이므로 $z \in B_R(x, \delta)$이다. $x_1 \le x_2$이므로 $f(x) = t$이고 $z_2 < z_1$이므로 $f(z) = 0$이다. 진동의 (1)의 (iv)에 의해 $t = |f(x) - f(z)| \le o(f, x, \delta)$이다. 모든 양수 $\delta$에서 이것이 성립하므로 진동의 (1)의 (iii)에 의해 $t \le o(f, x)$이고, 앞과 합쳐 $o(f, x) = t$이다.

**2.** $x_1 < x_2$라 하고 $\eta = (x_2 - x_1)/2$로 두자. $y \in B_R(x, \eta)$이면 유클리드 거리의 (3)의 (i)에 의해 $|y_k - x_k| < \eta$이므로
$$
y_2 - y_1 > (x_2 - \eta) - (x_1 + \eta) = 0
$$
이고 $f(y) = y_1$이다. $0 < \delta \le \eta$이면 $B_R(x, \delta) \subseteq B_R(x, \eta)$(진동의 (1)의 (i))이고, 그 점 $y$에서 $x_1 - \delta < f(y) < x_1 + \delta$이므로 $o(f, x, \delta) \le 2\delta$이다. 진동의 (1)의 (ii)에 의해 $0 < \delta \le \eta$인 모든 $\delta$에서 $0 \le o(f, x) \le 2\delta$이고, 1에서와 같이 $o(f, x) = 0$이다.

$x_2 < x_1$이면 $\eta = (x_1 - x_2)/2$로 두어 같은 방법으로 $B_R(x, \eta)$의 모든 점 $y$에서 $y_2 < y_1$, 곧 $f(y) = 0$이다. 따라서 $o(f, x, \eta) = 0$이고 진동의 (1)의 (ii)에 의해 $o(f, x) = 0$이다.

**3.** 1과 2에 의해 $o(f, x) > 0$인 $R$의 점은 정확히 $0 < t \le 1$인 $(t, t)$이다. 진동의 (2)에 의해
$$
D_f = \{\varphi(t, t) : 0 < t \le 1\}
$$
이고($\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것), $0 < r \le 1$이면 $S_r = \{\varphi(t, t) : r \le t \le 1\}$이다.

$[0, 1]$ 위의 항등함수는 [[continuous-function|연속함수]]의 (4)에 의해 연속이고 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 리만 적분가능하다. [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프는 부피가 0]]의 (3)에 의해 $L = \{\varphi(t, t) : 0 \le t \le 1\}$은 부피가 $0$이고, [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)에 의해 $\mathbb{R}^2$의 영집합이다. $D_f \subseteq L$이므로 [[null-set-in-rn|ℝⁿ 의 영집합]]의 (2)에 의해 $D_f$는 영집합이고, 리만–르베그 판정의 (1)에 의해 $f$는 리만 적분가능하다.
:::

:::exercise[영집합의 평행이동]
$E \subseteq \mathbb{R}^n$이 $\mathbb{R}^n$의 영집합이고 $c \in \mathbb{R}^n$이면 $E + c = \{x + c : x \in E\}$도 $\mathbb{R}^n$의 영집합임을 보여라.
:::

:::solution
영집합과 상자 덮개열은 [[null-set-in-rn|ℝⁿ 의 영집합]]의 것이다. $(B_j)$를 $E$의 상자 덮개열이라 하자. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (9)에 의해 자연수 $j$마다 $C_j = \{y + c : y \in B_j\}$는 닫힌 상자이고 $\operatorname{vol}(C_j) = \operatorname{vol}(B_j)$이다. 그러므로 $(C_j)$는 닫힌 상자열이고, $j$번째 항이 $\operatorname{vol}(C_j)$인 원소열은 $j$번째 항이 $\operatorname{vol}(B_j)$인 원소열과 같은 열이므로
$$
\sum_{j=1}^{\infty} \operatorname{vol}(C_j) = \sum_{j=1}^{\infty} \operatorname{vol}(B_j) < \infty
$$
이다.

$E + c$의 점은 $x \in E$로 $x + c$라 쓸 수 있다. $x \in \limsup_{j \to \infty} B_j$이므로 [[sequence-of-sets|집합열]]의 (8)에 의해, 모든 자연수 $M$에 대하여 $M \le j$이고 $x \in B_j$인 자연수 $j$가 있고, 그 $j$에서 $x + c \in C_j$이다. 같은 (8)에 의해 $x + c \in \limsup_{j \to \infty} C_j$이고, 따라서 $E + c \subseteq \limsup_{j \to \infty} C_j$이다. 따라서 $(C_j)$는 $E + c$의 상자 덮개열이고 $E + c$는 $\mathbb{R}^n$의 영집합이다.
:::

:::exercise[영집합 밖에서 같은 두 연속함수]
$R$가 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고 $f, g : R \to \mathbb{R}$가 연속이며, $\mathbb{R}^n$의 영집합 $E$가 있어 $R - E$의 모든 점 $x$에서 $f(x) = g(x)$라 하자. $R$의 모든 점에서 $f = g$임을 보여라.
:::

:::solution
$R$와 $\mathbb{R}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 부분공간 거리와 보통 거리를 준다. $h(x) = (f(x) - g(x))^2$으로 정한 $h : R \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)(상수 $-1$과의 곱, 합, 곱)에 의해 연속이고, 모든 점에서 $0 \le h(x)$이다. [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 $h$는 유계이고 리만 적분가능하다.

$R - E$의 모든 점에서 $h(x) = 0$이므로 [[consequences-of-the-lebesgue-criterion-in-rn|리만–르베그 판정의 따름정리]]의 (2)의 (ii)에 의해 $\int_R h = 0$이다. 같은 항목의 (3)의 (i)에 의해 $T = \{x \in R : 0 < h(x)\}$는 $D_h$에 포함된다. $h$가 모든 점에서 연속이므로 $D_h = \emptyset$이고($D_h$는 [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]]의 것), $T = \emptyset$이다. 곧 $R$의 모든 점에서 $h(x) = 0$이고 $f(x) = g(x)$이다.

연속이라는 가정은 $D_h = \emptyset$에 쓰였다. 연속이 아닌 함수에서는 영집합 위에서만 값이 다른 두 함수가 서로 다를 수 있다(예를 들어 한 점에서만 값이 다른 두 함수).
:::

:::exercise[두 좌표의 합이 유리수인 점]
$R$를 $(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자라 할 때
$$
E = \{x \in R : x_1 + x_2 \in \mathbb{Q}\}
$$
가 $\mathbb{R}^2$의 영집합임을 보여라.
:::

:::solution
$(r_k)$를 [[rationals-are-countable|유리수의 가산성]]의 (5)의 유리수의 열거라 하자. $k$에서의 값이 $r_k$인 함수 $\mathbb{N} \to \mathbb{Q}$는 전단사이다. 자연수 $k$마다
$$
E_k = \{x \in R : x_1 + x_2 = r_k\}
$$
로 두면 $(E_k)$는 $\mathbb{R}^2$의 집합열이다. $x \in E$이면 $x_1 + x_2 = r_k$인 $k$가 있으므로 $x \in E_k$이다. 따라서 $E \subseteq \bigcup_{k=1}^{\infty} E_k$이다.

**$E_k$는 부피가 $0$이다.** $g_k(t) = r_k - t$로 정한 $g_k : [0, 1] \to \mathbb{R}$는 [[continuous-function|연속함수]]의 (4)와 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속이고, [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 리만 적분가능하다. [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프는 부피가 0]]의 (3)에 의해 $G_k = \{\varphi(t, r_k - t) : 0 \le t \le 1\}$은 부피가 $0$이다($\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 것). $x \in E_k$이면 $0 \le x_1 \le 1$이고 $x_2 = r_k - x_1$이므로 $x = \varphi(x_1, r_k - x_1) \in G_k$이다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (i)에 의해 $E_k$는 부피가 $0$이다.

**덮개열의 족.** [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (1)은 부피가 $0$인 집합 $E_i$만으로 정해지는 $E_i$의 상자 덮개열을 준다. 그 $k$번째 항을 $B(i, k)$로 두면, $B : \mathbb{N} \times \mathbb{N} \to \mathscr{P}(\mathbb{R}^2)$는 모든 $i$, $k$에서 $B(i, k)$가 닫힌 상자이고 각 $i$에서 $k$번째 항이 $B(i, k)$인 닫힌 상자열이 $E_i$의 상자 덮개열인 함수이다. 아무 덮개열도 고르지 않았다. [[null-set-in-rn|ℝⁿ 의 영집합]]의 (4)에 의해 $\bigcup_{i=1}^{\infty} E_i$는 영집합이고, 같은 항목의 (2)에 의해 그 부분집합 $E$도 영집합이다.
:::

:::exercise[적분가능한 함수에 연속함수를 합성하기]
$R$가 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고 $f : R \to \mathbb{R}$가 리만 적분가능하며, $\psi : \mathbb{R} \to \mathbb{R}$가 [[continuous-function|연속함수]]라 하자. $x$에서의 값이 $\psi(f(x))$인 함수 $\psi \circ f : R \to \mathbb{R}$가 리만 적분가능함을 보여라.
:::

:::solution
$R$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]] $d$의 부분공간 거리를, $\mathbb{R}$에는 보통 거리를 주고, $D_f$는 [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]](아래에서 "판정")의 것이다.

**유계.** $f$는 리만 적분가능하므로 유계이고, 모든 $x \in R$에서 $|f(x)| \le \beta$인 실수 $\beta > 0$이 있다. [[continuous-on-closed-interval-is-bounded|닫힌구간 위의 연속함수는 유계]]의 (2)를 $S = \mathbb{R}$와 $[-\beta, \beta]$에 쓰면, 모든 $s \in [-\beta, \beta]$에서 $|\psi(s)| \le B$인 실수 $B$가 있다. 따라서 모든 $x \in R$에서 $|\psi(f(x))| \le B$이고 $\psi \circ f$는 유계이다.

**불연속점.** $f$가 $x \in R$에서 연속이라 하자. 양수 $\varepsilon$이 주어지면 $\psi$가 $f(x)$에서 연속이므로 양수 $\eta$가 있어 $|s - f(x)| < \eta$인 모든 실수 $s$에서 $|\psi(s) - \psi(f(x))| < \varepsilon$이다. [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (a)⇒(c)에 의해 양수 $\delta$가 있어 $d(x, y) < \delta$인 모든 $y \in R$에서 $|f(y) - f(x)| < \eta$이고, 따라서 $|\psi(f(y)) - \psi(f(x))| < \varepsilon$이다. 같은 항목의 (1)의 (c)⇒(a)에 의해 $\psi \circ f$는 $x$에서 연속이다. 그러므로 $D_{\psi \circ f} \subseteq D_f$이다.

판정의 (1)에 의해 $D_f$는 $\mathbb{R}^n$의 영집합이고, [[null-set-in-rn|ℝⁿ 의 영집합]]의 (2)에 의해 $D_{\psi \circ f}$도 영집합이다. 판정의 (1)에 의해 $\psi \circ f$는 리만 적분가능하다.

예를 들어 $\psi(s) = |s|$로 두면 $|f|$가, $\psi(s) = s^2$으로 두면 $f^2$이 리만 적분가능하다([[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)).
:::

:::exercise[절댓값은 적분가능하지만 자신은 아닌 함수]
$R$를 $(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자라 하고, $f : R \to \mathbb{R}$를 두 성분이 모두 유리수인 점에서 $1$, 나머지 점에서 $-1$로 정하자. $|f|$는 리만 적분가능하지만 $f$는 리만 적분가능하지 않음을 보여라. 이것으로, 문제 5에서 $\psi(s) = |s|$로 두었을 때의 결론에서 거꾸로 $f$의 적분가능성을 끌어낼 수는 없음을 보여라.
:::

:::solution
$B_R(x, \delta)$, $o(f, x, \delta)$, $o(f, x)$는 [[oscillation-in-rn|ℝⁿ 의 상자 위의 함수의 진동]](아래에서 "진동")의 것이고, $d$는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]이다.

**$|f|$.** 모든 점에서 $|f(x)| = 1$이므로 $f$는 유계이고, $|f|$는 값이 $1$인 상수함수이고, [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (6)에 의해 리만 적분가능하다.

**모든 점에서의 진동.** $x \in R$와 양수 $\delta$를 잡자. $k = 1, 2$마다 $a_k$를 $0$과 $x_k - \delta/2$ 가운데 큰 것, $b_k$를 $1$과 $x_k + \delta/2$ 가운데 작은 것이라 하자. $a_k \le x_k \le b_k$이고, $a_k = x_k$이면 $x_k = 0$이어서 $b_k > 0 = a_k$이므로, 어느 경우든 $a_k < b_k$이다. [[dense-subsets-of-the-reals|실수의 조밀한 부분집합]]의 (2)와 (1)에 의해 $a_k < q_k < b_k$인 유리수 $q_k$($k = 1, 2$)와 $a_1 < w < b_1$인 무리수 $w$가 있다. $y = (q_1, q_2)$, $z = (w, q_2)$로 두면 둘 다 $R$의 점이고, 모든 $k$에서 $|y_k - x_k| < \delta/2$, $|z_k - x_k| < \delta/2$이므로 유클리드 거리의 (3)의 (iii)에 의해 $d(x, y) < \delta$, $d(x, z) < \delta$이다. $f(y) = 1$이고 $f(z) = -1$이므로 진동의 (1)의 (iv)에 의해 $2 \le o(f, x, \delta)$이다. 모든 양수 $\delta$에서 이것이 성립하므로 진동의 (1)의 (iii)에 의해 $2 \le o(f, x)$이고, 진동의 (2)에 의해 $f$는 $x$에서 불연속이다.

**$f$.** 위에서 $D_f = R$이다($D_f$는 [[riemann-lebesgue-criterion-in-rn|ℝⁿ 의 상자 위의 리만–르베그 판정]]의 것). $R$는 비퇴화 닫힌 상자이므로 [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (3)에 의해 $\mathbb{R}^2$의 영집합이 아니고, 리만–르베그 판정의 (1)에 의해 $f$는 리만 적분가능하지 않다.

따라서 $\psi(s) = |s|$에 대하여 $\psi \circ f$는 리만 적분가능하지만 $f$는 그렇지 않다. 문제 5는 $f$에서 $\psi \circ f$로 가는 한 방향만 말한다.
:::
