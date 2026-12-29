---
title: 경사하강법
title_en: Gradient Descent
aliases: [경사하강법, 기울기 하강법, 되돌아가며 걸음 정하기, gradient descent, backtracking line search]
kind: definition
field: optimization
msc: ["90C25", "65K05"]
level: undergrad
summary: 지금 있는 점에서 그래디언트의 반대 방향으로 정해진 비율만큼 옮기는 일을 되풀이하는 방법을 정한다. 걸음이 너무 크지 않으면 함숫값이 줄고, 함수가 아래로 유계이면 볼록이 아니어도 그래디언트가 0에 가까워진다. 립시츠 상수를 모를 때 걸음을 정하는 방법도 함께 다룬다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, first-order-optimality-and-normal-cone, functions-with-lipschitz-gradient, recursion-theorem, sequence-in-a-space, linearity-and-order-of-finite-sums, telescoping-sum, monotone-convergence-theorem, limit-of-sum-and-product, squeeze-lemma, limit-of-absolute-value-and-square-root, triangle-inequality-for-norm, limits-preserve-inequalities, geometric-sequence-limit, well-ordering-principle]
sources:
  - ref: chewi-lectures-on-optimization
    loc: "3 Gradient descent: smooth case, 절 첫머리와 Lemma 3.1 p.18, Theorem 3.7 과 증명 p.21, 3 의 연습문제 Exercise 3.3 p.23"
    checked: original
    note: "출처는 이 절에서 함수가 두 번 연속미분가능하다고 가정하고, 이 항목은 그래디언트가 립시츠라는 것만 쓴다. Lemma 3.1 은 (1)의 0 < h ≤ 1/L 인 경우이고, Theorem 3.7 은 (2)의 (ii)의 0 < h ≤ 1/L 인 경우이다. 이 항목은 걸음의 범위를 2/L 보다 작은 데까지 넓혀 상수를 h(1 − Lh/2) 로 적는다. 이 상수는 Lemma 3.1 의 증명 안에도 나온다. Exercise 3.3 은 이차함수에서 경사하강법의 되풀이를 묻고, (3)은 그 가운데 (L/2)‖x‖² 인 경우를 걸음마다 나누어 적은 것이다."
  - ref: bubeck-convex-optimization
    loc: "3.2 Gradient descent for smooth functions, 절 첫머리 pp.266–267, (3.5) p.267; 1.6 Overview of the results and disclaimer, p.242"
    checked: original
    note: "걸음이 1/L 인 경우의 (1)이 (3.5)이다. p.242 는 상수를 모를 때 직선 탐색을 쓴다고 말로만 적는다. (4)는 그런 규칙 하나를 정하고 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 그래디언트 $\operatorname{grad} f$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이고, 그래디언트가 $L$-립시츠라는 말은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 것이다. $L$은 양수이고 $f : \mathbb{R}^n \to \mathbb{R}$는 모든 점에서 미분가능하며 그래디언트가 $L$-립시츠이다. $f$가 볼록이라고 가정하지 않는다.

**경사하강법.** 양수 $h$와 점 $x$에 대하여 $G_h(x) = x - h\operatorname{grad} f(x)$로 둔다. $h$를 양수, $x_0 \in \mathbb{R}^n$이라 하자. $0$ 이상인 모든 정수 $k$에서
$$
x_{k+1} = G_h(x_k) = x_k - h\operatorname{grad} f(x_k)
$$
로 정한 $\mathbb{R}^n$의 점 $x_0, x_1, x_2, \dots$을 $x_0$에서 시작하는 **걸음 $h$의 경사하강법**(gradient descent with step size $h$)이라 한다. [[recursion-theorem|재귀 정리]]에 의해 이런 점들은 정확히 한 가지로 정해진다. $0$부터 번호를 붙였으므로, 수렴과 부분수열을 말할 때는 $x_1, x_2, \dots$을 [[sequence-in-a-space|수열]]로 본다.

다음이 성립한다. $x_0, x_1, \dots$은 걸음 $h$의 경사하강법이고 $c_h = h\bigl(1 - \tfrac{Lh}{2}\bigr)$이다.

