---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 연습문제 7.1.28, trench_real_analysis.tex:32969–32984 — 문제 '상자 위의 적분에 대한 평균값 정리'와 같은 발상(연속함수의 상자 위의 적분이 한 점의 값과 부피의 곱으로 쓰인다). 출처의 (b)는 분할의 작은 상자마다 그런 점을 골라 적분과 같은 리만 합을 만든다"
  - ref: lebl-basic-analysis-2
    loc: "10.1절 10.1.6소절 Exercises, 연습문제 10.1.11 (p.102) — 문제 '꼭짓점의 합은 수렴하지만 적분가능하지 않은 함수'와 같은 발상(유리수 조건으로 정한 지시함수가 적분가능하지 않음을 작은 상자마다 두 값이 다 나오는 것으로 보이기). 출처의 조건은 x ∈ ℚ 이거나 y ∈ ℚ 등이다"
added: 2026-12-03
---

:::exercise[이차식 하나와 일차식의 합의 적분]
$(1, 0)$과 $(2, 3)$이 정하는 $\mathbb{R}^2$의 닫힌 상자 $R$ 위에서 $f(x) = 3x_1^2 - 2x_2 + 1$로 정한 $f : R \to \mathbb{R}$를 생각한다.

1. $x$에서의 값이 $x_1^2$인 함수 $f_1 : R \to \mathbb{R}$가 리만 적분가능함을 보이고 그 적분을 구하라.
2. $x$에서의 값이 $-2x_2 + 1$인 함수 $f_2 : R \to \mathbb{R}$의 적분을 구하라.
3. $f$가 리만 적분가능함을 보이고 $\int_R f$를 구하라.
:::

:::solution
$R$의 변의 길이는 $1$과 $3$이고 $\operatorname{vol}(R) = 3$이다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 정의).

**1.** [[integrals-on-a-box-examples|상자 위의 적분의 예]]의 $V_1$은 $\operatorname{vol}(R)/(2 - 1) = 3$이다. $g(t) = t^2$으로 정한 $g : [1, 2] \to \mathbb{R}$는 $0 \le 1$이므로 [[riemann-integral-examples|리만 적분의 예]]의 (2)에 의해 적분가능하고 $\int_1^2 g = \frac{8 - 1}{3} = \frac{7}{3}$이다. $f_1(x) = g(x_1)$이므로 상자 위의 적분의 예의 (1)에 의해 $f_1$은 리만 적분가능하고
$$
\int_R f_1 = 3 \cdot \tfrac{7}{3} = 7
$$
이다.

**2.** $f_2$는 $c_0 = 1$, $c_1 = 0$, $c_2 = -2$인 일차식이다. 상자 위의 적분의 예의 (2)에 의해 $f_2$는 리만 적분가능하고, 가운데 점은 $(\tfrac{3}{2}, \tfrac{3}{2})$이므로
$$
\int_R f_2 = 3\Bigl(1 + 0 - 2 \cdot \tfrac{3}{2}\Bigr) = -6
$$
이다.

