---
title: 부분기울기와 켤레함수
title_en: Subgradients and the Conjugate
aliases: [펜셸 부등식의 등호, 켤레함수의 부분기울기, 켤레함수의 그래디언트, Fenchel-Young equality, inversion rule for subgradients]
kind: theorem
field: optimization
msc: ["90C25", "49N15", "26B25"]
level: undergrad
summary: 펜셸 부등식의 등호가 성립하는 것은 부분기울기일 때이다. 닫힌 볼록함수에서는 z 가 x 에서의 부분기울기인 것과 x 가 켤레함수의 z 에서의 부분기울기인 것이 같고, 켤레함수의 부분기울기와 그래디언트가 일차함수를 뺀 함수의 최소점을 알려 준다.
requires: [standard-inner-product, euclidean-metric-on-rn, convex-set, epigraph-and-closed-convex-function, minimizers-of-closed-convex-functions, subgradient, convex-conjugate, fenchel-moreau-theorem, interior-and-closure, compact-metric-closed-and-bounded, first-order-optimality-and-normal-cone, existence-of-subgradients, directional-derivative-and-subgradients]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "5 Proximal gradient methods, Example 5.6 의 (iii) p.48, 7.1 Fenchel duality, Lemma 7.7 과 증명 p.64"
    checked: original
    note: "Lemma 7.7 은 닫힌 볼록함수에서 펜셸 부등식의 등호, x 에서의 부분기울기, 켤레함수의 부분기울기라는 세 조건이 같다는 것이다. (3)이 이것이고, 등호와 부분기울기를 정의에서 잇고 켤레를 한 번 더 취해 같은 논법을 되풀이하는 증명의 길도 같다. 이 항목은 앞의 두 조건이 같다는 것에 닫힌 볼록함수라는 가정이 필요하지 않다는 것을 (1)로 나누어 적고, x 가 정의역의 점이라는 것도 결론에 넣는다. 예시 '문턱을 넘어야 움직이는 최소점'의 최소점은 Example 5.6 의 (iii)의 식에서 τ 가 1 인 경우와 같은 대상이다."
  - ref: chewi-lectures-on-optimization
    loc: "9.2 Duality correspondences, Theorem 9.6 과 증명 p.72, Theorem 9.7 다음의 두 문단 p.73"
    checked: original
    note: "Theorem 9.6 이 (1)과 (3)이다. 그 증명은 등호에서 두 부분기울기를 함께 얻는다. (2)의 앞부분은 같은 계산이다. 73쪽은 부분기울기가 있는 점에서 켤레를 두 번 취한 값이 원래 값과 같다고 적고, 이것이 (2)의 뒷부분이다. 이어서 값이 어떤 수 이하인 점의 집합이 유계인 것과 0 이 켤레함수의 정의역의 내부에 드는 것이 같다는 것을 다른 책을 인용해 적는다. (5)의 (i)은 이것을 최소점 전체의 집합으로 적은 것이고, 부분기울기 전체가 유계인 점이 내부의 점이라는 것에서 끌어낸다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.5"
    checked: original
    note: "볼록이 아니어도 등호가 정확히 부분기울기일 때 성립한다는 것과, 닫힌 볼록함수이면 켤레함수의 부분기울기와도 같은 말이라는 것을 증명 없이 적는다."
  - ref: bubeck-convex-optimization
    loc: "5.1 Sum of a smooth and a simple non-smooth term p.311"
    checked: original
    note: "예시 '문턱을 넘어야 움직이는 최소점'의 최소점은 이 쪽의 수축 연산자 τ 에서 문턱이 1 인 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$는 함수이다. 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], $\partial f(x)$와 내부의 점에서의 미분가능은 [[subgradient|부분기울기]]의 것이다. $K^{\star}$와 $f^{\star}$는 [[convex-conjugate|켤레함수]], $K^{\star\star}$와 $f^{\star\star}$는 [[fenchel-moreau-theorem|이중 켤레함수]]의 것이다. $K^{\star} \ne \emptyset$이면 $K^{\star}$는 볼록집합이므로(켤레함수의 (2)) $z \in K^{\star}$에서 $\partial f^{\star}(z)$가 정해진다. $\operatorname{Int}$는 [[interior-and-closure|내부]]이고 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이며 $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|그래디언트]]이다. 다음이 성립한다.

