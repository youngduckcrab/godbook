---
title: 두 기울기의 등식
title_en: An Identity for Slopes on an Elliptic Curve
aliases: [기울기의 등식, 타원곡선의 기울기 등식, slope identity on an elliptic curve]
kind: lemma
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선의 세 점 P₁, P₂, P₃ 에서 P₁ 과 P₃ 의 x좌표가 다르고 합을 구하는 과정에 무한원점이 나오지 않을 때, P₁ 과 P₂ 의 기울기와 P₁ + P₂ 와 P₃ 의 기울기의 합이 세 점의 기울기의 차로 만든 수의 역수라는 등식을 증명한다. 세 점의 합의 공식과 결합법칙에 쓰인다.
requires: [field, polynomial-ring, evaluation-homomorphism, formal-derivative, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, cancellation-for-elliptic-curve-addition, rational-numbers-field]
sources:
  - ref: zwegers-group-law
    loc: "2절 Proof of Lemma 1.1 and Theorem 1.5, Lemma 2.2 와 그 증명 (p.3)"
    checked: original
    note: "진술과 네 경우로 나누는 증명은 출처의 것이다. 출처의 α, α̃ 가 이 항목의 λ, λ̃ 이고, 출처가 α(P₂, P₃) 로 쓰는 것을 μ 로 쓴다. 출처가 점마다 적는 가정을 이 항목은 조건 (G) 라는 이름으로 묶는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(F)$와 좌표를 갖는 점, $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 것이다.

**조건 (G).** $E_{a,b}(F)$의 좌표를 갖는 세 점 $P_1$, $P_2$, $P_3$이 이 순서로 조건 (G)를 만족한다는 것은 정확히 다음이 모두 성립할 때이다.
$$
\begin{gathered}
P_3 \ne P_1, \quad P_3 \ne -P_1, \\
P_2 \ne -P_1, \quad P_2 \ne -P_3, \\
P_1 + P_2 \ne -P_3
\end{gathered}
$$

$P_k = (x_k, y_k)$라 하고 세 점이 (G)를 만족한다고 하자. 그러면 $x_1 \ne x_3$이고, $P_1 + P_2$는 좌표를 갖는 점이며, [[slope-of-chord-or-tangent|기울기]]
$$
\begin{aligned}
\lambda &= \lambda(P_1, P_2), \\
\mu &= \lambda(P_2, P_3), \\
\tilde{\lambda} &= \lambda(P_1 + P_2,\ P_3)
\end{aligned}
$$
가 모두 정해진다. $c_2 = \dfrac{\lambda - \mu}{x_1 - x_3}$라 하면
$$
c_2(\lambda + \tilde{\lambda}) = 1
$$
이다. 따라서 $c_2 \ne 0$이고 $\tilde{\lambda} = c_2^{-1} - \lambda$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, let $(a, b)$ be an elliptic curve over $F$, and use the addition of that curve.

**Condition (G).** Three points $P_1$, $P_2$, $P_3$ of $E_{a,b}(F)$ with coordinates satisfy condition (G) in this order if and only if all of the following hold.
$$
\begin{gathered}
P_3 \ne P_1, \quad P_3 \ne -P_1, \\
P_2 \ne -P_1, \quad P_2 \ne -P_3, \\
P_1 + P_2 \ne -P_3
\end{gathered}
$$

Write $P_k = (x_k, y_k)$ and suppose that the three points satisfy (G). Then $x_1 \ne x_3$, the point $P_1 + P_2$ has coordinates, and the slopes
$$
\begin{aligned}
\lambda &= \lambda(P_1, P_2), \\
\mu &= \lambda(P_2, P_3), \\
\tilde{\lambda} &= \lambda(P_1 + P_2,\ P_3)
\end{aligned}
$$
are all defined. Putting $c_2 = \dfrac{\lambda - \mu}{x_1 - x_3}$, we have
$$
c_2(\lambda + \tilde{\lambda}) = 1.
$$
Hence $c_2 \ne 0$ and $\tilde{\lambda} = c_2^{-1} - \lambda$.
:::

## 직관

