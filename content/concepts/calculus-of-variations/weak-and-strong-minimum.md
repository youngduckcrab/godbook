---
title: 약한 극소와 강한 극소
title_en: Weak and Strong Minima
aliases: [약한 극소, 강한 극소, 전역 최소, 엄격한 약한 극소, 엄격한 강한 극소, 범함수의 극소, weak minimum, strong minimum, weak local minimum, strong local minimum, global minimum]
kind: definition
field: calculus-of-variations
msc: ["49K05", "49-01"]
level: undergrad
summary: 변분 문제의 허용함수가 전역 최소, 강한 극소, 약한 극소라는 것을 정의한다. 약한 극소는 값과 기울기가 모두 가까운 함수하고만 견주고, 강한 극소는 값만 가까운 함수와도 견준다. 약한 극소이지만 강한 극소가 아닌 예를 증명과 함께 준다.
requires: [variational-functional, piecewise-c1-function, one-sided-limit]
sources:
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1 Introduction and problem statement, strong (weak) local minimum 과 absolute minimum 의 정의 (p.2)"
    checked: original
    note: "출처는 허용함수 가운데서 두 함수의 차의 최대 크기가 어떤 수 이하인 것과 견주면 strong, 차와 도함수의 차의 최대 크기가 모두 어떤 수 이하인 것과 견주면 weak 라 하고, strong 이면 weak 라는 것을 적는다. 이 항목은 노름 대신 부등식으로 적고, 견주는 함수의 집합 𝒴 를 따로 두었다. '이하'와 '미만'의 차이는 δ 를 줄이면 없어지므로 뜻은 같다. absolute minimum 을 전역 최소로 옮겼다. 예시의 $L = p^2$ 문제는 출처의 Example 2.1 (pp.7–8)과 피적분함수가 같다. 출처는 [0, 1]에서 끝값이 1과 0일 때 선분이 absolute minimum 임을, 피적분함수에 전미분을 더해 보인다."
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§2.2 Local extrema of functionals, Definition 2.5 (p.4)"
    checked: original
    note: "출처는 C¹ 함수의 공간에서 한 함수의 볼록한 근방에 드는 함수들과 견주어 극소를 정의한다. 노름이 함수와 도함수의 크기를 함께 재므로 이 항목의 약한 극소에 해당하고, 출처는 약하다거나 강하다는 말을 쓰지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언 $L$과 그 정의역 $\Omega$, "$\Omega$ 안에 있다", $\mathfrak{J}_L$, 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이고, $\mathsf{PC}^1[a, b]$, $\mathsf{PC}^1_0[a, b]$, 꺾인 점, 한쪽 값 $y'(c\pm)$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. $a < b$이고 $L$은 $\Omega$ 위의 라그랑지언이다.

**최소와 극소.** $\mathscr{Y}$가 $\Omega$ 안에 있는 $\mathsf{PC}^1[a, b]$의 함수들의 집합이고 $y_0 \in \mathscr{Y}$라 하자.

- $y_0$이 $\mathscr{Y}$에서 **전역 최소**(global minimum)라는 것은 모든 $y \in \mathscr{Y}$에서 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$라는 뜻이다.
- $y_0$이 $\mathscr{Y}$에서 **강한 극소**(strong minimum)라는 것은 실수 $\delta > 0$이 있어, $[a, b]$의 모든 $x$에서 $|y(x) - y_0(x)| < \delta$인 모든 $y \in \mathscr{Y}$에서 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$라는 뜻이다.
- $y_0$이 $\mathscr{Y}$에서 **약한 극소**(weak minimum)라는 것은 실수 $\delta > 0$이 있어, $[a, b]$의 모든 $x$에서 $|y(x) - y_0(x)| < \delta$이고 $y$의 꺾인 점도 $y_0$의 꺾인 점도 아닌 모든 $x$에서 $|y'(x) - y_0'(x)| < \delta$인 모든 $y \in \mathscr{Y}$에서 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$라는 뜻이다.

세 정의에서 $y \ne y_0$일 때마다 부등식이 $\mathfrak{J}_L(y_0) < \mathfrak{J}_L(y)$이면 앞에 **엄격한**(strict)을 붙인다. $\mathscr{Y}$가 변분 문제의 허용함수 전체의 집합이면 "$\mathscr{Y}$에서"를 줄이고 그 변분 문제의 전역 최소, 강한 극소, 약한 극소라 한다. 부등식의 방향을 뒤집은 것, 곧 $-L$에 대한 극소를 $L$에 대한 **극대**라 한다.

다음이 성립한다.

