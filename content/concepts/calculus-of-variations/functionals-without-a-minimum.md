---
title: 최소가 없는 범함수
title_en: Functionals without a Minimum
aliases: [최소가 없는 변분 문제, 하한에 닿지 않는 범함수, 바이어슈트라스의 예, 톱니 함수의 예, functionals without a minimum, variational problems without a solution, sawtooth functions, infimum not attained]
kind: proposition
field: calculus-of-variations
msc: ["49J05", "49K05"]
level: undergrad
summary: 범함수의 하한이 있어도 그 값을 주는 허용함수가 없을 수 있음을 세 예로 증명한다. 기울기가 한 점에 몰리는 예, 연속미분가능한 함수만 허용하면 최소가 사라지는 예, 잘게 진동하는 톱니만 하한에 다가가는 예이다.
requires: [variational-functional, weak-and-strong-minimum, piecewise-c1-function, rounding-corners, infimum-exists, archimedean-property, rolle-theorem]
proof: full
sources:
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "Example 4 (pp.6–7), Example 6 (p.8)"
    checked: original
    note: "(2)와 (3)의 문제는 출처의 Example 4 와 Example 6 이다. Example 4 에서 출처는 천막 함수를 꼭대기 가까이에서만 고친 C¹ 함수의 열을 말로 적어 하한이 0 임을 보인다. 출처는 그 함수의 도함수가 [0, 1] 전체에서 0 이상 1 이하라고 적는데, 천막 함수와 같은 오른쪽 구간에서 도함수는 −1 이고 절댓값이 1 이하이다. 이 항목은 꺾인 점 다듬기의 정리로 하한을 얻는다. 하한에 닿지 않는 까닭으로 출처는 도함수가 1 뿐이거나 −1 뿐이라는 것을 쓰고, 이 항목은 롤의 정리를 쓴다. Example 6 에서 출처의 허용함수는 절대연속함수이고 이 항목의 허용함수는 조각마다 연속미분가능한 함수이다. 톱니 함수와 어림은 같고, 예시 '(3)의 톱니의 정확한 값'은 그 톱니의 값을 계산한 것이다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "바이어슈트라스와 디리클레 원리에 관한 대목 (pp.19–20)"
    checked: original
    note: "역사와 맥락 절의 근거이다."
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "§5 Discussion and Examples, Example 5.1 (p.14)"
    checked: original
    note: "(1)과 구간, 끝값이 같고 피적분함수가 (1)의 것에 12x² 을 더한 t²ẋ² + 12x² 인 문제이다. 출처는 x = t³ 이 absolute minimum 이라고 적는다. 더한 항이 없는 (1)에는 최소가 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
변분 문제, 허용함수, $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이고, 전역 최소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이며, $\mathsf{PC}^1[a, b]$와 연속미분가능한 함수에 관한 것은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이다. 하한은 [[infimum-exists|하한의 존재]]의 것이다. 세 번호에서 모두 $\Omega = \mathbb{R}^3$이다.

1. (기울기가 한 점에 몰리는 경우) $L(x, y, p) = x^2p^2$, $a = -1$, $b = 1$, $A = -1$, $B = 1$이라 하자. 허용함수 전체에서 $\mathfrak{J}_L$의 하한은 $0$이고, $\mathfrak{J}_L(y) = 0$인 허용함수 $y$는 없다. 연속미분가능한 허용함수 전체에서도 하한은 $0$이고 그 값을 주는 함수는 없다.
2. (꺾인 점을 허용하지 않으면 최소가 없는 경우) $L(x, y, p) = (p^2 - 1)^2$, $a = 0$, $b = 1$, $A = B = 0$이라 하자. $y(x) = \tfrac{1}{2} - \bigl|x - \tfrac{1}{2}\bigr|$은 $\mathfrak{J}_L(y) = 0$인 전역 최소이다. 연속미분가능한 허용함수 전체에서 $\mathfrak{J}_L$의 하한은 $0$이고, 그 값을 주는 연속미분가능한 허용함수는 없다.
3. (꺾인 점을 허용해도 최소가 없는 경우) $L(x, y, p) = (p^2 - 1)^2 + y^2$, $a = 0$, $b = 1$, $A = B = 0$이라 하자. 허용함수 전체에서 $\mathfrak{J}_L$의 하한은 $0$이고, $\mathfrak{J}_L(y) = 0$인 허용함수 $y$는 없다.

그러므로 세 변분 문제에서 $\mathfrak{J}_L$은 아래로 유계이지만, (1)과 (3)의 변분 문제에는 전역 최소가 없다.
:::

