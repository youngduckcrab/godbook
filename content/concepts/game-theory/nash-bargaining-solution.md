---
title: 내시 협상 해
title_en: The Nash Bargaining Solution
aliases: [내시 협상해, 협상 문제, 내시 곱, bargaining problem, Nash bargaining solution, Nash product, disagreement point]
kind: definition
field: game-theory
msc: ["91A12", "91B26"]
level: undergrad
summary: 두 사람이 함께 고를 수 있는 이득의 쌍 전체인 콤팩트 볼록집합과, 합의하지 못했을 때의 이득의 쌍을 협상 문제라 한다. 두 사람이 더 얻는 양의 곱을 가장 크게 하는 점이 하나뿐임을 보여 내시 협상 해를 정의하고, 일차부등식 하나로 판정하는 법과 눈금을 바꿀 때의 변화를 증명한다.
requires: [real-function-space, componentwise-order-on-rn, euclidean-metric-on-rn, convex-set, compact-space, polyhedron, closed-subset-of-compact, continuity-of-maps-into-rn, heine-borel-in-rn, continuous-image-of-compact, linear-map, order-properties-of-reals, absolute-value, coalitional-game-core]
sources:
  - ref: de-jonge-automated-negotiation
    loc: "5.6.1절 The Nash Bargaining Solution, p.184–190, 조건 C1–C5, p.187, Theorem 5.6.1, Definition 5.6.8, p.189; Definition 2.3.1, p.48"
    checked: original
    note: "출처는 제안의 집합 Ω 와 두 이득 함수로 적고, Definition 5.6.8 에서 (u₁(ω) − rv₁)·(u₂(ω) − rv₂) 를 Nash product, 이것을 가장 크게 하는 제안을 Nash Bargaining Solution 이라 한다. 이 항목의 F 는 출처의 utility space ϒ_D(p.187), d 는 두 reservation value 의 쌍에 해당한다. 조건 C2 는 제안의 집합이 콤팩트 볼록이라는 것, C3 은 두 사람의 이득이 모두 reservation value 보다 큰 제안이 있다는 것이다(Definition 2.3.1 의 부등호는 엄격하다). 출처는 최댓값을 Ω 전체 위에서 잡고, 이 항목은 F⁺ 위에서 잡는다. 반례 '두 좌표가 모두 d보다 작은 점' 은 두 말이 갈리는 경우이다. 가장 크게 하는 제안의 이득의 쌍이 모두 같다는 것은 Theorem 5.6.1 의 끝 문장에 있고 증명은 적지 않는다. p.190 은 reservation value 를 빼지 않은 곱으로 정의하면 안 된다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $x \in \mathbb{R}^2$의 성분을 $x_1$, $x_2$로 쓴다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. $x \le y$와 $x < y$는 [[componentwise-order-on-rn|성분별 순서]]의 것이다. 곧 $x < y$는 두 성분에서 모두 엄격한 부등식이다. 볼록집합은 [[convex-set]]의 것이고 콤팩트 부분집합은 [[compact-space]]의 것이다.

**협상 문제.** $F \subseteq \mathbb{R}^2$가 콤팩트 볼록집합이고 $d \in \mathbb{R}^2$이며, $d < x$인 $x \in F$가 있을 때 순서쌍 $(F, d)$를 **협상 문제**(bargaining problem)라 한다. $d$는 $F$의 원소가 아니어도 된다. 이때
$$
F^+_d = \{x \in F : d \le x\}
$$
로 쓴다. $F^+_d$는 공집합이 아니다.

**곱.** $x \in \mathbb{R}^2$에 대하여
$$
\Pi_d(x) = (x_1 - d_1)(x_2 - d_2)
$$
로 쓴다.

아래에서 $(F, d)$는 협상 문제이다. 다음이 성립한다.

