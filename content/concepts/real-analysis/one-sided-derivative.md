---
title: 한쪽 미분계수
title_en: One-Sided Derivative
aliases: [오른쪽 미분계수, 왼쪽 미분계수, 우미분계수, 좌미분계수, one-sided derivative, right-hand derivative, left-hand derivative]
kind: definition
field: real-analysis
msc: ["26A24"]
level: undergrad
summary: 구간 위의 함수의 차분몫이 한쪽에서 수렴할 때 그 한쪽 극한을 한쪽 미분계수라 한다. 안쪽 점에서 미분가능한 것은 두 한쪽 미분계수가 있고 같을 때이고, 구간의 끝점에서는 이 사이트의 미분계수가 곧 한쪽 미분계수라는 것, 반쪽 구간으로 제한한 함수의 미분계수와 같다는 것, 한쪽 미분가능하면 그쪽에서 함숫값으로 수렴한다는 것을 증명한다.
requires: [subset, set-operations, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, interval, real-valued-function, cluster-point, limit-of-a-function, derivative, one-sided-limit, limit-and-one-sided-limits]
sources:
  - ref: trench-real-analysis
    loc: "2.3 Differentiable Functions of One Variable, 소절 One-Sided Derivatives, trench_real_analysis.tex:6152–6175, Example 2.3.4 와 그 뒤 문단, tex:6177–6212, Definition 2.3.6, tex:6214–6224; 같은 절 Example 2.3.1, tex:5837–5856, Example 2.3.2, tex:5981–6018"
    checked: original
    note: "출처는 f 가 [x_0, b) 에서 정의되어 있으면 오른쪽 미분계수 f′₊(x_0) 를 차분몫의 오른쪽 극한으로, (a, x_0] 에서 정의되어 있으면 왼쪽 미분계수 f′₋(x_0) 를 왼쪽 극한으로 정의하고(tex:6152–6167), Theorem 2.1.6 에 의해 f 가 x_0 에서 미분가능한 것은 정확히 두 한쪽 미분계수가 있고 같을 때라고 적는다(tex:6168–6173). 이 항목의 정의와 (2)가 그것이고, 기호 f′₊, f′₋ 도 출처의 것이다. 출처의 미분계수(Definition 2.3.1, tex:5773)는 정의역의 안쪽 점에서만 정의되고, 출처는 Definition 2.3.6 (a)(tex:6214–6219)에서 'f 가 [a, b] 에서 미분가능하다'를 (a, b) 에서 미분가능하고 f′₊(a), f′₋(b) 가 있다는 것으로 정의한다. 이 사이트의 derivative 는 구간의 끝점에서도 미분계수를 정의하므로, (3)이 출처의 정의와 이 사이트의 정의가 같은 것을 말한다는 것을 보인다. (4)는 안쪽 점에서는 출처의 같은 문장(tex:6168–6173)의 'in which case f′(x_0) = f′₊(x_0) = f′₋(x_0)' 이다. 예시 '0 에서 꺾인 함수의 두 한쪽 미분계수'는 0 의 양쪽에서 다른 식으로 정한 함수의 두 한쪽 미분계수를 차분몫의 한쪽 극한으로 구한다는 점에서 출처 Example 2.3.4(tex:6177–6201)와 같은 발상이다. 예시 '반쪽 구간으로 제한한 절댓값 함수'의 함수 |x| 는 출처 Example 2.3.2 와 같은 대상이고, 출처는 그 0 에서의 두 한쪽 미분계수가 1, −1 이라고 적는다(tex:6175). 확인 질문 'f(x) = x x x 로 정한 f : [0, 2] → ℝ 의 2 에서의 왼쪽 미분계수는 무엇인가?'는 x − x_0 을 묶어 내어 차분몫을 다항식으로 바꾼다는 점에서 출처 Example 2.3.1(tex:5837–5856, xⁿ 의 미분계수)과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: 3.1.4절 Definition 3.1.16 뒤 문단 (p.119); 4.1.1절 Definition 4.1.1 (p.155), Example 4.1.2, 4.1.5 (p.156–157)
    checked: original
    note: "출처의 Definition 4.1.1 은 구간 I, f : I → ℝ, c ∈ I 에 대하여 차분몫의 x → c 극한으로 미분계수를 정의하므로 c 가 I 의 끝점이면 그 극한은 한쪽에서만 다가가는 극한이다. 이 사이트의 derivative 가 이 정의를 따른다. 출처는 한쪽 미분계수라는 이름을 쓰지 않는다(검색어 one-sided derivative, right-hand derivative, left-hand derivative, derivative from the right, 책 전체). 반례 '계단함수의 0 에서의 한쪽 미분계수'의 함수 H 는 출처 p.119 가 한쪽 극한은 있고 극한은 없는 예로 드는 함수(x < 0 이면 1, x ≥ 0 이면 0)에서 두 값 0, 1 을 바꾼 꼴이다. 예시 '반쪽 구간으로 제한한 절댓값 함수'는 출처 Example 4.1.5(p.157)가 |x| 의 0 에서의 차분몫이 x > 0 이면 1, x < 0 이면 −1 이라고 적는 것과 같은 계산을 쓴다. 확인 질문 'f(x) = x x x 로 정한 f : [0, 2] → ℝ 의 2 에서의 왼쪽 미분계수는 무엇인가?'는 출처 Example 4.1.2(p.156)가 x² 의 차분몫을 x + c 로 바꾸는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 경계 경우의 설명 문장, 출처 줄 범위, 넓은 줄 수식을 고쳤다"