$(P_1 + P_2) + P_3$을 구하려면 기울기를 두 번 계산합니다. 둘째 기울기 $\tilde{\lambda}$는 $P_1 + P_2$의 좌표를 거쳐야 나오므로 $P_1$과 $P_3$이 하는 노릇이 달라 보입니다. 이 등식은 $\tilde{\lambda}$를 처음 세 점의 기울기만으로 바꿔 적게 해 줍니다. $c_2$의 식에서 $P_1$과 $P_3$을 바꾸면 $\lambda$와 $\mu$가 바뀌고 분모의 부호도 바뀌어 $c_2$는 그대로입니다. 결합법칙이 바로 이 대칭에서 나옵니다.

$c_2$는 길이 꺾이는 정도를 재는 값으로 볼 수 있습니다. $P_1$에서 $P_2$로 가는 기울기와 $P_2$에서 $P_3$으로 가는 기울기의 차를 가로 거리로 나눈 것이고, 세 점의 $x$좌표가 서로 다르면 세 점을 지나는 차수가 $2$ 이하인 식의 $x^2$의 계수입니다. 이때 $c_2 \ne 0$은 세 점이 한 직선 위에 있지 않다는 뜻인데, (G)의 마지막 조건이 그것을 보장합니다. 한 직선 위에 있으면 $P_1 + P_2 = -P_3$이기 때문입니다.

(G)의 다섯 조건은 저마다 할 일이 있습니다. 앞의 둘은 $c_2$의 분모를, 셋째와 넷째는 $\lambda$와 $\mu$를, 마지막은 $\tilde{\lambda}$를 정하는 데 쓰입니다.

## 증명

:::idea
$\lambda + \tilde{\lambda}$와 $c_2$를 각각 분수로 적으면, 곱의 분자가 타원곡선의 식에서 직선의 제곱을 뺀 것의 $x_3$에서의 값이 되고 분모가 그 인수분해의 값이 된다. 점이 겹쳐 접선이 나오는 경우에는 같은 등식을 미분한 것을 쓴다.
:::

:::hint
$P_2 \ne P_3$이고 $P_1 + P_2 \ne P_3$인 경우를 먼저 풀라. $c_2$의 분자를 $y_3 - y_1 - \lambda(x_3 - x_1)$로, $\lambda + \tilde{\lambda}$의 분자를 $y_3 + y_1 + \lambda(x_3 - x_1)$로 바꿀 수 있다.
:::

:::hint
$P_1 + P_2 = P_3$이거나 $P_2 = P_3$이면 $x_3$이 삼차식의 중근이 된다. $(X - x_3)g$ 꼴의 다항식의 도함수를 $x_3$에서 계산하면 $g(x_3)$이다.
:::

:::proof
"점 항목"은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]을, "기울기 보조정리"는 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]을 뜻한다.

**기울기가 정해진다.** $P_3 \ne \pm P_1$이므로 점 항목의 (2)에 의해 $x_1 \ne x_3$이다. $P_2 \ne -P_1$이므로 $\lambda$가 정해지고 $P_1 + P_2$는 좌표를 갖는 점이다. $P_2 \ne -P_3$에서 $P_3 \ne -P_2$이므로 $\mu$가 정해진다. $P_1 + P_2 \ne -P_3$에서 $P_3 \ne -(P_1 + P_2)$이므로 $\tilde{\lambda}$가 정해진다.

**준비.** $P_1 + P_2 = (\tilde{x}, \tilde{y})$라 하자. $\tilde{y} = -y_1 - \lambda(\tilde{x} - x_1)$이고, 기울기 보조정리의 (1)에 의해 $y_2 = y_1 + \lambda(x_2 - x_1)$이며 [[polynomial-ring|다항식환]] $F[X]$에서
$$
\begin{aligned}
&X^3 + aX + b \\
&\qquad - \bigl(y_1 + \lambda(X - x_1)\bigr)^2 \\
&\quad = (X - x_1)(X - x_2)(X - \tilde{x})
\end{aligned}
$$
이다. 이 등식을 (S)라 한다. $w = y_1 + \lambda(x_3 - x_1)$이라 하자. (S)의 양변에 $x_3$을 [[evaluation-homomorphism|대입]]하고 $y_3^2 = x_3^3 + ax_3 + b$를 쓰면
$$
\begin{aligned}
&y_3^2 - w^2 \\
&\quad = (x_3 - x_1)(x_3 - x_2)(x_3 - \tilde{x})
\end{aligned}
$$
이다. 이것을 (S₁)이라 한다. (S)의 왼쪽의 [[formal-derivative|형식적 도함수]]는 $3X^2 + a - 2\lambda\bigl(y_1 + \lambda(X - x_1)\bigr)$이므로(형식적 도함수의 (2), (4)) $x_3$에서의 값은 $3x_3^2 + a - 2\lambda w$이다. $(X - x_3)g$의 도함수는 곱의 법칙(형식적 도함수의 (3))에 의해 $g + (X - x_3)g'$이고 $x_3$에서의 값은 $g(x_3)$이다. 따라서 다음 둘을 얻는다.