1. (값의 감소) $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   f(x_{k+1}) &\le f(x_k) \\
   &\quad - c_h\lVert \operatorname{grad} f(x_k) \rVert^2
   \end{aligned}
   $$
   이다. $c_h > 0$인 것은 정확히 $h < 2/L$일 때이고, $h \le 1/L$이면 $c_h \ge h/2$이다. $\operatorname{grad} f(x_k) = 0_{\mathbb{R}^n}$이면 $k$ 이상인 모든 $j$에서 $x_j = x_k$이다.
2. (그래디언트가 작은 점) $h < 2/L$이고, 실수 $m$이 있어 모든 $x$에서 $m \le f(x)$라 하자. $N$은 자연수이다.
   - (i) 다음이 성립한다.
     $$
     \begin{aligned}
     &\sum_{i=1}^{N} \lVert \operatorname{grad} f(x_{i-1}) \rVert^2 \\
     &\quad \le \frac{f(x_0) - m}{c_h}
     \end{aligned}
     $$
   - (ii) $0 \le k \le N - 1$인 정수 $k$가 있어
     $$
     \lVert \operatorname{grad} f(x_k) \rVert^2 \le \frac{f(x_0) - m}{c_h N}
     $$
     이다.
   - (iii) $\lVert \operatorname{grad} f(x_k) \rVert$는 $0$으로 수렴한다. $x_1, x_2, \dots$의 어떤 부분수열이 점 $q$로 수렴하면 $\operatorname{grad} f(q) = 0_{\mathbb{R}^n}$이다.
