---
title: 타원곡선의 덧셈의 소거
title_en: Cancellation for Addition on an Elliptic Curve
aliases: [덧셈의 소거, 더한 점 빼기, cancellation law on an elliptic curve]
kind: lemma
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선에서 P₁ + P₂ = P₁ 이면 P₂ 는 무한원점이라는 것과, P₂ 에 P₁ 을 더한 뒤 −P₁ 을 더하면 P₂ 로 돌아온다는 것을 결합법칙을 쓰지 않고 증명한다. 앞의 것에는 4a³ + 27b² 이 0 이 아니라는 조건이 쓰인다.
requires: [field, elliptic-curve, points-of-an-elliptic-curve, line-and-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, rational-numbers-field]
sources:
  - ref: zwegers-group-law
    loc: "2절 Proof of Lemma 1.1 and Theorem 1.5, Lemma 2.1 과 그 증명 (p.2–3); 3절 Proof of Theorem 1.4, Lemma 3.1 (c) 와 그 증명 (p.4–5)"
    checked: original
    note: "(1)은 Lemma 2.1, (2)는 Lemma 3.1 (c) 의 (P₁ + P₂) + (−P₁) = P₂ 이다. (1)의 증명은 출처와 같이 y₁ = 0 과 중근을 얻어 가정과의 모순을 보인다. (2)에서 출처는 P₃ = −P₁ 로 두고 Lemma 2.2 의 증명에 나온 α + α̃ 의 식 두 개가 0 이 됨을 보아 기울기의 부호가 바뀐다는 것을 얻는다. 이 항목은 그 식들보다 앞에 놓이므로 P₁ + P₂ 와 −P₁ 의 기울기를 정의에서 바로 계산한다. (3)은 (2)에서 이끌어 낸 것이다."
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.1 (p.146)"
    checked: original
    note: "출처는 −16(4a³ + 27b²) = 0 인 방정식을 하나 적고 그 해의 집합에 군의 구조를 주려 할 때 무엇이 잘못되는지를 묻는다. 반례 '타원곡선이 아닌 y² = x³ − 3x + 2 에서 같은 계산을 할 때' 는 같은 물음의 한 예이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(F)$와 $-P$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 것이다. 모든 $P_1, P_2, P_3 \in E_{a,b}(F)$에 대하여 다음이 성립한다.

1. (더해도 그대로이면 무한원점) $P_1 + P_2 = P_1$이면 $P_2 = \mathbf{o}$이다.
2. (더한 뒤 빼기) $(P_1 + P_2) + (-P_1) = P_2$이다.
3. (소거) $P_1 + P_2 = P_1 + P_3$이면 $P_2 = P_3$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, let $(a, b)$ be an elliptic curve over $F$, and use the addition of that curve. For all $P_1, P_2, P_3 \in E_{a,b}(F)$ the following hold.

1. (If adding changes nothing, it is the point at infinity) If $P_1 + P_2 = P_1$, then $P_2 = \mathbf{o}$.
2. (Adding and then subtracting) $(P_1 + P_2) + (-P_1) = P_2$.
3. (Cancellation) If $P_1 + P_2 = P_1 + P_3$, then $P_2 = P_3$.
:::

## 직관

군에서는 셋 다 결합법칙과 역원에서 바로 나옵니다. 그러나 아직 결합법칙을 모르고, 오히려 이것들이 결합법칙을 증명하는 재료입니다. 그래서 좌표로 직접 보입니다.

(2)는 그림으로 보면 되돌아가기입니다. 앞으로 갔던 길을 거울에 비춘 길로 돌아오는 것과 같습니다. $P_1$, $P_2$를 지나는 직선 위의 셋째 점이 $-(P_1 + P_2)$이므로, 이 직선을 가로축에 대해 뒤집으면 $-P_1$, $-P_2$, $P_1 + P_2$를 지나는 직선이 됩니다. 이 직선으로 $P_1 + P_2$와 $-P_1$을 더하면 셋째 점이 $-P_2$이고, 뒤집어 $P_2$를 얻습니다. 증명은 뒤집은 직선의 기울기가 $-\lambda$라는 것을 두 점이 겹치는 경우까지 확인합니다.

(1)은 $P_1$과 $P_2$를 지나는 직선의 셋째 점이 $-P_1$이 되는 일이 있는지를 묻습니다. 세로가 아닌 직선이 $P_1$과 $-P_1$을 함께 지나려면 $P_1$의 $y$좌표가 $0$이어야 하고, 그 직선이 $P_1$에서 겹쳐 만나야 합니다. [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]의 (4)가 그것을 막습니다. $4a^3 + 27b^2 \ne 0$이 여기에서 쓰입니다.

## 증명

