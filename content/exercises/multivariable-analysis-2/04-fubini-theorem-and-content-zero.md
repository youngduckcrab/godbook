---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "7.2 Iterated Integrals and Multiple Integrals, 연습문제 7.2.5, trench_real_analysis.tex:34090–34103 — 문제 '(x₁ + x₂)x₃ 의 상자 위의 적분'과 같은 종류의 계산(상자 위의 적분을 반복 적분으로 구하기). 출처의 상자는 평면의 직사각형이고 함수는 xy + 1, 2x + 3y 등이다"
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 연습문제 7.1.16, trench_real_analysis.tex:32881–32884 — 문제 '단위원은 부피가 0'과 같은 발상(연속함수의 그래프는 부피가 0 이다). 출처는 콤팩트 집합 위의 연속함수의 그래프 일반을 묻는다"
  - ref: trench-real-analysis
    loc: "7.1 Definition and Existence of the Multiple Integral, 연습문제 7.1.13, trench_real_analysis.tex:32860–32861 — 문제 '가산 개의 합집합으로 넓힐 수 없는 유한 합집합'과 같은 주제(가산 개로 이루어진 것이 부피가 0 이 아닐 수 있다). 출처는 부피가 0 이 아닌 가산 집합의 예를 묻는다"
added: 2026-12-03
---

:::exercise[(x₁ + x₂)x₃ 의 상자 위의 적분]
$(0, 0, 0)$과 $(2, 1, 1)$이 정하는 $\mathbb{R}^3$의 닫힌 상자 $T$ 위에서 $F(x) = (x_1 + x_2)x_3$으로 정한 $F : T \to \mathbb{R}$를 생각한다. 마지막 좌표를 먼저 적분하는 반복 적분으로 $\int_T F$를 구하라.
:::

:::solution
$R$를 $(0, 0)$과 $(2, 1)$이 정하는 $\mathbb{R}^2$의 닫힌 상자, $S = \{te_1 : 0 \le t \le 1\}$이라 하자. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i)에 의해 $S$는 $0e_1$과 $1e_1$이 정하는 닫힌 상자이고, 같은 항목의 (8)에 의해 $R \frown S$는 $(0, 0) \frown 0e_1 = (0, 0, 0)$과 $(2, 1) \frown 1e_1 = (2, 1, 1)$이 정하는 닫힌 상자, 곧 $T$이다. 둘 다 비퇴화이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)에 의해 $x \in R$와 실수 $t$에서 $x \frown te_1 = (x_1, x_2, t)$이다.

$F$는 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 좌표 함수가 연속이고, 같은 항목의 (2)에 의해 그 합과 곱인 $F$도 연속이며, (5)에 의해 $T$로 제한해도 연속이다.

