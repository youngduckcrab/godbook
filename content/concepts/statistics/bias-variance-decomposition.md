---
title: 편향–분산 분해
title_en: Bias–Variance Decomposition
aliases: [편향과 분산의 분해, 제곱 손실의 분해, bias-variance tradeoff, bias-variance decomposition]
kind: theorem
field: statistics
msc: ["62J02", "68Q32", "62C05"]
level: undergrad
summary: 제곱 손실에서 학습한 함수의 위험의 기댓값은 세 항의 합이다. 라벨 자체의 흩어짐, 표본에 걸쳐 평균한 함수가 회귀함수에서 벗어난 정도, 학습한 함수가 표본에 따라 흔들리는 정도이다.
requires: [supervised-learning-problem, expectation, linearity-of-expectation, expectation-from-distribution, variance, sum-of-nonnegative-terms-over-a-set, finite-sum-of-reals]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "2.9절 Regularized fixed design linear regression, 식 (112), (113) (p.41), 식 (121)–(129) (pp.42–43)"
    checked: original
    note: "출처는 입력을 정해 둔 선형회귀의 리지 추정량에서만 분해한다. 교차항이 없어지는 까닭은 같다. 여기서는 제곱 손실의 아무 학습 방법으로 넓히고, 라벨의 흩어짐을 따로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$Z = X \times Y$, 자료분포 $\mu$와 그 표본공간 $T$, 표본, $\mathbb{E}_\mu$, $\mathbb{E}_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, [[variance|분산]]은 그 항목의 것이다. $n$은 자연수이다. $Y$는 $\mathbb{R}$의 유계인 부분집합이라 하자.

**회귀함수.** $x \in X$에 대하여 $m(x) = P_\mu(\{x\} \times Y)$라 하고 $S = \{x \in X : m(x) > 0\}$이라 하자. $x \in S$이면
$$
\eta(x) = \frac{1}{m(x)} \sum_{y} y\, \mu(x, y)
$$
로, $x \notin S$이면 $\eta(x) = 0$으로 정한 함수 $\eta : X \to \mathbb{R}$를 $\mu$의 **회귀함수**(regression function)라 한다. 합은 $(x, y) \in T$인 $y$ 전체에 걸친 것이고 절대수렴한다.

**학습 방법.** $C$가 양수이고, 표본 $s \in Z^n$마다 함수 $\mathcal{A}_s : X \to [-C, C]$가 정해져 있다고 하자. $x \in X$에 대하여
$$
\begin{aligned}
&a(x) = \mathbb{E}_{\mu^n}(\mathcal{A}_s(x)), \\
&V(x) = \mathbb{E}_{\mu^n}\bigl((\mathcal{A}_s(x) - a(x))^2\bigr)
\end{aligned}
$$
으로 둔다. 기댓값은 $s$에 걸친 것이다.

다음이 성립한다.

1. (회귀함수가 가장 좋다) $g : X \to \mathbb{R}$가 유계인 함수이면
   $$
   \begin{aligned}
   &\mathbb{E}_\mu\bigl((g(x) - y)^2\bigr) \\
   &\quad = \mathbb{E}_\mu\bigl((\eta(x) - y)^2\bigr) \\
   &\qquad + \mathbb{E}_\mu\bigl((g(x) - \eta(x))^2\bigr)
   \end{aligned}
   $$
   이다.
2. (편향–분산 분해)
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\Bigl(\mathbb{E}_\mu\bigl((\mathcal{A}_s(x) - y)^2\bigr)\Bigr) \\
   &\quad = \mathbb{E}_\mu\bigl((\eta(x) - y)^2\bigr) \\
   &\qquad + \mathbb{E}_\mu\bigl((a(x) - \eta(x))^2\bigr) \\
   &\qquad + \mathbb{E}_\mu(V(x))
   \end{aligned}
   $$
   이다.

$\mathbb{E}_\mu$ 안의 식은 $(x, y)$에서의 값이다. (2)의 오른쪽의 세 항을 차례로 **줄일 수 없는 오차**, **편향의 제곱**, **분산**이라 한다.
:::

:::english
$Z = X \times Y$, data distributions $\mu$ with sample space $T$, samples, $\mathbb{E}_\mu$ and $\mathbb{E}_{\mu^n}$ are as in the entry on the supervised learning problem, and variance is as in the entry on it. $n$ is a natural number. Let $Y$ be a bounded subset of $\mathbb{R}$.

**Regression function.** For $x \in X$ let $m(x) = P_\mu(\{x\} \times Y)$ and let $S = \{x \in X : m(x) > 0\}$. The function $\eta : X \to \mathbb{R}$ defined by
$$
\eta(x) = \frac{1}{m(x)} \sum_{y} y\, \mu(x, y)
$$
for $x \in S$ and by $\eta(x) = 0$ for $x \notin S$ is called the **regression function** of $\mu$. The sum is over all $y$ with $(x, y) \in T$ and converges absolutely.

