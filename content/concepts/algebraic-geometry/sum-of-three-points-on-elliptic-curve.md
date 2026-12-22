---
title: 세 점의 합의 공식
title_en: A Formula for the Sum of Three Points
aliases: [세 점의 합, 타원곡선의 세 점의 합, sum of three points on an elliptic curve, explicit formula for three points]
kind: proposition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 타원곡선의 세 점이 두 기울기의 등식의 조건을 만족하면 (P₁ + P₂) + P₃ 의 좌표를 세 점의 좌표와 두 기울기로 적을 수 있고, 그 식은 P₁ 과 P₃ 을 바꾸어도 그대로이다. 그래서 바꾼 순서도 조건을 만족하면 (P₁ + P₂) + P₃ 과 (P₃ + P₂) + P₁ 이 같다.
requires: [field, elliptic-curve, points-of-an-elliptic-curve, slope-of-chord-or-tangent, addition-on-elliptic-curve, slope-identity-on-elliptic-curve, rational-numbers-field]
sources:
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, Theorem 1.5 와 그 뒤의 문단 (p.2); 2절 Proof of Lemma 1.1 and Theorem 1.5, Proof of Theorem 1.5 (p.4); 3절 Proof of Theorem 1.4, Proof of Theorem 1.4 의 마지막 문단 (p.5); 4절 Geometric interpretation (p.5–6)"
    checked: original
    note: "(1)은 Theorem 1.5 이고 c₁, c₂ 는 출처의 기호이다. 증명의 계산도 출처의 것을 따른다. (2)는 출처가 Theorem 1.4 의 증명 끝에서 공식이 P₁ 과 P₃ 을 바꾸어도 그대로라는 말로 쓰는 것을 따로 진술한 것이다. 직관의 포물선은 출처의 4절에 있다. 출처는 K = R 에서 세 점을 지나는 포물선 y = y₂ + (x − x₂)(c₁ + xc₂) 가 곡선과 만나는 넷째 점이 −(P₁ + P₂ + P₃) 임을 보이고, 두 점이 같은 경우도 다룬다. 세 점이 같은 경우에는 넷째 점의 x좌표를 적고 그 점이 −3P₁ 이라는 확인은 독자에게 맡긴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(F)$와 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이고, 덧셈은 [[addition-on-elliptic-curve|타원곡선의 덧셈]]의 것이다. $E_{a,b}(F)$의 좌표를 갖는 세 점 $P_k = (x_k, y_k)$($k = 1, 2, 3$)가 이 순서로 [[slope-identity-on-elliptic-curve|두 기울기의 등식]]의 조건 (G)를 만족한다고 하자. [[slope-of-chord-or-tangent|기울기]] $\lambda = \lambda(P_1, P_2)$, $\mu = \lambda(P_2, P_3)$에 대하여
$$
c_1 = \frac{x_1\mu - x_3\lambda}{x_1 - x_3}, \qquad c_2 = \frac{\lambda - \mu}{x_1 - x_3}
$$
라 하자. $x_1 \ne x_3$이고 $c_2 \ne 0$이다.

1. (공식) $(P_1 + P_2) + P_3$은 좌표를 갖는 점이고, 이것을 $(x_4, y_4)$라 하면
   $$
   \begin{aligned}
   x_4 &= -x_1 + x_2 - x_3 + \frac{1}{c_2^2} - \frac{2c_1}{c_2}, \\
   y_4 &= -y_2 - (x_4 - x_2)(c_1 + x_4c_2)
   \end{aligned}
   $$
   이다.
2. (순서 뒤집기) $P_3$, $P_2$, $P_1$도 이 순서로 (G)를 만족하면
   $$
   \begin{aligned}
   &(P_1 + P_2) + P_3 \\
   &\quad = (P_3 + P_2) + P_1
   \end{aligned}
   $$
   이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, let $(a, b)$ be an elliptic curve over $F$, and use the addition of that curve. Suppose that three points $P_k = (x_k, y_k)$ ($k = 1, 2, 3$) of $E_{a,b}(F)$ with coordinates satisfy condition (G) of the entry on the identity for slopes, in this order. With the slopes $\lambda = \lambda(P_1, P_2)$ and $\mu = \lambda(P_2, P_3)$ put
