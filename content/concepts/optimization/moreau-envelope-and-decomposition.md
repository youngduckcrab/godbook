---
title: 모로 포락선과 모로 분해
title_en: Moreau Envelope and Moreau Decomposition
aliases: [모로 포락선, 모로–요시다 정칙화, 모로 분해, 모로 항등식, 후버 함수, 근접점 방법, Moreau envelope, Moreau–Yosida regularization, Moreau decomposition, Huber function, proximal point method]
kind: theorem
field: optimization
msc: ["90C25", "49J52"]
level: undergrad
summary: "닫힌 볼록함수에 옮긴 거리의 제곱을 더해 얻은 최솟값을 점의 함수로 보면, 최소점과 최솟값은 그대로이고 모든 점에서 미분가능한 볼록함수가 된다. 그 그래디언트는 근접 사상으로 적힌다. 또 모든 점은 함수의 근접 사상과 켤레함수의 근접 사상의 합으로 나뉘며, 볼록 뿔에서는 이것이 직교하는 두 벡터의 합이다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, epigraph-and-closed-convex-function, proximal-operator, minimizers-of-closed-convex-functions, subgradient, first-order-optimality-and-normal-cone, convex-conjugate, convex-function, upper-bound-and-supremum, functions-with-lipschitz-gradient, finitely-generated-convex-cone, projection-onto-a-closed-convex-set, distance-to-a-set, gradient-descent, cauchy-schwarz-inequality, subgradients-and-the-conjugate, gradient-descent-for-convex-functions, conjugate-examples]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "5 Proximal gradient methods, Definition 5.4, Lemma 5.5, Example 5.6, pp.47–48; Lemma 5.8 과 증명, Remark, pp.48–50; 7 Duality, Theorem 7.8, pp.64–65"
    checked: original
    note: "정의와 (1)의 (i), (2), (3)의 (i)에서 τ = 1 인 경우, (4)의 (i)과 n = 1 인 (ii)가 출처에 있고, (5)에서 근접점 방법의 걸음이 M_τ 에 대한 경사하강법의 걸음이라는 것은 Lemma 5.8 뒤의 Remark(p.50)에 있다. 출처는 Lemma 5.5 의 증명을 연습문제로 둔다. (2)의 증명에서 출처는 아래쪽 어림을 볼록성에서 얻고, 이 항목은 부분기울기 부등식에서 바로 얻어 볼록성까지 함께 증명한다. (3)의 (iii)은 (i)을 볼록 뿔에서 값이 0 인 함수에 쓴 것이다."
  - ref: chewi-lectures-on-optimization
    loc: "8 Proximal methods, Definition 8.2, p.61; 8.1 Algorithms and examples 의 (PPM), p.62"
    checked: original
    note: "포락선과 근접점 방법의 정의를 대조했다. 출처는 포락선을 모로–요시다 포락선이라 하고 매개변수를 h 로 쓴다."
  - ref: khademi-azarshab-duality-zoo
    loc: "9.5 Augmented Lagrangian duality, Property 9.12 뒤의 문단, p.33; B 의 Table B1 의 12번, p.49, Table B2 의 h_μ, p.50"
    checked: original
    note: "p.33 은 (2)의 그래디언트의 식과, 근접 사상의 한 걸음이 포락선에 대한 경사하강법의 걸음이라는 (5)의 말을 다른 책을 가리켜 적는다. Table B1 의 12번은 포락선의 켤레함수이고, 후버 함수와 그 켤레함수가 Table B2 에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $g : K \to \mathbb{R}$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이며 $\tau$는 양수이다. $\operatorname{prox}_{\tau g}$는 [[proximal-operator|근접 사상]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], $\partial g$는 [[subgradient|부분기울기]] 전체의 집합, $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|그래디언트]]이다. $K^{\star}$와 $g^{\star}$는 [[convex-conjugate|켤레함수]]의 것이다.

