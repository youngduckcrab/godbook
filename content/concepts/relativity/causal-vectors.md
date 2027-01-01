---
title: 시간꼴·빛꼴·공간꼴 벡터와 미래
title_en: Timelike, Lightlike and Spacelike Vectors and the Future
aliases: [시간꼴 벡터, 빛꼴 벡터, 공간꼴 벡터, 인과 벡터, 미래 벡터, 과거 벡터, 널벡터, timelike vector, lightlike vector, null vector, spacelike vector, causal vector, future-directed vector, light cone]
kind: definition
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 영이 아닌 벡터 x를 q(x)의 부호에 따라 시간꼴, 빛꼴, 공간꼴로 나누고, 시간꼴이거나 빛꼴이면서 시간 성분이 양수인 벡터를 미래 벡터라 한다. 미래 벡터의 합은 미래이고, 합이 빛꼴인 것은 더한 것이 모두 한 방향의 빛꼴일 때뿐이다. 미래 시간꼴 벡터 전체는 열린 볼록집합이다.
requires: [minkowski-form, norm-in-inner-product-space, triangle-inequality-for-norm, convex-set, continuity-of-maps-into-rn, continuous-map, closed-set, standard-topology-on-reals]
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.2절, 식 (1)–(2c), p.6; 시간의 방향과 식 (7a)–(7c), p.7; 미래 빛꼴 벡터의 합에 관한 문장, p.7–8"
    checked: original
    note: "출처는 v² 이 양수, 0, 음수인 것을 timelike, lightlike, spacelike 라 하며 부호가 이 항목과 반대이다. 출처의 정의를 그대로 읽으면 영벡터는 lightlike 이지만 이 항목은 영벡터를 어느 종류에도 넣지 않는다. 출처는 기준이 되는 시간꼴 벡터 하나를 골라 미래를 정하고, 이 항목은 좌표의 시간 성분의 부호로 정한다. 출처 p.7–8 은 L± 의 두 벡터가 평행하지 않으면 그 합이 C± 에 든다고 증명 없이 적으며, 이것은 (4)에서 둘 다 빛꼴인 경우이다. 출처 p.7 은 시간의 방향이 같은 시간꼴 벡터의 모임과 인과 벡터의 모임이 덧셈과 양수배에 닫혀 있다고도 증명 없이 적는다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.2.2절 Invariance of the interval, p.6–7"
    checked: original
    note: "출처는 시공간의 두 점 사이를 빛이 지나갈 수 있을 때 그 차의 간격의 제곱이 0 이라는 것을 쓴다. 이 항목은 벡터의 종류를 q 의 부호로 정의하고 빛은 직관에서만 말한다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/Causality/Basic.lean:39, 51, 107, 128; Physlib/Relativity/Causality/LightLike.lean:37"
    checked: original
    note: "출처의 형식은 부호수가 (+,−,…,−) 이고, LightLike.lean:37 은 영벡터가 lightLike 로 분류된다는 보조정리이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 원소 $x = (x_0, \mathbf{x})$, 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. $\lVert \mathbf{x} \rVert$는 $\mathbb{R}^n$의 [[norm-in-inner-product-space|노름]]이다.

**벡터의 종류.** $x \in \mathbb{R}^{1+n}$이라 하자.

- $x$가 **시간꼴**(timelike)인 것은 정확히 $q(x) < 0$일 때이다.
- $x$가 **빛꼴**(lightlike, null)인 것은 정확히 $x \ne 0$이고 $q(x) = 0$일 때이다.
- $x$가 **공간꼴**(spacelike)인 것은 정확히 $q(x) > 0$일 때이다.

영벡터는 어느 종류도 아니다. 시간꼴이거나 빛꼴인 벡터를 **인과 벡터**(causal vector)라 한다.

**미래와 과거.** 인과 벡터 $x$가 **미래 벡터**인 것은 정확히 $x_0 > 0$일 때이고, **과거 벡터**인 것은 정확히 $x_0 < 0$일 때이다. 미래 벡터이면서 시간꼴인 것을 미래 시간꼴 벡터, 미래 벡터이면서 빛꼴인 것을 미래 빛꼴 벡터라 한다.

**평행.** $x, y \in \mathbb{R}^{1+n}$이 **평행하다**는 것은 정확히 $y = cx$이거나 $x = cy$인 실수 $c$가 있을 때이다. 둘이 **같은 방향**인 것은 정확히 $x \ne 0$이고 $y = cx$인 실수 $c > 0$이 있을 때이다.

