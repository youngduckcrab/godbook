---
title: 네스테로프의 가속
title_en: Nesterov's Accelerated Gradient Method
aliases: [네스테로프의 가속, 가속 경사하강법, 네스테로프 방법, Nesterov acceleration, accelerated gradient descent, fast gradient method]
kind: theorem
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: 바로 앞의 옮김을 조금 더한 점에서 그래디언트를 재면, 볼록함수에서 N걸음 뒤의 값의 차가 1/N²에 비례하는 양 이하가 된다. 일차 방법의 하한과 상수배 차이이므로 차수로는 더 줄일 수 없다. 대신 함숫값이 걸음마다 줄지는 않으며, 최소점에 닿았다가 떠나기도 한다.
requires: [standard-inner-product, norm-in-inner-product-space, first-order-optimality-and-normal-cone, minimizers-of-closed-convex-functions, functions-with-lipschitz-gradient, convex-function, recursion-theorem, gradient-descent, lower-bound-for-smooth-convex-minimization, gradient-descent-for-convex-functions, archimedean-property]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "3.7.2 The smooth case, 방법의 정의 p.293, Theorem 3.19 p.294, 증명 pp.294–295"
    checked: original
    note: "방법과 (2)의 (ii)의 상수는 출처와 같다. 출처는 1 부터 번호를 붙이고 그래디언트를 재는 점을 x, 이 항목이 x 로 쓰는 점을 y 로 적어 이름이 반대이다. 증명은 출처처럼 한 걸음의 부등식을 두 점에 쓰고 무게를 주어 더하지만, 최소점 대신 아무 점을 써서 (2)의 (i)과 (iii)도 얻는다."
  - ref: chewi-lectures-on-optimization
    loc: "5.2 General case: continuous time, Figure 1 p.35; 5.3 General case: discrete time, (AGD) 와 Theorem 5.10, 증명 pp.36–37"
    checked: original
    note: "같은 방법과 증명이고, 출처가 적는 상계는 2L‖x₀ − x_*‖²/N² 이다. (1)의 t_k 는 출처의 λ_{k+1} 이다. (4)처럼 값이 줄기만 하지는 않는다는 것은 Figure 1 이 연속 시간의 방법을 이차함수에 써서 보인다."
  - ref: habring-convex-optimization
    loc: "6.2 Nesterov acceleration, (6.34)와 Theorem 6.6, pp.57–60"
    checked: original
    note: "둘째 함수가 0 이면 같은 방법이다. 상계의 상수는 시작에 달린 C 로만 적는다."
  - ref: optlib-lean
    loc: "Optlib/Algorithm/Nesterov/NesterovSmooth.lean:24–31, 164–167"
    checked: original
    note: "(2)의 (ii)와 같은 상계이다. 그 파일은 점 셋을 두고 무게를 2/(k + 1) 로 두는 꼴로 적어 방법의 식이 조금 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]], 최소점은 [[minimizers-of-closed-convex-functions|닫힌 볼록함수의 최소점]], 그래디언트가 $L$-립시츠라는 말은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 것이다. $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능한 [[convex-function|볼록함수]]이며 그래디언트가 $L$-립시츠이다.

**가속 경사하강법.** $x_0 \in \mathbb{R}^n$이라 하자. $y_0 = x_0$, $t_0 = 1$로 두고, $0$ 이상인 모든 정수 $k$에서
$$
\begin{aligned}
x_{k+1} &= y_k - \tfrac{1}{L}\operatorname{grad} f(y_k), \\
t_{k+1} &= \tfrac{1}{2}\Bigl(1 + \sqrt{1 + 4t_k^2}\Bigr), \\
y_{k+1} &= x_{k+1} + \tfrac{t_k - 1}{t_{k+1}}(x_{k+1} - x_k)
\end{aligned}
$$
로 정한 점들을 $x_0$에서 시작하는 **가속 경사하강법**(accelerated gradient descent)이라 한다. [[recursion-theorem|재귀 정리]]에 의해 정확히 한 가지로 정해진다. 그래디언트는 $x_k$가 아니라 $y_k$에서 잰다.