**모로 포락선.** $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&M_\tau(x) = \min\bigl\{g(y) \\
&\quad + \tfrac{1}{2\tau}\lVert y - x \rVert^2 : y \in K\bigr\}
\end{aligned}
$$
로 정한 함수 $M_\tau : \mathbb{R}^n \to \mathbb{R}$를 $g$의 매개변수 $\tau$인 **모로 포락선**(Moreau envelope)이라 한다. 근접 사상의 정의에 의해 이 최솟값은 $y = \operatorname{prox}_{\tau g}(x)$에서만 나온다. 곧 $p = \operatorname{prox}_{\tau g}(x)$이면 $M_\tau(x) = g(p) + \tfrac{1}{2\tau}\lVert x - p \rVert^2$이다.

다음이 성립한다.

1. (최소점이 같은 볼록함수)
   - (i) $M_\tau$는 $\mathbb{R}^n$에서 [[convex-function|볼록함수]]이다.
   - (ii) $x \in K$이고 $p = \operatorname{prox}_{\tau g}(x)$이면 $M_\tau(x) \le g(x) - \tfrac{1}{2\tau}\lVert x - p \rVert^2$이다. $M_\tau(x) = g(x)$인 것은 정확히 $x$가 $g$의 최소점일 때이다.
   - (iii) $g$의 값의 집합이 아래로 유계인 것은 정확히 $M_\tau$의 값의 집합이 아래로 유계일 때이고, 이때 두 집합의 [[upper-bound-and-supremum|하한]]은 같다. $M_\tau$의 최소점 전체의 집합은 $g$의 최소점 전체의 집합과 같다.
2. (그래디언트) $M_\tau$는 모든 점에서 미분가능하고
   $$
   \begin{aligned}
   &\operatorname{grad} M_\tau(x) \\
   &\quad = \tfrac{1}{\tau}\bigl(x - \operatorname{prox}_{\tau g}(x)\bigr)
   \end{aligned}
   $$
   이다. 이 벡터는 $\partial g(\operatorname{prox}_{\tau g}(x))$의 원소이다. $M_\tau$의 그래디언트는 $\tfrac{1}{\tau}$-[[functions-with-lipschitz-gradient|립시츠]]이다.
3. (모로 분해) $K^{\star}$는 공집합이 아니고 $g^{\star} : K^{\star} \to \mathbb{R}$는 닫힌 볼록함수이다. $x \in \mathbb{R}^n$이라 하자.
   - (i) 다음이 성립한다.
     $$
     \begin{aligned}
     x &= \operatorname{prox}_{\tau g}(x) \\
     &\quad + \tau\operatorname{prox}_{\tau^{-1}g^{\star}}(\tau^{-1}x)
     \end{aligned}
     $$
     특히 $x = \operatorname{prox}_g(x) + \operatorname{prox}_{g^{\star}}(x)$이다.
   - (ii) $g^{\star}$의 매개변수 $\tau^{-1}$인 모로 포락선을 $M^{\star}$로 쓰면 $M_\tau(x) + M^{\star}(\tau^{-1}x) = \tfrac{1}{2\tau}\lVert x \rVert^2$이다.
   - (iii) $K$가 닫힌 [[finitely-generated-convex-cone|볼록 뿔]]이고
     $$
     \begin{aligned}
     &K^{\circ} = \{z \in \mathbb{R}^n : \\
     &\quad \text{모든 } y \in K \text{에서} \\
     &\quad \langle z, y \rangle \le 0\}
     \end{aligned}
     $$
     라 하자. $K^{\circ}$도 닫힌 볼록 뿔이다. $u, v \in \mathbb{R}^n$에 대하여, $u = \operatorname{near}_K(x)$이고 $v = \operatorname{near}_{K^{\circ}}(x)$인 것은 정확히 $x = u + v$, $u \in K$, $v \in K^{\circ}$, $\langle u, v \rangle = 0$일 때이다. $\operatorname{near}$는 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이다.