다음이 성립한다. 아래에서 $x, y \in \mathbb{R}^{1+n}$이다.

1. (한 종류) $x \ne 0$이면 $x$는 시간꼴, 빛꼴, 공간꼴 가운데 정확히 하나이다.
2. (성분으로 판정) $x$가 시간꼴인 것은 정확히 $\lVert \mathbf{x} \rVert < |x_0|$일 때이다. $x$가 인과 벡터인 것은 정확히 $x \ne 0$이고 $\lVert \mathbf{x} \rVert \le |x_0|$일 때이고, 이때 $x_0 \ne 0$이다. 따라서 인과 벡터는 미래 벡터이거나 과거 벡터이고 둘 다는 아니다. $x$가 미래 벡터인 것은 정확히 $x_0 > 0$이고 $\lVert \mathbf{x} \rVert \le x_0$일 때이다.
3. (실수배) $c \ne 0$이면 $cx$와 $x$는 같은 종류이다. $x$가 미래 벡터이면 $c > 0$일 때 $cx$는 미래 벡터이고 $c < 0$일 때 과거 벡터이다. 과거 벡터에서는 그 반대이다.
4. (미래 벡터의 합) $x$, $y$가 미래 벡터이면 $x + y$는 미래 벡터이다. $x + y$가 빛꼴인 것은 정확히 $x$, $y$가 둘 다 빛꼴이고 같은 방향일 때이다.
5. (여러 미래 벡터의 합) $r \ge 1$이 정수이고 $v_1, \dots, v_r$이 모두 미래 벡터이면 $v_1 + \cdots + v_r$은 미래 벡터이다. 이 합이 빛꼴인 것은 정확히 $v_1$이 빛꼴이고 $v_1, \dots, v_r$이 모두 $v_1$의 양수배일 때이다.
6. (볼록집합) 미래 시간꼴 벡터 전체의 집합은 $\mathbb{R}^{1+n}$의 열린집합이고 [[convex-set|볼록]]이다. 미래 벡터 전체의 집합에 영벡터를 더한 집합은 $\mathbb{R}^{1+n}$의 닫힌집합이고 볼록이다.
:::

:::english
Let $n$ be a natural number. Elements $x = (x_0, \mathbf{x})$ of $\mathbb{R}^{1+n}$, the Minkowski form $\eta$ and $q$ are those of Minkowski space, and $\lVert \mathbf{x} \rVert$ is the norm on $\mathbb{R}^n$.

**Types of vectors.** Let $x \in \mathbb{R}^{1+n}$.

- $x$ is **timelike** if and only if $q(x) < 0$.
- $x$ is **lightlike** (null) if and only if $x \ne 0$ and $q(x) = 0$.
- $x$ is **spacelike** if and only if $q(x) > 0$.

The zero vector is of none of these types. A vector that is timelike or lightlike is called a **causal vector**.

**Future and past.** A causal vector $x$ is a **future vector** if and only if $x_0 > 0$, and a **past vector** if and only if $x_0 < 0$. A future vector that is timelike is called a future timelike vector, and a future vector that is lightlike a future lightlike vector.

**Parallel vectors.** Vectors $x, y \in \mathbb{R}^{1+n}$ are **parallel** if and only if $y = cx$ or $x = cy$ for some real number $c$. They have the **same direction** if and only if $x \ne 0$ and $y = cx$ for some real number $c > 0$.

The following hold for $x, y \in \mathbb{R}^{1+n}$.

1. (One type) If $x \ne 0$, then $x$ is exactly one of timelike, lightlike and spacelike.
2. (Criterion by components) $x$ is timelike if and only if $\lVert \mathbf{x} \rVert < |x_0|$. $x$ is causal if and only if $x \ne 0$ and $\lVert \mathbf{x} \rVert \le |x_0|$, and in this case $x_0 \ne 0$. Hence a causal vector is a future vector or a past vector, but not both. $x$ is a future vector if and only if $x_0 > 0$ and $\lVert \mathbf{x} \rVert \le x_0$.
3. (Scalar multiples) If $c \ne 0$, then $cx$ and $x$ are of the same type. If $x$ is a future vector, then $cx$ is a future vector for $c > 0$ and a past vector for $c < 0$. For past vectors it is the other way round.
4. (Sum of future vectors) If $x$ and $y$ are future vectors, then $x + y$ is a future vector. The sum $x + y$ is lightlike if and only if $x$ and $y$ are both lightlike and have the same direction.
5. (Sum of several future vectors) If $r \ge 1$ is an integer and $v_1, \dots, v_r$ are all future vectors, then $v_1 + \cdots + v_r$ is a future vector. This sum is lightlike if and only if $v_1$ is lightlike and each of $v_1, \dots, v_r$ is a positive multiple of $v_1$.
6. (Convexity) The set of all future timelike vectors is an open subset of $\mathbb{R}^{1+n}$ and is convex. The set of all future vectors together with the zero vector is a closed subset of $\mathbb{R}^{1+n}$ and is convex.
:::

