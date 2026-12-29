---
title: 근접경사법
title_en: Proximal Gradient Method
aliases: [근접 경사하강법, 근접 그래디언트 방법, 사영경사법, 전방후방 분할, proximal gradient descent, projected gradient descent, forward-backward splitting, ISTA]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: "그래디언트가 립시츠인 볼록함수와 근접 사상을 계산할 수 있는 닫힌 볼록함수의 합을, 앞의 것에는 경사하강의 한 걸음을 쓰고 뒤의 것에는 근접 사상을 써서 줄인다. 합이 미분가능하지 않아도 값의 차는 걸음의 수에 반비례하는 양 이하이고 점은 최소점으로 수렴한다. 사영경사법과 근접점 방법을 특수한 경우로 품는다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, first-order-optimality-and-normal-cone, minimizers-of-closed-convex-functions, proximal-operator, convex-function, functions-with-lipschitz-gradient, convex-set, epigraph-and-closed-convex-function, interior-and-closure, recursion-theorem, sequence-in-a-space, strongly-convex-function, upper-bound-and-supremum, gradient-descent, projection-onto-a-closed-convex-set, moreau-envelope-and-decomposition, lower-bound-for-nonsmooth-minimization, subgradient, telescoping-sum, archimedean-property, heine-borel-in-rn]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "5 Proximal gradient methods, (5.9), (5.10), Lemma 5.3, pp.46–47; Theorem 5.11 과 증명, pp.51–52"
    checked: original
    note: "(1)의 한쪽 방향, (3)의 (i)과 최소점에 대한 (ii), (4)가 출처에 있다. 출처는 걸음이 번호마다 달라도 되게 하고 가장 작은 걸음으로 상계를 적는다. 이 항목은 걸음을 하나로 두고, 최소점이 없을 때의 (3)의 (iii)을 더했다."
  - ref: chewi-lectures-on-optimization
    loc: "8 Proximal methods, Example 8.4, pp.63–64, (PGD), p.64; Theorem 8.5 와 증명, pp.64–65"
    checked: original
    note: "(2)는 출처의 (8.1)에서 g 가 볼록하기만 한 경우이고, 최소점의 성장 부등식으로 증명하는 길도 같다. 출처는 g 가 강볼록인 경우까지 한 식으로 적고, 되풀이한 결론을 값의 차로 적는다. (6)의 (ii)와 (iii)이 특수한 경우라는 것도 p.64 에 있다."
  - ref: bubeck-convex-optimization
    loc: "5.1 Sum of a smooth and a simple non-smooth term, p.310; 3.2 의 Theorem 3.7, pp.270–271"
    checked: original
    note: "출처의 p.310 은 방법과 (3)의 상계를 증명 없이 적는다. Theorem 3.7 은 사영경사법에 관한 것이고 상계의 꼴이 이 항목과 다르다."
  - ref: optlib-lean
    loc: "Optlib/Algorithm/ProximalGradient.lean:29–41"
    checked: original
    note: "최소점에 대한 (3)의 (ii)의 진술이 같다. 그 파일은 g 가 공간 전체에서 연속이라고 가정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|그래디언트]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], $\operatorname{prox}$는 [[proximal-operator|근접 사상]]의 것이다. $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능한 [[convex-function|볼록함수]]이며 그래디언트가 $L$-[[functions-with-lipschitz-gradient|립시츠]]이다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $g : K \to \mathbb{R}$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이다. $K$에서 $F(x) = f(x) + g(x)$로 정한 함수 $F : K \to \mathbb{R}$를 최소화한다. $K$의 [[interior-and-closure|내부]]는 공집합이어도 되고, $F$의 최소점이 있다고 가정하지 않는다.

**근접경사법.** 양수 $h$와 $x \in \mathbb{R}^n$에 대하여
$$
T_h(x) = \operatorname{prox}_{hg}\bigl(x - h\operatorname{grad} f(x)\bigr)
$$
로 쓴다. $x_0 \in \mathbb{R}^n$이고 $0$ 이상인 모든 정수 $k$에서 $x_{k+1} = T_h(x_k)$일 때, 이 점들을 $x_0$에서 시작하는 걸음 $h$의 **근접경사법**(proximal gradient method)이라 한다. [[recursion-theorem|재귀 정리]]에 의해 정확히 한 가지로 정해진다. $k \ge 1$이면 $x_k \in K$이다. 수렴을 말할 때는 $x_1, x_2, \dots$을 [[sequence-in-a-space|수열]]로 본다.

