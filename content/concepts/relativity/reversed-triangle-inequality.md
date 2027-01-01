---
title: 역삼각부등식
title_en: The Reversed Triangle Inequality
aliases: [뒤집힌 삼각부등식, 시간꼴 벡터의 삼각부등식, 민코프스키 공간의 삼각부등식, reversed triangle inequality, reverse triangle inequality]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 두 미래 벡터의 합의 민코프스키 길이는 두 길이의 합보다 작지 않고, 둘이 같은 방향일 때만 같다. 유클리드 공간의 삼각부등식과 방향이 반대이며, 미래 벡터 여러 개의 합에서도 성립한다. 도중에 꺾은 길이 곧은 길보다 짧다는 뜻이다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, square-root-exists]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절, 식 (9)와 그 앞뒤, p.8"
    checked: original
    note: "출처는 시간의 방향이 같은 두 시간꼴 벡터에서 (9)의 부등식이 성립하고 등호는 v 와 w 가 평행할 때라고 적으며, 코시–슈바르츠 부등식 (3)에서 나온다고 하고 계산은 적지 않는다. 이 항목은 빛꼴인 미래 벡터와 여러 개의 합까지 넣고 증명을 적는다. 출처는 이 부등식이 쌍둥이 역설의 기하를 나타낸다고 적는다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/Causality/CausallyFollows.lean:138, 174, 255"
    checked: original
    note: "출처의 138행은 원점의 인과 미래에 있는 두 벡터의 부등식, 255행은 그 등호가 역 코시–슈바르츠 부등식의 등호와 같다는 것, 174행은 뒤의 등호가 한 벡터가 다른 벡터의 0 이상인 실수배일 때라는 것이다. 제곱해서 견주는 증명의 길이 이 항목과 같다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "6절, Proposition 16 (Twin paradox), p.13"
    checked: original
    note: "출처는 시공간의 차원이 2 일 때 한 직선에 있지 않은 세 점 A, B, C 에서 A 와 C 사이의 고유 시간이 B 를 거쳐 잰 합보다 크다고 진술한다. 이 항목의 (3)에서 등호가 빠지는 경우이다."
  - ref: zakamska-special-relativity
    loc: "4.3절 Interval and proper time, 쌍둥이 역설의 문단과 Problem 4.4, p.40–42"
    checked: original
    note: "출처는 떠났다가 돌아온 사람의 고유 시간이 머문 사람의 것보다 짧다는 것을 세계선을 따라 적분하여 설명하고, Problem 4.4 에서 빛의 0.8 배로 다녀오는 경우를 계산한다. 예시 '갔다가 돌아오는 길'과 같은 대상이고 수는 다르다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. 미래 벡터와 같은 방향은 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이고, 인과 벡터 $x$의 민코프스키 길이 $|x|_\eta = \sqrt{-q(x)}$는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 것이다.

1. (역삼각부등식) $x$, $y$가 미래 벡터이면 $x + y$도 미래 벡터이고
   $$
   |x + y|_\eta \ge |x|_\eta + |y|_\eta
   $$
   이다. 등호가 성립하는 것은 정확히 $x$, $y$가 같은 방향일 때이다.
2. (여러 벡터) $r \ge 1$이 정수이고 $v_1, \dots, v_r$이 모두 미래 벡터이면 $v_1 + \cdots + v_r$도 미래 벡터이고
   $$
   \begin{aligned}
   &|v_1 + \cdots + v_r|_\eta \\
   &\quad \ge |v_1|_\eta + \cdots + |v_r|_\eta
   \end{aligned}
   $$
   이다. 등호가 성립하는 것은 정확히 $v_1, \dots, v_r$이 모두 $v_1$의 양수배일 때이다.
3. (시공간의 점으로 쓴 꼴) $a, b, c \in \mathbb{R}^{1+n}$이고 $b - a$와 $c - b$가 미래 벡터이면 $c - a$도 미래 벡터이고
   $$
   |c - a|_\eta \ge |b - a|_\eta + |c - b|_\eta
   $$
   이다.
4. (시간 성분과의 비교) $x$가 미래 벡터이면 $|x|_\eta \le x_0$이다. 등호가 성립하는 것은 정확히 $\mathbf{x} = \mathbf{0}$일 때이다.
:::

:::english
Let $n$ be a natural number, and let $\eta$ and $q$ be the Minkowski form on $\mathbb{R}^{1+n}$ and its quadratic form. Future vectors and the notion of the same direction are as defined for vectors of Minkowski space, and $|x|_\eta = \sqrt{-q(x)}$ is the Minkowski length of a causal vector $x$.

