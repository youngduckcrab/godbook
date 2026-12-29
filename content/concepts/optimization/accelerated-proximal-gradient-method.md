---
title: 가속 근접경사법
title_en: Accelerated Proximal Gradient Method
aliases: [가속 근접 경사하강법, 빠른 근접경사법, accelerated proximal gradient, fast proximal gradient method, FISTA, fast iterative shrinkage-thresholding algorithm]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: "근접경사법의 한 걸음을 바로 앞의 옮김을 조금 더한 점에서 시작하면, 그래디언트가 립시츠인 볼록함수와 닫힌 볼록함수의 합에서도 값의 차가 걸음의 수의 제곱에 반비례하는 양 이하가 된다. 네스테로프의 가속과 같은 상수이며, 한 걸음 부등식만 바꾸면 같은 증명이 통한다."
requires: [standard-inner-product, norm-in-inner-product-space, first-order-optimality-and-normal-cone, minimizers-of-closed-convex-functions, proximal-operator, convex-function, functions-with-lipschitz-gradient, convex-set, epigraph-and-closed-convex-function, recursion-theorem, nesterov-accelerated-gradient-method, proximal-gradient-method, upper-bound-and-supremum, archimedean-property]
proof: full
sources:
  - ref: chewi-lectures-on-optimization
    loc: "8.2 Convergence analysis, (8.1) 뒤의 설명, pp.65–66, (APGD) 와 Theorem 8.6, p.66"
    checked: original
    note: "같은 방법이다. 출처는 상계를 2β‖x₀ − x_*‖²/N² 으로 적고, 증명은 Theorem 5.10 의 증명에서 한 걸음 부등식만 (8.1)로 바꾸면 된다고 본문에서 설명한다."
  - ref: habring-convex-optimization
    loc: "6 Acceleration 의 첫머리, (6.2), p.53; 6.2 Nesterov acceleration, (6.34), Lemma 6.4, Lemma 6.5, Theorem 6.6 과 증명, pp.57–60"
    checked: original
    note: "출처는 1 부터 번호를 붙이고, 상계의 상수를 시작에 달린 C 로만 적는다. 이 항목은 상수를 구했다. 비고 '더 빠르게 할 수 있는가'의 상수 3/32 의 하한은 (6.2)에 증명 없이 있다."
  - ref: bubeck-convex-optimization
    loc: "5.1 의 FISTA, p.311"
    checked: original
    note: "방법과 상계 2β‖x₁ − x_*‖²/t² 을 증명 없이 적는다."
  - ref: optlib-lean
    loc: "Optlib/Algorithm/Nesterov/NesterovAccelerationFirst.lean:295–303, 333–335"
    checked: original
    note: "상계는 (2)의 (ii)와 같다. 그 파일은 t_k 자리에 (k + 2)/2 를 쓰므로 방법은 조금 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|그래디언트]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], $\operatorname{prox}$는 [[proximal-operator|근접 사상]]의 것이다. $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능한 [[convex-function|볼록함수]]이며 그래디언트가 $L$-[[functions-with-lipschitz-gradient|립시츠]]이다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[convex-set|볼록집합]]이고 $g : K \to \mathbb{R}$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이며, $F : K \to \mathbb{R}$는 $F(x) = f(x) + g(x)$로 정한 함수이다.

**가속 근접경사법.** $x_0 \in \mathbb{R}^n$이라 하자. $y_0 = x_0$, $t_0 = 1$로 두고, $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
x_{k+1} &= \operatorname{prox}_{\frac{1}{L}g}\bigl(y_k - \tfrac{1}{L}\operatorname{grad} f(y_k)\bigr), \\
t_{k+1} &= \tfrac{1}{2}\Bigl(1 + \sqrt{1 + 4t_k^2}\Bigr), \\
y_{k+1} &= x_{k+1} + \tfrac{t_k - 1}{t_{k+1}}(x_{k+1} - x_k)
\end{aligned}
$$
로 정한 점들을 $x_0$에서 시작하는 **가속 근접경사법**(accelerated proximal gradient method)이라 한다. [[recursion-theorem|재귀 정리]]에 의해 정확히 한 가지로 정해진다. 수 $t_k$는 [[nesterov-accelerated-gradient-method|네스테로프의 가속]]의 것과 같다. $x_{k+1}$은 $y_k$에서 걸음 $\tfrac{1}{L}$의 [[proximal-gradient-method|근접경사법]]을 한 번 쓴 점이다.

다음이 성립한다.

