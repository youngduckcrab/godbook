---
title: 르장드르 조건
title_en: The Legendre Condition
aliases: [르장드르의 필요조건, 강한 르장드르 조건, Legendre condition, Legendre necessary condition, strengthened Legendre condition]
kind: theorem
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 약한 극소에서는 라그랑지언을 기울기로 두 번 미분한 값이 음수가 될 수 없음을 증명한다. 높이는 낮고 기울기는 일정한 아주 좁은 삿갓 모양을 더해 보는 것이 증명의 핵심이다. 이 값이 늘 양수라는 강한 르장드르 조건도 정의한다.
requires: [piecewise-c1-function, variational-functional, weak-and-strong-minimum, second-partial-derivatives, second-variation, one-sided-limit, extreme-value-theorem, regularity-of-extremals, euler-lagrange-equation, k-times-continuously-differentiable, rules-for-higher-derivatives-of-real-functions]
proof: full
sources:
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§1 Introduction and problem statement, 식 (1.10) (p.4)"
    checked: original
    note: "출처는 여러 미지함수의 약한 극소에 대해 꺾인 점의 한쪽 값까지 넣어 진술하고 두 문헌을 인용할 뿐 증명은 쓰지 않는다. 약한 극소에서 초과함수가 0 이상이라는 (1.6)의 결과로 나온다고 적는다. (2)는 미지함수가 하나인 경우이고, 이 항목은 둘째 변분에 삿갓 모양 함수를 넣어 증명한다."
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§3 Conjugate points, 식 (10)과 그 아래 문장 (p.9)"
    checked: original
    note: "출처는 L 을 기울기로 두 번 미분한 값이 양수라는 부등식 자체를 르장드르 조건이라 부른다. 이 항목은 필요조건인 0 이상을 르장드르 조건이라 하고, 양수인 것을 강한 르장드르 조건이라 한다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Legendre 절 (p.16)"
    checked: original
    note: "역사와 맥락의 근거이다."
  - ref: chua-variational-principles
    loc: "The second variation 절의 르장드르 조건 (원고 1491–1512행)"
    checked: original
    note: "출처는 L 을 기울기로 두 번 미분한 값이 0 이상이라는 것을 극소의 필요조건인 르장드르 조건이라 하고, 그 값이 음수인 구간에서 작고 빠르게 진동하는 방향을 넣는다는 생각을 적는다. 형식적인 증명은 생략한다. 양수여도 충분조건이 아니라는 것도 적는다. 이 항목의 증명은 삿갓 모양 함수 하나를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$, $\mathsf{PC}^1_0[a, b]$, 꺾인 점과 한쪽 값은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언 $L$과 그 정의역 $\Omega$, $L_{pp}$, "$\Omega$ 안에 있다"는 [[variational-functional|변분 문제와 범함수]]의 것이며, 약한 극소와 극대는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $\delta^2\mathfrak{J}_L(y; \eta)$와 그 계수 $P$, $R$, $T$는 [[second-variation|둘째 변분]]의 것이다. $a < b$이고 $L : \Omega \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하며, $y \in \mathsf{PC}^1[a, b]$는 $\Omega$ 안에 있다.