3. (걸음의 한계) $f(x) = \tfrac{L}{2}\lVert x \rVert^2$의 그래디언트는 $L$-립시츠이고, 모든 $k$에서 $x_k = (1 - Lh)^k x_0$이다. $x_0 \ne 0_{\mathbb{R}^n}$이라 하자. $h < 2/L$이면 $x_k$는 최소점 $0_{\mathbb{R}^n}$으로 수렴한다. $h = 2/L$이면 $x_k = (-1)^k x_0$이고 값 $f(x_k)$는 모두 같다. $h > 2/L$이면 $x_1, x_2, \dots$은 유계가 아니다.
4. (되돌아가며 걸음 정하기) 양수 $M$과 점 $x$에 대하여
   $$
   \begin{aligned}
   &f(G_{1/M}(x)) \\
   &\quad \le f(x) - \tfrac{1}{2M}\lVert \operatorname{grad} f(x) \rVert^2
   \end{aligned}
   $$
   일 때 $M$이 $x$에서 **충분하다**고 하자.
   - (i) $M \ge L$이면 $M$은 모든 점에서 충분하다.
   - (ii) $x_0' \in \mathbb{R}^n$이고 $L_0$이 양수라 하자. $0$ 이상인 정수 $k$마다 $x_k'$과 $L_k$에서 시작하여, $2^j L_k$가 $x_k'$에서 충분한 $0$ 이상의 정수 $j$ 가운데 가장 작은 것을 잡고 $L_{k+1} = 2^j L_k$, $x_{k+1}' = G_{1/L_{k+1}}(x_k')$으로 둔다. 그러면 $x_k'$과 $L_k$는 정확히 한 가지로 정해지고, 모든 $k$에서 $L_k \le L_{k+1}$이며
     $$
     L_0 \le L_k \le \max\{L_0, 2L\}
     $$
     이다. 이 규칙에는 $L$의 값이 쓰이지 않는다.
   - (iii) (ii)에서 $L' = \max\{L_0, 2L\}$이면 모든 $k$에서
     $$
     \begin{aligned}
     &f(x_{k+1}') \\
     &\quad \le f(x_k') \\
     &\qquad - \tfrac{1}{2L'}\lVert \operatorname{grad} f(x_k') \rVert^2
     \end{aligned}
     $$
     이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the euclidean metric. The gradient $\operatorname{grad} f$ is as in the entry on the first-order optimality condition and the normal cone, and the phrase "the gradient is $L$-Lipschitz" is as in the entry on functions with Lipschitz gradient. $L$ is a positive number and $f : \mathbb{R}^n \to \mathbb{R}$ is differentiable at every point with $L$-Lipschitz gradient. We do not assume that $f$ is convex.

**Gradient descent.** For a positive number $h$ and a point $x$ put $G_h(x) = x - h\operatorname{grad} f(x)$. Let $h$ be a positive number and $x_0 \in \mathbb{R}^n$. The points $x_0, x_1, x_2, \dots$ of $\mathbb{R}^n$ defined by
$$
x_{k+1} = G_h(x_k) = x_k - h\operatorname{grad} f(x_k)
$$
for all integers $k \ge 0$ are called **gradient descent with step size $h$** started at $x_0$. By the recursion theorem these points are determined in exactly one way. Since the numbering starts at $0$, when we speak of convergence and subsequences we regard $x_1, x_2, \dots$ as the sequence.

The following hold. Here $x_0, x_1, \dots$ is gradient descent with step size $h$ and $c_h = h\bigl(1 - \tfrac{Lh}{2}\bigr)$.

1. (Decrease of the values) For all integers $k \ge 0$,
   $$
   \begin{aligned}
   f(x_{k+1}) &\le f(x_k) \\
   &\quad - c_h\lVert \operatorname{grad} f(x_k) \rVert^2.
   \end{aligned}
   $$
   We have $c_h > 0$ exactly when $h < 2/L$, and $c_h \ge h/2$ if $h \le 1/L$. If $\operatorname{grad} f(x_k) = 0_{\mathbb{R}^n}$, then $x_j = x_k$ for all $j \ge k$.
2. (Points with small gradient) Let $h < 2/L$ and suppose there is a real number $m$ with $m \le f(x)$ for all $x$. $N$ is a natural number.
   - (i) The following holds.
     $$
     \begin{aligned}
     &\sum_{i=1}^{N} \lVert \operatorname{grad} f(x_{i-1}) \rVert^2 \\
     &\quad \le \frac{f(x_0) - m}{c_h}
     \end{aligned}
     $$
   - (ii) There is an integer $k$ with $0 \le k \le N - 1$ and
     $$
     \lVert \operatorname{grad} f(x_k) \rVert^2 \le \frac{f(x_0) - m}{c_h N}.
     $$
   - (iii) $\lVert \operatorname{grad} f(x_k) \rVert$ converges to $0$. If some subsequence of $x_1, x_2, \dots$ converges to a point $q$, then $\operatorname{grad} f(q) = 0_{\mathbb{R}^n}$.
3. (The limit on the step size) The gradient of $f(x) = \tfrac{L}{2}\lVert x \rVert^2$ is $L$-Lipschitz, and $x_k = (1 - Lh)^k x_0$ for all $k$. Let $x_0 \ne 0_{\mathbb{R}^n}$. If $h < 2/L$, then $x_k$ converges to the minimizer $0_{\mathbb{R}^n}$. If $h = 2/L$, then $x_k = (-1)^k x_0$ and the values $f(x_k)$ are all equal. If $h > 2/L$, then $x_1, x_2, \dots$ is unbounded.
4. (Choosing the step by backtracking) For a positive number $M$ and a point $x$, we say that $M$ is **sufficient** at $x$ when
   $$
   \begin{aligned}
   &f(G_{1/M}(x)) \\
   &\quad \le f(x) - \tfrac{1}{2M}\lVert \operatorname{grad} f(x) \rVert^2.
   \end{aligned}
   $$
   - (i) If $M \ge L$, then $M$ is sufficient at every point.
   - (ii) Let $x_0' \in \mathbb{R}^n$ and let $L_0$ be a positive number. For each integer $k \ge 0$, starting from $x_k'$ and $L_k$, take the least integer $j \ge 0$ such that $2^j L_k$ is sufficient at $x_k'$, and put $L_{k+1} = 2^j L_k$, $x_{k+1}' = G_{1/L_{k+1}}(x_k')$. Then $x_k'$ and $L_k$ are determined in exactly one way, $L_k \le L_{k+1}$ for all $k$, and
     $$
     L_0 \le L_k \le \max\{L_0, 2L\}.
     $$
     The rule does not use the value of $L$.
   - (iii) In (ii), if $L' = \max\{L_0, 2L\}$, then for all $k$
     $$
     \begin{aligned}
     &f(x_{k+1}') \\
     &\quad \le f(x_k') \\
     &\qquad - \tfrac{1}{2L'}\lVert \operatorname{grad} f(x_k') \rVert^2.
     \end{aligned}
     $$
:::

## 직관

안개 낀 비탈에서 발밑의 기울기만 느낄 수 있다고 합시다. 가장 가파르게 내려가는 쪽으로 한 걸음 옮기고, 거기서 다시 기울기를 느껴 또 옮깁니다. 비탈이 가파르면 걸음도 길어지고, 평평하면 거의 움직이지 않습니다. 비율 $h$는 처음에 정해 둔 하나를 계속 씁니다.

기울기는 발밑의 사정만 알려 줍니다. 한 걸음 가는 동안 땅이 얼마나 휠 수 있는지를 $L$이 막아 주므로, 걸음이 $2/L$보다 짧으면 내려간 만큼이 다시 올라간 만큼보다 많습니다. 이것이 (1)입니다. 땅의 높이에 바닥이 있으면 내려갈 수 있는 총량이 정해져 있으므로 가파른 곳을 끝없이 지날 수는 없습니다. 그래서 (2)처럼 기울기가 점점 사라집니다. 다만 기울기가 없는 곳이 가장 낮은 곳이라는 보장은 없습니다. 그 보장을 주는 것이 볼록입니다.

$L$을 모르면 (4)처럼 해 봅니다. 한 걸음 가 보고 약속한 만큼 내려가지 못했으면 제자리로 돌아와 걸음을 반으로 줄입니다. 걸음은 $1/L$의 절반보다 짧아지기 전에 줄어들기를 멈추므로(처음부터 그보다 짧았다면 줄지 않습니다), $L$을 알 때보다 많이 손해 보지 않습니다.

## 성질의 증명

:::proof
"립시츠 (n)"은 [[functions-with-lipschitz-gradient|그래디언트가 립시츠인 함수]]의 번호이다.

**(1).** 부등식은 립시츠 (1)의 (ii)에 $\eta = h$를 넣은 것이다. $h > 0$이므로 $c_h > 0$은 $1 - \tfrac{Lh}{2} > 0$, 곧 $h < 2/L$과 같은 말이다. $h \le 1/L$이면 $1 - \tfrac{Lh}{2} \ge \tfrac{1}{2}$이다. $\operatorname{grad} f(x_k) = 0_{\mathbb{R}^n}$이면 $x_{k+1} = x_k$이고, 같은 일이 되풀이되므로 귀납법으로 마지막 문장을 얻는다.

**(2)의 (i).** (1)에 의해 $1 \le i \le N$인 모든 $i$에서 $c_h\lVert \operatorname{grad} f(x_{i-1}) \rVert^2 \le f(x_{i-1}) - f(x_i)$이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1), (3)과 [[telescoping-sum|망원 합]]의 (2)에 의해
$$
\begin{aligned}
&c_h\sum_{i=1}^{N} \lVert \operatorname{grad} f(x_{i-1}) \rVert^2 \\
&\quad \le f(x_0) - f(x_N) \\
&\quad \le f(x_0) - m
\end{aligned}
$$
이고, 양수 $c_h$로 나눈다.

**(2)의 (ii).** $S = (f(x_0) - m)/(c_h N)$이라 하자. $0 \le k \le N - 1$인 모든 $k$에서 $\lVert \operatorname{grad} f(x_k) \rVert^2 > S$이면 유한 합의 선형성과 부등식의 (2), (7)에 의해 (i)의 왼쪽이 $NS$보다 크다. $NS$는 (i)의 오른쪽이므로 모순이다.

**(2)의 (iii).** (1)에 의해 $f(x_1), f(x_2), \dots$은 단조감소이고 아래로 유계이므로 [[monotone-convergence-theorem|단조수렴정리]]의 (2)에 의해 수렴한다. [[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)에 의해 $1$-꼬리도 같은 극한으로 수렴하므로 $f(x_k) - f(x_{k+1})$은 $0$으로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]의 (2)). (1)에 의해
$$
\begin{aligned}
0 &\le \lVert \operatorname{grad} f(x_k) \rVert^2 \\
&\le \tfrac{1}{c_h}\bigl(f(x_k) - f(x_{k+1})\bigr)
\end{aligned}
$$
이므로 [[squeeze-lemma|조임 정리]]의 (1)과 [[limit-of-absolute-value-and-square-root|제곱근의 극한]]의 (2)에 의해 $\lVert \operatorname{grad} f(x_k) \rVert$는 $0$으로 수렴한다.

이제 첨자열 $(k_i)$에서 $x_{k_i}$가 $q$로 수렴한다고 하자. [[triangle-inequality-for-norm|삼각부등식]]과 그래디언트가 $L$-립시츠인 것에 의해 모든 $i$에서
$$
\begin{aligned}
&\lVert \operatorname{grad} f(q) \rVert \\
&\quad \le L\lVert q - x_{k_i} \rVert + \lVert \operatorname{grad} f(x_{k_i}) \rVert
\end{aligned}
$$
이다. 오른쪽은 $0$으로 수렴하므로 [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $\lVert \operatorname{grad} f(q) \rVert \le 0$이다.

**(3).** 일계 최적성 조건과 법선 뿔의 (1)의 (iv)에 의해 $\operatorname{grad} f(x) = Lx$이고, 이것은 $L$-립시츠이다. 따라서 $x_{k+1} = (1 - Lh)x_k$이고 귀납법으로 $x_k = (1 - Lh)^k x_0$, $\lVert x_k \rVert = |1 - Lh|^k\lVert x_0 \rVert$이다. $h > 0$이므로 $1 - Lh < 1$이고, $|1 - Lh| < 1$은 $h < 2/L$과, $1 - Lh = -1$은 $h = 2/L$과, $|1 - Lh| > 1$은 $h > 2/L$과 같은 말이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)과 (3)에 의해 첫째 경우에는 $\lVert x_k \rVert$가 $0$으로 수렴하고 셋째 경우에는 유계가 아니다. 둘째 경우에 $f(x_k) = \tfrac{L}{2}\lVert x_0 \rVert^2$이다.

**(4)의 (i).** $M \ge L$이면 $f$의 그래디언트는 $M$-립시츠이기도 하다. 립시츠 (1)의 (ii)의 마지막 문장을 상수 $M$으로 쓴다.

**(4)의 (ii).** $K$를 양수, $x$를 점이라 하자. 등비수열의 극한의 (3)에 의해 $2^j \ge L/K$인 자연수 $j$가 있고, (i)에 의해 그때 $2^j K$는 $x$에서 충분하다. 따라서 $2^j K$가 $x$에서 충분한 $0$ 이상의 정수 $j$ 전체의 집합은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 가장 작은 원소를 하나만 갖는다. 그러므로 다음 순서쌍 $(x_{k+1}', L_{k+1})$은 $(x_k', L_k)$에서 정해지고, 재귀 정리를 $\mathbb{R}^n$과 양의 실수 전체의 곱집합에 쓰면 된다.

$j \ge 0$이므로 $L_k \le L_{k+1}$이고, 따라서 $L_0 \le L_k$이다. 위쪽은 귀납법으로 본다. $k = 0$이면 분명하다. $k$에서 성립한다고 하자. $j = 0$이면 $L_{k+1} = L_k$이다. $j \ge 1$이면 $j$가 가장 작으므로 $2^{j-1}L_k$는 $x_k'$에서 충분하지 않고, (i)에 의해 $2^{j-1}L_k < L$이다. 곧 $L_{k+1} < 2L$이다.

**(4)의 (iii).** $L_{k+1}$이 $x_k'$에서 충분하고 $L_{k+1} \le L'$이므로 $\tfrac{1}{2L_{k+1}} \ge \tfrac{1}{2L'}$이다.
:::

## 예시와 반례

:::example[길쭉한 그릇에서 걷기]
$\mathbb{R}^2$에서 $f(x) = x_1^2 + 3x_2^2$의 그래디언트는 $(2x_1, 6x_2)$이고 $6$-립시츠입니다. $h = \tfrac{1}{6}$이면 한 걸음에 $x_1$은 $\tfrac{2}{3}$배가 되고 $x_2$는 $0$이 됩니다. $x_0 = (1, 1)$에서 시작하면 $(\tfrac{2}{3}, 0)$, $(\tfrac{4}{9}, 0)$으로 이어집니다. 가파른 방향은 한 번에 끝나고 완만한 방향이 오래 걸립니다.
:::

:::example[L을 모르고 걸음 정하기]
$\mathbb{R}$에서 $f(x) = 5x^2$이면 $L = 10$입니다. $x \ne 0$에서 $G_{1/M}(x) = (1 - \tfrac{10}{M})x$이고, $M$이 충분하다는 부등식은 $(1 - \tfrac{10}{M})^2 \le 1 - \tfrac{10}{M}$, 곧 $M \ge 10$입니다. $L_0 = 1$로 시작하면 $1, 2, 4, 8$은 모자라고 $16$이 충분하므로 $L_1 = 16$이고 $x_1' = \tfrac{3}{8}x_0'$입니다. 그다음부터는 $16$이 늘 충분하여 걸음이 $\tfrac{1}{16}$로 고정됩니다. $16$은 (4)의 상한 $2L = 20$보다 작습니다.
:::

:::counterexample[꼭대기에서 시작하면 움직이지 않는다]
$\mathbb{R}$에서 $f(x) = (1 + x^2)^{-1}$은 아래로 유계이고, $f'(x) = -2x(1 + x^2)^{-2}$입니다. $s = 1 + x^2$이라 하면 $f''(x) = (6s - 8)s^{-3}$이고 $s \ge 1$에서 $-2s^3 \le 6s - 8 \le 2s^3$이므로 그래디언트는 $2$-립시츠입니다. 그런데 $x_0 = 0$이면 $f'(0) = 0$이므로 모든 $k$에서 $x_k = 0$입니다. 이 점은 최소점이 아니라 값이 가장 큰 점입니다. 볼록을 가정하지 않으면 (2)의 (iii)의 $q$가 최소점이라고 말할 수 없습니다.
:::

:::counterexample[그래디언트가 립시츠가 아닐 때]
$\mathbb{R}$에서 $f(x) = x^4$의 그래디언트 $4x^3$은 어떤 $L$에 대해서도 $L$-립시츠가 아닙니다. $h = \tfrac{1}{4}$이면 $x_{k+1} = x_k - x_k^3$입니다. $x_0 = 2$에서 시작하면 $-6$, $210$으로 튀어 나가고 값은 $16$에서 $1296$으로 커집니다. 반면 $x_0 = \tfrac{1}{2}$에서 시작하면 $\tfrac{3}{8}$로 가서 값이 줄어듭니다. 걸음 $h$를 아무리 작게 정해도 $4hx_0^2 > 2$인 시작점에서는 $|x_1| > |x_0|$이므로, 모든 시작점에서 값이 줄어드는 걸음 하나를 정할 수 없습니다.
:::

## 확인 질문

:::check[아래로 유계가 아닌 함수]
$\mathbb{R}$에서 $f(x) = x$에 걸음 $h$의 경사하강법을 쓰면 $x_k$는 무엇입니까? (2)의 (iii)의 결론이 성립합니까?

---

$f'(x) = 1$이므로 $x_k = x_0 - kh$입니다. 값은 매 걸음 $h$씩 줄지만 그래디언트는 늘 $1$이므로 $0$으로 수렴하지 않습니다. $f$가 아래로 유계가 아니어서 (2)의 가정이 깨집니다.
:::

:::check[가장 좋은 보장]
$h = \tfrac{1}{L}$, $f(x_0) - m = 1$이고 $L = 2$라 합시다. (2)의 (ii)에 따르면 그래디언트의 노름이 $0.1$ 이하인 점을 늘 만나려면 몇 걸음의 점을 보면 충분합니까?

---

$c_h = \tfrac{1}{2L} = \tfrac{1}{4}$이므로 (ii)의 오른쪽은 $\tfrac{4}{N}$입니다. 이것이 $0.01$ 이하이면 되므로 $N = 400$이면 충분합니다. 곧 $x_0, \dots, x_{399}$ 가운데 그런 점이 있습니다.
:::