다음이 성립한다.

1. (수 $t_k$) $0$ 이상인 모든 정수 $k$에서 $t_{k+1}^2 - t_{k+1} = t_k^2$이고
   $$
   \tfrac{k + 2}{2} \le t_k \le k + 1
   $$
   이며 $0 \le \tfrac{t_k - 1}{t_{k+1}} < 1$이다. $k = 0$에서 이 비는 $0$이므로 $y_1 = x_1$이고, 처음 두 걸음은 걸음 $1/L$의 [[gradient-descent|경사하강법]]과 같다.
2. (값의 속도) $k$가 자연수라 하자.
   - (i) 모든 $z \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     f(x_k) &\le f(z) \\
     &\quad + \frac{2L\lVert x_0 - z \rVert^2}{(k + 1)^2}
     \end{aligned}
     $$
     이다.
   - (ii) $x_*$가 $f$의 최소점이면
     $$
     \begin{aligned}
     &f(x_k) - f(x_*) \\
     &\quad \le \frac{2L\lVert x_0 - x_* \rVert^2}{(k + 1)^2}
     \end{aligned}
     $$
     이다.
   - (iii) $f$가 아래로 유계이면, 최소점이 없어도 $f(x_k)$는 값의 집합 $\{f(x) : x \in \mathbb{R}^n\}$의 하한으로 수렴한다.
3. (차수로는 더 줄일 수 없다) 자연수 $N$에 대하여 $y_0, y_1, \dots, y_{N-1}, x_N$은 $f$에 대하여 [[lower-bound-for-smooth-convex-minimization|일차 방법의 하한]]의 그래디언트 생성 조건을 만족한다. 따라서 $n \ge 2N + 1$이면, $L$과 $x_0$과 $N$에 대하여 그 항목의 (2)에서 정한 함수 $f$와 최소점 $x_* \ne x_0$에서
   $$
   \begin{aligned}
   \tfrac{3}{32} &\le \frac{(N + 1)^2\bigl(f(x_N) - f(x_*)\bigr)}{L\lVert x_0 - x_* \rVert^2} \\
   &\le 2
   \end{aligned}
   $$
   이다.
4. (값이 줄기만 하지는 않는다) $n = 1$, $L = 1$, $x_0 = 1$이고 $a = \tfrac{t_2}{t_1 + t_2 - 1}$이라 하자. $0 < a < 1$이고, $f(x) = \tfrac{a}{2}x^2$에서 $x_3 = 0$은 최소점이지만 $x_4 \ne 0$이다. 곧 $f(x_4) > f(x_3)$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product and the norm $\lVert \cdot \rVert$. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, minimizers are as in the entry on minimizers of closed convex functions, and the phrase "the gradient is $L$-Lipschitz" is as in the entry on functions with Lipschitz gradient. $L$ is a positive number and $f : \mathbb{R}^n \to \mathbb{R}$ is a convex function that is differentiable at every point and whose gradient is $L$-Lipschitz.

**Accelerated gradient descent.** Let $x_0 \in \mathbb{R}^n$. Put $y_0 = x_0$ and $t_0 = 1$. The points defined for all integers $k \ge 0$ by
$$
\begin{aligned}
x_{k+1} &= y_k - \tfrac{1}{L}\operatorname{grad} f(y_k), \\
t_{k+1} &= \tfrac{1}{2}\Bigl(1 + \sqrt{1 + 4t_k^2}\Bigr), \\
y_{k+1} &= x_{k+1} + \tfrac{t_k - 1}{t_{k+1}}(x_{k+1} - x_k)
\end{aligned}
$$
are called **accelerated gradient descent** started at $x_0$. By the recursion theorem they are determined in exactly one way. The gradient is taken at $y_k$, not at $x_k$.

The following hold.