:::idea
(1)은 셋째 근이 $x_1$로 돌아오면 $y_1 = 0$이고 $x_1$이 중근이 되어 모순임을 본다. (2)는 $P_1 + P_2$와 $-P_1$의 기울기가 $-\lambda(P_1, P_2)$임을 보인 뒤 좌표를 계산한다.
:::

:::hint
(2)에서 $\tilde{P} = P_1 + P_2 = (\tilde{x}, \tilde{y})$라 하자. $\tilde{x} \ne x_1$일 때와 $\tilde{x} = x_1$일 때로 나누어 $\lambda(\tilde{P}, -P_1)$을 계산해 보라. 뒤의 경우에 $P_1$과 $P_2$의 직선은 어떤 직선인가?
:::

:::proof
"직선 보조정리"는 [[line-and-elliptic-curve|직선과 타원곡선이 만나는 점]]을, "기울기 보조정리"는 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]을, "덧셈 항목"은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]을 뜻한다. 좌표를 갖는 점은 $P_k = (x_k, y_k)$로 쓴다.

**1의 증명.** $P_1 + P_2 = P_1$이라 하자. $P_1 = \mathbf{o}$이면 $P_2 = \mathbf{o} + P_2 = P_1 = \mathbf{o}$이다. 이제 $P_1 \ne \mathbf{o}$이고 $P_2 \ne \mathbf{o}$라 가정하고 모순을 이끌어 낸다.

$P_1 + P_2 = P_1 \ne \mathbf{o}$이므로 덧셈 항목의 (3)에 의해 $P_2 \ne -P_1$이다. $\lambda = \lambda(P_1, P_2)$라 하자. $P_1 + P_2$의 좌표를 $(x_1, y_1)$과 비교하면 셋째 근은 $\lambda^2 - x_1 - x_2 = x_1$이고
$$
y_1 = -y_1 - \lambda(x_1 - x_1) = -y_1
$$
이다. 따라서 $P_1 = -P_1$이고 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (3)에 의해 $y_1 = 0$이다. 한편 기울기 보조정리의 (1)에 의해
$$
\begin{aligned}
&X^3 + aX + b \\
&\qquad - \bigl(y_1 + \lambda(X - x_1)\bigr)^2 \\
&\quad = (X - x_1)^2(X - x_2)
\end{aligned}
$$
이다. 곧 $\nu = y_1 - \lambda x_1$로 둔 $h = X^3 + aX + b - (\lambda X + \nu)^2$에서 $x_1$은 중근이다. $y_1 = 0$이므로 이것은 직선 보조정리의 (4)에 어긋난다. 따라서 $P_2 = \mathbf{o}$이다.

**2의 증명.** $P_1 = \mathbf{o}$이면 $(\mathbf{o} + P_2) + \mathbf{o} = P_2$이다. $P_2 = \mathbf{o}$이면 $(P_1 + \mathbf{o}) + (-P_1) = \mathbf{o} = P_2$이다. $P_2 = -P_1$이면 $(P_1 + P_2) + (-P_1) = \mathbf{o} + (-P_1) = P_2$이다.

이제 $P_1$, $P_2$가 좌표를 갖는 점이고 $P_2 \ne -P_1$이라 하자. $\lambda = \lambda(P_1, P_2)$, $\tilde{P} = P_1 + P_2 = (\tilde{x}, \tilde{y})$라 하면
$$
\begin{aligned}
\tilde{x} &= \lambda^2 - x_1 - x_2, \\
\tilde{y} &= -y_1 - \lambda(\tilde{x} - x_1)
\end{aligned}
$$
이다. $P_2 \ne \mathbf{o}$이므로 (1)에 의해 $\tilde{P} \ne P_1$, 곧 $-P_1 \ne -\tilde{P}$이다. 따라서 $\tilde{P} + (-P_1)$은 기울기 $\tilde{\lambda} = \lambda(\tilde{P}, -P_1)$로 계산한다. $-P_1 = (x_1, -y_1)$이다. $\tilde{\lambda} = -\lambda$임을 보인다.

- $\tilde{x} \ne x_1$일 때. $-y_1 - \tilde{y} = \lambda(\tilde{x} - x_1)$이므로
  $$
  \tilde{\lambda} = \frac{-y_1 - \tilde{y}}{x_1 - \tilde{x}} = -\lambda
  $$
  이다.