1. (세 뜻의 관계) 전역 최소이면 강한 극소이고, 강한 극소이면 약한 극소이다. 엄격한 것끼리도 그렇다.
2. (견주는 집합 줄이기) $y_0 \in \mathscr{Z} \subseteq \mathscr{Y}$이고 $y_0$이 $\mathscr{Y}$에서 전역 최소, 강한 극소, 약한 극소이면 $\mathscr{Z}$에서도 각각 그렇다.
3. (더하는 함수로 쓰기) $y_0$이 변분 문제의 허용함수라 하자.
   - (i) 허용함수 전체는 $\eta \in \mathsf{PC}^1_0[a, b]$이고 $y_0 + \eta$가 $\Omega$ 안에 있는 $y_0 + \eta$ 전체이다.
   - (ii) $y_0$이 약한 극소인 것은 정확히 다음을 만족하는 실수 $\delta > 0$이 있을 때이다: 모든 $x$에서 $|\eta(x)| \le \delta$이고 모든 한쪽 값에서 $|\eta'(c\pm)| \le \delta$인 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에 대하여, $y_0 + \eta$는 $\Omega$ 안에 있고 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y_0 + \eta)$이다.
   - (iii) $y_0$이 약한 극소이고 $\eta \in \mathsf{PC}^1_0[a, b]$이면, 실수 $s_0 > 0$이 있어 $|s| \le s_0$인 모든 실수 $s$에서 $y_0 + s\eta$는 $\Omega$ 안에 있고 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y_0 + s\eta)$이다.
4. (작은 구간에서도 극소) $y_0$이 변분 문제의 허용함수이고 $a \le c < d \le b$라 하자. $y_0$이 전역 최소, 강한 극소, 약한 극소이면, $y_0|_{[c, d]}$는 $L$, $c$, $d$, $y_0(c)$, $y_0(d)$의 변분 문제에서 각각 그렇다.
5. (강한 극소가 아닌 약한 극소) $\Omega = \mathbb{R}^3$, $L(x, y, p) = p^2 + p^3$이고 $a = 0$, $b = 1$, $A = B = 0$인 변분 문제에서 상수함수 $0$은 엄격한 약한 극소이지만 강한 극소가 아니다. 또 이 문제에서 $\mathfrak{J}_L$은 허용함수의 집합에서 아래로 유계가 아니다. 더 자세히, 모든 실수 $M \ge 2$에 대하여 모든 $x$에서 $|y(x)| \le 1/M$이고 $\mathfrak{J}_L(y) \le 3 - M$인 허용함수 $y$가 있다.
:::

:::english
An admissible function $y_0$ is a global minimum if $\mathfrak{J}_L(y_0)\le\mathfrak{J}_L(y)$ for all admissible $y$. It is a strong minimum if this holds for all admissible $y$ with $|y-y_0|<\delta$ on $[a,b]$ for some $\delta>0$. It is a weak minimum if it holds for all admissible $y$ with $|y-y_0|<\delta$ everywhere and $|y'-y_0'|<\delta$ away from the corners of both functions. A global minimum is strong and a strong minimum is weak. For $L=p^2+p^3$ on $[0,1]$ with zero end values, the zero function is a strict weak minimum but not a strong one.
:::

## 직관

함수 하나의 극소는 "가까운 점하고만 견주어 가장 작다"는 뜻입니다. 함수를 견줄 때는 무엇을 가깝다고 할지 먼저 정해야 합니다. 그래프가 좁은 띠 안에 있으면 가깝다고 하는 것이 강한 극소의 가까움입니다. 여기에 기울기까지 비슷하기를 요구하는 것이 약한 극소의 가까움입니다.

곧은 길 옆을 잔물결을 치며 가는 길을 생각해 봅시다. 물결이 아주 작으면 두 길은 거의 겹쳐 보입니다. 그러나 물결이 가파르면 기울기는 전혀 비슷하지 않습니다. 이런 길까지 이겨야 강한 극소이고, 이런 길은 견주지 않는 것이 약한 극소입니다. 견줄 상대가 많을수록 이기기 어려우므로 강한 극소이면 약한 극소입니다. 이름의 "강한"은 상대가 많다는 뜻이지, 부등호가 $<$라는 뜻이 아닙니다. 그 뜻은 "엄격한"이 맡습니다.

(5)의 $p^2 + p^3 = p^2(1 + p)$는 기울기가 $-1$보다 클 때 $0$ 이상이고, $-1$보다 작을 때 음수입니다. 아주 가파르게 조금만 내려갔다가 천천히 올라오면 값은 $0$에서 거의 벗어나지 않으면서 범함수는 얼마든지 작아집니다.

## 성질의 증명

:::proof
조각마다 연속미분가능한 함수의 번호는 "조각 (n)"으로, 변분 문제와 범함수의 번호는 "범함수 (n)"으로 쓴다. 곧 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (n)과 [[variational-functional|변분 문제와 범함수]]의 (n)이다.

