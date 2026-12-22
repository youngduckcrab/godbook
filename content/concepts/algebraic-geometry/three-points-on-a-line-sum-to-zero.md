---
title: 한 직선 위의 세 점의 합
title_en: Three Points on a Line Sum to Zero
aliases: [한 직선 위의 세 점, 일직선 위의 세 점의 합, three collinear points sum to zero, collinear points on an elliptic curve]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선의 좌표를 갖는 세 점이 세로가 아닌 한 직선 위에 있고 그 직선을 넣은 삼차식의 세 근이 겹친 횟수까지 세 점의 x좌표이면 세 점의 합은 무한원점이고, 거꾸로 합이 무한원점이면 그런 직선이 정확히 하나 있다. 세 점은 겹쳐도 된다. 합이 무한원점이라는 것은 세 점을 놓는 순서에 상관없다.
requires: [field, integral-domain, polynomial-ring, multiple-roots-and-derivative, elliptic-curve, points-of-an-elliptic-curve, line-and-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, rational-numbers-field]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, Theorem 6.2.2 뒤의 문단과 Proposition 6.2.4 (Geometric Group Law) (p.126), 그 증명 (p.127)"
    checked: original
    note: "출처는 x좌표가 다른 두 점을 지나는 직선이 곡선과 만나는 나머지 점 Q = (λ² − x₁ − x₂, λx₃ + ν) 를 구한다. 이것을 합의 정의와 맞추면 (4)가 된다. 출처는 알고리즘의 1, 2단계의 경우와 P₁ = P₂ 인 경우의 기하학적 설명에는 알맞은 해석이 필요하다고('requires suitable interpretation') 적는다. 이 항목은 겹치는 세 점을 삼차식의 인수분해로 나타내고, 그 꼴로 (1)–(3)을 진술하고 증명한다."
  - ref: zwegers-group-law
    loc: "4절 Geometric interpretation, 첫 문단 (p.5)"
    checked: original
    note: "출처는 K = R 에서 P₁, P₂ 를 지나는 직선(P₂ = P₁ 이면 접선)이 곡선과 만나는 셋째 점이 'counting multiplicities' 로 −(P₁ + P₂) 라고 적는다. 이 항목의 (1)과 (2)는 그 말을 아무 체에서 식으로 적은 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(F)$와 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 것이다. $k = 1, 2, 3$에서 $P_k = (x_k, y_k)$가 $E_{a,b}(F)$의 좌표를 갖는 점이라 하자. 세 점 가운데 같은 것이 있어도 된다. $\lambda, \nu \in F$에 대한 다음 조건을 (L)이라 하자.

- (L) $k = 1, 2, 3$에서 $y_k = \lambda x_k + \nu$이고, [[polynomial-ring|다항식환]] $F[X]$에서
  $$
  \begin{aligned}
  &X^3 + aX + b \\
  &\qquad - (\lambda X + \nu)^2 \\
  &\ = (X - x_1)(X - x_2)(X - x_3)
  \end{aligned}
  $$
  이다.

다음이 성립한다.

1. (직선에서 합으로) (L)을 만족하는 $\lambda, \nu \in F$가 있으면 $(P_1 + P_2) + P_3 = \mathbf{o}$이다.
2. (합에서 직선으로) $(P_1 + P_2) + P_3 = \mathbf{o}$이면 (L)을 만족하는 $\lambda, \nu \in F$가 정확히 한 쌍 있다. 이때 $P_2 \ne -P_1$이고 $\lambda$는 [[slope-of-chord-or-tangent|기울기]] $\lambda(P_1, P_2)$이며, $\nu = y_1 - \lambda x_1$, $\lambda^2 = x_1 + x_2 + x_3$이다.
3. (순서) $(P_1 + P_2) + P_3 = \mathbf{o}$이면, 세 점의 순서를 어떻게 바꾸어 같은 식으로 더해도 $\mathbf{o}$이다.
4. (서로 다른 세 $x$좌표) $x_1$, $x_2$, $x_3$이 서로 다르고 $k = 1, 2, 3$에서 $y_k = \lambda x_k + \nu$인 $\lambda, \nu \in F$가 있으면 $(P_1 + P_2) + P_3 = \mathbf{o}$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, let $(a, b)$ be an elliptic curve over $F$, and use the addition of that curve. For $k = 1, 2, 3$ let $P_k = (x_k, y_k)$ be a point of $E_{a,b}(F)$ with coordinates. Some of the three points may be equal. For $\lambda, \nu \in F$ consider the following condition (L).