$$
c_1 = \frac{x_1\mu - x_3\lambda}{x_1 - x_3}, \qquad c_2 = \frac{\lambda - \mu}{x_1 - x_3}.
$$
Here $x_1 \ne x_3$ and $c_2 \ne 0$.

1. (Formula) $(P_1 + P_2) + P_3$ is a point with coordinates, and writing it as $(x_4, y_4)$ we have
   $$
   \begin{aligned}
   x_4 &= -x_1 + x_2 - x_3 + \frac{1}{c_2^2} - \frac{2c_1}{c_2}, \\
   y_4 &= -y_2 - (x_4 - x_2)(c_1 + x_4c_2).
   \end{aligned}
   $$
2. (Reversing the order) If $P_3$, $P_2$, $P_1$ also satisfy (G) in this order, then
   $$
   \begin{aligned}
   &(P_1 + P_2) + P_3 \\
   &\quad = (P_3 + P_2) + P_1.
   \end{aligned}
   $$
:::

## 직관

두 점을 더할 때는 두 점을 지나는 직선을 씁니다. 세 점을 더할 때는 세 점을 지나는 포물선을 쓸 수 있습니다. $F$ 위의 식
$$
p(x) = y_2 + (x - x_2)(c_1 + c_2x)
$$
를 봅시다. $c_1 + c_2x_1 = \lambda$이고 $c_1 + c_2x_3 = \mu$이므로 $p(x_1) = y_1$, $p(x_2) = y_2$, $p(x_3) = y_3$입니다. $c_2 \ne 0$이므로 이차식입니다. (1)의 둘째 식은 $p(x_4) = -y_4$라는 말입니다. 곧 $-\bigl((P_1 + P_2) + P_3\bigr)$도 이 포물선 위에 있습니다. 직선이 셋째 점에서 두 점의 합의 부호를 바꾼 점을 주듯, 포물선은 넷째 점에서 세 점의 합의 부호를 바꾼 점을 줍니다.

세 점의 $x$좌표가 서로 다르면 세 점을 지나는 이차 이하의 식은 하나뿐이고, 세 점의 순서를 가리지 않습니다. 그래서 합도 순서를 가리지 않으리라고 짐작할 수 있습니다. 증명은 그림 대신 식을 봅니다. $c_1$과 $c_2$의 식에서 $P_1$과 $P_3$을 바꾸면 분자와 분모의 부호가 함께 바뀌어 값이 그대로입니다.

## 증명

:::idea
두 기울기의 등식으로 둘째 기울기 $\tilde{\lambda}$를 $c_2^{-1} - \lambda$로 바꿔 합의 정의에 넣는다. $y$좌표의 식은 양변의 차를 $(x_4 - x_3)$으로 묶어 $0$임을 보인다.
:::

:::hint
$c_1 + x_1c_2$와 $c_1 + x_3c_2$를 계산해 보라.
:::

:::hint
$y_3 - y_2 = \mu(x_3 - x_2)$와 $x_4 - x_2 = \tilde{\lambda}^2 - \lambda^2 + x_1 - x_3$을 써서 $y_4 + y_2 + (x_4 - x_2)(c_1 + x_4c_2)$를 정리하라.
:::

:::proof
"기울기 등식"은 [[slope-identity-on-elliptic-curve|두 기울기의 등식]]을, "기울기 보조정리"는 [[slope-of-chord-or-tangent|현과 접선의 기울기와 셋째 점]]을 뜻한다. 기울기 등식에 의해 $x_1 \ne x_3$이고 $c_2 \ne 0$이며, $\tilde{\lambda} = \lambda(P_1 + P_2, P_3)$에 대하여 $\tilde{\lambda} = c_2^{-1} - \lambda$이다. $c_1$, $c_2$의 정의에서
$$
\begin{aligned}
&c_1 + x_1c_2 \\
&\quad = \frac{x_1\mu - x_3\lambda + x_1\lambda - x_1\mu}{x_1 - x_3} = \lambda, \\
&c_1 + x_3c_2 \\
&\quad = \frac{x_1\mu - x_3\lambda + x_3\lambda - x_3\mu}{x_1 - x_3} = \mu
\end{aligned}
$$
이다.