**(1).** 약한 극소의 정의에서 $y$에 거는 조건은 같은 $\delta$로 강한 극소의 정의에서 거는 조건을 포함하고, 강한 극소의 정의에서는 전역 최소의 정의에 없는 조건을 더 건다. 엄격한 것도 같다.

**(2).** 부등식이 성립해야 하는 함수가 줄어든다.

**(3).** (i)은 조각 (8)의 (i)에 의해 $y - y_0$과 $y_0 + \eta$가 조각마다 연속미분가능하고, 끝점의 값이 같은 것이 $\eta(a) = \eta(b) = 0$과 같은 말인 데서 나온다.

(ii). $y_0$이 $\delta_1$로 약한 극소라 하고, 범함수 (2)에서 얻은 $y_0$의 여유를 $\rho$라 하자. $0 < \delta < \delta_1$이고 $\delta \le \rho$인 $\delta$를 잡는다. $\eta$가 (ii)의 부등식을 만족하면 범함수 (2)의 (ii)에 의해 $y_0 + \eta$는 $\Omega$ 안에 있으므로 허용함수이다. 두 함수의 꺾인 점이 아닌 $x$에서 두 도함수의 차는 $\eta'(x)$이고, 이것은 $\eta'$의 한쪽 값이므로 절댓값이 $\delta_1$보다 작다. 따라서 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y_0 + \eta)$이다. 거꾸로 (ii)의 $\delta$가 있다고 하자. $y$가 약한 극소의 정의의 부등식을 이 $\delta$로 만족하는 허용함수이면 $\eta = y - y_0$은 $|\eta| \le \delta$이고, 유한 개의 점을 빼고 $|\eta'(x)| < \delta$이므로 [[one-sided-limit|한쪽 극한]]의 (5)에 의해 모든 한쪽 값에서 $|\eta'(c\pm)| \le \delta$이다. 그러므로 $\mathfrak{J}_L(y_0) \le \mathfrak{J}_L(y)$이다.

(iii). 조각 (1)의 (ii)와 (5)에 의해 모든 $x$에서 $|\eta(x)| \le N$이고 모든 한쪽 값에서 $|\eta'(c\pm)| \le N$인 $N > 0$이 있다. (ii)의 $\delta$에 대하여 $s_0 = \delta/N$으로 두면 $s\eta$가 (ii)의 부등식을 만족한다.

**(4).** $u$가 작은 구간의 변분 문제의 허용함수라 하자. $[c, d]$에서 $u$이고 $[a, b]$의 나머지 점에서 $y_0$인 함수를 $y$라 하면, 조각 (9)의 (ii)에 의해 $y \in \mathsf{PC}^1[a, b]$이다. $y$의 한쪽 값은 $u$의 한쪽 값이거나 $y_0$의 한쪽 값이므로 $y$는 $\Omega$ 안에 있고, $y(a) = A$, $y(b) = B$이다. 따라서 $y$는 허용함수이다. 범함수 (3)에 의해
$$
\begin{aligned}
&\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) \\
&\quad = \mathfrak{J}_L(u) - \mathfrak{J}_L(y_0|_{[c, d]})
\end{aligned}
$$
이다. 모든 $x \in [c, d]$에서 $|u(x) - y_0(x)| < \delta$이면 모든 $x \in [a, b]$에서 $|y(x) - y_0(x)| < \delta$이다. 또 $u$와 $y_0|_{[c, d]}$의 꺾인 점이 아닌 모든 점에서 도함수의 차가 $\delta$보다 작으면, $y$와 $y_0$의 꺾인 점이 아닌 $x$에서 $|y'(x) - y_0'(x)| < \delta$이다. $c < x < d$이면 가정이고, $x$가 $c$나 $d$이면 $y'(x)$와 $y_0'(x)$는 $u$와 $y_0|_{[c, d]}$의 그 끝점에서의 미분계수이며, 나머지 점에서는 차가 $0$이다. 그러므로 $y_0$의 $\delta$를 작은 구간에서도 쓸 수 있다.