4. (계산)
   - (i) $K$가 닫힌집합이고 $g$가 $K$에서 값이 $0$인 함수이면 $M_\tau(x) = \tfrac{1}{2\tau}\operatorname{dist}(x, K)^2$이다. 따라서 $x$에서의 값이 $\tfrac{1}{2}\operatorname{dist}(x, K)^2$인 함수는 모든 점에서 미분가능하고 그 그래디언트는 $x - \operatorname{near}_K(x)$이다. $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]이다.
   - (ii) $K = \mathbb{R}^n$, $g(y) = \lVert y \rVert$이면
     $$
     \begin{aligned}
     &M_\tau(x) \\
     &= \begin{cases} \tfrac{1}{2\tau}\lVert x \rVert^2 & (\lVert x \rVert \le \tau) \\ \lVert x \rVert - \tfrac{\tau}{2} & (\lVert x \rVert > \tau) \end{cases}
     \end{aligned}
     $$
     이다. $n = 1$일 때 이 함수를 **후버 함수**(Huber function)라 한다.
5. (근접점 방법) $x_0 \in \mathbb{R}^n$이고 $0$ 이상인 모든 정수 $k$에서 $x_{k+1} = \operatorname{prox}_{\tau g}(x_k)$라 하자. 이것을 $g$의 **근접점 방법**(proximal point method)이라 한다. 이 점들은 $M_\tau$에 대한 걸음 $\tau$의 [[gradient-descent|경사하강법]]과 같다. $g$가 최소점을 가지면 $x_1, x_2, \dots$은 $g$의 어떤 최소점으로 수렴한다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. $K \subseteq \mathbb{R}^n$ is a nonempty convex set, $g : K \to \mathbb{R}$ is a closed convex function and $\tau$ is a positive number. $\operatorname{prox}_{\tau g}$ is the proximal operator, minimizers are as in the entry on minimizers of closed convex functions, $\partial g$ is the set of all subgradients and $\operatorname{grad}$ is the gradient. $K^{\star}$ and $g^{\star}$ are as in the entry on the convex conjugate.

**Moreau envelope.** The function $M_\tau : \mathbb{R}^n \to \mathbb{R}$ defined by
$$
\begin{aligned}
&M_\tau(x) = \min\bigl\{g(y) \\
&\quad + \tfrac{1}{2\tau}\lVert y - x \rVert^2 : y \in K\bigr\}
\end{aligned}
$$
is called the **Moreau envelope** of $g$ with parameter $\tau$. By the definition of the proximal operator this minimum is attained only at $y = \operatorname{prox}_{\tau g}(x)$. That is, if $p = \operatorname{prox}_{\tau g}(x)$, then $M_\tau(x) = g(p) + \tfrac{1}{2\tau}\lVert x - p \rVert^2$.

The following hold.

1. (A convex function with the same minimizers)
   - (i) $M_\tau$ is a convex function on $\mathbb{R}^n$.
   - (ii) If $x \in K$ and $p = \operatorname{prox}_{\tau g}(x)$, then $M_\tau(x) \le g(x) - \tfrac{1}{2\tau}\lVert x - p \rVert^2$. We have $M_\tau(x) = g(x)$ exactly when $x$ is a minimizer of $g$.
   - (iii) The set of values of $g$ is bounded below exactly when the set of values of $M_\tau$ is, and in that case the two infima agree. The set of all minimizers of $M_\tau$ equals the set of all minimizers of $g$.
2. (Gradient) $M_\tau$ is differentiable at every point and
   $$
   \begin{aligned}
   &\operatorname{grad} M_\tau(x) \\
   &\quad = \tfrac{1}{\tau}\bigl(x - \operatorname{prox}_{\tau g}(x)\bigr).
   \end{aligned}
   $$
   This vector is an element of $\partial g(\operatorname{prox}_{\tau g}(x))$. The gradient of $M_\tau$ is $\tfrac{1}{\tau}$-Lipschitz.