1. (Reversed triangle inequality) If $x$ and $y$ are future vectors, then $x + y$ is a future vector and
   $$
   |x + y|_\eta \ge |x|_\eta + |y|_\eta .
   $$
   Equality holds if and only if $x$ and $y$ have the same direction.
2. (Several vectors) If $r \ge 1$ is an integer and $v_1, \dots, v_r$ are all future vectors, then $v_1 + \cdots + v_r$ is a future vector and
   $$
   \begin{aligned}
   &|v_1 + \cdots + v_r|_\eta \\
   &\quad \ge |v_1|_\eta + \cdots + |v_r|_\eta .
   \end{aligned}
   $$
   Equality holds if and only if each of $v_1, \dots, v_r$ is a positive multiple of $v_1$.
3. (Form for points of spacetime) If $a, b, c \in \mathbb{R}^{1+n}$ and $b - a$ and $c - b$ are future vectors, then $c - a$ is a future vector and
   $$
   |c - a|_\eta \ge |b - a|_\eta + |c - b|_\eta .
   $$
4. (Comparison with the time component) If $x$ is a future vector, then $|x|_\eta \le x_0$. Equality holds if and only if $\mathbf{x} = \mathbf{0}$.
:::

## 직관

종이 위에서는 곧은 길이 가장 짧습니다. 시공간의 미래 벡터에서는 거꾸로 곧은 길이 가장 깁니다. 꺾어서 가면 길이의 합이 줄어듭니다.

까닭은 길이를 재는 식에 있습니다. $|x|_\eta^2 = x_0^2 - \lVert \mathbf{x} \rVert^2$이므로, 걸린 시간이 같을 때 공간에서 많이 움직일수록 길이가 짧아집니다. 곧게 가면 꼭 필요한 만큼만 움직이고, 돌아가면 쓸데없이 더 움직입니다. 가장 심한 것은 빛꼴 벡터만으로 가는 길이고, 그 길이의 합은 $0$입니다.

이 부등식은 쌍둥이 이야기의 수학입니다. 민코프스키 길이를 그 길을 따라 움직이는 시계가 재는 시간으로 읽으면, 가만히 있던 쪽이 멀리 갔다가 돌아온 쪽보다 시간을 더 많이 겪는다는 말이 됩니다. 둘의 길은 하나는 곧고 하나는 꺾여 있어 처음부터 대등하지 않으므로 모순은 없습니다.

## 증명

:::idea
두 변을 제곱해 견준다. $|x + y|_\eta^2$을 펼치면 $-2\eta(x, y)$가 나오고, 역 코시–슈바르츠 부등식은 이것이 $2|x|_\eta |y|_\eta$보다 작지 않다고 말한다. 여러 벡터의 경우는 귀납법으로 얻는다.
:::

:::hint
$-q(x + y) = -q(x) - 2\eta(x, y) - q(y)$입니다. 이것을 $(|x|_\eta + |y|_\eta)^2$과 견주어 보세요.
:::

:::proof
"벡터의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], "역의 ($k$)"는 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 번호이다.

**(1)의 증명.** 벡터의 (4)에 의해 $x + y$는 미래 벡터이다. [[minkowski-form|민코프스키 공간]]의 (3)과 역의 (4)에 의해
$$
\begin{aligned}
|x + y|_\eta^2 &= -q(x) - 2\eta(x, y) - q(y) \\
&\ge |x|_\eta^2 + 2|x|_\eta |y|_\eta + |y|_\eta^2 \\
&= (|x|_\eta + |y|_\eta)^2
\end{aligned}
$$
이다. $|x + y|_\eta$와 $|x|_\eta + |y|_\eta$는 $0$ 이상이므로 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 부등식이 성립하고, 등호가 성립하는 것은 정확히 가운데의 부등호가 등호일 때, 곧 $-\eta(x, y) = |x|_\eta |y|_\eta$일 때이다. 역의 (4)에 의해 이것은 정확히 $x$, $y$가 같은 방향일 때이다.