1. (최대점은 하나뿐) 모든 $x \in F^+_d$에서 $\Pi_d(x) \le \Pi_d(z)$인 $z \in F^+_d$가 있고 하나뿐이다. 이 $z$를 $(F, d)$의 **내시 협상 해**(Nash bargaining solution)라 하고 $\operatorname{Nb}(F, d)$로 쓴다. $d < \operatorname{Nb}(F, d)$이다.
2. (판정) $z \in F$이고 $d < z$이면 다음 셋은 서로 같은 말이다.
   - (a) $z = \operatorname{Nb}(F, d)$이다.
   - (b) $F$의 모든 $x$에서
     $$
     \frac{x_1 - d_1}{z_1 - d_1} + \frac{x_2 - d_2}{z_2 - d_2} \le 2
     $$
     이다. 여기서 $x$는 $F^+_d$의 원소가 아니어도 된다.
   - (c) $F^+_d$의 모든 $x$에서 (b)의 부등식이 성립한다.
3. (더 큰 점이 없다) $x \in F$이고 $\operatorname{Nb}(F, d) \le x$이면 $x = \operatorname{Nb}(F, d)$이다.
4. (눈금 바꾸기) $a_1, a_2 > 0$과 $b_1, b_2$가 실수이고 $\tau : \mathbb{R}^2 \to \mathbb{R}^2$가 $\tau(x) = (a_1x_1 + b_1,\ a_2x_2 + b_2)$라 하자. $(\tau(F), \tau(d))$는 협상 문제이고
   $$
   \begin{aligned}
   &\operatorname{Nb}(\tau(F), \tau(d)) \\
   &\quad = \tau(\operatorname{Nb}(F, d))
   \end{aligned}
   $$
   이다.
5. (삼각형) $a_1, a_2, c$가 양수이고
   $$
   \begin{aligned}
   F = \{x \in \mathbb{R}^2 : {}&x \ge 0, \\
   &a_1x_1 + a_2x_2 \le c\}
   \end{aligned}
   $$
   이면 $(F, 0)$은 협상 문제이고 $\operatorname{Nb}(F, 0) = \bigl(\frac{c}{2a_1}, \frac{c}{2a_2}\bigr)$이다.
:::

:::english
$\mathbb{R}^2$ is that of the entry on spaces of real-valued functions, and we write $x_1$, $x_2$ for the coordinates of $x \in \mathbb{R}^2$. We give $\mathbb{R}^2$ the Euclidean metric and its metric topology. The relations $x \le y$ and $x < y$ are those of the componentwise order; that is, $x < y$ means strict inequality in both coordinates.

**Bargaining problems.** If $F \subseteq \mathbb{R}^2$ is a compact convex set, $d \in \mathbb{R}^2$, and there is $x \in F$ with $d < x$, then the ordered pair $(F, d)$ is called a **bargaining problem**. The point $d$ need not be an element of $F$. We then write
$$
F^+_d = \{x \in F : d \le x\}.
$$
The set $F^+_d$ is nonempty.

**The product.** For $x \in \mathbb{R}^2$ we write
$$
\Pi_d(x) = (x_1 - d_1)(x_2 - d_2).
$$

Below, $(F, d)$ is a bargaining problem. The following hold.

1. (The maximum point is unique) There is exactly one $z \in F^+_d$ such that $\Pi_d(x) \le \Pi_d(z)$ for every $x \in F^+_d$. This $z$ is called the **Nash bargaining solution** of $(F, d)$ and is written $\operatorname{Nb}(F, d)$. We have $d < \operatorname{Nb}(F, d)$.
2. (Criterion) If $z \in F$ and $d < z$, the following three statements are equivalent.
   - (a) $z = \operatorname{Nb}(F, d)$.
   - (b) For every $x$ in $F$
     $$
     \frac{x_1 - d_1}{z_1 - d_1} + \frac{x_2 - d_2}{z_2 - d_2} \le 2.
     $$
     Here $x$ need not be an element of $F^+_d$.
   - (c) The inequality in (b) holds for every $x$ in $F^+_d$.
