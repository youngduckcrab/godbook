---
title: 역 코시–슈바르츠 부등식
title_en: The Reversed Cauchy–Schwarz Inequality
aliases: [뒤집힌 코시–슈바르츠 부등식, 시간꼴 벡터의 코시–슈바르츠 부등식, 인과 벡터의 길이, reversed Cauchy-Schwarz inequality, inverted Cauchy-Schwarz inequality]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 시간꼴 벡터 x와 임의의 벡터 y에서 η(x, y)의 제곱은 q(x)q(y)보다 작지 않고, 둘이 일차종속일 때만 같다. 내적의 코시–슈바르츠 부등식과 방향이 반대이다. 두 미래 벡터에서 η의 값은 0 이하이고, 시간꼴 벡터와 직교하는 벡터는 공간꼴이며, 서로 직교하는 두 빛꼴 벡터는 평행하다는 것도 함께 보인다.
requires: [minkowski-form, causal-vectors, cauchy-schwarz-inequality, triangle-inequality-for-norm, linear-independence, square-root-exists, hyperbolic-cosine-and-sine]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절, 식 (3a)–(3c), p.6; 시간의 방향에 관한 문단, p.7; 3.1절 Simultaneity, Lemma 9 와 식 (48)–(49), p.24–25"
    checked: original
    note: "출처의 (3a)–(3c)는 두 벡터가 생성하는 부분공간의 종류에 따라 부등호의 방향을 적는다. Lemma 9 는 시공간의 차원이 2 보다 클 때, 영이 아닌 v 에 대하여 v 와 일차독립인 모든 w 에서 v²w² < (v·w)² 인 것이 v 가 시간꼴인 것과 같다고 한다. 이 항목의 (3)은 그 가운데 v 가 시간꼴이라는 쪽을 가정으로 두고 등호의 조건을 적은 것이며, 시공간의 차원이 2 인 경우에도 성립한다. 증명은 (49)처럼 y 를 x 의 실수배와 x 에 직교하는 벡터로 나눈다. 출처는 x 에 직교하는 벡터가 시간꼴도 빛꼴도 아니라는 것을 증명 없이 쓰고, 이 항목은 (1)과 (2)에서 성분으로 보인다. p.7 은 시간꼴 벡터 사이에서 v·w > 0 이 동치관계임을 적는데, 이 항목의 (1)의 (ii)가 그 내용을 시간 성분의 부호로 적은 것이다. 반례 'x가 빛꼴이면 평행하지 않아도 등호가 성립할 수 있다'와 'x가 공간꼴이면 부등식이 거꾸로 성립할 수 있다'는 Lemma 9 의 증명(p.24)에서 v 가 빛꼴이거나 공간꼴일 때 부등식이 깨지는 w 를 고르는 부분과 같은 발상이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/Causality/CausallyFollows.lean:106, 174; Physlib/Relativity/Causality/TimeLike.lean:128; Physlib/Relativity/Causality/LightLike.lean:90"
    checked: original
    note: "CausallyFollows.lean:106 과 174 는 원점의 인과 미래에 있는 두 벡터의 부등식과 등호 조건이고, 영벡터도 그 안에 든다. TimeLike.lean:128 은 시간꼴 벡터에 직교하는 영이 아닌 벡터에 관한 (2), LightLike.lean:90 은 두 빛꼴 벡터에 관한 (6)에 해당한다. 형식은 부호수가 (+,−,…,−) 이다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "6절, Problem 15 (i), p.13"
    checked: original
    note: "출처는 시공간의 차원이 2 일 때, 평행하지 않고 미래 쪽을 향하는 시간꼴이나 빛꼴 벡터 둘의 엄격한 부등식을 문제로 둔다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. 시간꼴, 빛꼴, 공간꼴, 인과 벡터, 미래와 과거, 평행과 같은 방향은 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다.

인과 벡터 $x$에서는 $-q(x) \ge 0$이다. 이때 [[square-root-exists|제곱근]]
$$
|x|_\eta = \sqrt{-q(x)}
$$
를 인과 벡터 $x$의 **민코프스키 길이**라 한다. $x$가 시간꼴이면 $|x|_\eta > 0$이고 빛꼴이면 $|x|_\eta = 0$이다.