## 직관

원점에서 빛을 한 번 번쩍이면 시각 $x_0$에 빛은 반지름이 $x_0$인 구면 위에 있습니다. $n = 2$일 때 이것을 시각에 따라 쌓아 올리면 원뿔의 겉면이 되고, 그 위의 점이 미래 빛꼴 벡터입니다. 원뿔의 안쪽은 빛보다 느리게 가서 닿는 점, 곧 미래 시간꼴 벡터입니다. 원뿔의 바깥쪽은 빛도 아직 닿지 못한 점이고 공간꼴 벡터입니다. 아래쪽에는 과거의 원뿔이 똑같이 놓여 있습니다.

위쪽 원뿔과 아래쪽 원뿔은 원점에서만 만납니다. 그래서 인과 벡터에는 미래인지 과거인지가 분명하게 정해집니다. 공간꼴 벡터의 시간 성분은 양수일 수도, $0$일 수도, 음수일 수도 있지만 그것으로 미래와 과거를 나누지는 않습니다.

(4)는 미래로 가는 두 걸음을 이어도 미래로 간다는 말입니다. 첫 걸음에 $\lVert \mathbf{x} \rVert$, 둘째 걸음에 $\lVert \mathbf{y} \rVert$만큼 가면 떨어진 거리는 많아야 둘의 합인데, 걸린 시간은 꼭 둘의 합입니다. 합이 빛꼴이려면 줄곧 빛의 빠르기로, 방향을 바꾸지 않고 갔어야 합니다. 도중에 방향을 바꾸거나 천천히 갔으면 빛보다 뒤처집니다.

빛꼴에 영벡터를 넣는 책도 있습니다. 이 강의는 넣지 않으므로 "빛꼴"이라고 하면 영벡터가 아니라는 말까지 들어 있습니다.

## 성질의 증명

:::proof
"노름의 ($k$)"는 [[norm-in-inner-product-space|내적공간의 노름]], "삼각의 ($k$)"는 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 번호이다. 정의에서 $q(x) = \lVert \mathbf{x} \rVert^2 - |x_0|^2$이고 $0 \le \lVert \mathbf{x} \rVert$, $0 \le |x_0|$이다.

**(1)의 증명.** 실수 $q(x)$는 음수이거나 $0$이거나 양수이고 이 가운데 정확히 하나이다.

**(2)의 증명.** $0$ 이상인 두 실수의 크기는 제곱의 크기와 같은 순서이므로, $q(x) < 0$인 것은 정확히 $\lVert \mathbf{x} \rVert < |x_0|$일 때이고 $q(x) \le 0$인 것은 정확히 $\lVert \mathbf{x} \rVert \le |x_0|$일 때이다. 시간꼴이면 $x \ne 0$이므로($q(0) = 0$) 인과 벡터인 것은 정확히 $x \ne 0$이고 $q(x) \le 0$일 때이다. 이때 $x_0 = 0$이면 $\lVert \mathbf{x} \rVert \le 0$이고 노름의 (1)에 의해 $\mathbf{x} = \mathbf{0}$, 곧 $x = 0$이 되어 어긋난다. 따라서 $x_0 \ne 0$이고, $x_0 > 0$과 $x_0 < 0$ 가운데 정확히 하나가 성립한다. 마지막 문장은 $x_0 > 0$이면 $x \ne 0$이고 $|x_0| = x_0$이라는 것에서 나온다.