- (S₂) $\tilde{x} = x_3$이면
  $$
  \begin{aligned}
  &3x_3^2 + a - 2\lambda w \\
  &\quad = (x_3 - x_1)(x_3 - x_2)
  \end{aligned}
  $$
  이다.
- (S₃) $x_2 = x_3$이면
  $$
  \begin{aligned}
  &3x_3^2 + a - 2\lambda w \\
  &\quad = (x_3 - x_1)(x_3 - \tilde{x})
  \end{aligned}
  $$
  이다.

**두 분수.** $P_2 \ne P_3$이면 $P_2 \ne -P_3$이므로 점 항목의 (2)에 의해 $x_2 \ne x_3$이고 $\mu = \frac{y_3 - y_2}{x_3 - x_2}$이다. $y_2 + \lambda(x_3 - x_2) = y_1 + \lambda(x_3 - x_1) = w$이므로
$$
\begin{aligned}
\mu - \lambda &= \frac{y_3 - y_2 - \lambda(x_3 - x_2)}{x_3 - x_2} \\[1ex]
&= \frac{y_3 - w}{x_3 - x_2}
\end{aligned}
$$
이다. $c_2 = \frac{\mu - \lambda}{x_3 - x_1}$이므로
$$
c_2 = \frac{y_3 - w}{(x_3 - x_1)(x_3 - x_2)}
$$
이다. 이것을 (A)라 한다.

$P_1 + P_2 \ne P_3$이면 $P_1 + P_2 \ne -P_3$이므로 $\tilde{x} \ne x_3$이고 $\tilde{\lambda} = \frac{y_3 - \tilde{y}}{x_3 - \tilde{x}}$이다. $-\tilde{y} + \lambda(x_3 - \tilde{x}) = y_1 + \lambda(\tilde{x} - x_1) + \lambda(x_3 - \tilde{x}) = w$이므로
$$
\lambda + \tilde{\lambda} = \frac{y_3 + w}{x_3 - \tilde{x}}
$$
이다. 이것을 (B)라 한다.

이제 네 경우로 나눈다.

**경우 1. $P_2 \ne P_3$이고 $P_1 + P_2 \ne P_3$일 때.** (A), (B), (S₁)에 의해
$$
\begin{aligned}
&c_2(\lambda + \tilde{\lambda}) \\
&\quad = \frac{y_3^2 - w^2}{(x_3 - x_1)(x_3 - x_2)(x_3 - \tilde{x})} \\
&\quad = 1
\end{aligned}
$$
이다.

**경우 2. $P_2 \ne P_3$이고 $P_1 + P_2 = P_3$일 때.** $\tilde{x} = x_3$이고 $y_3 = \tilde{y} = -w$이다. $P_3 = P_1 + P_2 \ne -P_3$이므로 점 항목의 (3)에 의해 $y_3 \ne 0$이고, $\tilde{\lambda} = \lambda(P_3, P_3) = \frac{3x_3^2 + a}{2y_3}$이다. (A)에 의해 $c_2 = \frac{2y_3}{(x_3 - x_1)(x_3 - x_2)}$이고, $w = -y_3$과 (S₂)에 의해
$$
\begin{aligned}
\lambda + \tilde{\lambda} &= \frac{3x_3^2 + a + 2\lambda y_3}{2y_3} \\[1ex]
&= \frac{(x_3 - x_1)(x_3 - x_2)}{2y_3}
\end{aligned}
$$
이다. 두 식을 곱하면 $1$이다.