3. (Moreau decomposition) $K^{\star}$ is nonempty and $g^{\star} : K^{\star} \to \mathbb{R}$ is a closed convex function. Let $x \in \mathbb{R}^n$.
   - (i) We have
     $$
     \begin{aligned}
     x &= \operatorname{prox}_{\tau g}(x) \\
     &\quad + \tau\operatorname{prox}_{\tau^{-1}g^{\star}}(\tau^{-1}x).
     \end{aligned}
     $$
     In particular $x = \operatorname{prox}_g(x) + \operatorname{prox}_{g^{\star}}(x)$.
   - (ii) If $M^{\star}$ denotes the Moreau envelope of $g^{\star}$ with parameter $\tau^{-1}$, then $M_\tau(x) + M^{\star}(\tau^{-1}x) = \tfrac{1}{2\tau}\lVert x \rVert^2$.
   - (iii) Let $K$ be a closed convex cone and
     $$
     \begin{aligned}
     &K^{\circ} = \{z \in \mathbb{R}^n : \\
     &\quad \langle z, y \rangle \le 0 \\
     &\quad \text{for all } y \in K\}.
     \end{aligned}
     $$
     Then $K^{\circ}$ is also a closed convex cone. For $u, v \in \mathbb{R}^n$ we have $u = \operatorname{near}_K(x)$ and $v = \operatorname{near}_{K^{\circ}}(x)$ exactly when $x = u + v$, $u \in K$, $v \in K^{\circ}$ and $\langle u, v \rangle = 0$. Here $\operatorname{near}$ denotes the nearest point.
4. (Computations)
   - (i) If $K$ is a closed set and $g$ is the function with value $0$ on $K$, then $M_\tau(x) = \tfrac{1}{2\tau}\operatorname{dist}(x, K)^2$. Hence the function with value $\tfrac{1}{2}\operatorname{dist}(x, K)^2$ at $x$ is differentiable at every point, and its gradient is $x - \operatorname{near}_K(x)$. Here $\operatorname{dist}$ is the distance from a point to a set.
   - (ii) If $K = \mathbb{R}^n$ and $g(y) = \lVert y \rVert$, then
     $$
     \begin{aligned}
     &M_\tau(x) \\
     &= \begin{cases} \tfrac{1}{2\tau}\lVert x \rVert^2 & (\lVert x \rVert \le \tau) \\ \lVert x \rVert - \tfrac{\tau}{2} & (\lVert x \rVert > \tau). \end{cases}
     \end{aligned}
     $$
     For $n = 1$ this function is called the **Huber function**.
5. (Proximal point method) Let $x_0 \in \mathbb{R}^n$ and $x_{k+1} = \operatorname{prox}_{\tau g}(x_k)$ for all integers $k \ge 0$. This is called the **proximal point method** for $g$. These points coincide with gradient descent for $M_\tau$ with step size $\tau$. If $g$ has a minimizer, then $x_1, x_2, \dots$ converges to some minimizer of $g$.
:::

## 직관

꺾인 그래프의 점마다 그 점을 꼭짓점으로 하고 위로 벌어진 포물면을 하나씩 세워 봅시다. 이 포물면들을 모두 아래에서 올려다볼 때 보이는 겉면이 모로 포락선의 그래프입니다. 포물면이 얼마나 넓게 벌어지는지를 $\tau$가 정합니다. 절댓값에서는 $0$ 가까이의 뾰족한 부분이 포물선으로 바뀌고, 멀리에서는 같은 기울기의 직선이 $\tfrac{\tau}{2}$만큼 내려온 모양이 됩니다.