아래에서 $x, y \in \mathbb{R}^{1+n}$이다.

1. (인과 벡터의 짝)
   - (i) $x$, $y$가 미래 벡터이면 $\eta(x, y) \le 0$이다. $\eta(x, y) = 0$인 것은 정확히 $x$, $y$가 둘 다 빛꼴이고 같은 방향일 때이다.
   - (ii) $x$가 시간꼴이고 $y$가 인과 벡터이면 $\eta(x, y) \ne 0$이다. $\eta(x, y) < 0$인 것은 정확히 $x$, $y$가 둘 다 미래 벡터이거나 둘 다 과거 벡터일 때이다.
2. (시간꼴 벡터에 직교하는 벡터) $x$가 시간꼴이고 $\eta(x, y) = 0$이며 $y \ne 0$이면 $y$는 공간꼴이다.
3. (역 코시–슈바르츠 부등식) $x$가 시간꼴이면
   $$
   \eta(x, y)^2 \ge q(x)\,q(y)
   $$
   이다. 등호가 성립하는 것은 정확히 $y = cx$인 실수 $c$가 있을 때, 곧 $x, y$가 [[linear-independence|일차종속]]일 때이다.
4. (미래 벡터의 꼴) $x$, $y$가 미래 벡터이면
   $$
   -\eta(x, y) \ge |x|_\eta\, |y|_\eta
   $$
   이다. 등호가 성립하는 것은 정확히 $x$, $y$가 같은 방향일 때이다.