1. (점의 자리와 특수한 경우) $k \ge 1$이면 $x_k \in K$이다. $x_0$과 $y_k$는 $K$에 들지 않을 수 있다. $y_1 = x_1$이고, 처음 두 걸음은 걸음 $\tfrac{1}{L}$의 근접경사법과 같다. $K = \mathbb{R}^n$이고 $g$의 값이 $0$이면 이 방법은 가속 경사하강법이다.
2. (값의 속도) $k$가 자연수라 하자.
   - (i) 모든 $z \in K$에서
     $$
     \begin{aligned}
     F(x_k) &\le F(z) \\
     &\quad + \frac{2L\lVert x_0 - z \rVert^2}{(k + 1)^2}
     \end{aligned}
     $$
     이다.
   - (ii) $x_*$가 $F$의 최소점이면
     $$
     \begin{aligned}
     &F(x_k) - F(x_*) \\
     &\quad \le \frac{2L\lVert x_0 - x_* \rVert^2}{(k + 1)^2}
     \end{aligned}
     $$
     이다.
   - (iii) $F$의 값의 집합이 아래로 유계이면, 최소점이 없어도 $F(x_k)$는 그 [[upper-bound-and-supremum|하한]]으로 수렴한다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$ and the norm $\lVert \cdot \rVert$. $\operatorname{grad}$ is the gradient, minimizers are as in the entry on minimizers of closed convex functions, and $\operatorname{prox}$ is as in the entry on the proximal operator. $L$ is a positive number and $f : \mathbb{R}^n \to \mathbb{R}$ is a convex function that is differentiable at every point and whose gradient is $L$-Lipschitz. $K \subseteq \mathbb{R}^n$ is a nonempty convex set, $g : K \to \mathbb{R}$ is a closed convex function, and $F : K \to \mathbb{R}$ is defined by $F(x) = f(x) + g(x)$.

**Accelerated proximal gradient method.** Let $x_0 \in \mathbb{R}^n$. Put $y_0 = x_0$ and $t_0 = 1$. The points defined for all integers $k \ge 0$ by
$$
\begin{aligned}
x_{k+1} &= \operatorname{prox}_{\frac{1}{L}g}\bigl(y_k - \tfrac{1}{L}\operatorname{grad} f(y_k)\bigr), \\
t_{k+1} &= \tfrac{1}{2}\Bigl(1 + \sqrt{1 + 4t_k^2}\Bigr), \\
y_{k+1} &= x_{k+1} + \tfrac{t_k - 1}{t_{k+1}}(x_{k+1} - x_k)
\end{aligned}
$$
are called the **accelerated proximal gradient method** started at $x_0$. By the recursion theorem they are determined in exactly one way. The numbers $t_k$ are those of Nesterov's accelerated gradient method. The point $x_{k+1}$ is obtained by one step of the proximal gradient method with step size $\tfrac{1}{L}$ from $y_k$.

The following hold.

1. (Location of the points and a special case) If $k \ge 1$, then $x_k \in K$. The points $x_0$ and $y_k$ need not lie in $K$. We have $y_1 = x_1$, and the first two steps agree with the proximal gradient method with step size $\tfrac{1}{L}$. If $K = \mathbb{R}^n$ and $g$ has the value $0$, this method is accelerated gradient descent.
2. (Rate for the values) Let $k$ be a natural number.
   - (i) For all $z \in K$
     $$
     \begin{aligned}
     F(x_k) &\le F(z) \\
     &\quad + \frac{2L\lVert x_0 - z \rVert^2}{(k + 1)^2}.
     \end{aligned}
     $$
   - (ii) If $x_*$ is a minimizer of $F$, then
     $$
     \begin{aligned}
     &F(x_k) - F(x_*) \\
     &\quad \le \frac{2L\lVert x_0 - x_* \rVert^2}{(k + 1)^2}.
     \end{aligned}
     $$
   - (iii) If the set of values of $F$ is bounded below, then even if there is no minimizer, $F(x_k)$ converges to its infimum.
:::

## 직관

네스테로프의 가속은 바로 앞에 움직인 만큼을 조금 더 미끄러져 간 자리에서 기울기를 잽니다. 그 증명을 다시 읽어 보면 그래디언트가 직접 나오는 곳은 한 걸음의 부등식 하나뿐입니다. 나머지는 거리의 제곱을 무게를 주어 더하는 셈입니다. 근접경사법의 한 걸음은 이 부등식을 똑같은 꼴로 만족합니다. 그러므로 엔진만 갈아 끼우듯이 한 걸음을 바꾸면 같은 가속이 나옵니다.

한 가지는 조심해야 합니다. 미끄러져 간 자리 $y_k$는 $K$ 밖일 수 있습니다. 거기서 $g$의 값은 물을 수 없습니다. 그러나 방법이 $y_k$에서 묻는 것은 $f$의 그래디언트뿐이고, $f$는 공간 전체에서 정해져 있습니다. 근접 사상이 다음 점을 다시 $K$ 안으로 데려옵니다.