**(2)의 증명.** $r$에 대한 귀납법으로 보인다. $r = 1$이면 두 변이 같고 $v_1 = 1 \cdot v_1$이다. $r$일 때 성립한다고 하고 $s = v_1 + \cdots + v_r$, $v = v_{r+1}$이라 하자. $s$는 미래 벡터이므로 (1)과 가정에 의해
$$
\begin{aligned}
|s + v|_\eta &\ge |s|_\eta + |v|_\eta \\
&\ge |v_1|_\eta + \cdots + |v_r|_\eta + |v|_\eta
\end{aligned}
$$
이다. 처음과 끝이 같은 것은 정확히 두 부등호가 모두 등호일 때이다. 곧 $v$가 $s$의 양수배이고 $v_1, \dots, v_r$이 모두 $v_1$의 양수배일 때이다. 뒤의 조건이 성립하면 $s$는 $v_1$의 양수배이므로, 이것은 정확히 $v_1, \dots, v_{r+1}$이 모두 $v_1$의 양수배일 때이다.

**(3)의 증명.** $x = b - a$, $y = c - b$로 두면 $x + y = c - a$이므로 (1)에서 나온다.

**(4)의 증명.** $|x|_\eta^2 = x_0^2 - \lVert \mathbf{x} \rVert^2 \le x_0^2$이고 $x_0 > 0$이므로 $|x|_\eta \le x_0$이다. 등호는 정확히 $\lVert \mathbf{x} \rVert = 0$, 곧 $\mathbf{x} = \mathbf{0}$일 때 성립한다.
:::

## 예시와 반례

:::example[갔다가 돌아오는 길]
$n = 1$에서 $a = (0, 0)$, $b = (5, 3)$, $c = (10, 0)$이라 합시다. 곧은 길의 길이는 $|c - a|_\eta = 10$입니다. $b$를 거쳐 가면 $b - a = (5, 3)$과 $c - b = (5, -3)$의 길이가 저마다 $\sqrt{25 - 9} = 4$이므로 합은 $8$입니다. 시간 $5$ 동안 거리 $3$을 갔으니 빠르기는 빛의 $0.6$배입니다. 이 수들은 계산이 쉽도록 고른 것입니다.
:::

:::example[빛꼴 벡터로만 가는 길]
$n = 1$에서 $(10, 0) = (5, 5) + (5, -5)$입니다. 오른쪽의 두 벡터는 빛꼴이고 길이가 $0$이므로 길이의 합은 $0$이고, 왼쪽의 길이는 $10$입니다. 따라서 (1)의 두 변의 차에는 $|x + y|_\eta$보다 나은 어림이 없습니다.
:::

:::counterexample[미래 벡터와 과거 벡터를 섞으면]
$x = (2, 0)$은 미래 벡터이고 $-x$는 과거 벡터이며 둘의 길이는 저마다 $2$입니다. 그러나 합은 영벡터여서 길이를 정하지도 않았고, $\sqrt{-q(0)} = 0$으로 읽어도 $2 + 2$보다 작습니다. $x = (3, 0)$과 $y = (-1, 0)$에서는 합이 인과 벡터 $(2, 0)$이고 그 길이 $2$가 $3 + 1$보다 작습니다.
:::

:::counterexample[공간꼴 벡터에서는 이 방향이 아니다]
$n = 2$에서 $e_1$과 $e_2$가 놓인 평면에서는 $\eta$가 보통의 내적입니다. $\sqrt{q}$를 길이로 쓰면 $\sqrt{q(e_1 + e_2)} = \sqrt{2}$는 $1 + 1$보다 작으므로 보통의 삼각부등식이 성립합니다.
:::

## 확인 질문

:::check[빛꼴 벡터 $x$와 시간꼴 벡터 $y$가 둘 다 미래 벡터이면 (1)의 등호가 성립할 수 있는가?]
없습니다. 등호가 성립하려면 둘이 같은 방향이어야 하는데, 벡터의 종류는 양수배로 바뀌지 않습니다. 이때 부등식은 $|x + y|_\eta > |y|_\eta$라는 뜻입니다. 길이가 $0$인 벡터를 더해도 길이는 늘어납니다.
:::

:::check[두 점 $a$, $c$에서 $c - a$가 미래 시간꼴이면 $a$에서 $c$까지 가장 짧은 길이 있는가?]
미래 벡터를 이어 만든 길만 생각하면, 빛꼴 벡터 둘로 갈 때 길이의 합이 $0$이 되어 더 짧을 수 없습니다. 가장 긴 길은 곧은 길이고 그 길이는 (2)에 의해 $|c - a|_\eta$입니다. 유클리드 공간에서는 가장 짧은 길이 곧은 길이고 가장 긴 길은 없습니다.
:::