**(3)의 증명.** [[minkowski-form|민코프스키 공간]]의 (1)에 의해 $q(cx) = c^2 q(x)$이고 $c^2 > 0$이며, $cx = 0$인 것은 정확히 $x = 0$일 때이다. $cx$의 시간 성분은 $c x_0$이므로 그 부호는 $c > 0$이면 $x_0$의 부호와 같고 $c < 0$이면 반대이다.

**(4)의 증명.** (2)에 의해 $\lVert \mathbf{x} \rVert \le x_0$, $\lVert \mathbf{y} \rVert \le y_0$이고 $x_0$, $y_0$은 양수이다. 삼각의 (1)에 의해
$$
\begin{aligned}
\lVert \mathbf{x} + \mathbf{y} \rVert &\le \lVert \mathbf{x} \rVert + \lVert \mathbf{y} \rVert \\
&\le x_0 + y_0
\end{aligned}
$$
이고 $x_0 + y_0 > 0$이므로 (2)에 의해 $x + y$는 미래 벡터이다.

$x + y$가 빛꼴이라 하자. (2)에 의해 $\lVert \mathbf{x} + \mathbf{y} \rVert = x_0 + y_0$이므로 위의 두 부등식은 모두 등식이다. 둘째 등식에서 $\lVert \mathbf{x} \rVert = x_0$, $\lVert \mathbf{y} \rVert = y_0$이므로 $x$, $y$는 빛꼴이고, 두 노름이 양수이므로 $\mathbf{x} \ne \mathbf{0}$, $\mathbf{y} \ne \mathbf{0}$이다. 첫째 등식과 삼각의 (2)에 의해 $\mathbf{y} = c\mathbf{x}$이거나 $\mathbf{x} = c\mathbf{y}$인 실수 $c \ge 0$이 있다. 두 벡터가 영벡터가 아니므로 $c > 0$이고, 뒤의 경우에는 $c^{-1}$을 다시 $c$로 써서 $\mathbf{y} = c\mathbf{x}$, $c > 0$으로 둘 수 있다. 그러면 $y_0 = \lVert \mathbf{y} \rVert = c \lVert \mathbf{x} \rVert = c x_0$이므로 $y = cx$이다. 거꾸로 $x$가 빛꼴이고 $y = cx$, $c > 0$이면 $x + y = (1 + c)x$이고 (3)에 의해 빛꼴이다.

**(5)의 증명.** $r$에 대한 귀납법으로 보인다. $r = 1$이면 분명하다. $r$일 때 성립한다고 하고 $s = v_1 + \cdots + v_r$, $v = v_{r+1}$이라 하자. 가정에 의해 $s$는 미래 벡터이므로 (4)에 의해 $s + v$도 미래 벡터이고, $s + v$가 빛꼴인 것은 정확히 $s$가 빛꼴이고 $v$가 $s$의 양수배일 때이다($v$는 그때 (3)에 의해 저절로 빛꼴이다). 가정에 의해 $s$가 빛꼴인 것은 정확히 $v_1$이 빛꼴이고 $v_1, \dots, v_r$이 모두 $v_1$의 양수배일 때이고, 이때 $s$도 $v_1$의 양수배이므로 $v$가 $s$의 양수배인 것은 정확히 $v_1$의 양수배일 때이다.

**(6)의 증명.** $x$에서의 값이 $f(x) = x_0 - \lVert \mathbf{x} \rVert$인 함수 $f : \mathbb{R}^{1+n} \to \mathbb{R}$를 생각하자. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)–(4)에 의해 $x_0$과 $\mathbf{x}$는 $x$에 대해 연속이고 따라서 $f$는 연속이다. (2)에 의해 미래 시간꼴 벡터 전체의 집합은 $f(x) > 0$인 $x$ 전체의 집합이다. $\lVert \mathbf{x} \rVert < x_0$이면 $x_0 > 0$이기 때문이다. 또 미래 벡터 전체에 영벡터를 더한 집합은 $f(x) \ge 0$인 $x$ 전체의 집합이다. $\lVert \mathbf{x} \rVert \le x_0$이고 $x_0 = 0$이면 $x = 0$이기 때문이다. $r > 0$이면 $0$과 $2r$을 끝점으로 하는 열린구간은 $r$을 포함하고 양수로만 이루어지므로, 양수 전체는 [[standard-topology-on-reals|보통 위상]]의 $\mathbb{R}$에서 열린집합이다. 음수 전체도 마찬가지이다. 따라서 첫째 집합은 [[continuous-map|연속함수]]에 의한 열린집합의 역상이어서 열려 있고, 둘째 집합은 그 여집합이 열려 있으므로 [[closed-set|닫힌집합]]이다.

