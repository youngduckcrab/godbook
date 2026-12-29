---
title: 이산화한 변분 문제
title_en: Discretized Variational Problems
aliases: [이산 범함수, 변분 문제의 이산화, 이산 오일러–라그랑주 방정식, 오일러의 유한 차원 근사, 고르게 초선형, discrete Euler–Lagrange equation, Euler's method for variational problems, uniformly superlinear Lagrangian, direct method by discretization]
kind: theorem
field: calculus-of-variations
msc: ["49M25", "49J05"]
level: undergrad
summary: 구간을 K등분해 적분을 유한 합으로 바꾸면 변분 문제는 변수가 유한 개인 최소 문제가 된다. 라그랑지언이 기울기에 대해 고르게 초선형이면 이 문제에는 최소점이 있고, 최소점은 오일러–라그랑주 방정식을 닮은 차분방정식을 만족한다.
requires: [real-function-space, finite-sum-of-reals, absolute-value, mean-value-theorem, interior-extremum, closed-set, compact-space, closed-subset-of-compact, heine-borel-in-rn, continuity-of-maps-into-rn, composition-of-continuous-maps, continuous-on-compact-is-uniformly-continuous, continuous-partials-imply-differentiable, chain-rule-along-a-curve, piecewise-c1-function, variational-functional]
proof: full
sources:
  - ref: soga-tonelli-calculus-of-variations
    loc: "§1 의 조건 (L3) (p.1), §2.1 의 이산 문제와 Step 1, Step 2 의 식 (2.8) (pp.5–6), Step 3 (p.8), §2.2 (p.8)"
    checked: original
    note: "구간을 등분한 합의 최소점을 잡고 편미분을 0 으로 두어 차분방정식을 얻는 길은 출처의 것이다. 출처는 한 끝이 자유로운 문제에서 증명을 적고, 두 끝이 고정된 문제는 비교할 함수를 바꾸면 같다고 적는다. 출처는 기울기를 오른쪽 이웃과의 차로 잡고 이 항목은 왼쪽 이웃과의 차로 잡으므로 (3)의 번호가 한 칸 다르다. 출처는 최소점을 하나 잡는 규칙을 적지 않는다. 이 항목은 (2)로 정해진 최소점을 준다. (4)는 출처의 Step 3 에서 견줄 곡선의 값을 어림하는 부분을 따로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언과 $L_y$, $L_p$, $\mathfrak{J}_L$은 [[variational-functional|변분 문제와 범함수]]의 것이며, 콤팩트는 [[compact-space]]의 $\mathbb{R}^N$에서의 것이다. $a < b$이고 $A$, $B$는 실수이다. $\Omega$는 $\mathbb{R}^3$의 열린집합이고, $a \le x \le b$인 모든 $(x, u, q) \in \mathbb{R}^3$이 $\Omega$에 든다고 하자. $L : \Omega \to \mathbb{R}$는 라그랑지언이다.

**고르게 초선형.** 모든 실수 $m \ge 0$에 대하여 실수 $\beta$가 있어, $a \le x \le b$인 모든 $(x, u, q)$에서
$$
L(x, u, q) \ge m|q| + \beta
$$
일 때 $L$이 $[a, b]$에서 **고르게 초선형**(uniformly superlinear)이라 한다. $\beta$는 $m$에 따라 달라도 되지만 $x$와 $u$에는 따르지 않는다.

**이산 범함수.** $K$가 자연수일 때 $h = (b - a)/K$, $x_k = a + kh$($0 \le k \le K$)로 둔다. $u_0 = A$, $u_K = B$인 실수의 열 $u = (u_0, u_1, \dots, u_K)$ 전체의 집합을 $E_K$라 하고, $k$번째 자리가 $u_{k-1}$인 $\mathbb{R}^{K+1}$의 원소로 본다. $u \in E_K$에 대하여
$$
\begin{gathered}
p_k(u) = \frac{u_k - u_{k-1}}{h} \\
(1 \le k \le K), \\
\mathsf{S}_K(u) = h\sum_{k=1}^{K} L(x_k, u_k, p_k(u))
\end{gathered}
$$
로 정하고, $\mathsf{S}_K$를 $\mathfrak{J}_L$의 **이산 범함수**라 한다.

다음이 성립한다.

1. (최소점의 존재) $m = 1$에 대한 고른 초선형 조건의 부등식을 만족하는 $\beta$가 있으면, 모든 자연수 $K$에서 $\mathsf{S}_K$는 $E_K$에서 최솟값을 갖고 최소점 전체의 집합은 콤팩트이다.
2. (정해진 최소점) $N$이 자연수이고 $M$이 $\mathbb{R}^N$의 공집합이 아닌 콤팩트 부분집합이라 하자. $M^0 = M$이라 하고 $1 \le i \le N$인 $i$마다 차례로
   $$
   \begin{aligned}
   M^i = \{&v \in M^{i-1} : \\
   &\text{모든 } w \in M^{i-1} \text{에서} \\
   &v_i \le w_i\}
   \end{aligned}
   $$
   로 정하면 $M^N$의 원소는 꼭 하나이다. 이 원소를 $M$의 **사전식 최소점**이라 한다. 특히 (1)의 가정에서 $\mathsf{S}_K$의 최소점 가운데 사전식 최소점이 있고, 이 점은 $L$, $a$, $b$, $A$, $B$, $K$만으로 정해진다.
3. (이산 오일러–라그랑주 방정식) $u$가 $E_K$에서 $\mathsf{S}_K$의 최소점이고
   $$
   \begin{gathered}
   z_k = L_p(x_k, u_k, p_k(u)) \\
   (1 \le k \le K)
   \end{gathered}
   $$
   이면, $1 \le k \le K - 1$인 모든 $k$에서
   $$
   \begin{aligned}
   &z_{k+1} - z_k \\
   &\quad = h\,L_y(x_k, u_k, p_k(u))
   \end{aligned}
   $$
   이다. $K = 1$이면 조건이 없다.
4. (함수의 값을 넣으면) $y \in \mathsf{PC}^1[a, b]$이고 $y(a) = A$, $y(b) = B$라 하자. $y$는 $\Omega$ 안에 있다. 자연수 $K$마다 $y^{[K]} = (y(x_0), \dots, y(x_K)) \in E_K$라 하면, $K$번째 항이 $\mathsf{S}_K(y^{[K]})$인 수열은 $\mathfrak{J}_L(y)$로 수렴한다.
:::

:::english
Let $a < b$ and let $A$, $B$ be real numbers. Let $\Omega \subseteq \mathbb{R}^3$ be open and contain every $(x, u, q)$ with $a \le x \le b$, and let $L : \Omega \to \mathbb{R}$ be a Lagrangian.

$L$ is **uniformly superlinear** on $[a, b]$ when for every real $m \ge 0$ there is a real $\beta$ with $L(x, u, q) \ge m|q| + \beta$ for all $(x, u, q)$ with $a \le x \le b$. The number $\beta$ may depend on $m$ but not on $x$ or $u$.

**The discrete functional.** For a natural number $K$ put $h = (b - a)/K$ and $x_k = a + kh$ $(0 \le k \le K)$. Let $E_K$ be the set of all $u = (u_0, \dots, u_K)$ with $u_0 = A$, $u_K = B$, regarded as elements of $\mathbb{R}^{K+1}$. For $u \in E_K$ let $p_k(u) = (u_k - u_{k-1})/h$ $(1 \le k \le K)$ and $\mathsf{S}_K(u) = h\sum_{k=1}^{K} L(x_k, u_k, p_k(u))$.

The following hold.

1. (Existence of minimum points) If some $\beta$ satisfies the inequality of uniform superlinearity for $m = 1$, then for every $K$ the function $\mathsf{S}_K$ has a minimum on $E_K$, and the set of all minimum points is compact.
2. (A definite minimum point) Let $M$ be a nonempty compact subset of $\mathbb{R}^N$. Put $M^0 = M$ and, for $i = 1, \dots, N$ in turn, let $M^i$ be the set of $v \in M^{i-1}$ with $v_i \le w_i$ for all $w \in M^{i-1}$. Then $M^N$ has exactly one element, called the **lexicographically least point** of $M$. In particular, under the assumption of (1), the minimum points of $\mathsf{S}_K$ have a lexicographically least one, and it is determined by $L$, $a$, $b$, $A$, $B$, $K$ alone.
3. (Discrete Euler–Lagrange equation) If $u$ is a minimum point of $\mathsf{S}_K$ on $E_K$ and $z_k = L_p(x_k, u_k, p_k(u))$ for $1 \le k \le K$, then $z_{k+1} - z_k = h\,L_y(x_k, u_k, p_k(u))$ for all $1 \le k \le K - 1$. For $K = 1$ there is no condition.
4. (Inserting the values of a function) Let $y \in \mathsf{PC}^1[a, b]$ with $y(a) = A$, $y(b) = B$. Then $y$ lies in $\Omega$. With $y^{[K]} = (y(x_0), \dots, y(x_K)) \in E_K$, the sequence $\mathsf{S}_K(y^{[K]})$ converges to $\mathfrak{J}_L(y)$ as $K \to \infty$.
:::

## 직관

함수 하나를 고르는 문제에는 고를 것이 끝없이 많습니다. 구간을 $K$등분하고 나누는 점에서의 높이만 고르기로 하면 고를 것이 $K - 1$개로 줄어듭니다. 적분은 칸마다 (칸의 길이) × (비용)을 더한 합이 되고, 도함수는 이웃한 두 높이의 차를 칸의 길이로 나눈 것이 됩니다.

이렇게 바꾸면 최소점의 존재는 연속함수의 최대·최소 정리로 해결됩니다. 다만 높이가 움직이는 범위가 실수 전체이므로, 높이가 멀리 달아나면 비용이 커진다는 보장이 필요합니다. 초선형 조건이 그 일을 합니다. $L \ge |q| + \beta$이면 $\mathsf{S}_K(u)$는 높이가 오르내린 거리의 합보다 상수만큼만 작을 수 있으므로, 비용이 정해진 값 이하이면 높이도 정해진 범위를 벗어나지 못합니다.

최소점에서 한 높이 $u_k$만 조금 흔들면 그 높이가 든 두 칸의 비용만 바뀝니다. 그 변화가 $0$이라는 식이 (3)입니다. 양변을 $h$로 나누어 읽으면 "$L_p$의 변화율이 $L_y$와 같다"는 오일러–라그랑주 방정식의 모양입니다.

## 증명

:::idea
(1)은 값이 정해진 수 이하인 점의 집합이 닫혀 있고 유계임을 보인다. (3)은 $u_k$ 하나로 편미분한다. (4)는 꺾인 점이 없는 칸에서는 평균값 정리와 고른 연속을, 꺾인 점이 든 유한 개의 칸에서는 칸의 길이가 $0$으로 간다는 것을 쓴다.
:::

:::hint
$h\sum_k |p_k(u)| = \sum_k |u_k - u_{k-1}|$이다.
:::

:::hint
$u_k$는 $k$번째 칸에서는 높이와 기울기 두 곳에, $k + 1$번째 칸에서는 기울기에만 나온다.
:::

:::proof
$\ell = b - a$로 둔다. $\mathsf{S}_K$의 식은 $\mathbb{R}^{K+1}$의 모든 점에서 뜻이 있고, $L$이 연속이므로 연속함수 $\mathbb{R}^{K+1} \to \mathbb{R}$를 준다([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1), (2)와 [[composition-of-continuous-maps|연속함수의 합성]]).

**(1).** $m = 1$에 대한 $\beta$를 잡는다. $u \in E_K$이고 $c$가 $\mathsf{S}_K(u) \le c$인 실수이면
$$
\begin{aligned}
c \ge \mathsf{S}_K(u) &\ge h\sum_{k=1}^{K} |p_k(u)| + \beta\ell \\
&= \sum_{k=1}^{K} |u_k - u_{k-1}| + \beta\ell
\end{aligned}
$$
이고, $u_0 = A$이므로 모든 $k$에서 $|u_k| \le |A| + c - \beta\ell$이다. 따라서 $E_K(c) = \{u \in E_K : \mathsf{S}_K(u) \le c\}$는 유계이다. $u_0 = A$, $u_K = B$, $\mathsf{S}_K(u) \le c$는 연속함수의 값이 닫힌집합에 든다는 조건이므로 $E_K(c)$는 닫힌집합이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $E_K(c)$는 콤팩트이다.

$v \in E_K$를 하나 잡고($v_k = A + k(B - A)/K$로 두면 된다) $c = \mathsf{S}_K(v)$라 하면 $E_K(c)$는 $v$를 원소로 갖는다. 하이네–보렐 정리의 (4)에 의해 $\mathsf{S}_K$는 $E_K(c)$에서 최솟값 $\mu$를 갖는다. $E_K(c)$에 들지 않는 $E_K$의 점에서는 값이 $c \ge \mu$보다 크므로 $\mu$는 $E_K$에서의 최솟값이다. 최소점 전체의 집합은 $E_K(\mu)$이므로 콤팩트이다.

**(2).** $M^{i-1}$이 공집합이 아닌 콤팩트 집합이라 하자. $i$번째 좌표 함수는 연속이므로 $M^{i-1}$에서 최솟값 $s_i$를 갖고(하이네–보렐 정리의 (4)), $M^i = \{v \in M^{i-1} : v_i = s_i\}$이다. 이것은 공집합이 아니고, 콤팩트 집합과 닫힌집합의 교집합이므로 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)). 귀납법에 의해 $M^N$은 공집합이 아니다. $M^N$의 원소는 모든 $i$에서 $v_i = s_i$이므로 하나뿐이다. 나머지는 (1)의 최소점 전체의 집합에 이것을 쓴 것이다.