added: 2026-11-29
---

:::statement
구간은 [[interval]]의 것이고, 차분몫 $q_c$, 미분가능, 미분계수 $f'(c)$는 [[derivative]]의 것이다. 집합 $A_{<c}$, $A_{>c}$, 왼쪽·오른쪽에서 수렴한다는 것과 기호 $\lim_{x \to c^-}$, $\lim_{x \to c^+}$는 [[one-sided-limit|한쪽 극한]]의 것이고, 최솟값과 최댓값은 [[upper-bound-and-supremum]]의 것이다. $I$를 구간, $f : I \to \mathbb{R}$를 $I$ 위의 실함수, $c$를 $I$의 원소라 하고, $q_c : I - \{c\} \to \mathbb{R}$를 $f$의 $c$에서의 차분몫이라 하자.

**한쪽 미분계수.** $c < y$인 $I$의 원소 $y$가 있을 때, 곧 $c$가 $I$의 최댓값이 아닐 때, $f$가 $c$에서 **오른쪽 미분가능하다**(differentiable from the right at $c$)는 것은 정확히 $q_c$가 $c$에서 오른쪽에서 수렴할 때이다. 이때 오른쪽 극한
$$
\begin{aligned}
f'_+(c) &= \lim_{x \to c^+} q_c(x) \\
&= \lim_{x \to c^+} \frac{f(x) - f(c)}{x - c}
\end{aligned}
$$
를 $f$의 $c$에서의 **오른쪽 미분계수**(right-hand derivative)라 한다. $y < c$인 $I$의 원소 $y$가 있을 때, 곧 $c$가 $I$의 최솟값이 아닐 때, $f$가 $c$에서 **왼쪽 미분가능하다**는 것은 정확히 $q_c$가 $c$에서 왼쪽에서 수렴할 때이고, 이때 왼쪽 극한 $f'_-(c) = \lim_{x \to c^-} q_c(x)$를 **왼쪽 미분계수**(left-hand derivative)라 한다. 둘을 **한쪽 미분계수**(one-sided derivative)라 한다. $c$가 $I$의 최댓값이면 오른쪽에 대하여, 최솟값이면 왼쪽에 대하여 이 말과 기호를 쓰지 않고, 한쪽에서 미분가능하지 않으면 그쪽의 기호를 쓰지 않는다. 이 정의에서 $c$는 아래 (1)에 의해 $q_c$의 정의역의 그쪽 집합의 집적점이다.

다음이 성립한다.