**르장드르 조건.** 정해지는 모든 한쪽 값에서
$$
L_{pp}(c, y(c), y'(c\pm)) \ge 0
$$
일 때 $y$가 $L$의 **르장드르 조건**(Legendre condition)을 만족한다고 한다. 부등식이 모두 $>$이면 **강한 르장드르 조건**(strengthened Legendre condition)을 만족한다고 한다.

다음이 성립한다.

1. (둘째 변분에서) 모든 $\eta \in \mathsf{PC}^1_0[a, b]$에서 $\delta^2\mathfrak{J}_L(y; \eta) \ge 0$이면 $y$는 르장드르 조건을 만족한다.
2. (필요조건) $y$가 변분 문제의 약한 극소이면 $y$는 르장드르 조건을 만족한다. $y$가 약한 극대이면 정해지는 모든 한쪽 값에서 $L_{pp}(c, y(c), y'(c\pm)) \le 0$이다.
3. (강한 조건의 여유) $y$가 강한 르장드르 조건을 만족하면 실수 $m > 0$이 있어 정해지는 모든 한쪽 값에서 $P(c\pm) \ge m$이다.
4. (강한 조건과 정칙성) $y$가 [[euler-lagrange-equation|극값곡선]]이고 강한 르장드르 조건을 만족하면, $y$는 두 번 미분가능하고 $y''$은 연속이다. $k \ge 2$이고 $L$이 [[k-times-continuously-differentiable|k번 연속미분가능]]하면 $y$는 $[a, b]$에서 [[rules-for-higher-derivatives-of-real-functions|k번 연속미분가능]]하다.
:::

:::english
Let $L$ be twice continuously differentiable on $\Omega$ and let $y\in\mathsf{PC}^1[a,b]$ lie in $\Omega$. We say $y$ satisfies the **Legendre condition** if $L_{pp}(c,y(c),y'(c\pm))\ge0$ for every one-sided value that is defined, and the **strengthened Legendre condition** if all these inequalities are strict. (1) If $\delta^2\mathfrak{J}_L(y;\eta)\ge0$ for all $\eta\in\mathsf{PC}^1_0[a,b]$, then $y$ satisfies the Legendre condition. (2) Every weak minimum of the variational problem satisfies the Legendre condition; for a weak maximum, $L_{pp}(c,y(c),y'(c\pm))\le0$ for every one-sided value. (3) If $y$ satisfies the strengthened Legendre condition, there is $m>0$ with $P(c\pm)\ge m$ for every one-sided value. (4) If $y$ is an extremal satisfying the strengthened Legendre condition, then $y$ is twice differentiable with $y''$ continuous; if $k\ge2$ and $L$ is $k$ times continuously differentiable, so is $y$ on $[a,b]$.
:::

## 직관

둘째 변분 $\int(T\eta^2 + 2R\eta\eta' + P(\eta')^2)$에서 어느 항이 가장 셀까요? 아주 좁은 구간에서 기울기 $\pm 1$로 올라갔다 내려오는 삿갓을 생각해 봅시다. 폭이 $2h$이면 높이는 $h$입니다. $(\eta')^2$은 늘 $1$인데 $\eta$는 $h$ 이하입니다. $h$를 줄이면 $\eta^2$과 $\eta\eta'$의 항은 $P(\eta')^2$의 항에 견주어 얼마든지 작아집니다. 그래서 $P$가 음수인 곳이 있으면 거기에 작은 삿갓을 얹어 둘째 변분을 음수로 만들 수 있습니다.

거꾸로 높이에 견주어 기울기를 작게 할 수는 있을까요? 끝점에서 $0$이어야 하므로 짧은 구간에서는 그럴 수 없지만 긴 구간에서는 됩니다. 그래서 $P > 0$만으로는 둘째 변분이 양수라고 할 수 없습니다. 르장드르 조건은 점 하나하나의 조건이고, 구간의 길이를 보지 않습니다.

## 증명

:::idea
$P(c+) < 0$이면 $c$의 오른쪽 짧은 구간에서 $P$는 음수인 상수보다 작다. 거기에 기울기가 $\pm 1$인 삿갓 모양을 놓고 둘째 변분을 어림한다.
:::

:::hint
밑변이 $[c, c + 2h]$이고 높이가 $h$인 삿갓에서 $\int (\eta')^2$, $\int |\eta\eta'|$, $\int \eta^2$은 각각 $h$의 몇 제곱의 크기인가?
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다.

**(1).** 결론을 부정해, 정해지는 어떤 한쪽 값에서 $P$가 음수라 하자. 먼저 $a \le c < b$이고 $P(c+) < 0$인 경우이다. $\kappa = -P(c+)/2 > 0$으로 둔다. [[one-sided-limit|한쪽 극한]]의 정의에 의해 $c + h_0 \le b$이고, $c < x < c + h_0$이며 $y$의 꺾인 점이 아닌 모든 $x$에서 $P(x) \le -\kappa$인 $h_0 > 0$이 있다. 조각 (1)의 (ii)에 의해 $R$과 $T$의 정의역의 모든 점에서 $|R| \le M$, $|T| \le M$인 실수 $M$이 있다.

$0 < 2h < h_0$인 $h$에 대하여 $[c, c + h]$에서 $\eta(x) = x - c$, $[c + h, c + 2h]$에서 $\eta(x) = c + 2h - x$로 정한다. 조각 (9)의 (ii)에 의해 $\eta \in \mathsf{PC}^1_0[c, c + 2h]$이다. $[a, b]$의 나머지 점에서 $0$으로 넓힌 함수를 $\hat{\eta}$라 하면 [[second-variation|둘째 변분]]의 (6)에 의해 $\hat{\eta} \in \mathsf{PC}^1_0[a, b]$이고, 둘째 변분은 $[c, c + 2h]$에서의 적분이다. 거기서 $0 \le \eta \le h$이고 꺾인 점이 아닌 점에서 $|\eta'| = 1$이므로
$$
\begin{aligned}
\delta^2\mathfrak{J}_L(y; \hat{\eta}) &\le 2h\bigl(Mh^2 + 2Mh - \kappa\bigr)
\end{aligned}
$$
이다. $h$가 작으면 괄호 안은 음수이므로 $\delta^2\mathfrak{J}_L(y; \hat{\eta}) < 0$이고 가정에 모순이다.

$a < c \le b$이고 $P(c-) < 0$인 경우에는 $\kappa = -P(c-)/2$로 두고, $c - h_0 < x < c$에서 $P(x) \le -\kappa$인 $h_0$을 잡은 뒤 밑변이 $[c - 2h, c]$이고 높이가 $h$인 삿갓을 쓴다. 어림은 글자까지 같다.

**(2).** 둘째 변분의 (4)에 의해 약한 극소에서 (1)의 가정이 성립한다. 약한 극대이면 $-L$에 대한 약한 극소이다.

**(3).** $P$가 점이 $x_0, \dots, x_n$인 분할에 대해 조각마다 연속이고 그 $i$번째 연속함수가 $P_i : [x_{i-1}, x_i] \to \mathbb{R}$라 하자. 조각 (1)의 (i)에 의해 $P$의 한쪽 값은 모두 어떤 $P_i$의 값이고 $P_i$의 값은 모두 한쪽 값이다. 따라서 $P_i > 0$이다. [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $P_i$는 양수인 최솟값을 갖고, 유한 개의 최솟값 가운데 가장 작은 것이 $m$이다.

**(4).** 극값곡선은 꺾인 점이 없으므로 강한 르장드르 조건은 모든 $x$에서 $L_{pp}(x, y(x), y'(x)) > 0$이라는 뜻이다. [[regularity-of-extremals|극값곡선의 정칙성]]의 (2)를 $k = 2$와 주어진 $k$에 쓴다.
:::

## 예시와 반례

:::example[비탈의 기울기에 따라 갈리는 $L = (p^2 - 1)^2$]
$L_{pp} = 12p^2 - 4$입니다. 선분 $y(x) = mx$에서 르장드르 조건은 $3m^2 \ge 1$입니다. $m = 0$이면 $L_{pp} = -4 < 0$이므로 상수함수 $0$은 약한 극소가 아닙니다. 기울기가 $1$과 $-1$인 톱니 모양 함수에서는 꺾인 점의 양쪽에서 모두 $L_{pp} = 8$이므로 강한 르장드르 조건이 성립합니다.
:::

:::counterexample[강한 르장드르 조건을 만족하지만 약한 극소가 아닌 극값곡선]
$[0, 2\pi]$, $A = B = 0$, $L = p^2 - y^2$이고 $y = 0$이라 합시다. $L_{pp} = 2 > 0$입니다. $\eta(x) = \sin(x/2)$는 끝점에서 $0$이고
$$
\begin{aligned}
\mathfrak{J}_L(s\eta) &= s^2\int_0^{2\pi} \Bigl(\tfrac{1}{4}\bigl(\cos\tfrac{x}{2}\bigr)^2 \\
&\qquad\qquad - \bigl(\sin\tfrac{x}{2}\bigr)^2\Bigr)\,dx \\
&= s^2\Bigl(\frac{\pi}{4} - \pi\Bigr)
\end{aligned}
$$
이므로 $s \ne 0$이면 음수입니다. $\eta$는 넓은 구간에 걸쳐 완만하게 오르내리므로 $\eta^2$의 항이 이깁니다. (2)의 역은 강한 조건으로 바꾸어도 성립하지 않습니다.
:::

:::counterexample[강한 조건을 만족하지 않는 엄격한 최소]
$L = p^4$, $A = B = 0$이면 상수함수 $0$은 엄격한 전역 최소입니다. $\int (y')^4 = 0$이면 $y' = 0$이기 때문입니다. 그런데 $L_{pp} = 12p^2$은 $p = 0$에서 $0$입니다. 강한 르장드르 조건은 극소의 필요조건이 아닙니다.
:::

## 역사와 맥락

르장드르는 최소를 주는 곡선을 따라 $L_{pp} \ge 0$이고 최대를 주는 곡선을 따라 $L_{pp} \le 0$임을 보였습니다. 이 조건이 필요조건이면서 충분조건이기도 하다는 것을 보이려 했지만 그 시도는 옳지 않았습니다.

## 확인 질문

:::check[$L$이 $p$에 대해 일차식이면 르장드르 조건은 무엇을 말하는가?]
아무것도 말하지 않습니다. $L_{pp} = 0$이므로 모든 함수가 르장드르 조건을 만족하고, 강한 르장드르 조건은 어느 함수도 만족하지 않습니다.
:::

:::check[증명에서 삿갓의 기울기를 $\pm 1$ 대신 $\pm h$로 잡으면 어떻게 되는가?]
높이는 $h^2$이고 $\int P(\eta')^2 \le -2\kappa h^3$, 나머지 두 항은 각각 $2h \cdot 2M h^2 \cdot h$와 $2h \cdot M h^4$ 이하입니다. $h$가 작으면 역시 첫 항이 이깁니다. 중요한 것은 기울기의 크기가 아니라 높이와 기울기의 비입니다. 그 비는 폭으로 정해집니다.
:::