1. (The numbers $t_k$) For all integers $k \ge 0$ we have $t_{k+1}^2 - t_{k+1} = t_k^2$,
   $$
   \tfrac{k + 2}{2} \le t_k \le k + 1,
   $$
   and $0 \le \tfrac{t_k - 1}{t_{k+1}} < 1$. For $k = 0$ this ratio is $0$, so $y_1 = x_1$, and the first two steps agree with gradient descent with step size $1/L$.
2. (Rate for the values) Let $k$ be a natural number.
   - (i) For all $z \in \mathbb{R}^n$
     $$
     \begin{aligned}
     f(x_k) &\le f(z) \\
     &\quad + \frac{2L\lVert x_0 - z \rVert^2}{(k + 1)^2}.
     \end{aligned}
     $$
   - (ii) If $x_*$ is a minimizer of $f$, then
     $$
     \begin{aligned}
     &f(x_k) - f(x_*) \\
     &\quad \le \frac{2L\lVert x_0 - x_* \rVert^2}{(k + 1)^2}.
     \end{aligned}
     $$
   - (iii) If $f$ is bounded below, then even if there is no minimizer, $f(x_k)$ converges to the infimum of the set of values $\{f(x) : x \in \mathbb{R}^n\}$.
3. (The order cannot be improved) For a natural number $N$, the points $y_0, y_1, \dots, y_{N-1}, x_N$ satisfy the gradient span condition for $f$ of the entry on the lower bound for first-order methods. Hence, if $n \ge 2N + 1$, then for the function $f$ and the minimizer $x_* \ne x_0$ defined in (2) of that entry for $L$, $x_0$ and $N$,
   $$
   \begin{aligned}
   \tfrac{3}{32} &\le \frac{(N + 1)^2\bigl(f(x_N) - f(x_*)\bigr)}{L\lVert x_0 - x_* \rVert^2} \\
   &\le 2.
   \end{aligned}
   $$
4. (The values do not only decrease) Let $n = 1$, $L = 1$, $x_0 = 1$ and $a = \tfrac{t_2}{t_1 + t_2 - 1}$. Then $0 < a < 1$, and for $f(x) = \tfrac{a}{2}x^2$ the point $x_3 = 0$ is a minimizer but $x_4 \ne 0$. That is, $f(x_4) > f(x_3)$.
:::

## 직관

썰매를 타고 골짜기를 내려간다고 합시다. 경사하강법은 한 걸음마다 멈추어 서서 기울기를 다시 재는 사람과 같습니다. 가속 경사하강법은 썰매의 속도를 다 버리지 않습니다. 바로 앞에 움직인 만큼을 조금 더 미끄러져 간 자리 $y_k$에서 기울기를 재고 거기서 내려갑니다. 완만하고 긴 골짜기에서는 같은 방향의 움직임이 쌓여 훨씬 멀리 갑니다.

미끄러지는 비율은 처음에 $0$이고 걸음이 쌓일수록 $1$에 가까워집니다. 비율을 정하는 수 $t_k$는 증명에서 부등식을 $N$번 더할 때 가운데 항들이 정확히 지워지도록 고른 것입니다. 그래서 (1)의 식 $t_{k+1}^2 - t_{k+1} = t_k^2$이 이 방법의 핵심입니다. 이렇게 쌓인 무게 $t_k^2$이 대략 $k^2$에 비례하여 자라므로 $\tfrac{1}{k^2}$이 나옵니다.

썰매는 바닥에서 바로 서지 못합니다. (4)의 예에서는 세 걸음 만에 정확히 바닥에 닿지만, 남은 속도 때문에 다음 걸음에 바닥을 지나칩니다. 약속된 것은 값의 상계이지 걸음마다의 감소가 아닙니다.

(3)에서 그래디언트 생성 조건을 $x_0, \dots, x_N$이 아니라 $y_0, \dots, y_{N-1}, x_N$에 대하여 적은 것은, 이 방법이 보는 그래디언트가 $y_k$에서의 것이기 때문입니다.

## 증명