## 증명

:::idea
[[proximal-gradient-method|근접경사법]]의 한 걸음 부등식을 $y_k$에서 시작한 걸음에 두 번, 곧 $x_k$와 $z$에 쓰고 무게 $t_k - 1$과 $1$로 더한다. $t_k$배 하면 오른쪽은 두 제곱의 차가 되어 이어 더할 때 지워진다.
:::

:::hint
$k = 0$에서는 $x_0$이 $K$에 들지 않을 수 있습니다. 이때 $x_0$과 비교하는 부등식의 무게가 얼마인지 봅시다.
:::

:::proof
**(1).** $x_{k+1}$은 근접 사상의 값이므로 $K$의 원소이다. $t_0 - 1 = 0$이므로 $y_1 = x_1$이고, 따라서 $x_1$과 $x_2$는 근접경사법의 점이다. $K = \mathbb{R}^n$이고 $g$의 값이 $0$이면 $\operatorname{prox}_{\frac{1}{L}g}(x) = x$이므로 가속 경사하강법의 식이 된다. $x_0$과 $y_k$가 $K$에 들지 않는 예는 아래에 있다.

**(2)의 (i).** $z \in K$라 하고, $k \ge 1$이면 $D_k = F(x_k) - F(z)$, $k \ge 0$이면 $u_k = t_ky_k - (t_k - 1)x_k - z$로 두자. 네스테로프의 가속의 (1)에 의해 모든 $k$에서 $t_k \ge 1$이고 $t_k \ge \tfrac{k + 2}{2}$이며, $k \ge 1$이면 $t_k^2 - t_k = t_{k-1}^2$이다.

근접경사법의 (2)의 (i)을 $h = \tfrac{1}{L}$, $x = y_k$, $y = z$에 쓰면
$$
\begin{aligned}
D_{k+1} &\le \tfrac{L}{2}\bigl(\lVert y_k - z \rVert^2 \\
&\qquad - \lVert x_{k+1} - z \rVert^2\bigr)
\end{aligned}
$$
이다. $k \ge 1$이면 $x_k \in K$이므로 $y = x_k$에도 써서
$$
\begin{aligned}
D_{k+1} - D_k &\le \tfrac{L}{2}\bigl(\lVert y_k - x_k \rVert^2 \\
&\qquad - \lVert x_{k+1} - x_k \rVert^2\bigr)
\end{aligned}
$$
를 얻는다. $k \ge 1$일 때 둘째 식에 $t_k - 1$을 곱해 첫 식에 더하고 $t_k$를 곱하면, 왼쪽은 $t_k^2D_{k+1} - (t_k^2 - t_k)D_k = t_k^2D_{k+1} - t_{k-1}^2D_k$이다. $c \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
S(c) &= t_k(t_k - 1)\lVert c - x_k \rVert^2 \\
&\quad + t_k\lVert c - z \rVert^2
\end{aligned}
$$
으로 두면 오른쪽은 $\tfrac{L}{2}\bigl(S(y_k) - S(x_{k+1})\bigr)$이다. 노름의 (5)로 펼치면 $S(c)$는 $\lVert t_kc - (t_k - 1)x_k - z \rVert^2$과 $c$에 달려 있지 않은 수만큼 다르다. 또 $y_{k+1}$의 정의에 의해
$$
\begin{aligned}
&t_{k+1}y_{k+1} - (t_{k+1} - 1)x_{k+1} \\
&\quad = x_{k+1} + (t_k - 1)(x_{k+1} - x_k) \\
&\quad = t_kx_{k+1} - (t_k - 1)x_k
\end{aligned}
$$
이므로 $S(y_k) - S(x_{k+1}) = \lVert u_k \rVert^2 - \lVert u_{k+1} \rVert^2$이다. 따라서 $k \ge 1$에서
$$
\begin{aligned}
&t_k^2D_{k+1} - t_{k-1}^2D_k \\
&\quad \le \tfrac{L}{2}\bigl(\lVert u_k \rVert^2 - \lVert u_{k+1} \rVert^2\bigr)
\end{aligned}
$$
이다. $k = 0$이면 $t_0 = 1$이고, 위의 식에 의해 $u_0 = y_0 - z = x_0 - z$, $u_1 = x_1 - z$이므로 첫 식이 $t_0^2D_1 \le \tfrac{L}{2}\bigl(\lVert u_0 \rVert^2 - \lVert u_1 \rVert^2\bigr)$이다. 여기에는 $x_0$에서의 $F$의 값이 쓰이지 않는다. 귀납법으로 모든 자연수 $k$에서
$$
\begin{aligned}
t_{k-1}^2D_k &\le \tfrac{L}{2}\bigl(\lVert u_0 \rVert^2 - \lVert u_k \rVert^2\bigr) \\
&\le \tfrac{L}{2}\lVert x_0 - z \rVert^2
\end{aligned}
$$
이다. $t_{k-1} \ge \tfrac{k + 1}{2}$이고 오른쪽이 $0$ 이상이므로, $t_{k-1}^2$으로 나누면 결론이다.