매끄럽게 만들었는데도 잃은 것이 없다는 점이 (1)입니다. 최소점도 최솟값도 그대로입니다. 그래서 $g$를 줄이는 문제를 미분가능한 $M_\tau$를 줄이는 문제로 바꾸어도 됩니다. 이때 그래디언트를 따라 걸음 $\tau$로 한 번 옮기는 것이 바로 근접 사상을 한 번 쓰는 것입니다. 다만 $M_\tau$의 값을 구하려면 근접 사상을 계산할 수 있어야 하므로 어려움이 저절로 없어지지는 않습니다.

(3)은 벡터를 부분공간과 그 직교 여공간의 성분으로 나누는 일을 넓힌 것입니다. $x$에서 $\operatorname{prox}_g(x)$를 빼고 남은 것은 버려지는 나머지가 아니라 켤레함수의 근접 사상입니다. 그래서 둘 가운데 하나를 계산하면 다른 하나는 뺄셈으로 얻습니다.

## 증명

:::idea
$w = \tfrac{1}{\tau}(x - p)$가 $p$에서 $g$의 부분기울기라는 것 하나로 거의 모두 나온다. $M_\tau$를 위에서 누를 때는 최솟값의 정의에 $y = p$를 넣고, 아래에서 누를 때는 $w$의 부분기울기 부등식을 쓴다. 모로 분해는 $w \in \partial g(p)$를 켤레함수 쪽의 $p \in \partial g^{\star}(w)$로 바꾸어 읽은 것이다.
:::

:::hint
$x$, $x'$에서의 $p$, $w$를 $p$, $w$와 $p'$, $w'$으로 쓰고, $M_\tau(x') - M_\tau(x) - \langle w, x' - x \rangle$를 $w$와 $w'$만으로 아래에서 어림해 봅시다. 완전제곱이 나옵니다.
:::

:::proof
"근접 (n)"은 [[proximal-operator|근접 사상]]의 번호, "부분 (n)"은 [[subgradient|부분기울기]]의 번호이다. $x, x' \in \mathbb{R}^n$에 대하여 $p = \operatorname{prox}_{\tau g}(x)$, $w = \tfrac{1}{\tau}(x - p)$, $p' = \operatorname{prox}_{\tau g}(x')$, $w' = \tfrac{1}{\tau}(x' - p')$으로 쓴다. 근접 (1)의 (i)에 의해 $w \in \partial g(p)$이고 $w' \in \partial g(p')$이다. $M_\tau(x) = g(p) + \tfrac{\tau}{2}\lVert w \rVert^2$이다.