- (L) $y_k = \lambda x_k + \nu$ for $k = 1, 2, 3$, and in the polynomial ring $F[X]$
  $$
  \begin{aligned}
  &X^3 + aX + b \\
  &\qquad - (\lambda X + \nu)^2 \\
  &\ = (X - x_1)(X - x_2)(X - x_3).
  \end{aligned}
  $$

The following hold.

1. (From a line to a sum) If some $\lambda, \nu \in F$ satisfy (L), then $(P_1 + P_2) + P_3 = \mathbf{o}$.
2. (From a sum to a line) If $(P_1 + P_2) + P_3 = \mathbf{o}$, then exactly one pair $\lambda, \nu \in F$ satisfies (L). In this case $P_2 \ne -P_1$, $\lambda$ is the slope $\lambda(P_1, P_2)$, $\nu = y_1 - \lambda x_1$, and $\lambda^2 = x_1 + x_2 + x_3$.
3. (Order) If $(P_1 + P_2) + P_3 = \mathbf{o}$, then the sum formed in the same way after any reordering of the three points is also $\mathbf{o}$.
4. (Three distinct $x$-coordinates) If $x_1$, $x_2$, $x_3$ are distinct and there are $\lambda, \nu \in F$ with $y_k = \lambda x_k + \nu$ for $k = 1, 2, 3$, then $(P_1 + P_2) + P_3 = \mathbf{o}$.
:::

## 직관

합의 정의를 거꾸로 읽은 것입니다. $P_1 + P_2$는 직선 위의 셋째 점을 뒤집은 점이므로, 셋째 점은 $-(P_1 + P_2)$입니다. 여기에 $P_1 + P_2$를 더하면 $\mathbf{o}$가 됩니다. 줄다리기에서 세 힘이 평형을 이루듯, 한 직선 위의 세 점은 합이 $\mathbf{o}$입니다. 이렇게 말하면 세 점 가운데 누가 "셋째"인지가 사라집니다. (3)이 그 말입니다.

세 점이 겹칠 때는 "한 직선 위에 있다"만으로 모자랍니다. $P_1 = P_2$이면 $P_1$과 $P_3$을 지나는 직선은, 세로 직선까지 치면 언제나 있기 때문입니다. 직선이 $P_1$에서 접해야 하고, 그것을 (L)의 인수분해가 말해 줍니다. $x_1 = x_2$이면 $(X - x_1)^2$이 나타나므로 $x_1$이 중근이고, 세 점이 모두 같으면 $(X - x_1)^3$이 나타납니다.

체에서 식으로만 적었기 때문에 이 항목은 어느 체에서나 쓸 수 있습니다. 좌표를 다른 체로 옮길 때도 (L)은 등식의 모임이라 그대로 옮겨집니다.

## 증명

:::idea
(L)의 $\lambda$가 $P_1$과 $P_2$의 기울기임을 보이면, 셋째 근 $x_3$이 합의 정의에 나오는 $x_3$과 같아져서 $P_1 + P_2 = -P_3$이 된다.
:::

:::hint
$P_2 = -P_1$이면 (L)이 깨진다. $x_1 = x_2$이고 두 점이 같은 직선 위에 있으면 $y_1$은 무엇이어야 하는가?
:::

