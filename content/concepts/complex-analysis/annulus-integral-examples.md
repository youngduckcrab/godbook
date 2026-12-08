---
title: 원환 영역 위의 적분의 예
title_en: Examples of Integrals over Circles in Annuli
aliases: [원환 위의 적분의 예, examples of integrals on annuli]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "원환 영역의 코시 정리를 몇 함수에 써 본다. 두 점에서만 정칙이 아닌 유리함수는 원의 반지름이 두 점 사이의 거리를 넘는지에 따라 두 값을 갖고, 중심에서만 정칙이 아닌 함수는 모든 원에서 같은 값을 가지며, 정칙이 아닌 연속함수는 반지름에 따라 값이 바뀔 수 있다. 원환 영역 위의 정칙함수가 원 위에서 0 이 아닌 적분을 가질 수 있다는 것도 확인한다."
requires: [annulus, cauchy-theorem-for-star-shaped-sets, cauchy-theorem-on-annulus, complex-derivative, complex-derivative-rules, complex-exponential-function, composition-of-continuous-maps, continuity-of-complex-operations, definition-of-pi, derivative-of-complex-exponential, integrals-over-circles, open-set-in-metric-space, open-sets-of-a-metric-space, path-in-the-complex-plane, path-integral, subspace-and-continuity]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "3.1절 연습문제 3.1.3 (p.54); 3.2절 연습문제 3.2.6 (p.62); 4.4절 정리 뒤 e^{1/z} 의 로랑 급수 (p.107), 연습문제 4.4.5 (p.108); 5.2.1절 Types of singularities and Riemann extension (p.125); 5.2.2절 Singularities and the Laurent series (p.128); 5.3절 연습문제 5.3.4 (p.135)"
    checked: original
    note: "(1)처럼 정칙이 아닌 점으로 평면을 원환 영역들로 나누는 것은 출처 연습문제 4.4.5(p.108: 1/((z − 1)(z − 2)) 를 ann(0; 0, 1), ann(0; 1, 2), ann(0; 2, ∞) 에서 로랑 급수로 전개하기)와 같은 발상이다. (2)의 exp(1/z) 는 출처가 4.4절(p.107)에서 로랑 급수의 예로 들고, 5.2.1절(p.125)에서 진성 특이점의 예로 들며, 5.2.2절(p.128)에서 진성 특이점의 예로 누구나 먼저 떠올리는 함수라고 적는 함수이고, 출처 연습문제 5.3.4(p.135)는 모든 정수 n 에서 단위원 위의 zⁿ exp(1/z) 의 적분을 구하게 한다. (3)처럼 정칙이 아닌 함수의 원 위의 적분을 구하는 것은 출처 연습문제 3.1.3(p.54: 반지름 r 인 원 위의 z̄ⁿ 의 적분)과 같은 발상이다. 원 위의 z̄ 는 r²/z 이므로, n = 1 의 값 2πi r² 은 (3)의 |z|/z 처럼 r 에 따라 바뀐다. (4)의 원시함수가 없다는 결론은 a = 0 에서 출처 연습문제 3.2.6(p.62: Example 3.1.4 로 1/z 가 ℂ ∖ {0} 에서 원시함수를 갖지 않음을 보이기)과 같다."
  - ref: beck-first-course-complex-analysis
    loc: "4장 연습문제 ex_partfracint, source/exercises-chap4.ptx:776–797, 같은 장 연습문제 ex_funints 의 두 문항, 838–861; 5장 연습문제 ex_5_2, source/exercises-chap5.ptx:262–271; Laurent Series 절, source/sec_LaurentSeries.ptx:6–30, 46–53, 163–174"
    checked: original
    note: "(1)의 부분분수 계산은 출처 연습문제 ex_partfracint(exercises-chap4.ptx:776–797: 반지름 r = 1, 3, 5 인 원 C[0, r] 위의 1/(z² − 2z − 8) 의 적분을 부분분수로 구하기)와 같은 발상이고, 출처 연습문제 ex_funints 의 두 문항(838–861: C[0, 2] 와 C[0, 4] 위의 exp(z)/(z(z − 3)) 의 적분)은 (1)과 같이 3 을 사이에 둔 두 원에서 값을 비교한다. 출처는 Laurent Series 절 첫머리(sec_LaurentSeries.ptx:6–30)에서 로랑 급수를 끌어들이는 예로, 그 뒤의 예(46–53)에서 로랑 급수의 예로, SageMath 가 exp(1/z) 의 로랑 급수를 내지 못한다는 예(163–174)에서 (2)의 함수를 든다. 5장 연습문제 ex_5_2(exercises-chap5.ptx:262–271)는 exp(1/z) 가 원시함수를 갖는 영역을 될 수 있는 대로 크게 찾게 한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 출처 메모의 틀린 부정 주장 1건, 경계 경우에서 거짓인 설명 문장, 근거 번호 인용을 고침"