**Learning method.** Let $C$ be positive and let a function $\mathcal{A}_s : X \to [-C, C]$ be given for each sample $s \in Z^n$. For $x \in X$ put
$$
\begin{aligned}
&a(x) = \mathbb{E}_{\mu^n}(\mathcal{A}_s(x)), \\
&V(x) = \mathbb{E}_{\mu^n}\bigl((\mathcal{A}_s(x) - a(x))^2\bigr).
\end{aligned}
$$
The expectations are over $s$.

The following hold.

1. (The regression function is best) If $g : X \to \mathbb{R}$ is a bounded function, then
   $$
   \begin{aligned}
   &\mathbb{E}_\mu\bigl((g(x) - y)^2\bigr) \\
   &\quad = \mathbb{E}_\mu\bigl((\eta(x) - y)^2\bigr) \\
   &\qquad + \mathbb{E}_\mu\bigl((g(x) - \eta(x))^2\bigr).
   \end{aligned}
   $$
2. (Bias–variance decomposition)
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\Bigl(\mathbb{E}_\mu\bigl((\mathcal{A}_s(x) - y)^2\bigr)\Bigr) \\
   &\quad = \mathbb{E}_\mu\bigl((\eta(x) - y)^2\bigr) \\
   &\qquad + \mathbb{E}_\mu\bigl((a(x) - \eta(x))^2\bigr) \\
   &\qquad + \mathbb{E}_\mu(V(x)).
   \end{aligned}
   $$

The expressions inside $\mathbb{E}_\mu$ are values at $(x, y)$. The three terms on the right of (2) are called, in order, the **irreducible error**, the **squared bias** and the **variance**.
:::

## 직관

같은 분포에서 표본을 여러 번 뽑아 그때마다 학습한다고 상상합시다. 한 입력 $x$에서 얻는 예측값들은 과녁에 꽂힌 화살처럼 흩어집니다. 화살들의 한가운데가 과녁의 중심 $\eta(x)$에서 벗어난 것이 편향이고, 한가운데 둘레로 흩어진 정도가 분산입니다. 과녁의 중심을 정확히 맞혀도 라벨 $y$가 그 둘레에서 흔들리는 만큼의 오차는 남습니다.

이 분해가 쓸모 있는 까닭은 두 항을 줄이는 방법이 서로 부딪치는 일이 많기 때문입니다. 함수를 마음껏 구부리면 중심은 맞지만 표본마다 결과가 달라지고, 뻣뻣한 함수만 쓰면 덜 흩어지지만 중심이 어긋나기 쉽습니다.

등식이 정확히 성립하는 것은 제곱이기 때문입니다. 평균을 중심으로 펼치면 일차항의 기댓값이 $0$이 됩니다.

## 증명

:::idea
평균을 중심으로 제곱을 펼치는 일을 두 번 한다. 한 번은 $x$를 정해 두고 $y$에 걸쳐, 한 번은 $x$를 정해 두고 표본에 걸쳐 평균한다.
:::

:::hint
$(g(x) - y)^2$을 $g(x) - \eta(x)$와 $\eta(x) - y$의 합의 제곱으로 쓰면 교차항의 기댓값은 얼마인가?
:::

:::hint
(2)에서는 새 자료점과 표본을 길이 $n + 1$인 표본으로 묶어 평균하는 차례를 바꾸라.
:::

:::proof
나오는 함수는 모두 유계이므로 기댓값이 모두 있다.

**(1).** $(x, y)$에서의 값으로
$$
\begin{aligned}
&(g(x) - y)^2 \\
&\quad = (g(x) - \eta(x))^2 + (\eta(x) - y)^2 \\
&\qquad + 2(g(x) - \eta(x))(\eta(x) - y)
\end{aligned}
$$
이다. 마지막 항의 기댓값이 $0$임을 보이면 된다. $(T, \mu)$ 위의 두 함수, 곧 자료점에서 입력을 읽는 것과 라벨을 읽는 것에 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (6)의 (ii)를 쓰면, 이 기댓값은 $x \in S$에 걸친
$$
2(g(x) - \eta(x)) \sum_{y} (\eta(x) - y)\, \mu(x, y)
$$
의 합이다. $m(x) = 0$인 $x$의 항은 $0$이다. $\eta$의 정의에 의해 안쪽의 합은 $\eta(x) m(x) - \eta(x) m(x) = 0$이다.