:::proof
"직선 보조정리"는 [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]을, "기울기 보조정리"는 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]을 뜻하고, $h = X^3 + aX + b - (\lambda X + \nu)^2$이라 한다.

**1의 증명.** $\lambda$, $\nu$가 (L)을 만족한다고 하자. $x_1 = x_2$이면 $(X - x_1)^2$이 $h$를 나누므로 $x_1$은 $h$의 [[multiple-roots-and-derivative|중근]]이다.

먼저 $P_2 \ne -P_1$임을 보인다. $P_2 = -P_1$이면 $x_1 = x_2$이고 $y_2 = \lambda x_2 + \nu = y_1$이므로 $P_1 = P_2 = -P_1$이다. [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (3)에 의해 $y_1 = 0$이다. 그런데 $x_1$은 $h$의 중근이므로 직선 보조정리의 (4)에 어긋난다.

따라서 기울기 보조정리의 (4)에 의해 $\lambda = \lambda(P_1, P_2)$이고 $\nu = y_1 - \lambda x_1$이다. (L)의 등식에서 $X^2$의 계수를 비교하면 $\lambda^2 = x_1 + x_2 + x_3$이므로 $x_3 = \lambda^2 - x_1 - x_2$이다. 곧 $x_3$은 $P_1 + P_2$의 $x$좌표이다. $P_1 + P_2$의 $y$좌표는
$$
\begin{aligned}
&-y_1 - \lambda(x_3 - x_1) \\
&\quad = -(\lambda x_3 + \nu) = -y_3
\end{aligned}
$$
이다. 그러므로 $P_1 + P_2 = (x_3, -y_3) = -P_3$이고, [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 (1)에 의해 $(P_1 + P_2) + P_3 = \mathbf{o}$이다.

**2의 증명.** $(P_1 + P_2) + P_3 = \mathbf{o}$이면 타원곡선의 덧셈의 (3)에 의해 $P_3 = -(P_1 + P_2)$이고 $P_1 + P_2 = -P_3$은 좌표를 갖는 점이다. 따라서 $P_1 + P_2 \ne \mathbf{o}$이고 같은 (3)에 의해 $P_2 \ne -P_1$이다. $\lambda = \lambda(P_1, P_2)$, $\nu = y_1 - \lambda x_1$이라 하자. 기울기 보조정리의 (1)에 의해 $y_1 = \lambda x_1 + \nu$, $y_2 = \lambda x_2 + \nu$이다. 합의 정의에 의해 $P_1 + P_2 = -P_3 = (x_3, -y_3)$에서 $x_3 = \lambda^2 - x_1 - x_2$이고, 기울기 보조정리의 (2)에 의해 $x_3$에서 직선의 값 $\lambda x_3 + \nu$는 $P_1 + P_2$의 $y$좌표의 부호를 바꾼 $y_3$이다. 기울기 보조정리의 (1)의 등식이 (L)의 등식이므로 $\lambda$, $\nu$는 (L)을 만족한다.

(1)의 증명에서 보았듯이 (L)을 만족하는 $\lambda$, $\nu$는 언제나 $\lambda = \lambda(P_1, P_2)$, $\nu = y_1 - \lambda x_1$이고 $\lambda^2 = x_1 + x_2 + x_3$이다. 따라서 그런 쌍은 하나뿐이다.

**3의 증명.** (2)에 의해 (L)을 만족하는 $\lambda$, $\nu$가 있다. $F[X]$의 곱셈은 교환법칙을 만족하므로 조건 (L)은 세 점의 순서를 바꾸어도 그대로 성립한다. 바꾼 순서에 (1)을 쓰면 된다.

**4의 증명.** 직선 보조정리의 (1)에 의해 $x_1$, $x_2$, $x_3$은 모두 $h$의 근이다. $x_1 \ne x_2$이므로 같은 보조정리의 (2)에 의해 $h = (X - x_1)(X - x_2)(X - c)$인 $c \in F$가 있다. $x_3$을 대입하면 $0 = (x_3 - x_1)(x_3 - x_2)(x_3 - c)$이고, 앞의 두 인수는 $0$이 아니며 체는 [[integral-domain|정역]]이므로 $c = x_3$이다. 따라서 (L)이 성립하고 (1)을 쓸 수 있다.
:::

## 예시와 반례

:::example[겹치지 않는 세 점, 둘이 겹친 세 점, 셋이 겹친 세 점]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위에서 봅니다. 타원곡선 $y^2 = x^3 - 7x + 10$에서 직선 $y = 2$를 넣으면 $X^3 - 7X + 6 = (X - 1)(X - 2)(X + 3)$입니다. 따라서 $(1, 2)$, $(2, 2)$, $(-3, 2)$의 합은 $\mathbf{o}$입니다.

같은 곡선에 직선 $y = -X + 3$을 넣으면 $X^3 - X^2 - X + 1 = (X - 1)^2(X + 1)$입니다. 따라서 $(1, 2)$, $(1, 2)$, $(-1, 4)$의 합은 $\mathbf{o}$입니다.

타원곡선 $y^2 = x^3 + 1$에 직선 $y = 1$을 넣으면 $X^3$입니다. 점 $(0, 1)$을 세 번 더하면 $\mathbf{o}$입니다. 실제로 $\lambda = 0$에서 $(0, 1) + (0, 1) = (0, -1)$이고, 여기에 $(0, 1)$을 더하면 $\mathbf{o}$입니다.
:::

:::counterexample[한 직선 위에 있지만 근의 겹침이 맞지 않는 세 점]
타원곡선 $y^2 = x^3 - 7x + 10$에서 $P_1 = P_2 = (-1, 4)$, $P_3 = (1, 2)$라 합시다. 세 점은 모두 직선 $y = -x + 3$ 위에 있습니다. 그러나 이 직선에서 겹친 근은 $1$이고 $-1$이 아니므로 (L)이 성립하지 않습니다. 합도 $\mathbf{o}$가 아닙니다. $\lambda(P_1, P_1) = \frac{3 - 7}{8} = -\frac{1}{2}$이므로 $P_1 + P_1$의 $x$좌표는 $\frac{1}{4} + 2 = \frac{9}{4}$이고, $P_1 + P_1 \ne -P_3$입니다.
:::

## 확인 질문

:::check[$(P_1 + P_2) + P_3 = \mathbf{o}$이고 $P_1$이 좌표를 갖는 점인데 $P_3 = \mathbf{o}$이면 $P_1$과 $P_2$는 어떤 관계인가? 이 경우에도 (L)의 직선이 있는가?]
$P_1 + P_2 = \mathbf{o}$이므로 $P_2 = -P_1$입니다. 두 점은 세로 직선 위에 있습니다. 세 점이 모두 좌표를 갖는 경우가 아니므로 (2)를 쓸 수 없고, 세로 직선은 $y = \lambda x + \nu$ 꼴이 아닙니다. $y$좌표가 $0$이 아니면 $P_1$과 $P_2$를 함께 지나는 $y = \lambda x + \nu$ 꼴의 직선은 없습니다.
:::

:::check[$x^3 + ax + b$가 $F$에서 서로 다른 세 근 $e_1$, $e_2$, $e_3$을 가지면 $(e_1, 0)$, $(e_2, 0)$, $(e_3, 0)$의 합은 무엇인가?]
세 점은 $\lambda = 0$, $\nu = 0$인 직선 위에 있고 $x$좌표가 서로 다르므로 (4)에 의해 합은 $\mathbf{o}$입니다. $y$좌표가 $0$인 점은 부호를 바꾸어도 그대로이므로 $(e_1, 0) + (e_2, 0) = -(e_3, 0) = (e_3, 0)$입니다. 예를 들어 $y^2 = x^3 - 7x + 6$에서 세 점은 $(1, 0)$, $(2, 0)$, $(-3, 0)$입니다.
:::