**(2)의 (ii)와 (iii).** (ii)는 (i)에 $z = x_*$를 넣은 것이다. (iii)에서 하한을 $c$라 하고 $\varepsilon$을 양수라 하자. $F(z) < c + \tfrac{\varepsilon}{2}$인 $z \in K$를 하나 잡으면, $2L\lVert x_0 - z \rVert^2 < \tfrac{\varepsilon}{2}(k + 1)^2$인 모든 자연수 $k$에서 $c \le F(x_k) < c + \varepsilon$이다. [[archimedean-property|아르키메데스 성질]]에 의해 어떤 번호부터는 모든 $k$가 그렇다.
:::

## 예시와 반례

:::example[K 밖에서 기울기를 재는 걸음]
$\mathbb{R}$에서 $f(x) = \tfrac{9}{20}x^2$, $L = 1$이고 $g$가 $K = \{x : x \ge 0\}$에서 값이 $0$인 함수라 합시다. $y$에서의 한 걸음은 $\max\{\tfrac{1}{10}y, 0\}$입니다. $x_0 = 1$이면 $x_1 = \tfrac{1}{10}$, $x_2 = \tfrac{1}{100}$이고
$$
y_2 = \tfrac{1}{100} - \tfrac{9}{100} \cdot \tfrac{t_1 - 1}{t_2}
$$
입니다. $t_1 = \tfrac{1}{2}(1 + \sqrt{5}) > \tfrac{8}{5}$이고 $t_2 \le 3$이므로 $\tfrac{t_1 - 1}{t_2} > \tfrac{1}{5}$이고 $y_2 < 0$입니다. $y_2$는 $K$ 밖의 점입니다. 거기서 한 걸음을 쓰면 $x_3 = 0$이고 이것은 최소점입니다. 시작점도 $K$ 밖에 둘 수 있습니다. $x_0 = -1$이면 $x_1 = 0$입니다.
:::

:::counterexample[값이 걸음마다 줄지는 않는다]
근접경사법에서는 $F(x_1) \ge F(x_2) \ge \cdots$이지만, 가속 근접경사법에서는 그렇지 않을 수 있습니다. $K = \mathbb{R}^n$이고 $g$의 값이 $0$이면 이 방법은 가속 경사하강법이고, 네스테로프의 가속의 (4)에 최소점에 닿았다가 다시 떠나는 예가 있습니다.
:::

:::remark[더 빠르게 할 수 있는가]
모든 $f$와 $g$에서 통하는 이 방법의 상계는, $K = \mathbb{R}^n$이고 $g$의 값이 $0$인 경우에도 통해야 합니다. 이 경우는 가속 경사하강법입니다. 네스테로프의 가속의 (3)에 의해, 차원이 $n \ge 2N + 1$이면 $N$걸음 뒤의 값의 차가 $\tfrac{3}{32} \cdot \tfrac{L\lVert x_0 - x_* \rVert^2}{(N + 1)^2}$ 이상인 함수가 있습니다. 그러므로 (2)의 (ii)의 상계는 상수배 넘게 좋아질 수 없습니다.
:::

## 확인 질문

:::check[걸음의 수]
$L = 1$이고 $\lVert x_0 - x_* \rVert \le 10$입니다. (2)의 (ii)로 $F(x_k) - F(x_*) \le \tfrac{1}{100}$이려면 몇 걸음이면 충분합니까?

---

$\tfrac{200}{(k + 1)^2} \le \tfrac{1}{100}$, 곧 $(k + 1)^2 \ge 20000$이면 됩니다. $142^2 = 20164$이므로 $k = 141$이면 충분합니다. 가속하지 않은 근접경사법의 상계로는 $5000$걸음이었습니다.
:::

:::check[f 를 K 위에서만 알면]
$f$가 $K$에서만 정해져 있으면 이 방법을 그대로 쓸 수 있습니까?

---

쓸 수 없습니다. $y_k$가 $K$ 밖의 점일 수 있고, 거기서 $\operatorname{grad} f(y_k)$를 물어야 합니다. 첫 예의 $y_2$가 그런 점입니다.
:::