**(2).** $s$를 정하고 (1)을 $g = \mathcal{A}_s$에 쓴 뒤 $s$에 걸쳐 기댓값을 취하면, 왼쪽은
$$
\begin{aligned}
&\mathbb{E}_\mu\bigl((\eta(x) - y)^2\bigr) \\
&\quad + \mathbb{E}_{\mu^n}\Bigl(\mathbb{E}_\mu\bigl((\mathcal{A}_s(x) - \eta(x))^2\bigr)\Bigr)
\end{aligned}
$$
과 같다. $(s, (x, y))$에서의 값이 $(\mathcal{A}_s(x) - \eta(x))^2$인 $Z^{n+1}$ 위의 함수는 유계이므로, 학습 문제와 위험의 (5)의 (iii)에 의해 둘째 항은 $(x, y)$에서의 값이
$$
\mathbb{E}_{\mu^n}\bigl((\mathcal{A}_s(x) - \eta(x))^2\bigr)
$$
인 함수의 $\mathbb{E}_\mu$와 같다. $x$를 정하면 $a(x)$는 $\mathcal{A}_s(x)$의 기댓값이므로
$$
\begin{aligned}
&\mathbb{E}_{\mu^n}\bigl((\mathcal{A}_s(x) - \eta(x))^2\bigr) \\
&\quad = V(x) + (a(x) - \eta(x))^2 \\
&\qquad + 2(a(x) - \eta(x)) \\
&\qquad\quad \cdot \mathbb{E}_{\mu^n}(\mathcal{A}_s(x) - a(x))
\end{aligned}
$$
이고 마지막 항은 $0$이다. $\mathbb{E}_\mu$를 취하면 주장이 나온다.
:::

## 예시와 반례

:::example[평균을 줄여 쓰기]
$X$가 점 하나이고, 라벨의 기댓값이 $\theta$, 분산이 $v$라 합시다. $c$가 실수이고 $\mathcal{A}_s$를 라벨의 평균의 $c$배로 둡니다. $a = c\theta$, $V = c^2 v/n$이므로 위험의 기댓값은
$$
v + (c - 1)^2 \theta^2 + \frac{c^2 v}{n}
$$
입니다. $c = 1$이면 편향이 없고 값은 $v + \frac{v}{n}$입니다. 라벨이 확률 $\frac{1}{2}$씩 $0$과 $1$이고 $n = 1$이면 $\theta = \frac{1}{2}$, $v = \frac{1}{4}$이고, $c = 1$의 값은 $\frac{1}{2}$, $c = \frac{1}{2}$의 값은 $\frac{1}{4} + \frac{1}{16} + \frac{1}{16} = \frac{3}{8}$입니다. 편향을 조금 받아들여 분산을 더 많이 줄인 것입니다.
:::

:::example[흩어짐을 없애는 두 방법]
$X$가 점 하나이고 라벨이 확률 $\frac{3}{5}$으로 $1$, $\frac{2}{5}$로 $0$이며 $n = 1$이라 합시다. 본 라벨과 반대로 답하는 방법 $\mathcal{A}_s = 1 - y_1$을 생각합니다. $a = \frac{2}{5}$, $\eta = \frac{3}{5}$이므로 세 항은 $0.24$, $0.04$, $0.24$이고 합은 $0.52$입니다. 늘 평균 $a = 0.4$라고 답하면 분산만 없어져 $0.28$이 됩니다. 그러나 가장 자주 나오는 답인 $0$으로 늘 답하면 $0.6$으로 커집니다. 흔들리지 않는다고 해서 언제나 나아지는 것은 아니고, 평균으로 바꿀 때에는 나빠지지 않습니다.
:::

:::counterexample[절댓값 손실]
$(g - y)^2$을 $|g - y|$로 바꾸면 (1)과 같은 등식은 성립하지 않습니다. $X$가 점 하나이고 라벨이 확률 $\frac{3}{4}$으로 $0$, $\frac{1}{4}$로 $1$이라 합시다. $\eta = \frac{1}{4}$이고 $|\eta - y|$의 기댓값은 $\frac{3}{4} \cdot \frac{1}{4} + \frac{1}{4} \cdot \frac{3}{4} = \frac{3}{8}$입니다. 그런데 $g = 0$이면 $|g - y|$의 기댓값은 $\frac{1}{4}$로 더 작습니다. 이 손실에서는 회귀함수가 가장 좋은 함수도 아닙니다.
:::

## 확인 질문

:::check[$\mathcal{A}_s$가 표본과 관계없이 늘 같은 함수 $g$이면 (2)는 무엇이 되는가?]
$a = g$이고 $V = 0$이므로 (1)이 됩니다. 분산이 $0$인 방법은 모두 좋은 방법이 아니라, 편향이 얼마든지 클 수 있습니다.
:::

:::check[위험의 기댓값이 줄일 수 없는 오차와 같아지는 것은 언제인가?]
$m(x) > 0$인 모든 $x$에서 $a(x) = \eta(x)$이고 $V(x) = 0$일 때입니다. 둘 다 $0$ 이상인 함수의 기댓값이기 때문입니다. 곧 $\mu^n(s) > 0$인 모든 표본 $s$와 그런 모든 $x$에서 $\mathcal{A}_s(x) = \eta(x)$일 때입니다.
:::