:::english
All three functionals are nonnegative and have infimum $0$. For $\int_{-1}^1 x^2(y')^2\,dx$ with $y(-1)=-1$, $y(1)=1$, no $\mathsf{PC}^1$ function attains $0$. For $\int_0^1((y')^2-1)^2\,dx$ with $y(0)=y(1)=0$, the tent function attains $0$, but no continuously differentiable function does, although the infimum over those is also $0$. For $\int_0^1\bigl(((y')^2-1)^2+y^2\bigr)\,dx$ with $y(0)=y(1)=0$, no $\mathsf{PC}^1$ function attains $0$.
:::

## 직관

닫힌구간 위의 연속함수는 언제나 최솟값을 갖습니다. 범함수에서는 그런 보장이 없습니다. 하한에 얼마든지 가까운 값을 주는 함수들은 있는데, 그 함수들이 다가가는 끝에 허용함수가 없을 수 있습니다.

(1)의 비용 $x^2p^2$은 $x = 0$ 가까이에서 가파르게 올라가는 것을 거의 공짜로 해 줍니다. $-1$에서 $1$로 올라가는 일을 $0$ 가까이의 짧은 구간에 몰아넣을수록 비용이 줄어듭니다. 끝까지 몰아넣으면 $0$에서 끊어진 함수가 되어 더는 허용함수가 아닙니다.

(3)은 두 가지를 한꺼번에 요구합니다. 기울기는 늘 $1$이거나 $-1$이어야 하고, 높이는 늘 $0$이어야 합니다. 톱니를 잘게 만들면 둘 다 거의 지킬 수 있습니다. 하지만 톱니가 다가가는 상수함수 $0$은 기울기가 $0$이라 첫째 요구를 전혀 지키지 못합니다.

## 증명

:::idea
하한이 $0$인 것은 값이 작은 허용함수를 식으로 적어 보인다. 닿지 않는 것은 적분이 $0$이면 피적분함수가 유한 개의 점을 빼고 $0$이라는 데서 모순을 얻는다.
:::

:::hint
(1)에서는 $|x| \le \varepsilon$에서만 올라가는 함수를 넣어 보라.
:::

:::hint
(2)에서 연속미분가능한 $y$가 $0$을 준다면 $y'(c) = 0$인 점 $c$를 찾아보라.
:::

:::proof
"조각 (n)"은 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 번호이다. 세 라그랑지언은 모두 값이 $0$ 이상이므로 $0$은 $\mathfrak{J}_L$의 값의 하계이다. 또 $\Omega = \mathbb{R}^3$이므로 [[rounding-corners|꺾인 점 다듬기]]의 (2)를 $G = \mathbb{R}^2$로 쓸 수 있다.

**(1).** $0 < \varepsilon < 1$에 대하여 $|x| \le \varepsilon$이면 $y(x) = x/\varepsilon$, $x < -\varepsilon$이면 $-1$, $x > \varepsilon$이면 $1$로 정한다. 조각 (9)의 (ii)에 의해 $y$는 허용함수이고
$$
\begin{aligned}
\mathfrak{J}_L(y) &= \int_{-\varepsilon}^{\varepsilon} \frac{x^2}{\varepsilon^2}\,dx \\
&= \frac{2\varepsilon}{3}
\end{aligned}
$$
이다. $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 하한은 $0$이다. 꺾인 점 다듬기의 (2)의 (ii)에 의해 연속미분가능한 허용함수 전체에서도 하한은 $0$이다.

$\mathfrak{J}_L(y) = 0$인 허용함수 $y$가 있다고 하자. 조각 (4)에 의해 유한 개의 점을 빼고 $x^2y'(x)^2 = 0$이고, $0$도 빼면 $y'(x) = 0$이다. 조각 (6)에 의해 $y$는 상수함수이다. $y(-1) = -1 \ne 1 = y(1)$이므로 모순이다.

**(2).** $y$는 $[0, \tfrac{1}{2}]$에서 $x$, $[\tfrac{1}{2}, 1]$에서 $1 - x$이므로 허용함수이고, 꺾인 점 $\tfrac{1}{2}$이 아닌 모든 점에서 $y'(x)^2 = 1$이다. 따라서 $\mathfrak{J}_L(y) = 0$이고, $0$이 하계이므로 $y$는 전역 최소이다. 꺾인 점 다듬기의 (2)의 (ii)에 의해 연속미분가능한 허용함수 전체에서도 하한은 $0$이다.

$z$가 $\mathfrak{J}_L(z) = 0$인 연속미분가능한 허용함수라 하자. 피적분함수 $(z'(x)^2 - 1)^2$은 $[0, 1]$에서 연속이므로 조각 (4)에 의해 모든 $x$에서 $z'(x)^2 = 1$이다. 그런데 $z(0) = z(1)$이므로 [[rolle-theorem|롤의 정리]]에 의해 $z'(c) = 0$인 $c$가 있다. 모순이다.

**(3).** 자연수 $n$에 대하여 분할의 점을 $x_i = i/(2n)$($0 \le i \le 2n$)으로 둔다. $i$가 홀수이면 $i$번째 작은 구간에서 $y(x) = x - x_{i-1}$, 짝수이면 $y(x) = x_i - x$로 정한다. $i$가 홀수이면 $y(x_{i-1}) = 0$, $y(x_i) = 1/(2n)$이고 짝수이면 그 반대이므로 $y$는 잘 정해지고, 허용함수이며, 유한 개의 점을 빼고 $y'(x)^2 = 1$이고 $0 \le y(x) \le 1/(2n)$이다. 따라서
$$
0 \le \mathfrak{J}_L(y) = \int_0^1 y^2 \le \frac{1}{4n^2}
$$
이다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 하한은 $0$이다.

$\mathfrak{J}_L(y) = 0$인 허용함수 $y$가 있다고 하자. $0 \le y^2 \le (y'^2 - 1)^2 + y^2$이므로 $\int_0^1 y^2 = 0$이고, $y$는 연속이므로 조각 (4)에 의해 $y$는 상수함수 $0$이다. 그러면 $\mathfrak{J}_L(y) = \int_0^1 1\,dx = 1$이므로 모순이다.

마지막 문장은 전역 최소가 있으면 그 값이 하한과 같다는 데서 나온다.
:::

## 예시와 반례

:::example[(1)에서 직선이 주는 값]
$y(x) = x$이면 $\mathfrak{J}_L(y) = \int_{-1}^1 x^2\,dx = \tfrac{2}{3}$입니다. $\varepsilon = \tfrac{1}{10}$인 가파른 함수는 $\tfrac{1}{15}$을 줍니다. 두 점을 잇는 가장 곧은 함수가 이 범함수에서는 좋은 답이 아닙니다.
:::

:::example[(3)의 톱니의 정확한 값]
톱니의 작은 구간 하나에서 $y^2$의 적분은 $\int_0^{1/(2n)} t^2\,dt = \dfrac{1}{24n^3}$이고 작은 구간이 $2n$개이므로 $\mathfrak{J}_L(y) = \dfrac{1}{12n^2}$입니다. $n = 1$이면 (2)의 천막 함수이고 값은 $\tfrac{1}{12}$입니다. (2)의 답이던 함수가 (3)에서는 더 잘게 접은 톱니에 집니다.
:::

:::counterexample[하한이 $0$이어도 최소가 있는 경우]
$L(x, y, p) = p^2$이고 끝점의 값이 모두 $0$이면 상수함수 $0$이 하한 $0$을 줍니다. 피적분함수가 $0$ 이상이고 하한이 $0$이라는 것만으로는 최소가 있는지 없는지 정해지지 않습니다.
:::

## 역사와 맥락

변분법의 역사를 다룬 한 글은, 범함수의 값이 하한에 얼마든지 가까워지면서도 닿지 않는 경우가 있음을 처음 지적한 사람이 바이어슈트라스라고 적습니다. 같은 글에 따르면 그 전에 리만은 디리클레 문제를 다루면서 하한과 최솟값을 구별하지 않았습니다. 이 글은 또 바이어슈트라스가 범함수를 어떤 함수들의 집합에서 가장 작게 하려는지를 처음으로 강조했다고 적습니다. 위의 (2)는 허용하는 함수의 집합을 바꾸면 최소가 생기거나 사라진다는 예입니다.

## 확인 질문

:::check[(1)의 가파른 함수들은 $\varepsilon$이 $0$으로 갈 때 점마다 어떤 함수로 가는가?]
$x < 0$이면 $-1$, $x = 0$이면 $0$, $x > 0$이면 $1$인 함수로 갑니다. 이 함수는 $0$에서 연속이 아니므로 허용함수가 아닙니다.
:::

:::check[(3)에서 톱니들은 상수함수 $0$에 얼마든지 가까워지는데, $\mathfrak{J}_L$의 값도 $\mathfrak{J}_L(0)$에 가까워지는가?]
그렇지 않습니다. 톱니의 값은 $0$으로 가지만 $\mathfrak{J}_L(0) = 1$입니다. 함수의 값이 가까워도 기울기가 가깝지 않으면 범함수의 값은 멀 수 있습니다.
:::