1. (펜셸 부등식의 등호) $x \in K$이고 $z \in \mathbb{R}^n$이라 하자. $f$가 볼록이라고 가정하지 않는다. 다음 셋은 서로 같은 말이다.
   - (가) $z \in \partial f(x)$이다.
   - (나) $z \in K^{\star}$이고 $f(x) + f^{\star}(z) = \langle z, x \rangle$이다.
   - (다) $x$는 $y$에서의 값이 $f(y) - \langle z, y \rangle$인 함수 $K \to \mathbb{R}$의 최소점이다.

   특히 $\partial f(x) \subseteq K^{\star}$이다.
2. (한쪽 방향) $x \in K$이고 $z \in \partial f(x)$이면, $x \in \partial f^{\star}(z)$이고 $f^{\star\star}(x) = f(x)$이다. $f$가 볼록이라고 가정하지 않는다.
3. (서로 거꾸로) $f$가 닫힌 볼록함수이면, 모든 $x, z \in \mathbb{R}^n$에서 다음 셋은 서로 같은 말이다.
   - (가) $x \in K$이고 $z \in \partial f(x)$이다.
   - (나) $z \in K^{\star}$이고 $x \in \partial f^{\star}(z)$이다.
   - (다) $x \in K$이고 $z \in K^{\star}$이며 $f(x) + f^{\star}(z) = \langle z, x \rangle$이다.
4. (최소점을 켤레함수로 읽기) $f$가 닫힌 볼록함수이고 $z \in \mathbb{R}^n$이라 하자. $y$에서의 값이 $f(y) - \langle z, y \rangle$인 함수 $K \to \mathbb{R}$의 최소점 전체의 집합을 $M_z$로 쓰자. $z \in K^{\star}$이면 $M_z = \partial f^{\star}(z)$이고, $z \notin K^{\star}$이면 $M_z = \emptyset$이다. 특히 $0_{\mathbb{R}^n} \in K^{\star}$이면 $f$의 최소점 전체의 집합은 $\partial f^{\star}(0_{\mathbb{R}^n})$이다.
5. ($K^{\star}$의 내부의 점) $f$가 닫힌 볼록함수이고 $z \in \mathbb{R}^n$이며 $M_z$는 (4)의 집합이라 하자.
   - (i) $M_z$가 공집합이 아니고 유계인 것은 정확히 $z \in \operatorname{Int} K^{\star}$일 때이다. 특히 $f$의 최소점 전체의 집합이 공집합이 아니고 유계인 것은 정확히 $0_{\mathbb{R}^n} \in \operatorname{Int} K^{\star}$일 때이다.
   - (ii) $z \in \operatorname{Int} K^{\star}$라 하자. $f^{\star}$가 $z$에서 미분가능한 것은 정확히 $M_z$의 원소가 하나일 때이고, 이때 $M_z = \{\operatorname{grad} f^{\star}(z)\}$이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$ and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ be a nonempty convex set and $f : K \to \mathbb{R}$ a function. Closed convex functions, minimizers, $\partial f(x)$ and differentiability at an interior point, $K^{\star}$ and $f^{\star}$, and $K^{\star\star}$ and $f^{\star\star}$ are those defined earlier. If $K^{\star} \ne \emptyset$ then $K^{\star}$ is convex (by (2) of the entry on conjugates), so $\partial f^{\star}(z)$ is defined for $z \in K^{\star}$. The interior is written $\operatorname{Int}$, bounded sets are those of the entry on boundedness and compactness in metric spaces, and $\operatorname{grad}$ is the gradient. The following hold.