다음이 성립한다.

1. (움직이지 않는 점) $h$가 양수이면, $T_h(x) = x$인 것은 정확히 $x$가 $F$의 최소점일 때이다. 이 조건은 $h$에 달려 있지 않다.
2. (한 걸음) $0 < h \le \tfrac{1}{L}$이고 $x \in \mathbb{R}^n$, $x^+ = T_h(x)$라 하자.
   - (i) 모든 $y \in K$에서
     $$
     \begin{aligned}
     F(x^+) &\le F(y) \\
     &\quad + \tfrac{1}{2h}\bigl(\lVert x - y \rVert^2 \\
     &\qquad - \lVert x^+ - y \rVert^2\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $\mu$가 양수이고 $f$가 $\mu$-[[strongly-convex-function|강볼록]]이면 모든 $y \in K$에서
     $$
     \begin{aligned}
     F(x^+) &\le F(y) \\
     &\quad + \tfrac{1 - \mu h}{2h}\lVert x - y \rVert^2 \\
     &\quad - \tfrac{1}{2h}\lVert x^+ - y \rVert^2
     \end{aligned}
     $$
     이다.
3. (값의 속도) $0 < h \le \tfrac{1}{L}$이고 $x_0, x_1, \dots$이 걸음 $h$의 근접경사법이며 $N$이 자연수라 하자.
   - (i) $x_k \in K$이면 $F(x_{k+1}) \le F(x_k) - \tfrac{1}{2h}\lVert x_{k+1} - x_k \rVert^2$이다. 특히 $F(x_1) \ge F(x_2) \ge \cdots$이다.
   - (ii) 모든 $y \in K$에서
     $$
     F(x_N) \le F(y) + \frac{\lVert x_0 - y \rVert^2}{2hN}
     $$
     이다. $x_*$가 $F$의 최소점이고 $h = \tfrac{1}{L}$이면 $F(x_N) - F(x_*) \le \tfrac{L}{2N}\lVert x_0 - x_* \rVert^2$이다.
   - (iii) $F$의 값의 집합이 아래로 유계이면, 최소점이 없어도 $F(x_k)$는 그 [[upper-bound-and-supremum|하한]]으로 수렴한다.
4. (점의 수렴) $0 < h \le \tfrac{1}{L}$이고 $F$가 최소점을 갖는다고 하자. $F$의 모든 최소점 $x_*$와 $0$ 이상인 모든 정수 $k$에서 $\lVert x_{k+1} - x_* \rVert \le \lVert x_k - x_* \rVert$이고, $x_1, x_2, \dots$은 $F$의 어떤 최소점으로 수렴한다.
5. (강볼록) $0 < h \le \tfrac{1}{L}$이고 $f$가 $\mu$-강볼록이면 $F$의 최소점 $x_*$가 정확히 하나 있고, $0 \le 1 - \mu h < 1$이며 $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   &\lVert x_k - x_* \rVert^2 \\
   &\quad \le (1 - \mu h)^k\lVert x_0 - x_* \rVert^2
   \end{aligned}
   $$
   이다.
6. (특수한 경우)
   - (i) $K = \mathbb{R}^n$이고 $g$의 값이 $0$이면 근접경사법은 [[gradient-descent|경사하강법]]이다.
   - (ii) $K$가 닫힌집합이고 $g$의 값이 $0$이면 $x_{k+1} = \operatorname{near}_K\bigl(x_k - h\operatorname{grad} f(x_k)\bigr)$이다. 이것을 **사영경사법**(projected gradient method)이라 한다. $\operatorname{near}_K$는 [[projection-onto-a-closed-convex-set|가장 가까운 점]]이다.
   - (iii) $f$의 값이 $0$이면 근접경사법은 $g$의 [[moreau-envelope-and-decomposition|근접점 방법]]이고, (2)의 (i), (3), (4)는 모든 양수 $h$에서 성립한다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. $\operatorname{grad}$ is the gradient, minimizers are as in the entry on minimizers of closed convex functions, and $\operatorname{prox}$ is as in the entry on the proximal operator. $L$ is a positive number and $f : \mathbb{R}^n \to \mathbb{R}$ is a convex function that is differentiable at every point and whose gradient is $L$-Lipschitz. $K \subseteq \mathbb{R}^n$ is a nonempty convex set and $g : K \to \mathbb{R}$ is a closed convex function. We minimize the function $F : K \to \mathbb{R}$ defined on $K$ by $F(x) = f(x) + g(x)$. The interior of $K$ may be empty, and we do not assume that $F$ has a minimizer.

**Proximal gradient method.** For a positive number $h$ and $x \in \mathbb{R}^n$ write
$$
T_h(x) = \operatorname{prox}_{hg}\bigl(x - h\operatorname{grad} f(x)\bigr).
$$
If $x_0 \in \mathbb{R}^n$ and $x_{k+1} = T_h(x_k)$ for all integers $k \ge 0$, these points are called the **proximal gradient method** with step size $h$ started at $x_0$. By the recursion theorem they are determined in exactly one way. We have $x_k \in K$ for $k \ge 1$. When we speak of convergence we regard $x_1, x_2, \dots$ as a sequence.

The following hold.

1. (Fixed points) If $h$ is positive, then $T_h(x) = x$ exactly when $x$ is a minimizer of $F$. This condition does not depend on $h$.
2. (One step) Let $0 < h \le \tfrac{1}{L}$, $x \in \mathbb{R}^n$ and $x^+ = T_h(x)$.
   - (i) For all $y \in K$
     $$
     \begin{aligned}
     F(x^+) &\le F(y) \\
     &\quad + \tfrac{1}{2h}\bigl(\lVert x - y \rVert^2 \\
     &\qquad - \lVert x^+ - y \rVert^2\bigr).
     \end{aligned}
     $$
   - (ii) If $\mu$ is positive and $f$ is $\mu$-strongly convex, then for all $y \in K$
     $$
     \begin{aligned}
     F(x^+) &\le F(y) \\
     &\quad + \tfrac{1 - \mu h}{2h}\lVert x - y \rVert^2 \\
     &\quad - \tfrac{1}{2h}\lVert x^+ - y \rVert^2.
     \end{aligned}
     $$
3. (Rate for the values) Let $0 < h \le \tfrac{1}{L}$, let $x_0, x_1, \dots$ be the proximal gradient method with step size $h$, and let $N$ be a natural number.
   - (i) If $x_k \in K$, then $F(x_{k+1}) \le F(x_k) - \tfrac{1}{2h}\lVert x_{k+1} - x_k \rVert^2$. In particular $F(x_1) \ge F(x_2) \ge \cdots$.
   - (ii) For all $y \in K$
     $$
     F(x_N) \le F(y) + \frac{\lVert x_0 - y \rVert^2}{2hN}.
     $$
     If $x_*$ is a minimizer of $F$ and $h = \tfrac{1}{L}$, then $F(x_N) - F(x_*) \le \tfrac{L}{2N}\lVert x_0 - x_* \rVert^2$.
   - (iii) If the set of values of $F$ is bounded below, then even if there is no minimizer, $F(x_k)$ converges to its infimum.
4. (Convergence of the points) Let $0 < h \le \tfrac{1}{L}$ and suppose that $F$ has a minimizer. For every minimizer $x_*$ of $F$ and all integers $k \ge 0$ we have $\lVert x_{k+1} - x_* \rVert \le \lVert x_k - x_* \rVert$, and $x_1, x_2, \dots$ converges to some minimizer of $F$.
5. (Strong convexity) If $0 < h \le \tfrac{1}{L}$ and $f$ is $\mu$-strongly convex, then $F$ has exactly one minimizer $x_*$, we have $0 \le 1 - \mu h < 1$, and for all integers $k \ge 0$
   $$
   \begin{aligned}
   &\lVert x_k - x_* \rVert^2 \\
   &\quad \le (1 - \mu h)^k\lVert x_0 - x_* \rVert^2.
   \end{aligned}
   $$
6. (Special cases)
   - (i) If $K = \mathbb{R}^n$ and $g$ has the value $0$, the proximal gradient method is gradient descent.
   - (ii) If $K$ is a closed set and $g$ has the value $0$, then $x_{k+1} = \operatorname{near}_K\bigl(x_k - h\operatorname{grad} f(x_k)\bigr)$. This is called the **projected gradient method**. Here $\operatorname{near}_K$ denotes the nearest point.
   - (iii) If $f$ has the value $0$, the proximal gradient method is the proximal point method for $g$, and (2)(i), (3) and (4) hold for every positive $h$.
:::

## 직관

줄이려는 함수가 두 부분으로 되어 있다고 합시다. 하나는 매끈하지만 모양이 복잡하고, 다른 하나는 꺾여 있지만 모양이 단순합니다. 매끈한 쪽은 그래디언트로 어느 쪽이 내리막인지 물을 수 있습니다. 단순한 쪽은 가까운 곳의 최소점을 바로 계산할 수 있습니다. 근접경사법은 각 부분에 알맞은 도구를 번갈아 씁니다.

한 걸음은 이렇게도 읽을 수 있습니다. $f$를 $x_k$에서의 접평면으로 바꾸고, $g$는 그대로 두고, 너무 멀리 가지 못하게 거리의 제곱을 더한 뒤 그 합을 가장 작게 하는 점으로 갑니다. 걸음이 $\tfrac{1}{L}$ 이하이면 이 합은 $F$보다 아래로 내려가지 않습니다. 그래서 어림한 함수를 줄이면 $F$도 줄어듭니다.

부분기울기만 쓰면 값의 차가 $1/\sqrt{N}$에 비례하는 상계로 줄었습니다. 여기서는 $F$가 꺾여 있는데도 매끈한 함수의 경사하강법과 같은 $1/N$이 나옵니다. [[lower-bound-for-nonsmooth-minimization|립시츠 볼록함수의 하한]]과 어긋나는 것은 아닙니다. 그 하한은 부분기울기만 받는 방법에 관한 것이고, 근접경사법은 $g$의 모양을 알고 근접 사상을 계산합니다.

## 증명

:::idea
한 걸음의 점 $x^+$는 $f$를 접평면으로 바꾼 함수에 거리의 제곱을 더한 것의 최소점이다. 이 함수는 $x^+$에서 $F(x^+)$ 이상이고, 다른 점 $y$에서는 $F(y) + \tfrac{1}{2h}\lVert y - x \rVert^2$ 이하이다. 강볼록 함수가 최소점에서 멀어질 때 커지는 양을 두 어림 사이에 끼운다.
:::

:::hint
(1)에서는 $T_h(x) = x$를 근접 사상의 판정으로 적고, $f$를 더한 함수의 부분기울기와 견주어 봅시다. (4)에서는 부분수열의 극한이 최소점이라는 것을 $F$의 에피그래프가 닫힌집합이라는 데서 얻습니다.
:::

:::proof
"근접 (n)"은 [[proximal-operator|근접 사상]], "일계 (n)"은 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], "에피 (n)"은 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 번호이다. $f$는 모든 점에서 미분가능하므로 연속이고, 에피 (4)의 (i)에 의해 $\mathbb{R}^n$에서 닫힌 볼록함수이다. 에피 (5)의 (i)에 의해 $F$는 $K$에서 닫힌 볼록함수이다.