$x$, $y$가 미래 시간꼴 벡터이고 $0 \le t \le 1$이라 하자. $t = 0$이나 $t = 1$이면 $(1 - t)x + ty$는 $x$나 $y$이다. $0 < t < 1$이면 (3)에 의해 $(1 - t)x$와 $ty$는 미래 시간꼴 벡터이고, (4)에 의해 그 합은 미래 벡터이며 빛꼴이 아니므로 시간꼴이다. 둘째 집합의 두 원소에서도 $(1 - t)x$와 $ty$는 저마다 미래 벡터이거나 영벡터이고, 그 합은 (4)에 의해 미래 벡터이거나 영벡터이다.
:::

## 예시와 반례

:::example[공간의 차원이 2일 때 벡터 셋의 종류]
$n = 2$라 합시다. $x = (3, 1, 2)$는 $q(x) = -9 + 5 = -4$이므로 시간꼴이고 시간 성분이 양수이므로 미래 벡터입니다. $y = (-5, 3, 4)$는 $q(y) = -25 + 25 = 0$이므로 빛꼴이고 과거 벡터입니다. $z = (1, 2, 0)$은 $q(z) = -1 + 4 = 3$이므로 공간꼴입니다. $z$의 시간 성분은 양수이지만 $z$는 미래 벡터가 아닙니다. 미래와 과거는 인과 벡터에만 쓰는 말입니다.
:::

:::example[방향이 다른 두 빛꼴 벡터의 합]
$n = 1$에서 $x = (1, 1)$과 $y = (1, -1)$은 미래 빛꼴 벡터이고 평행하지 않습니다. 합은 $(2, 0)$이고 $q = -4$이므로 (4)가 말하는 대로 시간꼴입니다. 반대로 미래 시간꼴 벡터 $(2, 0)$은 빛꼴 벡터 둘의 합으로 쓰였습니다. 미래 시간꼴 벡터끼리 더하면 늘 미래 시간꼴이지만, 미래 빛꼴 벡터끼리 더한 것은 이렇게 빛꼴이 아닐 수 있습니다.
:::

:::counterexample[공간꼴 벡터의 합은 공간꼴이 아닐 수 있다]
$n = 1$에서 $(1, 2)$와 $(1, -2)$는 $q = -1 + 4 = 3$인 공간꼴 벡터입니다. 그 합 $(2, 0)$은 $q = -4$인 시간꼴 벡터입니다. 또 $(1, 2)$와 $(0, -1)$은 공간꼴이고 합 $(1, 1)$은 빛꼴입니다. (4)와 같은 규칙은 공간꼴 벡터에는 없습니다.
:::

:::counterexample[미래 벡터와 과거 벡터의 합]
(4)에서 둘 다 미래라는 가정은 빠질 수 없습니다. $(2, 1)$은 미래 시간꼴이고 $(-2, 1)$은 과거 시간꼴이지만 합 $(0, 2)$는 공간꼴입니다. 둘째 걸음에서 시간을 거꾸로 되돌렸기 때문입니다.
:::

## 확인 질문

:::check[빛꼴 벡터 전체에 영벡터를 더한 집합은 부분공간인가?]
아닙니다. $(1, 1, 0, \dots, 0)$과 $(1, -1, 0, \dots, 0)$은 빛꼴이지만 합 $(2, 0, \dots, 0)$은 시간꼴입니다. 실수배에 대해서는 (3)에 의해 닫혀 있으므로 원점을 지나는 직선들의 모임이기는 합니다. $n = 1$이면 그 직선은 $x_1 = x_0$과 $x_1 = -x_0$의 둘입니다.
:::

:::check[$x$가 공간꼴이고 시간 성분이 $0$이면 $x$에 작은 벡터를 더해도 여전히 공간꼴인가?]
충분히 작으면 그렇습니다. 민코프스키 공간의 (7)에 의해 $q$는 연속이므로 $q > 0$인 점들의 집합은 열려 있습니다. 시간 성분이 $0$이라는 조건은 필요하지 않습니다. 어느 만큼 작아야 하는지는 $x$에 따라 다릅니다. $x = (0, 1)$에 $(2, 0)$을 더하면 $(2, 1)$이 되어 시간꼴입니다.
:::