3. (No larger point) If $x \in F$ and $\operatorname{Nb}(F, d) \le x$, then $x = \operatorname{Nb}(F, d)$.
4. (Change of scale) Let $a_1, a_2 > 0$ and $b_1, b_2$ be real numbers, and let $\tau : \mathbb{R}^2 \to \mathbb{R}^2$ be $\tau(x) = (a_1x_1 + b_1,\ a_2x_2 + b_2)$. Then $(\tau(F), \tau(d))$ is a bargaining problem and
   $$
   \begin{aligned}
   &\operatorname{Nb}(\tau(F), \tau(d)) \\
   &\quad = \tau(\operatorname{Nb}(F, d)).
   \end{aligned}
   $$
5. (Triangles) If $a_1, a_2, c$ are positive and
   $$
   \begin{aligned}
   F = \{x \in \mathbb{R}^2 : {}&x \ge 0, \\
   &a_1x_1 + a_2x_2 \le c\},
   \end{aligned}
   $$
   then $(F, 0)$ is a bargaining problem and $\operatorname{Nb}(F, 0) = \bigl(\frac{c}{2a_1}, \frac{c}{2a_2}\bigr)$.
:::

## 직관

$F$의 점 하나는 두 사람이 함께 고를 수 있는 결과이고, 좌표는 그 결과에서 두 사람이 얻는 이득이라고 읽을 수 있습니다. $d$는 합의하지 못했을 때 두 사람이 얻는 이득입니다. $d < x$인 $x \in F$가 있다는 조건은 둘 다 $d$보다 많이 얻는 합의가 적어도 하나 있다는 말입니다. [[coalitional-game-core|협조 게임]]에서는 나눌 값이 수 하나였지만, 여기서는 한 사람이 내놓은 것과 다른 사람이 얻는 것의 비가 자리마다 달라도 됩니다.

$\Pi_d(x)$는 $d$와 $x$를 마주 보는 두 꼭짓점으로 하는 직사각형의 넓이입니다. (1)은 $F$ 안에서 이 직사각형을 가장 크게 하는 점이 하나라는 말입니다. 이때 볼록하다는 가정은 하나뿐임을 보이는 데 쓰입니다. $d$보다 두 좌표가 모두 크고 곱이 같은 서로 다른 두 점의 중점은 곱이 더 크기 때문입니다. (2)의 (a) ⇒ (b)도 볼록하다는 가정을 씁니다.

(2)의 부등식은 직선으로 읽힙니다. 곱이 일정한 곡선에 $z$에서 접하는 직선이 바로 부등식을 등식으로 바꾼 것이고, (b)는 $F$ 전체가 이 직선의 한쪽에 있다는 말입니다. 그래서 $F$의 점을 모두 곱해 보지 않고도 일차부등식 하나로 $z$가 답인지 확인할 수 있습니다. $z$의 두 좌표가 $d$보다 얼마나 큰지를 $1$로 삼아 재면 부등식은 "두 좌표의 합이 $2$ 이하"입니다.

"내시 협상 해"의 해는 방정식의 해가 아니라 협상 문제마다 하나씩 정해 준 점의 이름입니다. 전략형 게임의 내시 균형과도 다른 말입니다.

## 증명

:::idea
(1)의 존재는 콤팩트 집합 위의 연속함수의 최댓값이고, 유일성은 중점의 곱을 계산해 얻는다. (2)의 (a) ⇒ (b)는 부등식을 어기는 점 쪽으로 $z$에서 조금만 움직이면 곱이 커진다는 것이다. (c) ⇒ (a)는 합이 $2$ 이하인 음이 아닌 두 수의 곱이 $1$ 이하라는 것이다.
:::

:::hint
$x$와 $y$가 모두 최댓값을 준다고 하고 중점의 곱에서 $\Pi_d(x)$를 빼 보세요. $\Pi_d(x) = \Pi_d(y)$를 쓰면 네 항이 두 인수의 곱이 됩니다.
:::

:::hint
(2)의 (a) ⇒ (b)에서 $p_i = \frac{x_i - d_i}{z_i - d_i}$로 두고 $(1 - t)z + tx$의 곱을 $\Pi_d(z)$로 나누어 보세요.
:::