**(5).** 허용함수는 $\mathsf{PC}^1_0[0, 1]$의 함수이고 $\mathfrak{J}_L(0) = 0$이다. $y$가 허용함수이고 꺾인 점이 아닌 모든 $x$에서 $|y'(x)| < 1$이면 $y'(x)^2(1 + y'(x)) \ge 0$이므로 $\mathfrak{J}_L(y) \ge 0$이다. $\mathfrak{J}_L(y) = 0$이면 조각 (4)에 의해 피적분함수가 연속인 점에서 $y'(x)^2(1 + y'(x)) = 0$이고, $1 + y'(x) > 0$이므로 유한 개의 점을 빼고 $y'(x) = 0$이다. 조각 (6)에 의해 $y$는 상수함수 $0$이다. 따라서 $0$은 $\delta = 1$로 엄격한 약한 극소이다.

$M \ge 2$라 하고 $\alpha = 1/M^2$, $m = M/(M^2 - 1)$로 두자. $[0, \alpha]$에서 $y(x) = -Mx$, $[\alpha, 1]$에서 $y(x) = -m(1 - x)$로 정한다. $-M\alpha = -1/M$이고
$$
\begin{aligned}
m(1 - \alpha) &= \frac{M}{M^2 - 1} \cdot \frac{M^2 - 1}{M^2} \\
&= \frac{1}{M}
\end{aligned}
$$
이므로 $y$는 잘 정해지고 허용함수이며 모든 $x$에서 $|y(x)| \le 1/M$이다. 기울기는 $-M$과 $m$이므로
$$
\begin{aligned}
\mathfrak{J}_L(y) &= \alpha(M^2 - M^3) \\
&\quad + (1 - \alpha)(m^2 + m^3) \\
&\le 1 - M + m^2 + m^3
\end{aligned}
$$
이다. $M^2 \ge 2$이므로 $M^2 \le 2(M^2 - 1)$, 곧 $m \le 2/M \le 1$이다. 따라서 $m^2 + m^3 \le 2m^2 \le 8/M^2 \le 2$이고 $\mathfrak{J}_L(y) \le 3 - M$이다.

$M$은 얼마든지 크게 잡을 수 있으므로 $\mathfrak{J}_L$은 아래로 유계가 아니다. $\delta > 0$이 무엇이든 $M > 3$이고 $1/M < \delta$이게 잡으면 모든 $x$에서 $|y(x)| < \delta$이고 $\mathfrak{J}_L(y) < 0$이므로 $0$은 강한 극소가 아니다.
:::

## 예시와 반례

:::example[$L = p^2$에서 선분은 엄격한 전역 최소]
$\Omega = \mathbb{R}^3$, $L(x, y, p) = p^2$이고 $y_0(x) = A + k(x - a)$, $k = (B - A)/(b - a)$라 합시다. $\eta \in \mathsf{PC}^1_0[a, b]$이면 $\int_a^b \eta' = 0$이므로
$$
\begin{aligned}
&\mathfrak{J}_L(y_0 + \eta) - \mathfrak{J}_L(y_0) \\
&\quad = 2k\int_a^b \eta' + \int_a^b (\eta')^2 \\
&\quad = \int_a^b (\eta')^2 \ge 0
\end{aligned}
$$
입니다. 등호이면 유한 개의 점을 빼고 $\eta' = 0$이므로 $\eta = 0$입니다. (1)에 의해 $y_0$은 엄격한 강한 극소이고 엄격한 약한 극소이기도 합니다.
:::

:::example[엄격하지 않은 전역 최소]
$L(x, y, p) = 2yp$이면 끝점의 값이 같은 모든 허용함수에서 $\mathfrak{J}_L$의 값이 같습니다([[variational-functional|변분 문제와 범함수]]의 (5)). 그래서 모든 허용함수가 전역 최소이고, 어느 것도 엄격한 약한 극소가 아닙니다.
:::

:::counterexample[더하는 함수에 따라 달라지는 $s_0$]
(3)의 (iii)은 $\eta$를 하나 정한 뒤 $s$를 줄이는 말입니다. (5)의 $L = p^2 + p^3$에서 $\eta$가 기울기가 $-M$과 $m$인 위의 함수이면 $\mathfrak{J}_L(s\eta) = s^2\bigl(1 - sM + \tfrac{1}{M^2 - 1} + \tfrac{sm^2}{M}\bigr)$입니다. $M \ge 3$이고 $s = 2/M$이면 이 값은 음수입니다. 그래서 $s_0$은 $2/M$보다 작아야 하고, 모든 $\eta$에 함께 통하는 $s_0$은 없습니다.
:::

## 확인 질문

:::check[$y$가 $y_0$에 가깝다는 조건에 기울기를 더하면 극소가 되기 쉬워지는가, 어려워지는가?]
쉬워집니다. 조건을 더하면 견줄 함수가 줄어들기 때문입니다. 그래서 약한 극소가 강한 극소보다 넓은 개념입니다. 이름만 보고 반대로 외우기 쉽습니다.
:::

:::check[(5)의 함수에서 $M = 4$이면 $\mathfrak{J}_L(y)$는 얼마인가?]
$\alpha = 1/16$, $m = 4/15$입니다. 앞 조각의 값은 $(16 - 64)/16 = -3$이고 뒤 조각의 값은 $\dfrac{15}{16}\Bigl(\dfrac{16}{225} + \dfrac{64}{3375}\Bigr) = \dfrac{19}{225}$입니다. 합은 $-\dfrac{656}{225}$로 음수입니다. 이때 그래프는 $-1/4$과 $0$ 사이에 있습니다.
:::