**(1).** 근접 (1)의 (i)에 의해 $T_h(x) = x$인 것은 정확히 $x \in K$이고 $-\operatorname{grad} f(x) \in \partial g(x)$일 때이다. [[subgradient|부분기울기]]의 (3)의 (i)에 의해 $\partial F(x)$는 $z \in \partial g(x)$에 대한 $z + \operatorname{grad} f(x)$ 전체이므로, 이것은 $0_{\mathbb{R}^n} \in \partial F(x)$라는 말이다. 그 항목의 (2)의 (i)에 의해 이것은 $x$가 $F$의 최소점이라는 말이다.

**(2).** $a = \operatorname{grad} f(x)$라 하고 $y \in K$에서
$$
\begin{aligned}
\varphi(y) &= f(x) + \langle a, y - x \rangle \\
&\quad + g(y) + \tfrac{1}{2h}\lVert y - x \rVert^2
\end{aligned}
$$
으로 두자. 노름의 (5)에 의해 $\tfrac{1}{2h}\lVert y - (x - ha) \rVert^2 = \tfrac{1}{2h}\lVert y - x \rVert^2 + \langle a, y - x \rangle + \tfrac{h}{2}\lVert a \rVert^2$이므로, $\varphi(y)$는 $g(y) + \tfrac{1}{2h}\lVert y - (x - ha) \rVert^2$과 $y$에 달려 있지 않은 수만큼 다르다. 근접 (1)의 (ii)에 의해 모든 $y \in K$에서
$$
\varphi(y) \ge \varphi(x^+) + \tfrac{1}{2h}\lVert y - x^+ \rVert^2
$$
이다. $L \le \tfrac{1}{h}$이므로 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 (1)의 (i)에 의해 $f(x^+) \le f(x) + \langle a, x^+ - x \rangle + \tfrac{1}{2h}\lVert x^+ - x \rVert^2$이고, 따라서 $\varphi(x^+) \ge F(x^+)$이다.