**경우 3. $P_2 = P_3$이고 $P_1 + P_2 \ne P_3$일 때.** $P_3 = P_2 \ne -P_3$이므로 $y_3 \ne 0$이고 $\mu = \frac{3x_3^2 + a}{2y_3}$이다. $x_2 = x_3$이므로 $y_3 = y_2 = y_1 + \lambda(x_3 - x_1) = w$이다. (S₃)에 의해
$$
\begin{aligned}
\mu - \lambda &= \frac{3x_3^2 + a - 2\lambda y_3}{2y_3} \\[1ex]
&= \frac{(x_3 - x_1)(x_3 - \tilde{x})}{2y_3}
\end{aligned}
$$
이므로 $c_2 = \frac{\mu - \lambda}{x_3 - x_1} = \frac{x_3 - \tilde{x}}{2y_3}$이다. (B)에 의해 $\lambda + \tilde{\lambda} = \frac{2y_3}{x_3 - \tilde{x}}$이므로 두 식을 곱하면 $1$이다.

**경우 4. $P_2 = P_3$이고 $P_1 + P_2 = P_3$일 때.** $P_2 + P_1 = P_1 + P_2 = P_2$이므로 [[cancellation-for-elliptic-curve-addition|타원곡선의 덧셈의 소거]]의 (1)에 의해 $P_1 = \mathbf{o}$이다. $P_1$은 좌표를 갖는 점이므로 이 경우는 일어나지 않는다.

어느 경우이든 $c_2(\lambda + \tilde{\lambda}) = 1$이다. 따라서 $c_2 \ne 0$이고 $\lambda + \tilde{\lambda} = c_2^{-1}$이다.
:::

## 예시와 반례

:::example[세 가지 경우의 계산]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 7x + 10$에서 $P_1 = (1, 2)$, $P_2 = (2, 2)$라 하면 $\lambda = 0$이고 $P_1 + P_2 = (-3, -2)$입니다. $P_3$을 바꾸어 봅니다.

- (경우 1) $P_3 = (3, 4)$이면 $\mu = 2$, $\tilde{\lambda} = \frac{4 + 2}{3 + 3} = 1$이고 $c_2 = \frac{0 - 2}{1 - 3} = 1$입니다.
- (경우 2) $P_3 = (-3, -2)$이면 $\mu = \frac{-4}{-5} = \frac{4}{5}$, $\tilde{\lambda} = \frac{27 - 7}{-4} = -5$이고 $c_2 = \frac{-4/5}{4} = -\frac{1}{5}$입니다.
- (경우 3) $P_3 = (2, 2)$이면 $\mu = \frac{12 - 7}{4} = \frac{5}{4}$, $\tilde{\lambda} = \frac{2 + 2}{2 + 3} = \frac{4}{5}$이고 $c_2 = \frac{-5/4}{-1} = \frac{5}{4}$입니다.

세 경우 모두 $c_2(0 + \tilde{\lambda}) = 1$입니다.
:::

:::counterexample[세 점이 한 직선 위에 있을 때]
같은 곡선에서 $P_1 = (1, 2)$, $P_2 = (2, 2)$, $P_3 = (-3, 2)$이면 $P_1 + P_2 = (-3, -2) = -P_3$이라 (G)의 마지막 조건이 깨집니다. $\lambda = \mu = 0$이므로 $c_2 = 0$이고, $\tilde{\lambda}$는 정해지지 않습니다. $c_2$에 어떤 수를 곱해도 $1$이 될 수 없습니다.
:::

## 확인 질문

:::check[타원곡선 $y^2 = x^3 - 7x + 10$에서 $P_1 = (-1, 4)$, $P_2 = (1, 2)$, $P_3 = (2, 2)$일 때 $\tilde{\lambda}$를 $P_1 + P_2$를 구하지 않고 계산하라.]
$\lambda = \frac{2 - 4}{1 + 1} = -1$, $\mu = 0$이므로 $c_2 = \frac{-1}{-1 - 2} = \frac{1}{3}$이고 $\tilde{\lambda} = 3 + 1 = 4$입니다. $P_1 + P_2 = (1, -2)$를 구해 확인하면 $\frac{2 + 2}{2 - 1} = 4$입니다. $P_1 + P_2$가 $P_3$도 $-P_3$도 아니므로 (G)가 성립합니다.
:::

:::check[(G)를 만족하는 세 점의 순서를 $P_3$, $P_2$, $P_1$로 뒤집으면 다섯 조건 가운데 어느 것이 새로 확인할 조건인가?]
앞의 네 조건은 $P_1$과 $P_3$을 바꾸어도 같은 말입니다. $P_1 \ne \pm P_3$은 $P_3 \ne \pm P_1$과 같고, 셋째와 넷째는 서로 바뀝니다. 새로 확인할 것은 마지막 조건 $P_3 + P_2 \ne -P_1$ 하나입니다.
:::