**(3).** $1 \le k \le K - 1$이라 하자. 실수 $s$에 대하여 $u$의 $u_k$만 $u_k + s$로 바꾼 열을 $u^s$라 하면 $u^s \in E_K$이다. $\varphi(s) = \mathsf{S}_K(u^s)$에서 $s$에 따라 바뀌는 항은 $k$번째와 $k + 1$번째뿐이고, 그 둘의 합은
$$
\begin{aligned}
&h\,L\bigl(x_k,\ u_k + s,\ p_k(u) + \tfrac{s}{h}\bigr) \\
&\ + h\,L\bigl(x_{k+1},\ u_{k+1},\ p_{k+1}(u) - \tfrac{s}{h}\bigr)
\end{aligned}
$$
이다. $L$은 연속미분가능하므로 미분가능하고([[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 (3)), [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $\varphi$는 미분가능하며
$$
\begin{aligned}
\varphi'(0) &= h\,L_y(x_k, u_k, p_k(u)) \\
&\quad + z_k - z_{k+1}
\end{aligned}
$$
이다. $\varphi$는 $0$에서 최솟값을 가지므로 [[interior-extremum|극값에서 미분계수는 0]]의 (1), (3)에 의해 $\varphi'(0) = 0$이다.

**(4).** $K_y$의 점의 첫째 성분은 모두 $[a, b]$에 들므로 $y$는 $\Omega$ 안에 있다. $y$가 조각마다 연속미분가능해지는 분할 $P$를 잡고 작은 구간의 수를 $N$이라 하자. 조각마다 연속미분가능한 함수의 (5)에 의해 실수 $R$, $M$이 있어 $|y| \le R$이고 꺾인 점을 빼고 $|y'| \le M$이며 $y$는 $M$-립시츠이다. $Q = [a, b] \times [-R, R] \times [-M, M]$은 $\mathbb{R}^3$의 닫혀 있고 유계인 집합이므로 콤팩트이고 $Q \subseteq \Omega$이다. $Q$에서 $|L| \le \Lambda$인 $\Lambda$를 잡는다.

$\varepsilon > 0$이라 하자. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상]]의 (1)에 의해 $L$은 $Q$에서 고르게 연속이므로, $\rho > 0$이 있어 $Q$의 두 점의 세 성분의 차가 각각 $\rho$ 이하이면 $L$의 값의 차가 $\varepsilon$보다 작다. $P$의 작은 구간마다 $y$를 제한한 것의 도함수도 고르게 연속이다. 작은 구간은 유한 개이므로, $\rho' > 0$이 있어 같은 작은 구간의 두 점의 거리가 $\rho'$ 이하이면 그 구간에서의 도함수의 값의 차가 $\rho$ 이하이다. $K$를 크게 잡아 $h \le \rho$, $Mh \le \rho$, $h \le \rho'$이 되게 한다.

$p_k = p_k(y^{[K]})$로 쓴다. $|y(x_k) - y(x_{k-1})| \le Mh$이므로 $|p_k| \le M$이고 $(x_k, y(x_k), p_k) \in Q$이다. 칸 $[x_{k-1}, x_k]$의 안쪽에 $P$의 점이 없으면 이 칸은 $P$의 한 작은 구간에 들고, [[mean-value-theorem|평균값 정리]]에 의해 $p_k = y'(\xi_k)$인 $\xi_k$가 칸의 안쪽에 있다. 이때 칸의 안쪽의 모든 $x$에서 $|x - x_k| \le \rho$, $|y(x) - y(x_k)| \le \rho$, $|y'(x) - p_k| \le \rho$이므로
$$
\begin{aligned}
\bigl|&L(x, y(x), y'(x)) \\
&- L(x_k, y(x_k), p_k)\bigr| \le \varepsilon
\end{aligned}
$$
이다. 안쪽에 $P$의 점이 있는 칸은 $N - 1$개 이하이고, 거기서는 왼쪽이 유한 개의 점을 빼고 $2\Lambda$ 이하이다. 칸마다 적분해 더하면 조각마다 연속미분가능한 함수의 (3)에 의해
$$
\begin{aligned}
&\bigl|\mathfrak{J}_L(y) - \mathsf{S}_K(y^{[K]})\bigr| \\
&\quad \le \varepsilon\ell + 2(N - 1)\Lambda h
\end{aligned}
$$
이다. $K$를 더 키우면 오른쪽은 $\varepsilon(\ell + 1)$ 이하가 된다. $\varepsilon$은 아무 양수이므로 (4)가 성립한다.
:::

## 예시와 반례

:::example[길이의 제곱을 닮은 비용]
$L = q^2$이면 $L \ge m|q| - \tfrac{1}{4}m^2$이므로 고르게 초선형입니다. $L_y = 0$이므로 (3)은 $2p_{k+1} = 2p_k$, 곧 모든 기울기가 같다는 뜻입니다. 최소점은 $u_k = A + k(B - A)/K$ 하나이고 최솟값은 모든 $K$에서 $(B - A)^2/(b - a)$입니다. 이 문제에서는 이산화해도 값이 달라지지 않습니다.
:::

:::example[두 칸으로 나눈 문제]
$L = q^2 + u^2$, $[a, b] = [0, 2]$, $A = 0$, $B = 1$이고 $K = 2$이면 $h = 1$이고 고를 수는 $u_1$ 하나입니다.
$$
\begin{aligned}
\mathsf{S}_2(u) &= u_1^2 + u_1^2 \\
&\quad + (1 - u_1)^2 + 1
\end{aligned}
$$
이므로 최소점은 $u_1 = \tfrac{1}{3}$입니다. $z_1 = 2u_1 = \tfrac{2}{3}$, $z_2 = 2(1 - u_1) = \tfrac{4}{3}$이고 $h\,L_y = 2u_1 = \tfrac{2}{3}$이므로 (3)의 등식 $z_2 - z_1 = h\,L_y$가 맞습니다. $L_y$를 $x_2$에서 셈하면 $2$가 되어 맞지 않습니다.
:::

:::counterexample[최소점이 없는 이산 문제]
$L = q^2 - 3u^2$, $[a, b] = [0, 2]$, $A = B = 0$, $K = 2$이면 $\mathsf{S}_2(u) = u_1^2 - 3u_1^2 + u_1^2 = -u_1^2$이어서 아래로 유계가 아닙니다. $q = 0$에서 $L = -3u^2$이 아래로 유계가 아니므로, $u$에 따르지 않는 $\beta$가 없습니다.
:::

:::counterexample[사전식으로 골라야 하는 까닭]
$L = q^2 + (u^2 - 1)^2$, $[a, b] = [0, 2]$, $A = B = 0$, $K = 2$이면 $\mathsf{S}_2(u) = 2u_1^2 + (u_1^2 - 1)^2 + 1 = u_1^4 + 2$라서 최소점은 하나입니다. 그런데 $q^2$을 $\tfrac{1}{2}q^2$으로 바꾸면 $\mathsf{S}_2(u) = u_1^4 - u_1^2 + 2$이고 최소점은 $u_1 = \pm\tfrac{1}{\sqrt{2}}$ 둘입니다. 사전식 최소점은 $u_1 = -\tfrac{1}{\sqrt{2}}$인 쪽입니다. 모든 $K$에서 한꺼번에 최소점을 하나씩 정하려면 이런 규칙이 있어야 합니다.
:::

## 확인 질문

:::check[$K = 1$이면 $\mathsf{S}_1$의 값은 무엇이고, (1)과 (3)은 무엇을 말하는가?]
$E_1$의 원소는 $(A, B)$ 하나이고 $\mathsf{S}_1 = (b - a)\,L\bigl(b, B, \tfrac{B - A}{b - a}\bigr)$입니다. 고를 것이 없으므로 이 점이 최소점이고, (3)에는 확인할 $k$가 없습니다.
:::

:::check[$K$가 다르면 최솟값 $\min \mathsf{S}_K$는 늘 $\mathfrak{J}_L$의 하한보다 큰가?]
그렇지 않을 수 있습니다. $L = q^2 + x$, $A = B = 0$, $[a, b] = [0, 1]$이면 최소점은 $0$이고 $\min \mathsf{S}_K = h\sum_k kh = \tfrac{1}{2}(1 + \tfrac{1}{K})$이라 $\tfrac{1}{2}$보다 크지만, $x$를 $-x$로 바꾸면 $-\tfrac{1}{2}(1 + \tfrac{1}{K})$이라 $-\tfrac{1}{2}$보다 작습니다. (4)가 주는 것은 $K$를 키울 때 $\min \mathsf{S}_K$가 하한보다 크게 위에 남을 수 없다는 것입니다.
:::