added: 2026-12-08
---

:::statement
원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]], 원 경로 $\gamma_{a,r}$는 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]], 정칙함수와 정함수는 [[complex-derivative|복소 미분]], 복소 원시함수는 [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 것이다. $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이고 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 아래의 적분은 모두 정해진다(증명에서 연속을 확인한다).

1. (두 점에서만 정칙이 아닌 유리함수) $z$에서의 값이 $(z + 1)/(z(z - 3))$인 함수 $f : \mathbb{C} - \{0, 3\} \to \mathbb{C}$는 정칙함수이고
   $$
   \int_{\gamma_{0,r}} f =
   \begin{cases}
   -\dfrac{2\pi i}{3} & (0 < r < 3), \\[1ex]
   2\pi i & (3 < r)
   \end{cases}
   $$
   이다.
2. (중심에서만 정칙이 아닌 함수) $z$에서의 값이 $\exp(1/z)$인 함수 $g : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수이고, $\int_{\gamma_{0,r}} g$는 양의 실수 $r$에 상관없이 같은 값이다.
3. (연속이지만 반지름에 따라 바뀌는 적분) $z$에서의 값이 $|z|/z$인 함수 $h : \mathbb{C} - \{0\} \to \mathbb{C}$는 연속이고, 모든 양의 실수 $r$에서 $\int_{\gamma_{0,r}} h = 2\pi i\, r$이다. 따라서 $0 \le R_1 < R_2$인 어떤 실수 $R_1$, $R_2$에서도 $h$를 $\operatorname{ann}(0; R_1, R_2)$로 제한한 함수는 정칙함수가 아니다.
4. ($0$이 아닌 적분) $0 \le R_1 < R_2$이고 $U = \operatorname{ann}(a; R_1, R_2)$라 하자. $z$에서의 값이 $1/(z - a)$인 함수 $k : U \to \mathbb{C}$는 정칙함수이고, $R_1 < r < R_2$인 모든 실수 $r$에서 $\int_{\gamma_{a,r}} k = 2\pi i \ne 0$이며, $k$는 $U$ 위에서 복소 원시함수를 갖지 않는다.
:::

:::english
1. (A rational function failing to be holomorphic at two points) The function $f : \mathbb{C} - \{0, 3\} \to \mathbb{C}$ with value $(z + 1)/(z(z - 3))$ at $z$ is holomorphic, and $\int_{\gamma_{0,r}} f = -2\pi i/3$ for $0 < r < 3$ and $\int_{\gamma_{0,r}} f = 2\pi i$ for $3 < r$.
2. (A function failing to be holomorphic only at the center) The function $g : \mathbb{C} - \{0\} \to \mathbb{C}$ with value $\exp(1/z)$ at $z$ is holomorphic, and $\int_{\gamma_{0,r}} g$ has the same value for every positive real $r$.
3. (A continuous function whose integral depends on the radius) The function $h : \mathbb{C} - \{0\} \to \mathbb{C}$ with value $|z|/z$ at $z$ is continuous, and $\int_{\gamma_{0,r}} h = 2\pi i\, r$ for every positive real $r$. Hence for no real numbers $R_1$, $R_2$ with $0 \le R_1 < R_2$ is the restriction of $h$ to $\operatorname{ann}(0; R_1, R_2)$ holomorphic.
4. (A nonzero integral) Let $0 \le R_1 < R_2$ and $U = \operatorname{ann}(a; R_1, R_2)$. The function $k : U \to \mathbb{C}$ with value $1/(z - a)$ at $z$ is holomorphic, $\int_{\gamma_{a,r}} k = 2\pi i \ne 0$ for every real $r$ with $R_1 < r < R_2$, and $k$ has no complex primitive on $U$.
:::

## 직관

[[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]는 원환 영역 안에서 반지름을 바꾸어도 원 위의 적분이 같다고 말합니다. (1)에서 평면에서 점 $0$과 원 $|z| = 3$을 빼면 원환 영역 $\operatorname{ann}(0; 0, 3)$과 바깥쪽 집합 $\{z : 3 < |z|\}$의 두 조각이 남습니다. 중심이 $0$인 원 위의 적분은 각 조각 안에서는 하나의 값을 갖지만, 반지름이 $3$을 넘어가면 값이 바뀝니다. (2)는 값을 계산하지 않아도 정리만으로 "반지름에 상관없다"는 것을 알 수 있는 예입니다.

(3)은 정칙이라는 가정을 빼면 결론이 깨진다는 것을 보입니다. 원 위에서 $|z|$는 상수 $r$이므로 $h$는 그 원 위에서 $r/z$와 같고, 적분은 $r$배가 됩니다. (4)는 원환 영역에서는 "닫힌 경로 위의 적분은 $0$"이 아니라 "반지름에 상관없다"가 맞는 결론이라는 것을 보입니다.

## 증명

:::idea
(1)은 부분분수로 나누어 원 위의 $1/(z - w)$의 적분을 쓴다. (2)는 원환 영역의 코시 정리의 (3)을 쓴다. (3)은 원 위에서 $h(z) = r z^{-1}$이라는 것을 쓴다. (4)는 원 위의 적분의 (1)과 (6)이다.
:::

:::hint
(1)에서 $(z + 1)/(z(z - 3)) = A/z + B/(z - 3)$인 복소수 $A$, $B$를 구하고, $0$과 $3$이 각 원의 안쪽에 있는지 바깥쪽에 있는지 보라.
:::

:::proof
아래에서 [[complex-derivative|복소 미분]]을 "미분", [[complex-derivative-rules|복소 미분의 법칙]]을 "법칙", [[path-integral|경로 적분]]을 "적분", [[integrals-over-circles|원 경로 위의 적분]]을 "원 적분", [[cauchy-theorem-on-annulus|원환 영역의 코시 정리]]를 "정리"로 줄여 쓴다. 복소수 $w$에 대하여 [[open-set-in-metric-space]]의 (5)에 의해 $\{w\}$는 닫힌집합이므로, 닫힌집합의 정의에 의해 $\mathbb{C} - \{w\}$는 열린집합이다. 원 적분에서 $z$에서의 값이 $(z - w)^k$인 함수($k < 0$이면 $\mathbb{C} - \{w\}$ 위의 함수)는 미분 (5)와 법칙 (4), (5)에 의해 정칙함수이고, 미분 (3)에 의해 연속이다.

**1의 증명.** $\mathbb{C} - \{0, 3\} = (\mathbb{C} - \{0\}) \cap (\mathbb{C} - \{3\})$은 [[open-sets-of-a-metric-space|거리공간의 열린집합]]의 (3)에 의해 열린집합이다. $z \ne 0$, $z \ne 3$에서
$$
\begin{aligned}
&-\frac{1}{3} \cdot \frac{1}{z} + \frac{4}{3} \cdot \frac{1}{z - 3} \\
&\quad = \frac{-(z - 3) + 4z}{3z(z - 3)} = \frac{z + 1}{z(z - 3)}
\end{aligned}
$$
이므로 $f$는 $\mathbb{C} - \{0, 3\}$으로 제한한 두 함수 $z^{-1}$, $(z - 3)^{-1}$의 일차결합이다. 미분 (4)의 (i)과 법칙 (1)에 의해 $f$는 정칙함수이다.

$\gamma_{0,r}$의 상의 점 $z$는 $|z| = r$이다. $z = 0$이면 $r = 0$이고 $z = 3$이면 $r = |3| = 3$이므로, $0 < r$이고 $r \ne 3$이면 상은 $\mathbb{C} - \{0, 3\}$의 부분집합이고, 두 함수는 그 위에서 연속이다. 적분 (1)에 의해
$$
\int_{\gamma_{0,r}} f = -\frac{1}{3} \int_{\gamma_{0,r}} \frac{dz}{z} + \frac{4}{3} \int_{\gamma_{0,r}} \frac{dz}{z - 3}
$$
이다. 원 적분 (3)에 의해 첫 적분은 $|0 - 0| = 0 < r$이므로 $2\pi i$이다. 둘째 적분은 원 적분 (3), (4)에 의해 $0 < r < 3$이면 $|3 - 0| = 3 > r$이므로 $0$이고, $3 < r$이면 $2\pi i$이다. 따라서 $0 < r < 3$이면 $\int_{\gamma_{0,r}} f = -2\pi i/3$이고, $3 < r$이면 $\int_{\gamma_{0,r}} f = (-1/3 + 4/3)\, 2\pi i = 2\pi i$이다.

**2의 증명.** $z$에서의 값이 $z^{-1}$인 함수 $\mathbb{C} - \{0\} \to \mathbb{C}$는 법칙 (4)의 (ii)에 의해 정칙함수이고, $\exp$는 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 정함수이다. 법칙 (5)를 $H = \mathbb{C}$에 쓰면 그 합성 $g$는 정칙함수이다. 정리 (3)을 $a = 0$, $R_1 = 0$에 쓰면 모든 양의 실수 $r$, $r'$에서 $\int_{\gamma_{0,r}} g = \int_{\gamma_{0,r'}} g$이다.