:::idea
[[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 (1)은 아무 점에서 시작한 한 걸음을 아무 점 $y$와 견준다. 이것을 $y_k$에서 시작한 걸음에 두 번, 곧 $x_k$와 $z$에 쓰고 무게 $t_k - 1$과 $1$로 더한다. $t_k$배 하면 오른쪽은 두 제곱의 차가 되고, $y_{k+1}$의 정의 덕분에 뒤의 제곱이 다음 단계의 앞의 제곱과 같다.
:::

:::hint
$u_k = t_ky_k - (t_k - 1)x_k - z$로 두고, $y_{k+1}$의 정의를 써서 $u_{k+1} = t_kx_{k+1} - (t_k - 1)x_k - z$임을 확인해 봅니다.
:::

:::hint
(4)에서는 $x_1 = 1 - a$, $x_2 = (1 - a)^2$입니다. $y_2 = 0$이 되게 하는 $a$를 찾아봅니다.
:::

:::proof
"볼록 (n)"은 [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 번호이다.

**(1).** $t_{k+1}$은 이차방정식 $s^2 - s - t_k^2 = 0$의 근이므로 첫 등식이 성립한다. $t_k > 0$이면
$$
2t_k < \sqrt{1 + 4t_k^2} \le 1 + 2t_k
$$
이므로 $t_k + \tfrac{1}{2} < t_{k+1} \le t_k + 1$이다. $t_0 = 1$에서 시작하여 귀납법으로 $\tfrac{k + 2}{2} \le t_k \le k + 1$을 얻는다. 특히 $1 \le t_k < t_{k+1}$이므로 $0 \le t_k - 1 < t_{k+1}$이다. $t_0 - 1 = 0$이므로 $y_1 = x_1$이고 $x_2 = x_1 - \tfrac{1}{L}\operatorname{grad} f(x_1)$이다.

**(2)의 (i).** $z \in \mathbb{R}^n$이라 하고 $0$ 이상인 정수 $k$에서 $D_k = f(x_k) - f(z)$, $u_k = t_ky_k - (t_k - 1)x_k - z$로 두자. $D_k$의 부호는 모른다. 먼저
$$
\begin{aligned}
&t_k^2D_{k+1} - (t_k^2 - t_k)D_k \\
&\quad \le \tfrac{L}{2}\bigl(\lVert u_k \rVert^2 - \lVert u_{k+1} \rVert^2\bigr)
\end{aligned}
$$
임을 보인다. $x_{k+1}$은 $y_k$에서 걸음 $1/L$로 한 번 옮긴 점이므로, 볼록 (1)을 비교하는 점 $x_k$와 $z$에 쓰면
$$
\begin{aligned}
D_{k+1} - D_k &\le \tfrac{L}{2}\bigl(\lVert y_k - x_k \rVert^2 \\
&\qquad - \lVert x_{k+1} - x_k \rVert^2\bigr), \\
D_{k+1} &\le \tfrac{L}{2}\bigl(\lVert y_k - z \rVert^2 \\
&\qquad - \lVert x_{k+1} - z \rVert^2\bigr)
\end{aligned}
$$
이다. $t_k - 1 \ge 0$이므로 첫 식에 $t_k - 1$을 곱해 둘째 식에 더하고 다시 $t_k$를 곱할 수 있다. 왼쪽은 $t_k^2D_{k+1} - t_k(t_k - 1)D_k$가 된다. 오른쪽을 적으려고 $c \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
S(c) &= t_k(t_k - 1)\lVert c - x_k \rVert^2 \\
&\quad + t_k\lVert c - z \rVert^2
\end{aligned}
$$
으로 두면 오른쪽은 $\tfrac{L}{2}\bigl(S(y_k) - S(x_{k+1})\bigr)$이다. 노름의 (5)로 펼치면
$$
\begin{aligned}
S(c) &= t_k^2\lVert c \rVert^2 \\
&\quad - 2t_k\langle c, (t_k - 1)x_k + z \rangle \\
&\quad + t_k(t_k - 1)\lVert x_k \rVert^2 + t_k\lVert z \rVert^2
\end{aligned}
$$
이고, 앞의 두 항은 $\lVert t_kc - (t_k - 1)x_k - z \rVert^2$을 펼친 것과 $c$가 들지 않은 항만큼만 다르다. 따라서
$$
\begin{aligned}
&S(y_k) - S(x_{k+1}) \\
&\quad = \lVert u_k \rVert^2 \\
&\qquad - \lVert t_kx_{k+1} - (t_k - 1)x_k - z \rVert^2
\end{aligned}
$$
이다. $y_{k+1}$의 정의에 의해
$$
\begin{aligned}
&t_{k+1}y_{k+1} - (t_{k+1} - 1)x_{k+1} \\
&\quad = x_{k+1} + (t_k - 1)(x_{k+1} - x_k) \\
&\quad = t_kx_{k+1} - (t_k - 1)x_k
\end{aligned}
$$
이므로 뒤의 제곱은 $\lVert u_{k+1} \rVert^2$이고, 부등식이 나왔다.

(1)에 의해 $k \ge 1$이면 $t_k^2 - t_k = t_{k-1}^2$이고, $t_0^2 - t_0 = 0$이다. 그러므로 $k = 0$에서 $t_0^2D_1 \le \tfrac{L}{2}(\lVert u_0 \rVert^2 - \lVert u_1 \rVert^2)$이고, $k \ge 1$에서
$$
\begin{aligned}
&t_k^2D_{k+1} - t_{k-1}^2D_k \\
&\quad \le \tfrac{L}{2}\bigl(\lVert u_k \rVert^2 - \lVert u_{k+1} \rVert^2\bigr)
\end{aligned}
$$
이다. 귀납법으로 모든 자연수 $k$에서
$$
t_{k-1}^2D_k \le \tfrac{L}{2}\bigl(\lVert u_0 \rVert^2 - \lVert u_k \rVert^2\bigr)
$$
이다. $u_0 = x_0 - z$이고 $t_{k-1} \ge \tfrac{k + 1}{2}$이므로
$$
\begin{aligned}
D_k &\le \frac{L\lVert x_0 - z \rVert^2}{2t_{k-1}^2} \\
&\le \frac{2L\lVert x_0 - z \rVert^2}{(k + 1)^2}
\end{aligned}
$$
이다.

**(2)의 (ii)와 (iii).** (ii)는 (i)에 $z = x_*$를 넣은 것이다. (iii)에서 하한을 $m$이라 하고 $\varepsilon$을 양수라 하자. $f(z) < m + \tfrac{\varepsilon}{2}$인 $z$를 하나 잡으면, $2L\lVert x_0 - z \rVert^2 < \tfrac{\varepsilon}{2}(k + 1)^2$인 모든 자연수 $k$에서 $m \le f(x_k) < m + \varepsilon$이고, [[archimedean-property|아르키메데스 성질]]에 의해 어떤 번호부터는 모든 $k$가 그렇다.

**(3).** $0$ 이상인 정수 $k$에 대하여 $W_k = \operatorname{span}\bigl(\operatorname{grad} f(y_0), \dots, \operatorname{grad} f(y_{k-1})\bigr)$라 하자. $W_0 = \{0_{\mathbb{R}^n}\}$이고 $W_k \subseteq W_{k+1}$이다. 모든 $k$에서 $x_k - x_0 \in W_k$이고 $y_k - x_0 \in W_k$임을 귀납법으로 보인다. $k = 0$이면 두 벡터 모두 영벡터이다. $k$에서 성립하면 $x_{k+1} - x_0 = (y_k - x_0) - \tfrac{1}{L}\operatorname{grad} f(y_k)$는 $W_{k+1}$에 들고, $y_{k+1} - x_0$은 $W_{k+1}$의 두 벡터 $x_{k+1} - x_0$과 $x_k - x_0$의 일차결합이므로 $W_{k+1}$에 든다. $y_0 = x_0$이므로 첫 문장이 나온다. 둘째 문장의 $x_*$는 $x_0$과 다르고($w(1) > 0$), 왼쪽 부등식은 일차 방법의 하한의 (2)를 마지막 점 $x_N$에 쓴 것이며 오른쪽 부등식은 (2)의 (ii)이다.

**(4).** $b = \tfrac{t_1 - 1}{t_2}$이라 하면 $t_1 > 1$이므로 $b > 0$이고 $a = \tfrac{1}{1 + b}$이다. 그래서 $0 < a < 1$이다. $f$는 볼록이고 $f'(x) = ax$는 $1$-립시츠이므로 $x_{k+1} = (1 - a)y_k$이다. (1)에 의해 $x_1 = 1 - a$, $x_2 = (1 - a)^2$이고
$$
\begin{aligned}
y_2 &= x_2 + b(x_2 - x_1) \\
&= (1 - a)(1 - a - ab) \\
&= (1 - a)\bigl(1 - a(1 + b)\bigr) = 0
\end{aligned}
$$
이다. 따라서 $x_3 = 0$이고 이것은 최소점이다. 다음 점은 $y_3 = -\tfrac{t_2 - 1}{t_3}x_2$이고 $t_2 > 1$, $x_2 \ne 0$이므로 $x_4 = (1 - a)y_3 \ne 0$이다.
:::

## 예시와 반례

:::example[걸음 수의 비교]
$L\lVert x_0 - x_* \rVert^2 = 1$이고 값의 차를 $10^{-4}$ 이하로 만들고 싶다고 합시다. 걸음 $1/L$의 경사하강법에서 [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 (2)가 보장하는 것은 $\tfrac{1}{2N} \le 10^{-4}$, 곧 $N = 5000$걸음입니다. (2)의 (ii)에서는 $\tfrac{2}{(N + 1)^2} \le 10^{-4}$이면 되고, $\sqrt{20000} = 141.4\cdots$이므로 $N = 141$걸음이면 충분합니다.
:::

:::example[최소점에 닿았다가 떠나기]
(4)의 수를 어림하면 $t_1 = 1.618\cdots$, $t_2 = 2.193\cdots$, $t_3 = 2.749\cdots$이고 $a = 0.780\cdots$입니다. 점은 $1$, $0.2198$, $0.0483$, $0$, $-0.0046$으로 움직입니다. 바닥에 닿은 순간에도 앞의 점과의 차 $x_3 - x_2$가 $0$이 아니어서, 그래디언트를 재는 점 $y_3$은 이미 바닥을 지나 있습니다.
:::

:::counterexample[매 걸음 경사하강법보다 낮은 것은 아니다]
(4)의 함수에서 걸음 $1/L = 1$의 경사하강법은 $k$걸음 뒤에 $(1 - a)^k$에 있습니다. $k = 4$이면 $0.0023\cdots$이고, 가속 경사하강법의 $x_4$는 절댓값이 $0.0046\cdots$입니다. 이 함수의 네 번째 걸음에서는 경사하강법의 값이 더 작습니다. (2)가 견주는 것은 모든 함수에 통하는 상계입니다.
:::

## 확인 질문

:::check[한 걸음 뒤의 보장]
$k = 1$일 때 (2)의 (ii)와 [[gradient-descent-for-convex-functions|볼록함수의 경사하강법]]의 (2)를 견주어 보십시오. $x_1$은 같은 점입니다.

---

둘 다 $\tfrac{L}{2}\lVert x_0 - x_* \rVert^2$입니다. (2)의 (ii)에서는 $\tfrac{2L}{2^2}$, 경사하강법에서는 $\tfrac{L}{2 \cdot 1}$입니다. $k = 2$이면 $\tfrac{2}{9}L$과 $\tfrac{1}{4}L$로 갈라집니다. $x_2$도 같은 점이므로, 이 점에 대해서는 (2)의 (ii)가 더 작은 상계를 줍니다.
:::

:::check[상수함수]
$f$가 상수함수이면 가속 경사하강법의 점들은 어떻게 됩니까?

---

그래디언트가 늘 영벡터이므로 $x_{k+1} = y_k$이고, $x_1 = x_0$, $y_1 = x_1$이며 이어지는 움직임도 모두 $0$입니다. 모든 점이 $x_0$입니다. 시작점이 최소점인 경우도 마찬가지입니다.
:::