**1의 증명.** $P_1 + P_2$의 $x$좌표는 $\tilde{x} = \lambda^2 - x_1 - x_2$이다. (G)에 의해 $P_3 \ne -(P_1 + P_2)$이므로 $(P_1 + P_2) + P_3$은 좌표를 갖는 점이고
$$
\begin{aligned}
x_4 &= \tilde{\lambda}^2 - \tilde{x} - x_3 \\
&= \tilde{\lambda}^2 - \lambda^2 + x_1 + x_2 - x_3
\end{aligned}
$$
이다. $\tilde{\lambda} = c_2^{-1} - \lambda$와 $\lambda = c_1 + x_1c_2$에서
$$
\begin{aligned}
\tilde{\lambda}^2 - \lambda^2 &= \frac{1}{c_2^2} - \frac{2\lambda}{c_2} \\[1ex]
&= \frac{1}{c_2^2} - \frac{2c_1}{c_2} - 2x_1
\end{aligned}
$$
이므로 $x_4$의 식을 얻는다.

$y$좌표를 구한다. 기울기 보조정리의 (2)의 둘째 식을 $P_1 + P_2$와 $P_3$에 쓰면 $y_4 = -y_3 - \tilde{\lambda}(x_4 - x_3)$이고, 같은 보조정리의 (1)을 $P_2$와 $P_3$에 쓰면 $y_3 = y_2 + \mu(x_3 - x_2)$이다. 또
$$
\begin{aligned}
&c_1 + x_4c_2 \\
&\quad = (c_1 + x_3c_2) + (x_4 - x_3)c_2 \\
&\quad = \mu + (x_4 - x_3)c_2
\end{aligned}
$$
이다. $D = y_4 + y_2 + (x_4 - x_2)(c_1 + x_4c_2)$라 하면
$$
\begin{aligned}
D &= -\mu(x_3 - x_2) - \tilde{\lambda}(x_4 - x_3) \\
&\quad + (x_4 - x_2)\mu \\
&\quad + (x_4 - x_2)(x_4 - x_3)c_2 \\
&= (x_4 - x_3)\,U, \\
U &= \mu - \tilde{\lambda} + (x_4 - x_2)c_2
\end{aligned}
$$
이다. $\mu = \lambda - (x_1 - x_3)c_2$이고 $x_4 - x_2 = \tilde{\lambda}^2 - \lambda^2 + (x_1 - x_3)$이므로
$$
\begin{aligned}
U &= \lambda - \tilde{\lambda} + (\tilde{\lambda}^2 - \lambda^2)c_2 \\
&= (\lambda - \tilde{\lambda})\bigl(1 - (\lambda + \tilde{\lambda})c_2\bigr)
\end{aligned}
$$
이다. 기울기 등식에 의해 $(\lambda + \tilde{\lambda})c_2 = 1$이므로 $U = 0$이고 $D = 0$이다. 이것이 $y_4$의 식이다.

**2의 증명.** 세 점을 $P_3$, $P_2$, $P_1$의 순서로 놓고 (1)을 쓴다. 이때 $\lambda$의 자리에는 $\lambda(P_3, P_2)$가, $\mu$의 자리에는 $\lambda(P_2, P_1)$이 온다. 기울기 보조정리의 (3)에 의해 이 둘은 각각 $\mu$와 $\lambda$이다. 따라서 $c_1$, $c_2$의 자리에는
$$
\begin{aligned}
\frac{x_3\lambda - x_1\mu}{x_3 - x_1} &= c_1, \\[1ex]
\frac{\mu - \lambda}{x_3 - x_1} &= c_2
\end{aligned}
$$
가 온다. (1)의 두 식은 $c_1$, $c_2$, $x_2$, $y_2$와 $-x_1 - x_3$으로만 되어 있으므로 $(P_3 + P_2) + P_1$의 좌표는 $(P_1 + P_2) + P_3$의 좌표와 같다.
:::