:::proof
**(1).** *있다.* $\{x \in \mathbb{R}^2 : d \le x\}$는 부등식 $-x_1 \le -d_1$, $-x_2 \le -d_2$의 해 전체이므로 [[polyhedron|다면체]]이고, 그 항목의 (5)에 의해 볼록이고 닫힌집합이다. $F^+_d$는 $F$와 이 집합의 교집합이므로 [[closed-subset-of-compact|콤팩트 집합과 닫힌집합의 교집합]]으로서 콤팩트이고, [[convex-set|볼록집합]]의 (2)의 (ii)에 의해 볼록이다. 좌표 함수가 연속이고 상수함수와 합과 곱이 연속성을 지키므로([[continuity-of-maps-into-rn]]의 (2)와 (4)) $\Pi_d$는 $\mathbb{R}^2$에서 연속이고, 그 항목의 (5)에 의해 $F^+_d$로 제한해도 연속이다. $F^+_d \ne \emptyset$이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 최댓값을 주는 $z \in F^+_d$가 있다.

*$d < z$이다.* $d < x$인 $x \in F$는 $F^+_d$의 원소이고 $\Pi_d(x) > 0$이므로 $\Pi_d(z) > 0$이다. $z_1 - d_1$과 $z_2 - d_2$는 $0$ 이상이고 곱이 양수이므로 둘 다 양수이다.