**아래쪽 어림.** 모든 $x$, $x'$에서
$$
\begin{aligned}
M_\tau(x') &\ge M_\tau(x) + \langle w, x' - x \rangle \\
&\quad + \tfrac{\tau}{2}\lVert w' - w \rVert^2
\end{aligned}
$$
임을 보인다. $g(p') \ge g(p) + \langle w, p' - p \rangle$이고 $p' - p = (x' - x) - \tau(w' - w)$이므로
$$
\begin{aligned}
&M_\tau(x') - M_\tau(x) - \langle w, x' - x \rangle \\
&\quad \ge -\tau\langle w, w' - w \rangle \\
&\qquad + \tfrac{\tau}{2}\lVert w' \rVert^2 - \tfrac{\tau}{2}\lVert w \rVert^2 \\
&\quad = \tfrac{\tau}{2}\lVert w' - w \rVert^2
\end{aligned}
$$
이다.

**(1)의 (i).** 아래쪽 어림에 의해 모든 $x$에서 $w \in \partial M_\tau(x)$이다. 부분 (5)에 의해 $M_\tau$는 볼록이다.

**(1)의 (ii).** 근접 (1)의 (ii)에 $y = x$를 넣으면 $g(x) \ge g(p) + \tfrac{1}{2\tau}\lVert p - x \rVert^2 + \tfrac{1}{2\tau}\lVert x - p \rVert^2$이고, 앞의 두 항의 합이 $M_\tau(x)$이다. $M_\tau(x) = g(x)$이면 $p = x$이고, 근접 (3)에 의해 $x$는 $g$의 최소점이다. 거꾸로 $x$가 최소점이면 근접 (3)에 의해 $p = x$이므로 $M_\tau(x) = g(x)$이다.

**(1)의 (iii).** 모든 $x \in \mathbb{R}^n$에서 $M_\tau(x) \ge g(p)$이고, 모든 $x \in K$에서 $M_\tau(x) \le g(x)$이다. 앞의 것에 의해 $g$의 값의 집합의 하계는 $M_\tau$의 값의 집합의 하계이고, 뒤의 것에 의해 그 역도 성립한다. 그러므로 첫 문장이 나온다. $x$가 $g$의 최소점이면 (ii)에 의해 $M_\tau(x) = g(x)$이고 이것은 두 집합의 하한이므로 $x$는 $M_\tau$의 최소점이다. 거꾸로 $x$가 $M_\tau$의 최소점이면 $M_\tau(x)$는 두 집합의 하한 $c$이고, $c = g(p) + \tfrac{1}{2\tau}\lVert x - p \rVert^2 \ge c + \tfrac{1}{2\tau}\lVert x - p \rVert^2$이다. 따라서 $p = x$이고 근접 (3)에 의해 $x$는 $g$의 최소점이다.

**(2).** $M_\tau(x')$의 정의에 $y = p$를 넣으면
$$
\begin{aligned}
M_\tau(x') &\le g(p) \\
&\quad + \tfrac{1}{2\tau}\lVert (x' - x) + \tau w \rVert^2 \\
&= M_\tau(x) + \langle w, x' - x \rangle \\
&\quad + \tfrac{1}{2\tau}\lVert x' - x \rVert^2
\end{aligned}
$$
이다. 아래쪽 어림과 합하면 모든 $x'$에서
$$
\begin{aligned}
0 &\le M_\tau(x') - M_\tau(x) - \langle w, x' - x \rangle \\
&\le \tfrac{1}{2\tau}\lVert x' - x \rVert^2
\end{aligned}
$$
이다. 양수 $\varepsilon$에 대하여 $\lVert x' - x \rVert < 2\tau\varepsilon$이면 가운데는 $\varepsilon\lVert x' - x \rVert$ 이하이므로, [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (1)의 (i)에 의해 $M_\tau$는 $x$에서 미분가능하고 그래디언트는 $w$이다. $x$와 $x'$을 바꾼 아래쪽 어림을 더하면 $\langle w' - w, x' - x \rangle \ge \tau\lVert w' - w \rVert^2$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\lVert w' - w \rVert \le \tfrac{1}{\tau}\lVert x' - x \rVert$이다.

**(3)의 (i).** 켤레함수의 (6)의 (i)과 (2)에 의해 $K^{\star} \ne \emptyset$이고 $g^{\star}$는 닫힌 볼록함수이다. $w \in \partial g(p)$이므로 [[subgradients-and-the-conjugate|부분기울기와 켤레함수]]의 (3)에 의해 $w \in K^{\star}$이고 $p \in \partial g^{\star}(w)$이다. 그런데 $p = x - \tau w = \tau(\tau^{-1}x - w)$이다. 근접 (1)의 (i)을 함수 $g^{\star}$, 양수 $\tau^{-1}$, 점 $\tau^{-1}x$에 쓰면 $w = \operatorname{prox}_{\tau^{-1}g^{\star}}(\tau^{-1}x)$이다. $x = p + \tau w$가 결론이고, $\tau = 1$로 두면 마지막 식이다.

**(3)의 (ii).** 같은 정리의 (3)에 의해 $g(p) + g^{\star}(w) = \langle w, p \rangle$이다. $\tau^{-1}x - w = \tau^{-1}p$이므로
$$
\begin{aligned}
&M_\tau(x) + M^{\star}(\tau^{-1}x) \\
&\quad = g(p) + \tfrac{\tau}{2}\lVert w \rVert^2 \\
&\qquad + g^{\star}(w) + \tfrac{\tau}{2}\lVert \tau^{-1}p \rVert^2 \\
&\quad = \tfrac{1}{2\tau}\lVert p + \tau w \rVert^2 = \tfrac{1}{2\tau}\lVert x \rVert^2
\end{aligned}
$$
이다.

**(3)의 (iii).** $g$를 $K$에서 값이 $0$인 함수라 하자. $K$가 닫힌집합이므로 닫힌 볼록함수이다. $z \in K^{\circ}$이면 $\{\langle z, y \rangle : y \in K\}$는 $0$을 가장 큰 원소로 갖는다. $z \notin K^{\circ}$이면 $\langle z, y \rangle > 0$인 $y \in K$가 있고, 모든 $s \ge 0$에서 $sy \in K$이므로 이 집합은 위로 유계가 아니다. 따라서 $K^{\star} = K^{\circ}$이고 $g^{\star}$는 $K^{\circ}$에서 값이 $0$인 함수이다. $K^{\circ}$가 볼록 뿔인 것은 정의에서 바로 나오고, 각 $y$에서 $\langle z, y \rangle \le 0$인 $z$ 전체는 닫힌집합이므로 그 교집합인 $K^{\circ}$도 닫힌집합이다. 근접 (4)의 (i)과 (i)에 의해 $x = \operatorname{near}_K(x) + \operatorname{near}_{K^{\circ}}(x)$이다.

$u = \operatorname{near}_K(x)$, $v = \operatorname{near}_{K^{\circ}}(x) = x - u$라 하자. [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (2)에 의해 모든 $y \in K$에서 $\langle v, y - u \rangle \le 0$이다. $y = 0_{\mathbb{R}^n}$과 $y = 2u$를 넣으면 $\langle v, u \rangle = 0$이다. 거꾸로 $x = u + v$, $u \in K$, $v \in K^{\circ}$, $\langle u, v \rangle = 0$이면, 모든 $y \in K$에서 $\langle x - u, y - u \rangle = \langle v, y \rangle \le 0$이고 모든 $z \in K^{\circ}$에서 $\langle x - v, z - v \rangle = \langle u, z \rangle \le 0$이다. 같은 (2)에 의해 $u = \operatorname{near}_K(x)$이고 $v = \operatorname{near}_{K^{\circ}}(x)$이다.

**(4).** (i)은 근접 (4)의 (i)과 $\lVert x - \operatorname{near}_K(x) \rVert = \operatorname{dist}(x, K)$에서 나온다. 둘째 문장은 $\tau = 1$로 두고 (2)를 쓴 것이다. (ii)는 근접 (4)의 (iv)에서 나온다. $\lVert x \rVert \le \tau$이면 $p = 0_{\mathbb{R}^n}$이다. $\lVert x \rVert > \tau$이면 $\lVert p \rVert = \lVert x \rVert - \tau$이고 $\lVert x - p \rVert = \tau$이므로 값은 $\lVert x \rVert - \tau + \tfrac{\tau}{2}$이다.

**(5).** (2)에 의해 $x - \tau\operatorname{grad} M_\tau(x) = \operatorname{prox}_{\tau g}(x)$이므로 첫 결론이 나온다. $g$가 최소점을 가지면 (1)의 (iii)에 의해 $M_\tau$도 최소점을 갖는다. $M_\tau$는 볼록이고 그래디언트가 $\tfrac{1}{\tau}$-립시츠이며 $\tau < 2\tau$이므로, [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 (3)에 의해 $x_1, x_2, \dots$은 $M_\tau$의 어떤 최소점으로 수렴하고, 그 점은 $g$의 최소점이다.
:::

## 예시와 반례

:::example[절댓값의 분해]
$\mathbb{R}$에서 $g(y) = |y|$의 켤레함수는 $[-1, 1]$에서 값이 $0$인 함수입니다([[conjugate-examples|켤레함수와 받침함수의 예]]의 (4)의 (i)). 따라서 (3)의 (i)은 모든 실수 $x$를 연한 문턱의 값 $S_1(x)$와 $[-1, 1]$에서 $x$에 가장 가까운 점의 합으로 나눕니다. $3 = 2 + 1$이고 $-\tfrac{1}{2} = 0 + (-\tfrac{1}{2})$입니다.
:::

:::example[양의 부분과 음의 부분]
$K = \{x \in \mathbb{R}^n : \text{모든 } i \text{에서 } x_i \ge 0\}$은 닫힌 볼록 뿔이고 $K^{\circ}$는 성분이 모두 $0$ 이하인 벡터 전체입니다. (3)의 (iii)에 의해 $(3, -2, 0)$은 $(3, 0, 0)$과 $(0, -2, 0)$으로 나뉩니다. 두 벡터는 직교합니다.
:::

:::example[몇 걸음 만에 닿기]
$\mathbb{R}$에서 $g(y) = |y|$, $\tau = \tfrac{1}{2}$, $x_0 = 2$이면 근접점 방법은 $2, \tfrac{3}{2}, 1, \tfrac{1}{2}, 0$을 지나 최소점에 닿고 그 뒤로 움직이지 않습니다. 부분기울기의 크기가 $1$로 남아 있어도 걸음을 줄일 필요가 없습니다.
:::

:::counterexample[볼록이 아니면]
$\{-1, 1\}$에서 값이 $0$인 함수에 같은 식을 쓰면 최솟값은 $\tfrac{1}{2\tau}(|x| - 1)^2$입니다. 이 함수는 $0$에서 미분가능하지 않고 볼록도 아닙니다. 포락선이 매끄러워지는 것은 $g$가 볼록이기 때문입니다.
:::

:::counterexample[볼록 뿔이 아니면]
$K = \{x \in \mathbb{R} : x \ge 1\}$은 닫힌 볼록집합이지만 볼록 뿔이 아닙니다. $K^{\circ}$를 같은 식으로 정하면 $0$ 이하인 실수 전체이고, $x = 0$에서 $\operatorname{near}_K(0) + \operatorname{near}_{K^{\circ}}(0) = 1 + 0 \ne 0$입니다. (3)의 (iii)은 성립하지 않습니다. (3)의 (i)은 여전히 성립하며, 이때 켤레함수는 $0$이 아니라 $\{z : z \le 0\}$에서 $z$입니다.
:::

## 확인 질문

:::check[이차함수의 포락선]
$\mathbb{R}^n$에서 $g(y) = \tfrac{1}{2}\lVert y \rVert^2$이면 $M_\tau$는 무엇입니까?

---

$\operatorname{prox}_{\tau g}(x) = \tfrac{1}{1 + \tau}x$이므로 (2)에 의해 $\operatorname{grad} M_\tau(x) = \tfrac{1}{\tau}\bigl(1 - \tfrac{1}{1 + \tau}\bigr)x = \tfrac{1}{1 + \tau}x$입니다. $M_\tau(0) = 0$이므로 $M_\tau(x) = \tfrac{1}{2(1 + \tau)}\lVert x \rVert^2$입니다.
:::

:::check[부분공간]
$K$가 $\mathbb{R}^n$의 부분공간이면 (3)의 (iii)은 무엇을 말합니까?

---

$y \in K$이면 $-y \in K$이므로 $\langle z, y \rangle \le 0$이라는 조건은 $\langle z, y \rangle = 0$이 됩니다. 곧 $K^{\circ}$는 $K$의 직교 여공간이고, (3)의 (iii)은 $x$를 $K$의 벡터와 $K$에 직교하는 벡터의 합으로 나누는 직교분해입니다.
:::