1. (Equality in Fenchel's inequality) Let $x \in K$ and $z \in \mathbb{R}^n$. Here $f$ is not assumed to be convex. The following three are equivalent.
   - (a) $z \in \partial f(x)$.
   - (b) $z \in K^{\star}$ and $f(x) + f^{\star}(z) = \langle z, x \rangle$.
   - (c) $x$ is a minimizer of the function $K \to \mathbb{R}$ whose value at $y$ is $f(y) - \langle z, y \rangle$.

   In particular $\partial f(x) \subseteq K^{\star}$.
2. (One direction) If $x \in K$ and $z \in \partial f(x)$, then $x \in \partial f^{\star}(z)$ and $f^{\star\star}(x) = f(x)$. Here $f$ is not assumed to be convex.
3. (Inverse to each other) If $f$ is a closed convex function, then for all $x, z \in \mathbb{R}^n$ the following three are equivalent.
   - (a) $x \in K$ and $z \in \partial f(x)$.
   - (b) $z \in K^{\star}$ and $x \in \partial f^{\star}(z)$.
   - (c) $x \in K$, $z \in K^{\star}$ and $f(x) + f^{\star}(z) = \langle z, x \rangle$.
4. (Reading minimizers from the conjugate) Let $f$ be a closed convex function and $z \in \mathbb{R}^n$. Write $M_z$ for the set of all minimizers of the function $K \to \mathbb{R}$ whose value at $y$ is $f(y) - \langle z, y \rangle$. If $z \in K^{\star}$ then $M_z = \partial f^{\star}(z)$, and if $z \notin K^{\star}$ then $M_z = \emptyset$. In particular, if $0_{\mathbb{R}^n} \in K^{\star}$, the set of all minimizers of $f$ is $\partial f^{\star}(0_{\mathbb{R}^n})$.
5. (Interior points of $K^{\star}$) Let $f$ be a closed convex function, $z \in \mathbb{R}^n$, and $M_z$ the set in (4).
   - (i) $M_z$ is nonempty and bounded if and only if $z \in \operatorname{Int} K^{\star}$. In particular the set of all minimizers of $f$ is nonempty and bounded if and only if $0_{\mathbb{R}^n} \in \operatorname{Int} K^{\star}$.
   - (ii) Let $z \in \operatorname{Int} K^{\star}$. Then $f^{\star}$ is differentiable at $z$ if and only if $M_z$ has exactly one element, and in that case $M_z = \{\operatorname{grad} f^{\star}(z)\}$.
:::

## 직관

기울기가 $z$인 판을 그래프 아래에서 들어 올리면 그래프에 막혀 멈춥니다. 멈춘 판이 $x$에서 그래프에 닿아 있다는 것을 세 가지로 말할 수 있습니다. $z$가 $x$에서의 부분기울기라고 해도 되고, 펜셸 부등식이 등호라고 해도 되고, 그래프에서 $\langle z, \cdot \rangle$를 뺀 함수가 $x$에서 가장 작다고 해도 됩니다. (1)은 이 세 문장이 같다는 말이고, 볼록이라는 가정이 필요 없습니다.

등호의 식 $f(x) + f^{\star}(z) = \langle z, x \rangle$는 $x$와 $z$에 대하여 똑같이 생겼습니다. 그래서 $f$와 $f^{\star}$의 자리를 바꾸어 읽을 수 있습니다. $f$의 부분기울기는 점에서 기울기로 가는 대응이고, $f^{\star}$의 부분기울기는 그 대응을 거꾸로 읽은 것입니다. 자리를 바꾸어 온전히 되돌아오려면 $f^{\star\star} = f$여야 하므로, (3)에는 닫힌 볼록함수라는 가정이 듭니다.

가격으로 읽으면 (4)는 이렇게 됩니다. 닫힌 볼록함수 $f$가 비용이고 $K^{\star}$의 원소 $z$가 가격이면 $f^{\star}(z)$는 이익의 상한이고, 이익을 가장 크게 하는 생산량들이 $f^{\star}$의 $z$에서의 부분기울기입니다. 가장 좋은 생산량이 하나뿐이고 $z$가 $K^{\star}$의 내부에 있으면, 가격이 조금 오를 때 이익이 느는 비율이 바로 그 생산량입니다. 최소점을 찾는 문제가 켤레함수를 미분하는 문제로 바뀌는 것입니다.

## 증명

:::idea
부분기울기의 부등식을 옮겨 적으면 $\langle z, y \rangle - f(y) \le \langle z, x \rangle - f(x)$이고, 이것은 켤레함수를 정하는 상한이 $x$에서 도달된다는 뜻이다. 이 등식은 $f$와 $f^{\star}$에 대하여 대칭이므로, $f^{\star\star} = f$이면 같은 논법을 $f^{\star}$에 되풀이할 수 있다. (5)는 내부의 점에서만 부분기울기 전체가 공집합이 아니고 유계라는 사실을 $f^{\star}$에 쓴 것이다.
:::

:::hint
(1)에서 (가)의 부등식을 $\langle z, y \rangle - \beta \le f(y)$ 꼴로 고쳐 쓰면 $\beta$는 얼마인가? 켤레함수의 (1)의 (i)을 쓴다.
:::

:::hint
(3)은 $f^{\star}$와 점 $z$, $x$에 (1)을 쓰고 펜셸–모로 정리로 $f^{\star\star}$를 $f$로 바꾼다.
:::

:::proof
**(1).** (가)와 (다)가 같은 말이라는 것은 부분기울기의 (2)의 (i)이다. (가)는 모든 $y \in K$에서
$$
\begin{aligned}
&\langle z, y \rangle - (\langle z, x \rangle - f(x)) \\
&\quad \le f(y)
\end{aligned}
$$
라는 것이고, 켤레함수의 (1)의 (i)에 의해 이것은 $z \in K^{\star}$이고 $f^{\star}(z) \le \langle z, x \rangle - f(x)$라는 것과 같다. $z \in K^{\star}$이면 펜셸 부등식(켤레함수의 (3))에 의해 $\langle z, x \rangle - f(x) \le f^{\star}(z)$이므로, 이것은 (나)와 같다.

**(2).** (1)에 의해 $z \in K^{\star}$이고 $f(x) = \langle z, x \rangle - f^{\star}(z)$이다. 모든 $w \in K^{\star}$에서 펜셸 부등식에 의해
$$
\begin{aligned}
f^{\star}(w) &\ge \langle w, x \rangle - f(x) \\
&= f^{\star}(z) + \langle x, w - z \rangle
\end{aligned}
$$
이다. 곧 $x \in \partial f^{\star}(z)$이다. $K^{\star} \ne \emptyset$이므로 펜셸–모로 정리의 (1)에 의해 $x \in K^{\star\star}$이고 $f^{\star\star}(x) \le f(x)$이다. $f^{\star\star}(x)$는 $\langle z, x \rangle - f^{\star}(z) = f(x)$ 이상이므로 $f^{\star\star}(x) = f(x)$이다.

**(3).** (가)와 (다)가 같은 말이라는 것은 (1)이다. $f$가 닫힌 볼록함수이므로 $K^{\star} \ne \emptyset$이고(켤레함수의 (6)의 (i)) $f^{\star} : K^{\star} \to \mathbb{R}$에 (1)을 쓸 수 있다. $z \in K^{\star}$일 때 $x \in \partial f^{\star}(z)$인 것은 정확히 $x \in K^{\star\star}$이고 $f^{\star}(z) + f^{\star\star}(x) = \langle x, z \rangle$일 때이다. 펜셸–모로 정리의 (2)의 (i)에 의해 $K^{\star\star} = K$이고 $f^{\star\star} = f$이므로, (나)는 (다)와 같은 말이다.

**(4).** (1)에 의해 $M_z$는 $z \in \partial f(x)$인 $x \in K$ 전체의 집합이다. $M_z$에 원소가 있으면 (1)에 의해 $z \in K^{\star}$이다. $z \in K^{\star}$이면 (3)에 의해 $M_z$는 $x \in \partial f^{\star}(z)$인 $x \in \mathbb{R}^n$ 전체의 집합, 곧 $\partial f^{\star}(z)$이다. $z = 0_{\mathbb{R}^n}$이면 $M_z$는 $f$의 최소점 전체의 집합이다.

**(5).** $f^{\star}$는 볼록이다(켤레함수의 (2)). $z \notin K^{\star}$이면 $M_z = \emptyset$이고 $z \notin \operatorname{Int} K^{\star}$이므로 (i)의 두 조건이 모두 거짓이다. $z \in K^{\star}$이면 (4)에 의해 $M_z = \partial f^{\star}(z)$이고, [[existence-of-subgradients|부분기울기의 존재]]의 (5)의 마지막 문장을 $f^{\star}$에 쓰면 이 집합이 공집합이 아니고 유계인 것은 정확히 $z \in \operatorname{Int} K^{\star}$일 때이다. (ii)는 $M_z = \partial f^{\star}(z)$에 [[directional-derivative-and-subgradients|한쪽 방향 미분계수와 부분기울기]]의 (6)을 쓴 것이다.
:::

## 예시와 반례

:::example[구간과 꺾인 함수]
$[0, 1]$에서 값이 $0$인 함수를 $f$라 합시다. $zx$는 $[0, 1]$에서 $x = 0$이나 $x = 1$일 때 가장 크므로 $K^{\star} = \mathbb{R}$이고 $f^{\star}(z) = \max\{0, z\}$입니다. 부분기울기를 양쪽에서 적으면 다음과 같습니다.

| $x \in [0, 1]$ | $\partial f(x)$ |
|---|---|
| $x = 0$ | $\{z : z \le 0\}$ |
| $0 < x < 1$ | $\{0\}$ |
| $x = 1$ | $\{z : z \ge 0\}$ |

| $z \in \mathbb{R}$ | $\partial f^{\star}(z)$ |
|---|---|
| $z < 0$ | $\{0\}$ |
| $z = 0$ | $[0, 1]$ |
| $z > 0$ | $\{1\}$ |

$z \in \partial f(x)$인 쌍 $(x, z)$를 모으면 두 표가 같은 집합을 줍니다. 이 집합은 평면에서 계단 하나의 모양이고, $f^{\star}$의 표는 그 계단을 $x$축과 $z$축의 자리를 바꾸어 읽은 것입니다.
:::

:::example[문턱을 넘어야 움직이는 최소점]
$\mathbb{R}$에서 $f(x) = \tfrac{1}{2}x^2 + |x|$라 합시다. $z > 1$이면 $zx - f(x)$는 $x = z - 1$에서, $z < -1$이면 $x = z + 1$에서, $|z| \le 1$이면 $x = 0$에서만 최댓값을 갖습니다. 그래서 $K^{\star} = \mathbb{R}$이고
$$
f^{\star}(z) = \tfrac{1}{2}\bigl(\max\{0, |z| - 1\}\bigr)^2
$$
입니다. 최소점이 늘 하나이므로 (5)의 (ii)에 의해 $f^{\star}$는 모든 점에서 미분가능하고, 미분계수는 $z > 1$에서 $z - 1$, $|z| \le 1$에서 $0$, $z < -1$에서 $z + 1$입니다. $f$는 $0$에서 꺾여 있지만 $f^{\star}$는 꺾인 곳이 없습니다. $f$의 $0$에서의 부분기울기 $[-1, 1]$이 $f^{\star}$가 평평한 구간으로 바뀌었습니다.
:::

:::counterexample[닫혀 있지 않으면 거꾸로 읽을 수 없다]
$[0, 1]$에서 $f(0) = 1$이고 $0 < x \le 1$이면 $f(x) = 0$인 함수의 켤레함수도 펜셸–모로 정리의 (6)에 의해 $\max\{0, z\}$이므로 $0 \in \partial f^{\star}(0)$입니다. 그러나 $0$은 $f$의 최소점이 아니므로 $0 \notin \partial f(0)$입니다. 실제로 $f(0) + f^{\star}(0) = 1$이어서 펜셸 부등식은 등호가 아닙니다. $f$가 볼록이어도 에피그래프가 닫힌집합이 아니면 (3)의 (나)에서 (가)가 나오지 않을 수 있습니다.
:::

## 확인 질문

:::check[켤레함수에서 부분기울기 찾기]
$\{x \in \mathbb{R} : x \ge 0\}$에서 $f(x) = -\sqrt{x}$의 켤레함수는 $\{z : z < 0\}$에서 $f^{\star}(z) = -\tfrac{1}{4z}$입니다. $\partial f(4)$와 $\partial f(0)$을 $f^{\star}$만 써서 구해 보십시오.

---

$\partial f(4) = \{-\tfrac{1}{4}\}$이고 $\partial f(0) = \emptyset$입니다. $z < 0$에서 $f^{\star}$의 미분계수는 $\tfrac{1}{4z^2}$이므로 $\partial f^{\star}(z) = \{\tfrac{1}{4z^2}\}$입니다. $f$는 닫힌 볼록함수이므로 (3)에 의해 $\partial f(x)$는 $\tfrac{1}{4z^2} = x$인 $z < 0$ 전체입니다. $x = 4$이면 $z = -\tfrac{1}{4}$ 하나이고, $x = 0$이면 하나도 없습니다.
:::

:::check[최소점이 없는 함수]
$f$가 닫힌 볼록함수이고 값의 집합은 아래로 유계이지만 최소점이 없으면, $0_{\mathbb{R}^n}$은 $K^{\star}$의 어디에 있습니까?

---

$K^{\star}$에 들지만 내부에는 들지 않습니다. 값의 집합이 아래로 유계이므로 켤레함수의 (1)의 (ii)에 의해 $0_{\mathbb{R}^n} \in K^{\star}$입니다. 최소점 전체의 집합이 공집합이므로 (5)의 (i)에 의해 $0_{\mathbb{R}^n} \notin \operatorname{Int} K^{\star}$입니다. $\mathbb{R}$의 지수함수가 이런 함수입니다.
:::