*하나뿐이다.* $x, y \in F^+_d$가 모두 최댓값을 주고 $x \ne y$라 하자. $P = \Pi_d(x) = \Pi_d(y)$로 두고
$$
\begin{aligned}
&a = x_1 - d_1, \quad b = x_2 - d_2, \\
&a' = y_1 - d_1, \quad b' = y_2 - d_2
\end{aligned}
$$
라 하자. 위에서 보인 대로 네 수는 모두 양수이고 $ab = a'b' = P$이다. $a = a'$이면 $b = b'$이 되어 $x = y$이므로 $a \ne a'$이다. $a > a'$이면 $ab = a'b'$에서 $b < b'$이고, $a < a'$이면 $b > b'$이다. 어느 경우에나 $(a - a')(b - b') < 0$이다. $x$와 $y$의 중점 $m = \frac{1}{2}x + \frac{1}{2}y$는 $F^+_d$가 볼록이므로 $F^+_d$의 원소이고
$$
\begin{aligned}
&4\bigl(\Pi_d(m) - P\bigr) \\
&= (a + a')(b + b') - 2ab - 2a'b' \\
&= -(a - a')(b - b') > 0
\end{aligned}
$$
이다. $\Pi_d(m) > P$이므로 $P$가 최댓값이라는 것과 어긋난다.

**(2).** $x \in F$에 대하여 $p_i = \frac{x_i - d_i}{z_i - d_i}$($i = 1, 2$)로 둔다. $z_i - d_i > 0$이고 $\Pi_d(x) = p_1p_2\,\Pi_d(z)$이며 $\Pi_d(z) > 0$이다. (b)의 부등식은 $p_1 + p_2 \le 2$이다. $x \in F^+_d$인 것은 정확히 $p_1, p_2 \ge 0$일 때이다.

*(a) ⇒ (b).* $x \in F$이고 $s = p_1 + p_2 - 2 > 0$이라 하자. $x \in F^+_d$라고 가정하지 않는다. $q = (p_1 - 1)(p_2 - 1)$로 두고
$$
\begin{aligned}
&A = 1 + |p_1 - 1| + |p_2 - 1|, \\
&t = \min\Bigl\{\frac{1}{A},\ \frac{s}{1 + |q|}\Bigr\}
\end{aligned}
$$
라 하자. $0 < t \le 1$이고, $t|p_i - 1| < 1$($i = 1, 2$)이며 $t|q| < s$이다. $F$가 볼록이므로 $y = (1 - t)z + tx \in F$이고
$$
\frac{y_i - d_i}{z_i - d_i} = 1 + t(p_i - 1) > 0
$$
이다. 따라서 $d < y$이고 $y \in F^+_d$이다. 그런데
$$
\begin{aligned}
\frac{\Pi_d(y)}{\Pi_d(z)} &= \bigl(1 + t(p_1 - 1)\bigr) \\
&\quad \cdot \bigl(1 + t(p_2 - 1)\bigr) \\
&= 1 + t(s + tq) > 1
\end{aligned}
$$
이므로 $z$가 최댓값을 준다는 (a)와 어긋난다.

*(b) ⇒ (c).* $F^+_d \subseteq F$이다.

*(c) ⇒ (a).* $x \in F^+_d$라 하자. $p_1, p_2 \ge 0$이고 $p_1 + p_2 \le 2$이므로
$$
\begin{aligned}
4p_1p_2 &= (p_1 + p_2)^2 - (p_1 - p_2)^2 \\
&\le 4
\end{aligned}
$$
이다. 따라서 $\Pi_d(x) = p_1p_2\,\Pi_d(z) \le \Pi_d(z)$이다. $z \in F^+_d$이므로 (1)의 유일성에 의해 $z = \operatorname{Nb}(F, d)$이다.

**(3).** $z = \operatorname{Nb}(F, d)$라 하면 (1)에 의해 $d < z$이다. $z \le x$이면 (2)의 $p_1$, $p_2$는 $1$ 이상이고, (2)의 (b)에 의해 합이 $2$ 이하이므로 둘 다 $1$이다. 곧 $x = z$이다.

**(4).** $x$를 $(a_1x_1, a_2x_2)$로 보내는 함수는 [[linear-map|선형사상]]이므로 볼록집합의 (2)의 (iii)과 (iv)에 의해 $\tau(F)$는 볼록이다. 성분 함수가 연속이므로 $\tau$는 연속이고([[continuity-of-maps-into-rn]]의 (1)), [[continuous-image-of-compact|콤팩트 집합의 연속 상]]으로서 $\tau(F)$는 콤팩트이다. $a_1, a_2 > 0$이므로 $x \le y$인 것은 정확히 $\tau(x) \le \tau(y)$일 때이고, $x < y$인 것은 정확히 $\tau(x) < \tau(y)$일 때이다. 따라서 $(\tau(F), \tau(d))$는 협상 문제이고 $\tau(F)^+_{\tau(d)} = \tau(F^+_d)$이다. 모든 $x$에서
$$
\Pi_{\tau(d)}(\tau(x)) = a_1a_2\,\Pi_d(x)
$$
이고 $a_1a_2 > 0$이므로, $\operatorname{Nb}(F, d)$의 상이 $\tau(F)^+_{\tau(d)}$에서 최댓값을 준다. (1)의 유일성에 의해 그것이 $\operatorname{Nb}(\tau(F), \tau(d))$이다.

**(5).** $F$는 일차부등식 셋의 해 전체이므로 다면체이고, 볼록이고 닫혀 있다. $x \in F$이면 $0 \le x_1 \le \frac{c}{a_1}$, $0 \le x_2 \le \frac{c}{a_2}$이므로 $F$는 유계이고, 하이네–보렐 정리의 (3)에 의해 콤팩트이다. $z = \bigl(\frac{c}{2a_1}, \frac{c}{2a_2}\bigr)$은 $0 < z$이고 $a_1z_1 + a_2z_2 = c$이므로 $F$의 원소이다. 따라서 $(F, 0)$은 협상 문제이다. 모든 $x \in F$에서
$$
\frac{x_1}{z_1} + \frac{x_2}{z_2} = \frac{2(a_1x_1 + a_2x_2)}{c} \le 2
$$
이므로 (2)에 의해 $z = \operatorname{Nb}(F, 0)$이다.
:::

## 예시와 반례

:::example[부등식 x₁ + 2x₂ ≤ 4로 정한 삼각형]
(5)에서 $a_1 = 1$, $a_2 = 2$, $c = 4$이면 $\operatorname{Nb}(F, 0) = (2, 1)$이고 곱은 $2$입니다. 꼭짓점 $(4, 0)$과 $(0, 2)$를 잇는 변의 중점입니다.
:::

:::example[직사각형]
$F = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 2\}$이고 $d = 0$이면 $\operatorname{Nb}(F, 0) = (1, 2)$입니다. 모든 $x \in F$에서 $\frac{x_1}{1} + \frac{x_2}{2} \le 2$이기 때문입니다. 두 사람이 모두 가장 많이 얻는 점이 $F$ 안에 있으면 그 점이 답입니다.
:::