**3.** $f = 3f_1 + f_2$이다. [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해 $3f_1$과 $3f_1 + f_2$는 리만 적분가능하고
$$
\int_R f = 3 \cdot 7 + (-6) = 15
$$
이다.
:::

:::exercise[적분이 0 인 0 이상의 연속함수]
$n$은 자연수, $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고, $f : R \to \mathbb{R}$는 연속이며 $R$의 모든 점에서 $0 \le f(x)$이다.

1. $\int_R f = 0$이면 $R$의 모든 점에서 $f(x) = 0$임을 보여라.
2. 연속이라는 가정을 빼면 1의 결론이 성립하지 않을 수 있음을 한 예로 보여라.
:::

:::solution
[[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 $f$는 리만 적분가능하다. $R$는 $a$와 $b$가 정하는 상자라 하자.

**1.** $p \in R$에서 $c = f(p) > 0$이라 하고 모순을 끌어낸다. [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)를 $\varepsilon = \tfrac{c}{2}$에 쓰면 양수 $\delta$가 있어, $\lVert x - p \rVert < \delta$인 $R$의 모든 점 $x$에서 $|f(x) - c| < \tfrac{c}{2}$이고 따라서 $\tfrac{c}{2} < f(x)$이다.

$\eta = \delta / (4\sqrt{n})$으로 두고, $k$에서의 값이 $p_k - \eta$인 점과 $p_k + \eta$인 점이 정하는 닫힌 상자를 $B$라 하자. $p \in R \cap B$이므로 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (10)에 의해 $R' = R \cap B$는 $k$에서의 값이 $s_k = \max\{a_k, p_k - \eta\}$, $r_k = \min\{b_k, p_k + \eta\}$인 두 점이 정하는 닫힌 상자이다. 모든 $k$에서 $s_k < r_k$이다: $a_k < p_k$이면 $s_k < p_k \le r_k$이고, $a_k = p_k$이면 $p_k < b_k$이므로 $s_k = p_k < r_k$이다. 곧 $R'$은 비퇴화이고 같은 항목의 (2)의 (ii)에 의해 $0 < \operatorname{vol}(R')$이다. 또 $r_k - s_k \le 2\eta$이므로, $x \in R'$이면 같은 항목의 (4)에 의해 $\lVert x - p \rVert \le \sqrt{n} \cdot 2\eta = \tfrac{\delta}{2} < \delta$이고 따라서 $\tfrac{c}{2} < f(x)$이다.

$R'$의 점에서 $1$, 나머지 점에서 $0$인 함수를 $\chi : R \to \mathbb{R}$라 하면 [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 (4)에 의해 $\chi$는 리만 적분가능하고 $\int_R \chi = \operatorname{vol}(R')$이다. $h = \tfrac{c}{2}\chi$로 두면 모든 점에서 $h(x) \le f(x)$이다($R'$에서는 앞 문단, 나머지에서는 $h(x) = 0 \le f(x)$). [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3), (4)에 의해
$$
0 < \tfrac{c}{2}\operatorname{vol}(R') = \int_R h \le \int_R f = 0
$$
이 되어 모순이다. 왼쪽 부등식은 [[order-properties-of-reals]]의 (11)의 (ii)를 $0 < \tfrac{c}{2}$, $0 < \operatorname{vol}(R')$에 쓴 것이다. 따라서 모든 점에서 $f(x) = 0$이다.

**2.** $p \in R$ 하나에서 $1$, 나머지 점에서 $0$인 함수는 $0$ 이상이고, [[integrals-on-a-box-examples|상자 위의 적분의 예]]의 (3)에 의해 적분이 $0$이지만 $p$에서 $0$이 아니다. 이 함수는 $p$에서 연속이 아니다.
:::

:::exercise[상자 위의 적분에 대한 평균값 정리]
$n$은 자연수, $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이다.

1. $f : R \to \mathbb{R}$가 연속이면 $\int_R f = f(c)\operatorname{vol}(R)$인 점 $c \in R$가 있음을 보여라.
2. 연속이라는 가정을 빼면 1의 결론이 성립하지 않을 수 있음을 $(0, 0)$과 $(1, 1)$이 정하는 상자 위의 한 예로 보여라.
:::

:::solution
**1.** [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (3)에 의해 $R$는 $\mathbb{R}^n$의 콤팩트 부분집합이고 볼록집합이며, 같은 항목의 (1)에 의해 공집합이 아니다. [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 모든 $x \in R$에서 $f(c') \le f(x) \le f(c'')$인 점 $c'$, $c'' \in R$가 있다. [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 $f$는 리만 적분가능하고, [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (3)에 의해
$$
f(c')\operatorname{vol}(R) \le \int_R f \le f(c'')\operatorname{vol}(R)
$$
이다. $0 < \operatorname{vol}(R)$이므로(상자의 (2)의 (ii)) $\mu = \operatorname{vol}(R)^{-1}\int_R f$로 두면 [[order-properties-of-reals]]의 (6)의 (iv)에 의해 $f(c') \le \mu \le f(c'')$이다.

$\mu = f(c')$이거나 $\mu = f(c'')$이면 $c = c'$이나 $c = c''$로 둔다. 아니면 $f(c') < \mu < f(c'')$이다. [[convex-set|볼록집합]]의 (5)에 의해 $R$는 연결 부분집합이고, [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 $f(R)$는 $\mathbb{R}$의 연결 부분집합이다. 볼록집합의 (4)에서 (d)가 (b)를 주므로, $f(c')$, $f(c'')$가 $f(R)$의 원소이고 그 사이의 $\mu$도 $f(R)$의 원소이다. 곧 $f(c) = \mu$인 $c \in R$가 있다. 양변에 $\operatorname{vol}(R)$를 곱하면 $\int_R f = f(c)\operatorname{vol}(R)$이다.

**2.** $R$가 $(0, 0)$과 $(1, 1)$이 정하는 상자이고 $R'$이 $(0, 0)$과 $(\tfrac{1}{2}, 1)$이 정하는 상자라 하자. $R'$의 점에서 $1$, 나머지 점에서 $0$인 함수 $f : R \to \mathbb{R}$는 [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 (4)에 의해 리만 적분가능하고 $\int_R f = \operatorname{vol}(R') = \tfrac{1}{2}$이다. $\operatorname{vol}(R) = 1$이므로 1의 결론은 $f(c) = \tfrac{1}{2}$인 $c$를 요구하지만, $f$의 값은 $0$과 $1$뿐이다.
:::

:::exercise[균등 분할의 위쪽 꼭짓점에서 잰 합]
$n$은 자연수, $R$는 $\mathbb{R}^n$의 비퇴화 닫힌 상자이고 $f : R \to \mathbb{R}$이다. 자연수 $m$마다 $\mathbf{P}_m$을 $R$의 $m$등분 균등 분할이라 하고, $\alpha \in \Lambda(\mathbf{P}_m)$마다 $k$에서의 값이 $t_{k,\alpha(k)}$인 점을 $\xi_m(\alpha)$로 쓴다(작은 상자 $R_\alpha$를 정하는 두 점 가운데 위쪽 점). $f$가 유계일 때
$$
S_m = \sum_{\alpha \in \Lambda(\mathbf{P}_m)} f(\xi_m(\alpha))\operatorname{vol}(R_\alpha)
$$
로 둔다.

1. $f$가 연속이면, 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어 $N \le m$인 모든 자연수 $m$에서 $\bigl| S_m - \int_R f \bigr| \le \varepsilon$임을 보여라.
2. $S_m$이 $\operatorname{vol}(R)$에 $f(\xi_m(\alpha))$들의 평균을 곱한 것, 곧 $S_m = m^{-n}\operatorname{vol}(R) \sum_{\alpha \in \Lambda(\mathbf{P}_m)} f(\xi_m(\alpha))$임을 보여라.
:::

:::solution
**1.** [[continuous-functions-on-a-box-are-integrable|상자 위의 연속함수의 적분가능성]]의 (1)에 의해 $f$는 유계이고 리만 적분가능하다. 같은 항목의 (3)을 양수 $\varepsilon / \operatorname{vol}(R)$에 쓰면($0 < \operatorname{vol}(R)$, [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (2)의 (ii)) 자연수 $N$이 있어, $N \le m$이면
$$
U(\mathbf{P}_m, f) - L(\mathbf{P}_m, f) \le \varepsilon
$$
이다. [[partition-of-a-box|상자의 분할]]의 (2)에 의해 $R_\alpha$는 $k$에서의 값이 $t_{k,\alpha(k)-1}$인 점과 $t_{k,\alpha(k)}$인 점이 정하는 닫힌 상자이므로, 상자의 (1)에 의해 $\xi_m(\alpha) \in R_\alpha$이다. [[darboux-sums-and-mesh-on-a-box|메시와 상자 위의 다르부 합]]의 (13)을 $\xi = \xi_m$에 쓰면 $\bigl| S_m - \int_R f \bigr| \le U(\mathbf{P}_m, f) - L(\mathbf{P}_m, f) \le \varepsilon$이다.

**2.** 상자의 분할의 (7)에 의해 모든 $\alpha$에서 $\operatorname{vol}(R_\alpha) = m^{-n}\operatorname{vol}(R)$이다. [[sum-over-a-finite-set]]의 (4)의 선형성으로 상수 $m^{-n}\operatorname{vol}(R)$를 합 밖으로 내면 된다. 상자의 분할의 (1)의 (iv)와 (7)에 의해 $\Lambda(\mathbf{P}_m)$의 원소는 $m^n$개이므로, 합 $\sum_\alpha f(\xi_m(\alpha))$를 $m^n$으로 나눈 것이 $m^n$개 값의 평균이다.
:::

:::exercise[꼭짓점의 합은 수렴하지만 적분가능하지 않은 함수]
$(0, 0)$과 $(1, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자 $R$ 위에서 $x_1 + x_2$가 유리수이면 $f(x) = 1$, 무리수이면 $f(x) = 0$으로 정한 $f : R \to \mathbb{R}$를 생각한다. $S_m$은 문제 4의 것이다.

1. 모든 자연수 $m$에서 $S_m = 1$임을 보여라.
2. $f$가 리만 적분가능하지 않음을 보여라.
3. 문제 4의 1에서 연속이라는 가정을 뺄 수 없는 까닭을 1, 2로 설명하라.
:::

:::solution
$f$의 값은 $0$과 $1$뿐이므로 $f$는 유계이다.

**1.** $\mathbf{P}_m$의 점은 두 축 모두 $0, \tfrac{1}{m}, \dots, 1$이므로 $\xi_m(\alpha) = (\tfrac{i}{m}, \tfrac{j}{m})$의 꼴이다($i$, $j$는 정수). [[rationals-are-dense|유리수의 조밀성]]의 (1)에 의해 $\tfrac{i}{m} + \tfrac{j}{m}$은 유리수이므로 $f(\xi_m(\alpha)) = 1$이고, [[partition-of-a-box|상자의 분할]]의 (4)에 의해 $S_m = \sum_\alpha \operatorname{vol}(R_\alpha) = \operatorname{vol}(R) = 1$이다.

**2.** $\mathbf{P}$가 $R$의 분할이고 $\alpha \in \Lambda(\mathbf{P})$라 하자. 상자의 분할의 (2)에 의해 $R_\alpha$는 비퇴화 닫힌 상자이므로, 그것을 정하는 두 점을 $(c_1, c_2)$, $(d_1, d_2)$라 하면 $c_1 < d_1$, $c_2 < d_2$이다.

- 유리수의 조밀성의 (2)에 의해 $c_1 + c_2 < r < d_1 + c_2$인 유리수 $r$이 있다. $x = (r - c_2, c_2)$는 $c_1 < x_1 < d_1$이므로 $R_\alpha$의 점이고 $x_1 + x_2 = r$이어서 $f(x) = 1$이다.
- [[dirichlet-function|디리클레 함수의 하적분과 상적분]]의 (1)에 의해 $c_1 + c_2 < z < d_1 + c_2$인 무리수 $z$가 있고, $y = (z - c_2, c_2)$는 $R_\alpha$의 점이며 $f(y) = 0$이다.

[[darboux-sums-on-a-box|상자 위의 다르부 합]]의 (4)에 의해 $0 \le m_\alpha \le f(y) = 0$이고 $1 = f(x) \le M_\alpha \le 1$이므로 $m_\alpha = 0$, $M_\alpha = 1$이다. 따라서 모든 분할에서 $L(\mathbf{P}, f) = 0$이고 상자의 분할의 (4)에 의해 $U(\mathbf{P}, f) = 1$이며, 그 차는 늘 $1$이다. [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (9)의 (i)을 $\varepsilon = 1$에 쓰면 $f$는 리만 적분가능하지 않다.

**3.** 연속이 아닌 이 $f$에서도 $S_m$은 한 수 $1$에 머문다. 그러나 $f$가 적분가능하지 않으므로 $\int_R f$라는 수가 없고, 문제 4의 1의 결론은 뜻을 갖지 않는다. 곧 정해진 점에서 잰 합이 수렴한다는 것만으로 적분가능성을 얻을 수 없고, 문제 4는 연속에서 오는 적분가능성과 상합·하합의 차의 어림을 함께 쓴다.
:::