**3의 증명.** [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)에 의해 $z$에서의 값이 $|z|$인 함수 $\mathbb{C} \to \mathbb{R}$와 $\iota$는 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $z$에서의 값이 $\iota(|z|)$인 함수 $\mathbb{C} \to \mathbb{C}$는 연속이다. 그것을 $\mathbb{C} - \{0\}$으로 제한한 함수([[subspace-and-continuity]]의 (2))와 이 증명 첫 문단의 함수 $z^{-1}$은 연속이므로, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 그 곱인 $h$도 연속이다. 이 증명 첫 문단의 함수 $z^{-1}$과 상수 $r$의 곱을 $h_r$이라 하자. $\gamma_{0,r}$의 상의 점 $z$에서는 $|z| = r$이므로 $h(z) = r z^{-1} = h_r(z)$이다. 적분 (1)과 원 적분 (1)($a = 0$, $k = -1$)에 의해
$$
\int_{\gamma_{0,r}} h = \int_{\gamma_{0,r}} h_r = r \int_{\gamma_{0,r}} \frac{dz}{z} = 2\pi i\, r
$$
이다. $0 \le R_1 < R_2$라 하고 $h$를 $U = \operatorname{ann}(0; R_1, R_2)$로 제한한 함수가 정칙함수라 하자. $r = (2R_1 + R_2)/3$, $r' = (R_1 + 2R_2)/3$으로 두면 $R_1 < r < r' < R_2$이므로, 정리 (1)과 적분 (1)에 의해 $2\pi i\, r = 2\pi i\, r'$이다. [[definition-of-pi|원주율]]의 (4)에 의해 $2\pi i \ne 0$이므로 $r = r'$이 되어 $r < r'$에 어긋난다.