1. (차분몫의 정의역의 한쪽) $(I - \{c\})_{<c} = I_{<c}$이고 $(I - \{c\})_{>c} = I_{>c}$이다. $c < y$인 $y \in I$가 있으면 $c$는 $I_{>c}$의 집적점이고, $y < c$인 $y \in I$가 있으면 $c$는 $I_{<c}$의 집적점이다.
2. (안쪽 점) $x < c < y$인 $I$의 원소 $x$, $y$가 있다고 하자. $f$가 $c$에서 미분가능한 것은 정확히 $f$가 $c$에서 왼쪽 미분가능하고 오른쪽 미분가능하며 $f'_-(c) = f'_+(c)$일 때이고, 이때 $f'(c) = f'_-(c) = f'_+(c)$이다.
3. (끝점) $c$가 $I$의 최솟값이면, $f$가 $c$에서 미분가능한 것은 정확히 $f$가 $c$에서 오른쪽 미분가능할 때이고, 이때 $f'(c) = f'_+(c)$이다. $c$가 $I$의 최댓값이면, $f$가 $c$에서 미분가능한 것은 정확히 왼쪽 미분가능할 때이고, 이때 $f'(c) = f'_-(c)$이다. 따라서 $a < b$이고 $f : [a, b] \to \mathbb{R}$이면, $f$가 미분가능한 함수인 것은 정확히 $f$가 열린구간 $(a, b)$에서 미분가능하고 $a$에서 오른쪽 미분가능하며 $b$에서 왼쪽 미분가능할 때이고, 이때 $f'(a) = f'_+(a)$, $f'(b) = f'_-(b)$이다.
4. (미분가능하면 한쪽 미분계수도) $f$가 $c$에서 미분가능하면, $c$가 $I$의 최댓값이 아닐 때 $f$는 $c$에서 오른쪽 미분가능하고 $f'_+(c) = f'(c)$이며, $c$가 $I$의 최솟값이 아닐 때 $f$는 $c$에서 왼쪽 미분가능하고 $f'_-(c) = f'(c)$이다.
5. (반쪽 구간으로 제한하기) $c$가 $I$의 최댓값이 아니라 하고 $J = \{x \in I : c \le x\}$로 두자. 그러면 $J$는 구간이고 $c$는 $J$의 최솟값이며 $J - \{c\} = I_{>c}$이다. $f$가 $c$에서 오른쪽 미분가능한 것은 정확히 제한 $f|_J : J \to \mathbb{R}$가 $c$에서 미분가능할 때이고, 이때 $f'_+(c) = (f|_J)'(c)$이다. $c$가 $I$의 최솟값이 아니면, $J' = \{x \in I : x \le c\}$에 대하여 같은 꼴로 $J'$은 구간이고 $c$는 $J'$의 최댓값이며 $J' - \{c\} = I_{<c}$이고, $f$가 $c$에서 왼쪽 미분가능한 것은 정확히 $f|_{J'}$이 $c$에서 미분가능할 때이며, 이때 $f'_-(c) = (f|_{J'})'(c)$이다.
6. (한쪽 미분가능하면 그쪽에서 $f(c)$로 수렴) $f$가 $c$에서 오른쪽 미분가능하면 $f$는 $c$에서 오른쪽에서 $f(c)$로 수렴하고, 왼쪽 미분가능하면 왼쪽에서 $f(c)$로 수렴한다.
:::

:::english
Intervals are as in [[interval]]; the difference quotient $q_c$, differentiability and the derivative $f'(c)$ are as in [[derivative]]. The sets $A_{<c}$, $A_{>c}$, convergence from the left and from the right, and the symbols $\lim_{x \to c^-}$, $\lim_{x \to c^+}$ are as in [[one-sided-limit]]; minimum and maximum are as in [[upper-bound-and-supremum]]. Let $I$ be an interval, $f : I \to \mathbb{R}$ a real-valued function on $I$, $c$ an element of $I$, and $q_c : I - \{c\} \to \mathbb{R}$ the difference quotient of $f$ at $c$.

**One-sided derivatives.** When there is an element $y$ of $I$ with $c < y$, that is, when $c$ is not the maximum of $I$, we say $f$ is **differentiable from the right at $c$** exactly when $q_c$ converges from the right at $c$. Then the right-hand limit
$$
\begin{aligned}
f'_+(c) &= \lim_{x \to c^+} q_c(x) \\
&= \lim_{x \to c^+} \frac{f(x) - f(c)}{x - c}
\end{aligned}
$$
is called the **right-hand derivative** of $f$ at $c$. When there is an element $y$ of $I$ with $y < c$, that is, when $c$ is not the minimum of $I$, we say $f$ is **differentiable from the left at $c$** exactly when $q_c$ converges from the left at $c$, and then the left-hand limit $f'_-(c) = \lim_{x \to c^-} q_c(x)$ is called the **left-hand derivative**. Both are called **one-sided derivatives**. If $c$ is the maximum of $I$, these words and symbols are not used for the right, and if $c$ is the minimum, not for the left; if $f$ is not differentiable from a side, the symbol for that side is not used. In this definition, by (1) below, $c$ is a cluster point of the corresponding one-sided set of the domain of $q_c$.

The following hold.

1. (The sides of the domain of the difference quotient) $(I - \{c\})_{<c} = I_{<c}$ and $(I - \{c\})_{>c} = I_{>c}$. If there is $y \in I$ with $c < y$, then $c$ is a cluster point of $I_{>c}$; if there is $y \in I$ with $y < c$, then $c$ is a cluster point of $I_{<c}$.
2. (Interior points) Suppose there are elements $x$, $y$ of $I$ with $x < c < y$. Then $f$ is differentiable at $c$ exactly when $f$ is differentiable from the left and from the right at $c$ and $f'_-(c) = f'_+(c)$, and in that case $f'(c) = f'_-(c) = f'_+(c)$.
3. (Endpoints) If $c$ is the minimum of $I$, then $f$ is differentiable at $c$ exactly when $f$ is differentiable from the right at $c$, and then $f'(c) = f'_+(c)$. If $c$ is the maximum of $I$, then $f$ is differentiable at $c$ exactly when it is differentiable from the left at $c$, and then $f'(c) = f'_-(c)$. Hence, if $a < b$ and $f : [a, b] \to \mathbb{R}$, then $f$ is a differentiable function exactly when $f$ is differentiable on the open interval $(a, b)$, differentiable from the right at $a$ and differentiable from the left at $b$, and then $f'(a) = f'_+(a)$ and $f'(b) = f'_-(b)$.
4. (Differentiability gives the one-sided derivatives) If $f$ is differentiable at $c$, then when $c$ is not the maximum of $I$, $f$ is differentiable from the right at $c$ with $f'_+(c) = f'(c)$, and when $c$ is not the minimum of $I$, $f$ is differentiable from the left at $c$ with $f'_-(c) = f'(c)$.
5. (Restricting to a half interval) Suppose $c$ is not the maximum of $I$ and let $J = \{x \in I : c \le x\}$. Then $J$ is an interval, $c$ is the minimum of $J$, and $J - \{c\} = I_{>c}$. The function $f$ is differentiable from the right at $c$ exactly when the restriction $f|_J : J \to \mathbb{R}$ is differentiable at $c$, and then $f'_+(c) = (f|_J)'(c)$. If $c$ is not the minimum of $I$, then for $J' = \{x \in I : x \le c\}$, in the same way $J'$ is an interval, $c$ is the maximum of $J'$, $J' - \{c\} = I_{<c}$, and $f$ is differentiable from the left at $c$ exactly when $f|_{J'}$ is differentiable at $c$, in which case $f'_-(c) = (f|_{J'})'(c)$.
6. (One-sided differentiability gives convergence to $f(c)$ from that side) If $f$ is differentiable from the right at $c$, then $f$ converges to $f(c)$ from the right at $c$; if it is differentiable from the left, then it converges to $f(c)$ from the left at $c$.
:::

## 직관

미분계수는 $c$ 가까이에서 그은 할선의 기울기 $q_c(x)$가 어디로 모이는지를 묻습니다. 한쪽 미분계수는 그 할선을 $c$의 오른쪽 점으로만, 또는 왼쪽 점으로만 그어 봅니다. 산길을 걸으며 경사를 재는 사람에 비유하면, 오른쪽 미분계수는 앞으로 내디딜 길의 경사이고 왼쪽 미분계수는 걸어온 길의 경사입니다. 고갯마루처럼 꺾인 곳에서는 두 경사가 다를 수 있고, 그러면 그 점의 미분계수는 없습니다((2)). 비유가 맞지 않는 곳은, 경사가 한 점의 값이 아니라 할선 기울기의 극한이라는 것입니다.

이 사이트의 [[derivative|미분계수]]는 구간의 끝점에서도 정의되어 있습니다. 끝점에서는 차분몫의 정의역이 한쪽에만 있으므로, 그 미분계수는 처음부터 한쪽 미분계수였습니다((3)). 그래서 이 항목은 새로운 미분계수를 하나 더 만드는 것이 아니라, 이미 있던 정의를 한쪽씩 나누어 부를 이름을 주는 것입니다. 안쪽 점에서는 반쪽 구간으로 제한한 함수의 미분계수가 한쪽 미분계수입니다((5)).

## 성질의 증명

:::proof
(K…)는 [[real-number-arithmetic]], (W…)는 [[real-order-axioms]]의 진술이다. "순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "실함수 (6)"은 [[real-valued-function]]의 번호, "극한 (4)"는 [[limit-of-a-function]]의 번호, "미분계수 (2)"는 [[derivative]]의 번호, "한쪽 (2)"는 [[one-sided-limit]]의 번호, "두 한쪽 (3)"은 [[limit-and-one-sided-limits]]의 번호이다. [[derivative]]의 진술에 의해 $f$가 $c$에서 미분가능하고 $f'(c) = L$인 것은 정확히 $q_c$가 $c$에서 $L$로 수렴할 때이고, 같은 진술의 차분몫 문단에 의해 $q_c$는 $I - \{c\}$ 위의 실함수이며 $c$는 $I - \{c\}$의 집적점이다. 먼저 두 사실을 본다.

- (ㄱ) $c$가 $I$의 최댓값인 것은 정확히 $c < y$인 $y \in I$가 없을 때이고, 최솟값인 것은 정확히 $y < c$인 $y \in I$가 없을 때이다. $c \in I$이므로 [[upper-bound-and-supremum]]의 정의에 의해 $c$가 최댓값인 것은 정확히 모든 $y \in I$에서 $y \le c$일 때이고, 순서 성질 (1)의 (iii)에 의해 이것은 $c < y$인 $y \in I$가 없다는 것이다. 같은 정의에 의해 $c$가 최솟값인 것은 정확히 모든 $y \in I$에서 $c \le y$일 때이고, 순서 성질 (1)의 (iii)에 의해 이것은 $y < c$인 $y \in I$가 없다는 것이다.
- (ㄴ) 실수 $y$에 대하여 "$y \in I - \{c\}$이고 $c < y$"인 것은 정확히 "$y \in I$이고 $c < y$"일 때이다. $c < y$이면 순서 성질 (1)의 (i)에 의해 $y \ne c$이기 때문이다. $c < y$를 $y < c$로 바꾸어도 같다.

**정의에 쓰인 사실과 1의 증명.** (ㄴ)에 의해 $(I - \{c\})_{>c}$와 $I_{>c}$는 원소가 같으므로 같고, $(I - \{c\})_{<c} = I_{<c}$도 같다. $c < y$인 $y \in I$가 있으면 한쪽 (2)의 (iii)의 오른쪽 판에 의해 $c$는 $I_{>c}$의 집적점이고, 따라서 $(I - \{c\})_{>c}$의 집적점이다. 왼쪽도 한쪽 (2)의 (iii)으로 같다. 그래서 정의에서 "$q_c$가 $c$에서 오른쪽에서 수렴한다"는 말을 쓸 수 있고, 한쪽 (3)에 의해 그 한쪽 극한은 실수 하나이므로 $f'_+(c)$, $f'_-(c)$는 실수 하나를 가리킨다. 둘째 기호 $\lim_{x \to c^+} \frac{f(x) - f(c)}{x - c}$는 [[derivative]]의 진술에서처럼 나눗셈의 정의에 의해 같은 함수의 한쪽 극한이다.

**2의 증명.** $x < c < y$인 $x, y \in I$가 있으므로 (1)에 의해 $c$는 $q_c$의 정의역 $I - \{c\}$의 두 한쪽 집합 $(I - \{c\})_{<c}$, $(I - \{c\})_{>c}$의 집적점이다. 두 한쪽 (3)을 $q_c$에 쓰면, $q_c$가 $c$에서 어떤 실수 $L$로 수렴하는 것은 정확히 왼쪽에서도 오른쪽에서도 $L$로 수렴할 때이다. 미분계수와 한쪽 미분계수의 정의로 다시 쓰면, $f$가 $c$에서 미분가능하면 두 쪽에서 미분가능하고 $f'(c) = f'_-(c) = f'_+(c)$이며, 거꾸로 두 쪽에서 미분가능하고 $f'_-(c) = f'_+(c)$이면 그 값을 $L$로 두어 $q_c$가 $c$에서 $L$로 수렴하므로 $f$는 $c$에서 미분가능하고 $f'(c) = L$이다.

**3의 증명.** $c$가 $I$의 최솟값이라 하자. $I$는 구간이므로 서로 다른 두 원소를 갖고, 그 가운데 $c$가 아닌 것을 $y$라 하면 최솟값의 정의에 의해 $c \le y$이고 $y \ne c$이므로 $c < y$이다. 따라서 (1)에 의해 $c$는 $(I - \{c\})_{>c}$의 집적점이다. 한편 (ㄱ)에 의해 $y < c$인 $y \in I$가 없으므로 $(I - \{c\})_{<c} = I_{<c}$는 공집합이고, 공집합은 집적점을 갖지 않으므로 $c$는 그 집적점이 아니다(집적점의 정의를 $\varepsilon = 1$로 쓰면 원소가 있어야 한다). 두 한쪽 (4)의 오른쪽 판을 $q_c$에 쓰면, $q_c$가 $c$에서 $L$로 수렴하는 것은 정확히 오른쪽에서 $L$로 수렴할 때이다. 곧 $f$가 $c$에서 미분가능한 것은 정확히 오른쪽 미분가능할 때이고, 이때 $f'(c) = f'_+(c)$이다. $c$가 $I$의 최댓값이라 하자. $I$의 원소 가운데 $c$가 아닌 것 $y$는 최댓값의 정의에 의해 $y \le c$이고 $y \ne c$이므로 $y < c$이다. 따라서 (1)에 의해 $c$는 $(I - \{c\})_{<c}$의 집적점이다. (ㄱ)에 의해 $c < y$인 $y \in I$가 없으므로 $(I - \{c\})_{>c} = I_{>c}$는 공집합이고 $c$는 그 집적점이 아니다. 두 한쪽 (4)를 $q_c$에 쓰면, $q_c$가 $c$에서 $L$로 수렴하는 것은 정확히 왼쪽에서 $L$로 수렴할 때이다. 곧 $f$가 $c$에서 미분가능한 것은 정확히 왼쪽 미분가능할 때이고, 이때 $f'(c) = f'_-(c)$이다.

마지막 문장: [[interval]]의 (3)에 의해 $a$와 $b$는 $[a, b]$의 원소이고 정의에 의해 $[a, b]$의 모든 원소 $x$는 $a \le x \le b$이므로 $a$는 $[a, b]$의 최솟값, $b$는 최댓값이다. 미분가능한 함수의 정의에 의해 $f$가 미분가능한 함수인 것은 정확히 $[a, b]$의 모든 원소에서 미분가능할 때이고, $[a, b]$의 원소는 $a$, $b$이거나 $(a, b)$의 원소이다. $a$와 $b$에서는 첫 두 문장을 쓴다.

**4의 증명.** $f$가 $c$에서 미분가능하면 $q_c$는 $c$에서 $f'(c)$로 수렴한다. $c$가 $I$의 최댓값이 아니면 (ㄱ)과 (1)에 의해 $c$는 $(I - \{c\})_{>c}$의 집적점이므로, 두 한쪽 (2)에 의해 $q_c$는 $c$에서 오른쪽에서 $f'(c)$로 수렴한다. 곧 $f$는 $c$에서 오른쪽 미분가능하고 $f'_+(c) = f'(c)$이다. 왼쪽도 두 한쪽 (2)로 같다.

**5의 증명.** 오른쪽을 쓴다. (ㄱ)에 의해 $c < y$인 $y \in I$가 있다. $c \le c$이므로 $c \in J$이고, $c \le y$이므로 $y \in J$이며, $c \ne y$이다. $x$, $z$가 $J$의 원소이고 $x < w < z$인 실수 $w$가 있으면, $I$가 구간이므로 [[interval]]의 정의 (ii)에 의해 $w \in I$이고, $c \le x < w$이므로 순서 성질 (1)의 (v)에 의해 $c < w$, 곧 $c \le w$이어서 $w \in J$이다. 따라서 $J$는 구간이다. $J$의 모든 원소 $x$는 $c \le x$이고 $c \in J$이므로 $c$는 $J$의 최솟값이다. 실수 $x$에 대하여 "$x \in J$이고 $x \ne c$"인 것은 정확히 "$x \in I$이고 $c \le x$이며 $x \ne c$"일 때이고, $c \le x$의 정의와 순서 성질 (1)의 (i)에 의해 이것은 정확히 "$x \in I$이고 $c < x$"일 때이다. 곧 $J - \{c\} = I_{>c}$이다.

$f|_J$의 $c$에서의 차분몫을 $p$로 쓰자. [[derivative]]의 진술에 의해 $p : J - \{c\} \to \mathbb{R}$이다. $x \in J - \{c\}$이면 $x \in I - \{c\}$이고, 실함수 (6)에 의해 $f|_J(x) = f(x)$, $f|_J(c) = f(c)$이므로
$$
\begin{aligned}
p(x) &= (f|_J(x) - f|_J(c))(x - c)^{-1} \\
&= (f(x) - f(c))(x - c)^{-1} \\
&= q_c(x)
\end{aligned}
$$
이다. 실함수 (6)과 (2)에 의해 $p = q_c|_{J - \{c\}} = q_c|_{I_{>c}}$이다. (1)에 의해 $(I - \{c\})_{>c} = I_{>c}$이고 $c$는 그 집적점이므로, 한쪽 극한의 정의에 의해 $q_c$가 $c$에서 오른쪽에서 $L$로 수렴하는 것은 정확히 $q_c|_{I_{>c}}$, 곧 $p$가 $c$에서 $L$로 수렴할 때이다. 미분계수의 정의에 의해 $p$가 $c$에서 $L$로 수렴하는 것은 정확히 $f|_J$가 $c$에서 미분가능하고 $(f|_J)'(c) = L$일 때이다. 따라서 둘째 문장이 성립한다.

왼쪽을 쓴다. (ㄱ)에 의해 $y < c$인 $y \in I$가 있다. $c \in J'$, $y \in J'$이고 $c \ne y$이다. $x$, $z$가 $J'$의 원소이고 $x < w < z$인 실수 $w$가 있으면, [[interval]]의 정의 (ii)에 의해 $w \in I$이고, $w < z \le c$이므로 순서 성질 (1)의 (v)에 의해 $w < c$, 곧 $w \le c$이어서 $w \in J'$이다. 따라서 $J'$은 구간이다. $J'$의 모든 원소 $x$는 $x \le c$이고 $c \in J'$이므로 $c$는 $J'$의 최댓값이다. "$x \in J'$이고 $x \ne c$"인 것은 정확히 "$x \in I$이고 $x < c$"일 때이므로 $J' - \{c\} = I_{<c}$이다. $f|_{J'}$의 $c$에서의 차분몫 $p'$은 위와 같은 계산으로 $J' - \{c\}$의 모든 원소에서 $q_c$와 값이 같으므로 실함수 (6), (2)에 의해 $p' = q_c|_{I_{<c}}$이다. (1)에 의해 $(I - \{c\})_{<c} = I_{<c}$이고 $c$는 그 집적점이므로, 한쪽 극한의 정의에 의해 $q_c$가 $c$에서 왼쪽에서 $L$로 수렴하는 것은 정확히 $p'$이 $c$에서 $L$로 수렴할 때이고, 미분계수의 정의에 의해 이것은 정확히 $f|_{J'}$이 $c$에서 미분가능하고 $(f|_{J'})'(c) = L$일 때이다.

**6의 증명.** $f$가 $c$에서 오른쪽 미분가능하다고 하자. (1)에 의해 $c$는 $I_{>c}$의 집적점이다. $I_{>c}$의 원소 $x$에서 $x - c \ne 0$이므로 (K8)의 (iii), (K4), (K12)에 의해
$$
f(x) = f(c) + q_c(x)\,(x - c)
$$
이다. $g(x) = q_c(x)$ ($x \in I - \{c\}$일 때), $g(c) = 0$으로 정한 $g : I \to \mathbb{R}$와 $h(x) = x - c$로 정한 $h : I \to \mathbb{R}$, $I$ 위의 값이 $f(c)$인 상수함수 $u$를 두면, $I_{>c}$의 모든 원소 $x$에서 $f(x) = u(x) + g(x)h(x)$이다. $g$의 정의역 $I$의 오른쪽 집합은 $I_{>c}$이고, (1)에 의해 이것은 $q_c$의 정의역의 오른쪽 집합 $(I - \{c\})_{>c}$와 같다. $I_{>c}$의 원소 $x$에서 실함수 (6)에 의해 $g|_{I_{>c}}(x) = q_c(x) = q_c|_{I_{>c}}(x)$이므로 실함수 (2)에 의해 $g|_{I_{>c}} = q_c|_{I_{>c}}$이다. $q_c$가 $c$에서 오른쪽에서 $f'_+(c)$로 수렴하므로 한쪽 극한의 정의에 의해 이 함수는 $c$에서 $f'_+(c)$로 수렴하고, 같은 정의에 의해 $g$는 $c$에서 오른쪽에서 $f'_+(c)$로 수렴한다. 한쪽 (5)의 (i), (ii)에 의해 $h = i_I - v$($v$는 값이 $c$인 상수함수)는 $c$에서 오른쪽에서 $c - c = 0$으로, $u$는 $f(c)$로 수렴하고, 한쪽 (5)의 (ii)에 의해 $u + gh$는 $c$에서 오른쪽에서 $f(c) + f'_+(c) \cdot 0 = f(c)$로 수렴한다. 한쪽 (6)의 (i)에 의해 $f$도 $c$에서 오른쪽에서 $f(c)$로 수렴한다. 왼쪽도 $I_{<c}$와 한쪽 (5), (6)의 왼쪽 판으로 같다. $\blacksquare$
:::

## 예시와 반례

:::example[0 에서 꺾인 함수의 두 한쪽 미분계수]
$f(x) = x$ ($x \le 0$일 때), $f(x) = x x$ ($0 < x$일 때)로 정한 $f : \mathbb{R} \to \mathbb{R}$와 $c = 0$을 봅니다. $f(0) = 0$입니다. $-1 < 0 < 1$이고 $-1, 1 \in \mathbb{R}$이므로 (1)에 의해 $0$은 $\mathbb{R}_{<0}$과 $\mathbb{R}_{>0}$의 집적점입니다.

$x < 0$이면 $q_0(x) = (x - 0)(x - 0)^{-1} = x x^{-1} = 1$이므로([[real-number-arithmetic]]의 (K8)의 (iii)), $\mathbb{R}_{<0}$에서 $q_0$은 값이 $1$인 상수함수와 값이 같습니다. [[one-sided-limit|한쪽 극한]]의 (5)의 (i)과 (6)의 (i)에 의해 $f'_-(0) = 1$입니다. $0 < x$이면 $q_0(x) = (x x - 0)x^{-1} = x$이므로 $\mathbb{R}_{>0}$에서 $q_0$은 항등함수와 값이 같고, 같은 번호의 오른쪽 판에 의해 $f'_+(0) = 0$입니다. 두 한쪽 미분계수가 $1 \ne 0$으로 다르므로 (2)에 의해 $f$는 $0$에서 미분가능하지 않습니다. 그래도 $f$를 $\{x \in \mathbb{R} : 0 \le x\}$로 제한한 함수는 $0$에서 미분가능하고 그 미분계수는 $0$입니다((5)).
:::

:::example[반쪽 구간으로 제한한 절댓값 함수]
$s(x) = |x|$로 정한 $s : \mathbb{R} \to \mathbb{R}$는 [[derivative]]의 (3)에 의해 $0$에서 미분가능하지 않습니다. 한편 $J = \{x \in \mathbb{R} : 0 \le x\}$로 제한한 $s|_J$는 $J$의 모든 원소에서 [[absolute-value|절댓값]]의 (1)에 의해 값이 $x$이므로 [[real-valued-function]]의 (2)에 의해 $J$ 위의 항등함수 $i_J$와 같고, [[derivative]]의 (1)에 의해 $J$의 모든 점, 특히 끝점 $0$에서 미분계수가 $1$입니다. (5)에 의해 $s$는 $0$에서 오른쪽 미분가능하고 $s'_+(0) = 1$입니다. 같은 꼴로 $J' = \{x \in \mathbb{R} : x \le 0\}$ 위에서 $s|_{J'} = -i_{J'}$이므로 [[derivative]]의 (1)을 $m = -1$, $k = 0$으로 쓰면 $(s|_{J'})'(0) = -1$이고, (5)에 의해 $s'_-(0) = -1$입니다. 두 한쪽 미분계수가 다르다는 것이 (2)로 본 $s$가 $0$에서 미분가능하지 않은 까닭입니다.
:::

:::counterexample[계단함수의 0 에서의 한쪽 미분계수]
$H(x) = 0$ ($x < 0$일 때), $H(x) = 1$ ($0 \le x$일 때)로 정한 $H : \mathbb{R} \to \mathbb{R}$를 봅니다. $0 < x$이면 $q_0(x) = (1 - 1)x^{-1} = 0$이므로 한쪽 극한의 (5)의 (i), (6)의 (i)의 오른쪽 판에 의해 $H'_+(0) = 0$입니다. 그러나 $H$는 $0$에서 왼쪽 미분가능하지 않습니다. 만약 왼쪽 미분가능하다면 (6)에 의해 $H$가 $0$에서 왼쪽에서 $H(0) = 1$로 수렴해야 하지만, $\mathbb{R}_{<0}$에서 $H$는 값이 $0$인 상수함수와 값이 같으므로 한쪽 극한의 (5)의 (i), (6)의 (i)에 의해 왼쪽에서 $0$으로 수렴하고, 한쪽 극한의 (3)에 의해 $0 = 1$이 되어 모순입니다. 한쪽 미분계수가 있다는 것은 그쪽에서만 무언가를 말하고, 다른 쪽에서 $f$가 $f(c)$로 수렴하는지는 알려 주지 않습니다.
:::

## 확인 질문

:::check[f(x) = x x x 로 정한 f : [0, 2] → ℝ 의 2 에서의 왼쪽 미분계수는 무엇인가?]
$12$입니다. $x \in [0, 2]$이고 $x \ne 2$이면 $x x x - 8 = (x - 2)(x x + 2x + 4)$이므로(전개해 확인합니다) $q_2(x) = x x + 2x + 4$입니다. $[0, 2]_{<2}$에서 $q_2$는 $i\,i + 2\,i + u$($i$는 항등함수, $u$는 값이 $4$인 상수함수)와 값이 같으므로, [[one-sided-limit|한쪽 극한]]의 (5)의 (i), (ii)와 (6)의 (i)에 의해 $f'_-(2) = 2 \cdot 2 + 2 \cdot 2 + 4 = 12$입니다. $2$는 $[0, 2]$의 최댓값이므로 (3)에 의해 이것이 곧 $f'(2)$입니다.
:::

:::check[c 가 열린구간 (a, b) 의 원소이고 f : (a, b) → ℝ 가 c 에서 오른쪽 미분계수 3, 왼쪽 미분계수 3 을 가지면 f′(c) 는 무엇인가?]
$3$입니다. $a < c < b$이므로 [[order-properties-of-reals]]의 (8)과 (1)의 (v)에 의해 $a < \frac{a + c}{2} < c < \frac{c + b}{2} < b$이고, 두 수 $\frac{a + c}{2}$, $\frac{c + b}{2}$는 $(a, b)$의 원소입니다. 곧 $x < c < y$인 $(a, b)$의 원소 $x$, $y$가 있으므로 (2)에 의해 $f$는 $c$에서 미분가능하고 $f'(c) = f'_+(c) = 3$입니다.
:::