## 예시와 반례

:::example[공식과 두 번의 덧셈]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 7x + 10$에서 $P_1 = (-1, 4)$, $P_2 = (1, 2)$, $P_3 = (2, 2)$라 합시다. $\lambda = -1$, $\mu = 0$이므로
$$
\begin{aligned}
c_1 &= \frac{0 + 2}{-3} = -\frac{2}{3}, \\[1ex]
c_2 &= \frac{-1}{-3} = \frac{1}{3}
\end{aligned}
$$
입니다. 공식에서 $x_4 = 1 + 1 - 2 + 9 + 4 = 13$이고
$$
\begin{aligned}
y_4 &= -2 - 12\bigl(-\tfrac{2}{3} + \tfrac{13}{3}\bigr) \\
&= -2 - 44 = -46
\end{aligned}
$$
입니다. $13^3 - 91 + 10 = 2116 = 46^2$으로 확인됩니다.

두 순서로 직접 더해도 같습니다. $P_1 + P_2 = (1, -2)$이고 여기에 $P_3$을 더하면 기울기 $4$에서 $(13, -46)$입니다. $P_3 + P_2 = (-3, -2)$이고 여기에 $P_1$을 더하면 기울기 $\frac{4 + 2}{-1 + 3} = 3$에서 $x$좌표는 $9 + 3 + 1 = 13$, $y$좌표는 $-4 - 3 \cdot 14 = -46$입니다.
:::

:::counterexample[바깥의 두 점이 같을 때]
$P_1 = P_3$이면 $x_1 - x_3 = 0$이라 $c_1$과 $c_2$의 식을 쓸 수 없습니다. 같은 곡선에서 $P_1 = P_3 = (1, 2)$, $P_2 = (2, 2)$이면 합 자체는 있습니다. $P_1 + P_2 = (-3, -2)$이고 $(1, 2)$와의 기울기가 $1$이므로 $(P_1 + P_2) + P_3$은 $x$좌표가 $1 + 3 - 1 = 3$, $y$좌표가 $-2 - 2 = -4$인 점 $(3, -4)$입니다. 이 공식이 다루지 않을 뿐입니다.
:::

## 확인 질문

:::check[위의 예에서 $p(x) = y_2 + (x - x_2)(c_1 + c_2x)$를 구하고, 이 포물선이 $-(13, -46)$을 지나는지 확인하라.]
$p(x) = 2 + (x - 1) \cdot \frac{x - 2}{3} = \frac{x^2 - 3x + 8}{3}$입니다. $p(-1) = 4$, $p(1) = 2$, $p(2) = 2$로 세 점을 지납니다. $p(13) = \frac{169 - 39 + 8}{3} = \frac{138}{3} = 46$이므로 $(13, 46) = -(13, -46)$을 지납니다.
:::

:::check[$P_2 = P_3$이어도 (1)을 쓸 수 있는가? $P_1 = (1, 2)$, $P_2 = P_3 = (2, 2)$로 확인하라.]
쓸 수 있습니다. (G)는 $P_2 \ne P_3$을 요구하지 않습니다. $\lambda = 0$, $\mu = \frac{5}{4}$이므로 $c_1 = \frac{5/4}{-1} = -\frac{5}{4}$, $c_2 = \frac{-5/4}{-1} = \frac{5}{4}$입니다. $x_4 = -1 + \frac{16}{25} + 2 = \frac{41}{25}$이고, 직접 더하면 $(-3, -2) + (2, 2)$의 기울기 $\frac{4}{5}$에서 $\frac{16}{25} + 3 - 2 = \frac{41}{25}$로 같습니다.
:::