[[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (4)를 $N = 3$에 쓴다. 그 (4)가 쓰는 [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (7)의 쌍은 하나뿐이므로 그 쌍은 위의 $R$, $S$이고 $c = 0$, $d = 1$이다. $x \in R$이면 $F(x \frown te_1) = (x_1 + x_2)t$이고, [[riemann-integral-examples|리만 적분의 예]]의 (1)을 $p = x_1 + x_2$, $q = 0$에 쓰면
$$
\int_0^1 (x_1 + x_2)t\,dt = \frac{x_1 + x_2}{2}
$$
이다. 따라서
$$
\int_T F = \int_R \Bigl(\tfrac{1}{2}x_1 + \tfrac{1}{2}x_2\Bigr)\,dx
$$
이다. 오른쪽은 $c_0 = 0$, $c_1 = c_2 = \tfrac{1}{2}$인 일차식의 적분이다. $\operatorname{vol}(R) = 2$이고 가운데 점은 $(1, \tfrac{1}{2})$이므로, [[integrals-on-a-box-examples|상자 위의 적분의 예]]의 (2)에 의해
$$
\int_T F = 2\Bigl(\tfrac{1}{2} \cdot 1 + \tfrac{1}{2} \cdot \tfrac{1}{2}\Bigr) = \tfrac{3}{2}
$$
이다.
:::

:::exercise[부피가 0 인 집합과 상자를 이어 붙인 집합]
$n$, $m$은 자연수이고, $E \subseteq \mathbb{R}^n$은 부피가 $0$인 집합, $S \subseteq \mathbb{R}^m$은 닫힌 상자이다(퇴화여도 된다).

1. $\{x \frown y : x \in E,\ y \in S\}$가 $\mathbb{R}^{n+m}$에서 부피가 $0$임을 보여라.
2. $\mathbb{R}^3$의 부분집합 $\{(t, t^2, s) : 0 \le t \le 1,\ 0 \le s \le 1\}$이 부피가 $0$임을 보여라.
:::

:::solution
**1.** $E \frown S = \{x \frown y : x \in E,\ y \in S\}$로 쓰고 $V = \operatorname{vol}(S)$라 하자. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (2)의 (ii)에 의해 $0 \le V$이므로 $0 < V + 1$이다. 양수 $\varepsilon$을 정한다. $E$는 부피가 $0$이므로 [[set-of-content-zero|부피가 0 인 집합]]의 정의에 의해 부피의 합이 $\varepsilon / (V + 1)$보다 작은 $E$의 유한 상자 덮개 $(B_j)_{j \in J}$가 있다.

$j \in J$마다 상자의 (8)에 의해 $B_j \frown S$는 $\mathbb{R}^{n+m}$의 닫힌 상자이고 부피는 $\operatorname{vol}(B_j)\,V$이다. 따라서 $(B_j \frown S)_{j \in J}$는 닫힌 상자의 유한족이다. $x \in E$, $y \in S$이면 $x \in B_j$인 $j$가 있고 $x \frown y \in B_j \frown S$이므로 이 유한족은 $E \frown S$의 유한 상자 덮개이다. $\sigma = \sum_{j \in J} \operatorname{vol}(B_j)$라 하면 [[sum-over-a-finite-set]]의 (4)의 (ii)에 의해 $0 \le \sigma$이고, (4)의 (i)에 의해 그 부피의 합은
$$
\sum_{j \in J} \operatorname{vol}(B_j)\,V = V\sigma \le (V + 1)\sigma < \varepsilon
$$
이다. 가운데 부등식은 $V \le V + 1$과 $0 \le \sigma$에서([[order-properties-of-reals]]의 (4)의 (iii)), 마지막 부등식은 $\sigma < \varepsilon / (V + 1)$의 양변에 $V + 1 > 0$을 곱한 것이다. $\varepsilon$은 아무 양수였으므로 $E \frown S$는 부피가 $0$이다.

**2.** $g(t) = t^2$으로 정한 $g : [0, 1] \to \mathbb{R}$는 [[riemann-integral-examples|리만 적분의 예]]의 (2)에 의해 적분가능하므로, [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프는 부피가 0]]의 (3)에 의해 $E = \{\varphi(t, t^2) : 0 \le t \le 1\}$은 $\mathbb{R}^2$에서 부피가 $0$이다. $S = \{se_1 : 0 \le s \le 1\}$은 $\mathbb{R}^1$의 닫힌 상자이다(상자의 (7)의 (i)). [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3), (4)에 의해 $\varphi(t, t^2) \frown se_1 = (t, t^2, s)$이므로 주어진 집합은 $E \frown S$이고, 1에 의해 부피가 $0$이다.
:::

:::exercise[단위원은 부피가 0]
$C = \{x \in \mathbb{R}^2 : x_1^2 + x_2^2 = 1\}$이 부피가 $0$임을 보여라.
:::

:::solution
$g(t) = \sqrt{1 - t^2}$으로 정한 $g : [-1, 1] \to \mathbb{R}$를 생각한다. $-1 \le t \le 1$이면 $t^2 \le 1$이므로($|t| \le 1$에 [[order-properties-of-reals]]의 (7)의 (ii)를 쓰면 $t^2 = |t||t| \le 1$이다) $0 \le 1 - t^2$이고, [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $g(t)$가 정해진다.

**제한한 함수의 단조.** $g$를 $[0, 1]$과 $[-1, 0]$으로 제한한 함수를 $g_+$, $g_-$라 하자. $0 \le t \le s \le 1$이면 순서 성질의 (7)의 (ii)에 의해 $t^2 \le s^2$이고 $1 - s^2 \le 1 - t^2$이다. 제곱근의 존재의 (2)에 의해 $1 - s^2 < 1 - t^2$이면 $g(s) < g(t)$이고, 같으면 $g(s) = g(t)$이므로 $g(s) \le g(t)$이다. 곧 $g_+$는 단조감소이다. $-1 \le t \le s \le 0$이면 $0 \le -s \le -t$이므로 같은 방식으로 $s^2 \le t^2$이고 $g(t) \le g(s)$, 곧 $g_-$는 단조증가이다. 그러면 $-g_+$는 단조증가, $-g_-$는 단조감소이다. [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 네 함수 $g_+$, $-g_+$, $g_-$, $-g_-$는 모두 리만 적분가능하다.

**네 그래프.** [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프는 부피가 0]]의 (3)에 의해 다음 네 집합은 $\mathbb{R}^2$에서 부피가 $0$이다.
$$
\begin{aligned}
A_1 &= \{\varphi(t, g(t)) : 0 \le t \le 1\}, \\
A_2 &= \{\varphi(t, -g(t)) : 0 \le t \le 1\}, \\
A_3 &= \{\varphi(t, g(t)) : -1 \le t \le 0\}, \\
A_4 &= \{\varphi(t, -g(t)) : -1 \le t \le 0\}
\end{aligned}
$$
[[set-of-content-zero|부피가 0 인 집합]]의 (2)의 (ii)에 의해 그 합집합 $A$도 부피가 $0$이다.

**$C \subseteq A$.** $x \in C$라 하자. 순서 성질의 (5)의 (iii)에 의해 $x_1^2 \le x_1^2 + x_2^2 = 1$이다. $1 < |x_1|$이라면 순서 성질의 (7)의 (i)에 의해 $1 < x_1^2$이 되므로 $|x_1| \le 1$, 곧 $-1 \le x_1 \le 1$이다. $x_2^2 = 1 - x_1^2$이고, 제곱근의 존재의 (2)의 $\sqrt{aa} = a$를 $a = |x_2|$에 쓰면 $|x_2| = \sqrt{x_2^2} = g(x_1)$이다. 따라서 $x_2 = g(x_1)$이거나 $x_2 = -g(x_1)$이고, $x = \varphi(x_1, x_2)$([[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3))이므로 $x_1$이 $0$ 이상인지에 따라 $x$는 $A_1$, $A_2$, $A_3$, $A_4$ 가운데 하나에 든다.

부피가 $0$인 집합의 (1)의 (i)에 의해 $C$는 부피가 $0$이다.
:::

:::exercise[포물선 아래의 지시함수의 적분]
$R = \{se_1 : 0 \le s \le 1\}$, $S = \{te_1 : 0 \le t \le 1\}$이고 $T = R \frown S$이다. $f : T \to \mathbb{R}$를 $t \le s^2$이면 $f(se_1 \frown te_1) = 1$, $s^2 < t$이면 $f(se_1 \frown te_1) = 0$으로 정한다.

1. $f$가 리만 적분가능함을 보여라.
2. 모든 $x = se_1 \in R$에서 $y$에서의 값이 $f(x \frown y)$인 함수 $S \to \mathbb{R}$가 리만 적분가능하고 그 적분이 $s^2$임을 보여라.
3. $\int_T f = \tfrac{1}{3}$임을 보여라.
:::

:::solution
[[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (6)의 (i)에 의해 $se_1 \frown te_1 = \varphi(s, t)$이고 $T = \varphi([0, 1] \times [0, 1])$이다. 따라서 $T$의 점 $z$에서 $f(z)$는 $z_2 \le z_1^2$이면 $1$, $z_1^2 < z_2$이면 $0$이다. $f$의 값은 $0$과 $1$뿐이므로 $f$는 유계이다.

**1.** $\Gamma = \{\varphi(s, s^2) : 0 \le s \le 1\}$이라 하자. $s$에서의 값이 $s^2$인 함수 $[0, 1] \to \mathbb{R}$는 [[riemann-integral-examples|리만 적분의 예]]의 (2)에 의해 적분가능하므로 [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프는 부피가 0]]의 (3)에 의해 $\Gamma$는 부피가 $0$이다.

$f$가 $T - \Gamma$의 모든 점에서 연속임을 보인다. $h(z) = z_1^2 - z_2$로 정한 $h : \mathbb{R}^2 \to \mathbb{R}$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)과 (2)에 의해 연속이다. $z \in T - \Gamma$이면 $z_2 \ne z_1^2$이다. $0 < h(z)$인 경우, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)를 $\varepsilon = h(z)$에 쓰면 양수 $\delta$가 있어 $\lVert w - z \rVert < \delta$인 모든 $w$에서 $0 < h(w)$이므로, 그런 $w \in T$에서 $f(w) = 1 = f(z)$이다. 곧 $T$의 부분공간 거리에서 같은 항목의 (1)의 (c)가 아무 $\varepsilon$에 대해 이 $\delta$로 성립하여 $f$는 $z$에서 연속이다. $h(z) < 0$인 경우도 $\varepsilon = -h(z)$로 같은 방식이고, 그 근방에서 $f$의 값은 $0$이다.

[[continuous-except-on-content-zero-is-integrable|부피가 0 인 집합 밖에서 연속인 함수의 적분가능성]]의 (1)을 $E = \Gamma$에 쓰면 $f$는 리만 적분가능하다.

**2.** $x = se_1$, $0 \le s \le 1$이고 $u(y) = f(x \frown y)$라 하자. $te_1 \in S$에서 $u(te_1)$은 $t \le s^2$이면 $1$, 아니면 $0$이다.

- $0 < s$이면 $0 < s^2 \le 1$이고, $S' = \{te_1 : 0 \le t \le s^2\}$은 $S$에 포함되는 비퇴화 닫힌 상자이며 그 부피는 $s^2$이다([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (i), 포함은 (11)). $u$는 $S'$의 점에서 $1$, 나머지에서 $0$이므로 [[integral-over-subboxes|작은 상자 위의 적분과 더하기]]의 (4)에 의해 리만 적분가능하고 $\int_S u = s^2$이다.
- $s = 0$이면 $u$는 $0e_1$에서만 $1$이고 나머지에서 $0$이므로, [[integrals-on-a-box-examples|상자 위의 적분의 예]]의 (3)에 의해 리만 적분가능하고 $\int_S u = 0 = s^2$이다.

**3.** 1, 2에 의해 $f$가 리만 적분가능하고 모든 $x \in R$에서 단면이 리만 적분가능하므로, 푸비니 정리의 (3)에 의해
$$
\int_T f = \int_R \Bigl(\int_S f(x \frown y)\,dy\Bigr)\,dx
$$
이고, 안쪽 적분은 2에 의해 $se_1$에서 $s^2$이다. $n = 1$이면 상자 위의 적분의 예의 $V_1$은 $1$이므로, 그 (1)을 $g(t) = t^2$, $[0, 1]$에 쓰고 리만 적분의 예의 (2)를 쓰면
$$
\int_T f = 1 \cdot \int_0^1 t^2\,dt = \tfrac{1}{3}
$$
이다.
:::

:::exercise[가산 개의 합집합으로 넓힐 수 없는 유한 합집합]
$L = \{\varphi(t, 0) : t \in \mathbb{R}\}$은 $\mathbb{R}^2$의 첫째 좌표축이고, 자연수 $k$마다 $L_k = \{\varphi(t, 0) : -k \le t \le k\}$로 둔다.

1. 모든 자연수 $k$에서 $L_k$는 부피가 $0$이고, $L$의 모든 점은 어떤 $L_k$에 든다는 것을 보여라.
2. $L$은 부피가 $0$이 아님을 보여라.
3. [[set-of-content-zero|부피가 0 인 집합]]의 (2)의 (ii)에서 "유한 개"를 "가산 개"로 바꾼 진술은 거짓임을 1, 2로 설명하라.
:::

:::solution
**1.** [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (7)의 (ii)를 $a = -k$, $b = k$, $c = d = 0$에 쓰면 $L_k$는 $\varphi(-k, 0)$과 $\varphi(k, 0)$이 정하는 닫힌 상자이고, 둘째 변의 길이가 $0$이므로 퇴화이다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)의 (iv)에 의해 $L_k$는 부피가 $0$이다. $t$가 실수이면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $|t| < k$인 자연수 $k$가 있고, $-k \le t \le k$이므로 $\varphi(t, 0) \in L_k$이다.

**2.** $L$이 부피가 $0$이라 하자. 부피가 $0$인 집합의 (3)의 (i)에 의해 $L$의 모든 점 $x$에서 $|x_1| \le r$인 실수 $r > 0$이 있다. 그런데 $x = \varphi(r + 1, 0)$은 $L$의 점이고 $x_1 = r + 1 > r$이어서 모순이다. 따라서 $L$은 부피가 $0$이 아니다.

**3.** $L_1, L_2, L_3, \dots$은 부피가 $0$인 집합의 열이고, 1에 의해 그 합집합(모든 $L_k$를 합친 것)은 $L$이다. 2에 의해 $L$은 부피가 $0$이 아니므로, 가산 개의 합집합에 대해서는 (2)의 (ii)의 결론이 성립하지 않을 수 있다. 여기서 $L$이 부피가 $0$이 아닌 까닭은 유계가 아니기 때문이고, 유계인 부분 $L_k$는 모두 부피가 $0$이다.
:::