5. (길이가 $1$인 미래 벡터) $u$, $u'$이 미래 벡터이고 $q(u) = q(u') = -1$이면 $-\eta(u, u') \ge 1$이다. 등호가 성립하는 것은 정확히 $u = u'$일 때이다.
6. (직교하는 빛꼴 벡터) $x$, $y$가 빛꼴이면, $\eta(x, y) = 0$인 것은 정확히 $x$, $y$가 평행할 때이다.
:::

:::english
Let $n$ be a natural number, and let $\eta$ and $q$ be the Minkowski form on $\mathbb{R}^{1+n}$ and its quadratic form. Timelike, lightlike, spacelike and causal vectors, future and past, and the notions of parallel vectors and of the same direction are as defined for vectors of Minkowski space.

For a causal vector $x$ we have $-q(x) \ge 0$. The square root
$$
|x|_\eta = \sqrt{-q(x)}
$$
is called the **Minkowski length** of the causal vector $x$. We have $|x|_\eta > 0$ if $x$ is timelike and $|x|_\eta = 0$ if $x$ is lightlike.

Let $x, y \in \mathbb{R}^{1+n}$.

1. (Pairs of causal vectors)
   - (i) If $x$ and $y$ are future vectors, then $\eta(x, y) \le 0$. We have $\eta(x, y) = 0$ if and only if $x$ and $y$ are both lightlike and have the same direction.
   - (ii) If $x$ is timelike and $y$ is causal, then $\eta(x, y) \ne 0$. We have $\eta(x, y) < 0$ if and only if $x$ and $y$ are both future vectors or both past vectors.
2. (Vectors orthogonal to a timelike vector) If $x$ is timelike, $\eta(x, y) = 0$ and $y \ne 0$, then $y$ is spacelike.
3. (Reversed Cauchy–Schwarz inequality) If $x$ is timelike, then
   $$
   \eta(x, y)^2 \ge q(x)\,q(y).
   $$
   Equality holds if and only if $y = cx$ for some real number $c$, that is, if and only if $x, y$ are linearly dependent.
4. (Form for future vectors) If $x$ and $y$ are future vectors, then
   $$
   -\eta(x, y) \ge |x|_\eta\, |y|_\eta .
   $$
   Equality holds if and only if $x$ and $y$ have the same direction.
5. (Future vectors of length $1$) If $u$ and $u'$ are future vectors with $q(u) = q(u') = -1$, then $-\eta(u, u') \ge 1$. Equality holds if and only if $u = u'$.
6. (Orthogonal lightlike vectors) If $x$ and $y$ are lightlike, then $\eta(x, y) = 0$ if and only if $x$ and $y$ are parallel.
:::

## 직관

내적의 코시–슈바르츠 부등식은 $\langle x, y \rangle^2 \le \langle x, x \rangle \langle y, y \rangle$입니다. $y$를 $x$ 방향의 성분과 $x$에 수직인 성분으로 나누면, 수직인 성분의 길이가 오른쪽에만 더해지기 때문입니다. 민코프스키 형식에서도 똑같이 나눌 수 있는데, 시간꼴 벡터에 수직인 성분은 부호가 반대인 쪽에 더해집니다. 그래서 부등호가 뒤집힙니다.

그러므로 먼저 알아야 할 것은 "시간꼴 벡터에 직교하는 벡터는 공간꼴이다"라는 (2)입니다. 이것은 두 미래 벡터에서 $\eta$가 $0$ 이하라는 (1)에서 나옵니다. 미래 벡터에서는 시간 성분이 공간 성분의 크기보다 작지 않으므로, $\langle \mathbf{x}, \mathbf{y} \rangle$는 $x_0 y_0$을 넘지 못합니다. 둘이 같은 것은 둘 다 빛꼴이고 방향까지 같을 때뿐입니다.

$-\eta(u, u') \ge 1$이라는 (5)는 길이가 $1$인 두 벡터의 내적이 $1$을 넘지 않는다는 것과 견줄 만합니다. 내적에서는 그 값이 각의 코사인이어서 $1$ 이하이고, 여기서는 $1$ 이상이어서 쌍곡코사인으로 적을 수 있습니다.

## 증명

:::idea
(1)을 성분의 크기로 보이면 (2)가 따라 나온다. (3)은 $y$를 $x$의 실수배와 $x$에 직교하는 벡터의 합으로 나누고 (2)를 쓴다. (4)–(6)은 (1)과 (3)에서 나온다.
:::

:::hint
미래 벡터 $x$, $y$에서는 $\lVert \mathbf{x} \rVert \le x_0$이고 $\lVert \mathbf{y} \rVert \le y_0$입니다. $\langle \mathbf{x}, \mathbf{y} \rangle$를 $\mathbb{R}^n$의 코시–슈바르츠 부등식으로 어림해 보세요.
:::

:::hint
$x$가 시간꼴이면 $q(x) \ne 0$이므로 $\eta(x, y - ax) = 0$이 되게 하는 $a$를 구할 수 있습니다.
:::

:::proof
"벡터의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], "형식의 ($k$)"는 [[minkowski-form|민코프스키 공간]]의 번호이다.

**(1)의 증명.** (i) $x$, $y$가 미래 벡터이면 벡터의 (2)에 의해 $0 \le \lVert \mathbf{x} \rVert \le x_0$, $0 \le \lVert \mathbf{y} \rVert \le y_0$이고 $x_0$, $y_0$은 양수이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\eta(x, y) &= -x_0 y_0 + \langle \mathbf{x}, \mathbf{y} \rangle \\
&\le -x_0 y_0 + \lVert \mathbf{x} \rVert \lVert \mathbf{y} \rVert \le 0
\end{aligned}
$$
이다.

$\eta(x, y) = 0$이라 하자. 그러면 위의 두 부등식은 등식이므로 $\langle \mathbf{x}, \mathbf{y} \rangle = \lVert \mathbf{x} \rVert \lVert \mathbf{y} \rVert = x_0 y_0$이다. $\lVert \mathbf{x} \rVert < x_0$이면 $y_0 > 0$이므로 $\lVert \mathbf{x} \rVert \lVert \mathbf{y} \rVert \le \lVert \mathbf{x} \rVert y_0 < x_0 y_0$이 되어 어긋난다. 따라서 $\lVert \mathbf{x} \rVert = x_0$이고, 마찬가지로 $\lVert \mathbf{y} \rVert = y_0$이다. 곧 $x$, $y$는 빛꼴이다. 또 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (2)에 의해 $\lVert \mathbf{x} + \mathbf{y} \rVert = \lVert \mathbf{x} \rVert + \lVert \mathbf{y} \rVert = x_0 + y_0$이므로 미래 벡터 $x + y$는 빛꼴이고, 벡터의 (4)에 의해 $x$, $y$는 같은 방향이다. 거꾸로 $x$가 빛꼴이고 $y = cx$이면 $\eta(x, y) = c\,q(x) = 0$이다.

(ii) $x$가 시간꼴이고 $y$가 인과 벡터라 하자. 둘 다 미래 벡터이면 $x$가 빛꼴이 아니므로 (i)에 의해 $\eta(x, y) < 0$이다. 둘 다 과거 벡터이면 벡터의 (3)에 의해 $-x$, $-y$는 미래 벡터이고 $\eta(x, y) = \eta(-x, -y) < 0$이다. 하나는 미래 벡터이고 하나는 과거 벡터이면 $-x$와 $y$는 둘 다 미래이거나 둘 다 과거이므로 $\eta(x, y) = -\eta(-x, y) > 0$이다. 벡터의 (2)에 의해 이 밖의 경우는 없다.

**(2)의 증명.** $y$가 공간꼴이 아니라고 하자. $y \ne 0$이므로 벡터의 (1)에 의해 $y$는 인과 벡터이고 (1)의 (ii)에 의해 $\eta(x, y) \ne 0$이다. 이것은 가정에 어긋난다.

**(3)의 증명.** $q(x) < 0$이므로 $a = \eta(x, y)/q(x)$와 $w = y - ax$를 둘 수 있다. $\eta(x, w) = \eta(x, y) - a\,q(x) = 0$이고, $y = ax + w$이므로 형식의 (3)에 의해 $q(y) = a^2 q(x) + q(w)$이다. $\eta(x, y) = a\,q(x)$이므로
$$
\begin{aligned}
&\eta(x, y)^2 - q(x)\,q(y) \\
&\quad = a^2 q(x)^2 - a^2 q(x)^2 - q(x)\,q(w) \\
&\quad = -q(x)\,q(w)
\end{aligned}
$$
이다. $w = 0$이면 이 값은 $0$이다. $w \ne 0$이면 (2)에 의해 $q(w) > 0$이고 $-q(x) > 0$이므로 이 값은 양수이다. 따라서 부등식이 성립하고, 등호가 성립하는 것은 정확히 $w = 0$, 곧 $y = ax$일 때이다. 또 $y = cx$이면 $\eta(x, y) = c\,q(x)$이므로 $a = c$이고 $w = 0$이다. $x \ne 0$이므로 $x, y$가 일차종속인 것은 정확히 $y = cx$인 실수 $c$가 있을 때이다.

**(4)의 증명.** (1)의 (i)에 의해 $-\eta(x, y) \ge 0$이다.

$x$, $y$가 모두 시간꼴이면 (3)에 의해
$$
\eta(x, y)^2 \ge (-q(x))(-q(y))
$$
이고, 두 변의 제곱근을 견주면 [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $-\eta(x, y) \ge |x|_\eta |y|_\eta$이다. 등호가 성립하는 것은 정확히 $y = cx$인 실수 $c$가 있을 때이고, $x_0$과 $y_0$이 양수이므로 이때 $c > 0$이다.

$x$, $y$ 가운데 빛꼴이 있으면 오른쪽은 $0$이므로 부등식이 성립하고, 등호는 $\eta(x, y) = 0$이라는 뜻이다. (1)의 (i)에 의해 이것은 정확히 $x$, $y$가 둘 다 빛꼴이고 같은 방향일 때이다. 같은 방향인 두 벡터 가운데 하나가 빛꼴이면 벡터의 (3)에 의해 다른 것도 빛꼴이므로, 이것은 정확히 $x$, $y$가 같은 방향일 때이다.

**(5)의 증명.** $|u|_\eta = |u'|_\eta = 1$이므로 (4)에 의해 부등식이 성립하고, 등호는 정확히 $u' = cu$인 $c > 0$이 있을 때 성립한다. 이때 $-1 = q(u') = c^2 q(u) = -c^2$이므로 $c = 1$이다.

**(6)의 증명.** 벡터의 (2)와 (3)에 의해 $x$와 $-x$ 가운데 하나, $y$와 $-y$ 가운데 하나는 미래 빛꼴 벡터이다. 이것을 $x^{\circ}$, $y^{\circ}$라 하자. $\eta(x, y) = 0$인 것은 정확히 $\eta(x^{\circ}, y^{\circ}) = 0$일 때이고, (1)의 (i)에 의해 정확히 $x^{\circ}$, $y^{\circ}$가 같은 방향일 때이다. 두 미래 벡터가 평행하면 시간 성분이 양수이므로 같은 방향이다. 따라서 이것은 정확히 $x$, $y$가 평행할 때이다.
:::

## 예시와 반례

:::example[공간의 차원이 1일 때의 등식]
$n = 1$이면 $\eta(x, y)^2 - q(x)q(y)$를 풀어 쓸 수 있습니다. $(-x_0y_0 + x_1y_1)^2 - (-x_0^2 + x_1^2)(-y_0^2 + y_1^2) = (x_0y_1 - x_1y_0)^2$입니다. 오른쪽은 제곱이므로 $n = 1$에서는 $x$가 시간꼴이 아니어도 (3)의 부등식이 성립하고, 등호는 $x$, $y$가 평행할 때입니다. $x = (2, 1)$, $y = (3, 0)$이면 $\eta(x, y)^2 = 36$, $q(x)q(y) = (-3)(-9) = 27$이고 차는 $9 = (2 \cdot 0 - 1 \cdot 3)^2$입니다.
:::

:::counterexample[x가 공간꼴이면 부등식이 거꾸로 성립할 수 있다]
$n = 2$에서 $x = e_1$, $y = e_2$이면 $\eta(x, y)^2 = 0$이고 $q(x)q(y) = 1$입니다. (3)의 부등식은 성립하지 않습니다. 두 벡터가 놓인 평면에서는 $\eta$가 보통의 내적이므로 보통의 코시–슈바르츠 부등식이 성립하기 때문입니다.
:::

:::counterexample[x가 빛꼴이면 평행하지 않아도 등호가 성립할 수 있다]
$n = 2$에서 $x = e_0 + e_1$, $y = e_2$이면 $\eta(x, y) = 0$이고 $q(x) = 0$이므로 $\eta(x, y)^2 = q(x)q(y)$입니다. 그러나 둘은 평행하지 않습니다. $x$가 빛꼴이면 $q(x)q(y) = 0$이므로 부등식은 언제나 성립하지만, $n \ge 2$이면 이렇게 등호의 조건이 (3)과 다릅니다.
:::

## 확인 질문

:::check[두 미래 벡터가 하나는 시간꼴이고 하나는 빛꼴이면 $\eta$의 값이 $0$일 수 있는가?]
없습니다. (1)의 (i)에서 $\eta(x, y) = 0$이려면 둘 다 빛꼴이어야 합니다. 예컨대 $x = (2, 1)$, $y = (1, 1)$이면 $\eta(x, y) = -2 + 1 = -1$입니다. 이때 (4)의 오른쪽은 $|y|_\eta = 0$이어서 $0$이고 부등식은 등호 없이 성립합니다.
:::

:::check[길이가 $1$인 미래 벡터 $u = (\cosh s, \sinh s)$와 $u' = (\cosh t, \sinh t)$에서 $-\eta(u, u')$은 얼마인가?]
[[hyperbolic-cosine-and-sine|쌍곡코사인의 덧셈 공식]]에 의해 $\cosh s \cosh t - \sinh s \sinh t = \cosh(s - t)$입니다. 이 값은 언제나 $1$ 이상이고 $s = t$일 때만 $1$입니다. (5)와 맞습니다.
:::