- $\tilde{x} = x_1$일 때. $\tilde{y} = -y_1$이므로 $\tilde{P} = -P_1$이고, 기울기는
  $$
  \tilde{\lambda} = \frac{3x_1^2 + a}{2(-y_1)}
  $$
  이다. $\tilde{P} \ne P_1$이므로 $P_1 \ne -P_1$이고 $y_1 \ne 0$이다. 기울기 보조정리의 (1)에서 셋째 근 $\tilde{x}$가 $x_1$이므로 $x_1$은 $h = X^3 + aX + b - \bigl(y_1 + \lambda(X - x_1)\bigr)^2$의 중근이고, 직선 보조정리의 (3)에 의해 $\lambda = \frac{3x_1^2 + a}{2y_1}$이다. 따라서 $\tilde{\lambda} = -\lambda$이다.

$\tilde{P} + (-P_1)$의 $x$좌표는
$$
\begin{aligned}
&\tilde{\lambda}^2 - \tilde{x} - x_1 \\
&\quad = \lambda^2 - \tilde{x} - x_1 = x_2
\end{aligned}
$$
이다. $y$좌표는 기울기 보조정리의 (2)의 둘째 식, 곧 둘째 점 $-P_1$로 쓴 식에 의해
$$
\begin{aligned}
&-(-y_1) - \tilde{\lambda}(x_2 - x_1) \\
&\quad = y_1 + \lambda(x_2 - x_1) = y_2
\end{aligned}
$$
이다. 마지막 등호는 기울기 보조정리의 (1)이다. 따라서 $\tilde{P} + (-P_1) = P_2$이다.

**3의 증명.** $P_1 + P_2 = P_1 + P_3$이면 양쪽에 $-P_1$을 더하고 (2)를 쓴다. $P_2 = (P_1 + P_2) + (-P_1) = (P_1 + P_3) + (-P_1) = P_3$이다.
:::

## 예시와 반례

:::example[더한 점을 빼기]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 7x + 10$에서 $P_1 = (1, 2)$, $P_2 = (3, 4)$라 합시다. $\lambda = 1$이므로 $P_1 + P_2$의 $x$좌표는 $1 - 1 - 3 = -3$이고 $y$좌표는 $-2 - (-3 - 1) = 2$입니다. 이제 $(-3, 2)$와 $-P_1 = (1, -2)$의 기울기는 $\frac{-2 - 2}{1 + 3} = -1$입니다. 부호만 바뀌었습니다. 합의 $x$좌표는 $1 + 3 - 1 = 3$, $y$좌표는 $-2 + (3 + 3) = 4$로 $P_2$가 돌아옵니다.

$P_1 = P_2 = (1, 2)$이면 $P_1 + P_2 = (-1, -4)$이고, $(-1, -4) + (1, -2)$의 기울기는 $\frac{-2 + 4}{1 + 1} = 1$로 접선의 기울기 $-1$의 부호를 바꾼 것입니다.
:::

:::counterexample[타원곡선이 아닌 y² = x³ − 3x + 2 에서 같은 계산을 할 때]
$a = -3$, $b = 2$이면 $4a^3 + 27b^2 = -108 + 108 = 0$이므로 타원곡선이 아닙니다. $x^3 - 3x + 2 = (x - 1)^2(x + 2)$이고 $(1, 0)$과 $(-1, 2)$는 $\mathbb{Q}$에서 이 방정식의 해입니다. 두 점에 합의 식을 그대로 쓰면 $\lambda = \frac{2 - 0}{-1 - 1} = -1$, $x_3 = 1 - 1 + 1 = 1$, $y_3 = 0$이 되어 다시 $(1, 0)$이 나옵니다. $(-1, 2)$를 더했는데 $(1, 0)$이 바뀌지 않으므로 (1)이 깨지고, $(1, 0)$에 $(-1, 2)$를 더한 것과 $\mathbf{o}$를 더한 것이 같아 (3)도 깨집니다. $1$이 중근이어서 $(1, 0)$을 지나는 세로가 아닌 직선이 모두 그 점에서 겹쳐 만나기 때문입니다.
:::

## 확인 질문

:::check[$P + P = P$인 점 $P$를 모두 구하라.]
(1)에서 $P_1 = P_2 = P$로 두면 $P = \mathbf{o}$입니다. 거꾸로 $\mathbf{o} + \mathbf{o} = \mathbf{o}$이므로 그런 점은 $\mathbf{o}$ 하나입니다.
:::

:::check[점 $R$과 $P_1$이 주어졌을 때 $P_1 + P_2 = R$인 점 $P_2$는 몇 개인가?]
정확히 하나입니다. (3)에 의해 둘 이상일 수 없습니다. $P_2 = R + (-P_1)$로 두면 (2)를 $-P_1$과 $R$에 써서 $\bigl((-P_1) + R\bigr) + P_1 = R$을 얻습니다. 덧셈은 교환법칙을 만족하고 $-(-P_1) = P_1$이므로 이것은 $P_1 + P_2 = R$입니다.
:::