한편 일계 (2)의 (i)에 의해 $f(x) + \langle a, y - x \rangle \le f(y)$이므로 $\varphi(y) \le F(y) + \tfrac{1}{2h}\lVert y - x \rVert^2$이다. 세 부등식을 이으면 (i)이다. $f$가 $\mu$-강볼록이면 [[strongly-convex-function|강볼록 함수]]의 (2)의 (i)에 의해 $\varphi(y) \le F(y) + \bigl(\tfrac{1}{2h} - \tfrac{\mu}{2}\bigr)\lVert y - x \rVert^2$이고, 같은 방법으로 (ii)를 얻는다.

**(3).** (i)은 (2)의 (i)에 $x = y = x_k$를 넣은 것이다. (ii)에서 $0 \le k < N$인 $k$마다 (2)의 (i)을 $x = x_k$에 쓰고 더하면, [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{k=0}^{N-1} \bigl(F(x_{k+1}) - F(y)\bigr) \\
&\quad \le \tfrac{1}{2h}\bigl(\lVert x_0 - y \rVert^2 - \lVert x_N - y \rVert^2\bigr) \\
&\quad \le \tfrac{1}{2h}\lVert x_0 - y \rVert^2
\end{aligned}
$$
이다. (i)에 의해 왼쪽의 각 항은 $F(x_N) - F(y)$ 이상이므로 왼쪽은 $N(F(x_N) - F(y))$ 이상이다. $N$으로 나눈다. 둘째 문장은 $y = x_*$로 둔 것이다.

(iii)에서 하한을 $c$라 하고 $\varepsilon$을 양수라 하자. $F(y) < c + \tfrac{\varepsilon}{2}$인 $y \in K$를 하나 잡으면, $\lVert x_0 - y \rVert^2 < \varepsilon hN$인 모든 자연수 $N$에서 (ii)에 의해 $c \le F(x_N) < c + \varepsilon$이다. [[archimedean-property|아르키메데스 성질]]에 의해 어떤 번호부터는 모든 $N$이 그렇다.

**(4).** (2)의 (i)에 $x = x_k$, $y = x_*$를 넣으면 $F(x_{k+1}) \ge F(x_*)$이므로 첫 결론이 나온다. 따라서 $x_1, x_2, \dots$은 유계이고, [[heine-borel-in-rn|하이네–보렐 정리]]의 (5)에 의해 어떤 부분수열이 점 $q \in \mathbb{R}^n$으로 수렴한다. (3)의 (iii)에 의해 그 부분수열에서 $F$의 값은 $F(x_*)$로 수렴한다. 에피 (3)에 의해 $q \in K$이고 $F(q) \le F(x_*)$이므로 $q$는 최소점이다. $\varepsilon$이 양수이면 $\lVert x_j - q \rVert < \varepsilon$인 $j$가 있고, 첫 결론을 최소점 $q$에 쓰면 $k \ge j$인 모든 $k$에서 $\lVert x_k - q \rVert \le \lVert x_j - q \rVert < \varepsilon$이다.

**(5).** 강볼록 함수의 (5)에 의해 $F$는 $\mu$-강볼록이고 $\operatorname{epi} F$는 닫힌집합이므로, 그 항목의 (4)의 (ii)에 의해 최소점이 정확히 하나 있다. 그래디언트가 립시츠인 함수의 (5)에 의해 $\mu \le L$이므로 $0 < \mu h \le 1$이다. (2)의 (ii)에 $x = x_k$, $y = x_*$를 넣으면 $F(x_{k+1}) \ge F(x_*)$이므로 $\lVert x_{k+1} - x_* \rVert^2 \le (1 - \mu h)\lVert x_k - x_* \rVert^2$이다. 귀납법으로 결론을 얻는다.

**(6).** (i)과 (ii)는 근접 (4)의 (i)이다. $K = \mathbb{R}^n$이면 $\operatorname{near}_K(x) = x$이다. (iii)에서 $\operatorname{grad} f$는 영벡터이므로 $T_h = \operatorname{prox}_{hg}$이고, $f$의 그래디언트는 모든 양수 $L$에 대하여 $L$-립시츠이다. 주어진 $h$에 대하여 $L = \tfrac{1}{h}$로 두면 된다.
:::

## 예시와 반례

:::example[한 변수에서]
$\mathbb{R}$에서 $f(x) = \tfrac{1}{2}(x - 3)^2$, $g(x) = |x|$라 합시다. $L = 1$이고 $F$의 최소점은 $2$입니다. $h = 1$이면 어디에서 시작해도 $x_1 = S_1(3) = 2$입니다. $S_\tau$는 근접 사상의 (4)의 (ii)의 연한 문턱입니다. $h = \tfrac{1}{2}$이고 $x_0 = 0$이면 $x_1 = S_{1/2}(\tfrac{3}{2}) = 1$, $x_2 = S_{1/2}(2) = \tfrac{3}{2}$이고, $x > -2$에서 $2 - T_h(x) = \tfrac{1}{2}(2 - x)$이므로 최소점까지의 거리가 걸음마다 반이 됩니다. (5)는 거리의 제곱이 걸음마다 $\tfrac{1}{2}$배 이하라고 말하므로, 여기서는 실제가 더 빠릅니다.
:::

:::example[직선 위에서 최소화하기]
$\mathbb{R}^2$에서 $f(x) = \tfrac{1}{2}(x_1 - 2)^2 + \tfrac{9}{2}x_2^2$을 직선 $K = \{x : x_1 = x_2\}$ 위에서 최소화합시다. $K$의 내부는 공집합입니다. $\operatorname{grad} f(x) = (x_1 - 2, 9x_2)$이고 $L = 9$입니다. $h = \tfrac{1}{9}$로 $x_0 = (0, 0)$에서 사영경사법을 쓰면 $(\tfrac{2}{9}, 0)$으로 옮긴 뒤 직선으로 돌아와 $x_1 = (\tfrac{1}{9}, \tfrac{1}{9})$입니다. 최소점은 $(\tfrac{1}{5}, \tfrac{1}{5})$입니다.
:::

:::counterexample[먼저 최소화하고 나중에 돌아오면]
앞의 예에서 제약을 잊고 $f$의 최소점 $(2, 0)$을 구한 뒤 직선에서 가장 가까운 점을 잡으면 $(1, 1)$입니다. $f(1, 1) = 5$이고 $f(\tfrac{1}{5}, \tfrac{1}{5}) = \tfrac{9}{5}$이므로 최소점이 아닙니다. 옮기고 돌아오는 일을 걸음마다 해야 합니다.
:::

:::counterexample[두 걸음의 길이가 다르면]
첫 예에서 경사하강의 걸음은 $\tfrac{1}{2}$로 두고 근접 사상은 $\operatorname{prox}_{hg}$ 대신 $\operatorname{prox}_g$를 써 봅시다. $x = S_1\bigl(x - \tfrac{1}{2}(x - 3)\bigr)$의 해는 $1$이고 $F$의 최소점 $2$가 아닙니다. (1)은 두 곳에 같은 $h$를 쓰기 때문에 성립합니다.
:::

## 확인 질문

:::check[시작점이 K 밖이면]
$x_0 \notin K$이면 (3)의 (i)을 $k = 0$에 쓸 수 있습니까? (3)의 (ii)는 어떻습니까?

---

$F(x_0)$이 정해지지 않으므로 (3)의 (i)은 $k = 0$에서 쓸 수 없습니다. (3)의 (ii)는 그대로 성립합니다. (2)는 $x \in \mathbb{R}^n$에서 시작하는 한 걸음에 관한 것이고, $x_1$부터는 모두 $K$에 들기 때문입니다.
:::

:::check[걸음의 수]
$L = 1$, $\lVert x_0 - x_* \rVert \le 10$이고 $h = 1$입니다. (3)의 (ii)로 $F(x_N) - F(x_*) \le \tfrac{1}{100}$이려면 몇 걸음이면 충분합니까?

---

$\tfrac{100}{2N} \le \tfrac{1}{100}$이면 되므로 $N = 5000$이면 충분합니다.
:::