**4의 증명.** [[annulus|원환 영역]]의 (2)에 의해 $U$는 열린집합이고 $U \subseteq \mathbb{C} - \{a\}$이므로, 미분 (4)의 (i)에 의해 $k$는 정칙함수이다. 원 적분 (1)($k = -1$)과 적분 (1)에 의해 $\int_{\gamma_{a,r}} k = 2\pi i$이고, [[definition-of-pi|원주율]]의 (4)에 의해 $0 < \pi$이므로 $2\pi i \ne 0$이다. [[annulus|원환 영역]]의 (4)에 의해 $\gamma_{a,r}$의 상 $K$는 $U$의 부분집합이므로 $K \subseteq U \subseteq \mathbb{C} - \{a\}$이다. 원 적분 (6)을 $w = a$, $G = U$에 쓰면 $k$는 $U$ 위에서 복소 원시함수를 갖지 않는다. $\blacksquare$
:::

## 예시와 반례

:::example[반지름이 1 과 4 인 두 원]
(1)의 함수 $f$에서 $\int_{\gamma_{0,1}} f = -2\pi i/3$이고 $\int_{\gamma_{0,4}} f = 2\pi i$입니다. 두 원은 둘 다 $\mathbb{C} - \{0, 3\}$ 안에 있지만, 둘을 함께 품는 원환 영역 $\operatorname{ann}(0; R_1, R_2)$는 $R_1 < 1$, $4 < R_2$이어야 하므로 $3$을 원소로 가집니다. 그래서 원환 영역의 코시 정리를 쓸 수 없고, 실제로 값이 다릅니다.
:::

:::counterexample[원환 영역 위에서 연속인 것만으로는 모자라다]
(3)의 $h(z) = |z|/z$는 $\mathbb{C} - \{0\}$ 위에서 연속이지만 $\int_{\gamma_{0,1}} h = 2\pi i$이고 $\int_{\gamma_{0,2}} h = 4\pi i$입니다. 원환 영역의 코시 정리의 "정칙" 가정을 "연속"으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[ann(0; 1, 2) 위의 정칙함수를 중심이 0 이고 반지름이 3/2 인 원을 따라 적분한 값이 5 이면, 반지름이 7/4 인 원을 따라 적분한 값은?]
$1 < 3/2 < 2$이고 $1 < 7/4 < 2$이므로 원환 영역의 코시 정리의 (1)에 의해 $5$입니다.
:::

:::check[(1)의 f 를 중심이 0 이고 반지름이 3 인 원을 따라 적분할 수 있는가?]
없습니다. $3$은 $\gamma_{0,3}$의 상 위에 있고 $f$는 그 점에서 정의되지 않으므로, $f$가 상 위에서 연속이라는 경로 적분의 조건이 성립하지 않습니다.
:::