:::example[d가 F 밖에 있는 선분]
$F$가 $(1, 3)$과 $(3, 1)$을 잇는 선분이고 $d = 0$이라 합시다. $d \notin F$이지만 $(F, d)$는 협상 문제이고 $F^+_d = F$입니다. $F$의 점에서 $x_1 + x_2 = 4$이므로 $z = (2, 2)$에서 (b)의 부등식의 왼쪽은 늘 $\frac{4}{2} = 2$입니다. 따라서 $\operatorname{Nb}(F, 0) = (2, 2)$입니다.
:::

:::counterexample[두 좌표가 모두 d보다 작은 점]
$F = \{x \in \mathbb{R}^2 : -3 \le x_1 \le 1,\ -3 \le x_2 \le 1\}$이고 $d = 0$이면 $\operatorname{Nb}(F, 0) = (1, 1)$이고 $\Pi_0(1, 1) = 1$입니다. 그런데 $\Pi_0(-3, -3) = 9$입니다. 음수 둘의 곱이 양수이기 때문입니다. 곱의 최댓값을 $F$ 전체에서 찾으면 다른 점이 나오므로 $F^+_d$로 좁혀야 합니다. (2)의 (b)는 이 점에서도 성립합니다. 왼쪽이 $-6$입니다.
:::

:::counterexample[볼록하지 않은 집합]
$F$가 직사각형 $0 \le x_1 \le 1$, $0 \le x_2 \le 2$와 직사각형 $0 \le x_1 \le 2$, $0 \le x_2 \le 1$의 합집합이고 $d = 0$이면, $F$는 콤팩트이지만 볼록하지 않습니다. 두 점 $(1, 2)$와 $(2, 1)$이 모두 곱의 최댓값 $2$를 줍니다. 두 점의 중점 $\bigl(\frac{3}{2}, \frac{3}{2}\bigr)$은 $F$의 원소가 아닙니다.
:::

:::counterexample[둘 다 d보다 많이 얻는 점이 없을 때]
$F$가 $(0, 0)$과 $(1, 0)$을 잇는 선분이고 $d = 0$이면 $F$의 모든 점에서 곱이 $0$이므로 최댓값을 주는 점이 하나가 아닙니다. $d < x$인 $x \in F$가 없어서 이 $(F, d)$는 협상 문제가 아닙니다.
:::

## 확인 질문

:::check[(2)에서 $d < z$ 대신 $d \le z$만 가정하면 어떻게 됩니까?]
$z_1 = d_1$이나 $z_2 = d_2$이면 부등식의 분모가 $0$이 되어 식이 뜻을 갖지 않습니다. 그런 $z$는 곱이 $0$이고, (1)에 의해 내시 협상 해가 아닙니다.
:::

:::check[$d$를 바꾸면 내시 협상 해도 바뀝니까?]
바뀔 수 있습니다. $F$가 $x \ge 0$, $x_1 + x_2 \le 2$로 정한 삼각형이면 $\operatorname{Nb}(F, 0) = (1, 1)$입니다. $d = (1, 0)$이면 $z = \bigl(\frac{3}{2}, \frac{1}{2}\bigr)$에서 (b)의 왼쪽은 $2(x_1 - 1) + 2x_2 \le 2$이므로 답은 $\bigl(\frac{3}{2}, \frac{1}{2}\bigr)$입니다. 첫째 사람이 합의 없이 얻는 이득이 커지자 답의 첫째 좌표도 커졌습니다.
:::

:::check[$F$에서 $F^+_d$에 들지 않는 점을 모두 버려도 답이 같습니까?]
같습니다. $F^+_d$는 콤팩트 볼록집합이고 $d < x$인 점을 원소로 가지므로 $(F^+_d, d)$도 협상 문제이고, $(F^+_d)^+_d = F^+_d$입니다. (1)의 정의는 $F^+_d$만 봅니다. (2)에서 (b)와 (c)가 같은 말인 것도 이것과 맞습니다.
:::
