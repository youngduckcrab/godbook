---
title: 최소화 함수의 존재
title_en: Existence of Minimizers
aliases: [최소의 존재, 직접법, 성장 조건, existence of minimizers, direct method in the calculus of variations]
kind: theorem
field: calculus-of-variations
msc: ["49J05", "49N60"]
level: undergrad
summary: 라그랑지언이 두 번 연속미분가능하고 기울기에 대한 이계 편도함수가 양수이며, 고르게 초선형이고 높이에 대한 편도함수의 크기가 라그랑지언의 크기로 눌리면, 모든 끝값에서 전역 최소가 있고 그것은 두 번 연속미분가능한 극값곡선이다.
requires: [absolute-value, finite-sum-of-reals, maximum-of-finite-set, infimum-exists, limits-preserve-inequalities, limit-of-sequence, basic-limits, subsequence, recursion-theorem, mean-value-theorem, continuously-differentiable, fundamental-theorem-of-calculus-second-form, convexity-by-derivatives, partial-derivative, second-partial-derivatives, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, uniform-convergence, uniform-limit-of-continuous-maps, arzela-ascoli-on-an-interval, k-times-continuously-differentiable, piecewise-c1-function, variational-functional, weak-and-strong-minimum, euler-lagrange-equation, erdmann-corner-conditions, dirichlet-wirtinger-inequality, second-variation, discrete-minimizers]
proof: full
sources:
  - ref: soga-tonelli-calculus-of-variations
    loc: "§1 의 조건 (L1)–(L4) (pp.1–2), §2.1 의 Claim 과 Step 1–Step 3 (pp.5–8), §2.2 Problem with two fixed end points (p.8), §3 의 마지막 부분 (p.9)"
    checked: original
    note: "출처의 조건 (L1)–(L3)은 이 항목의 두 번 연속미분가능, 이계 편도함수의 양의 정부호, 고른 초선형과 같은 뜻이고 라그랑지언의 정의역은 공간 전체이다. 출처의 넷째 조건은 오일러–라그랑주 방정식의 해가 모든 시각까지 늘어난다는 것이고, 이 항목은 그 대신 성장 조건을 둔다. 이산 문제의 최소점에서 극한을 취하는 길은 출처의 것이다. 출처는 최소점들의 한 자리에서의 높이와 운동량이 수렴하는 부분수열을 잡고, 그 극한을 초깃값으로 하는 해밀턴 방정식의 해와 이산 문제의 해를 오일러 방법의 오차 어림으로 비교한다. 이 항목은 성장 조건으로 모든 자리의 운동량과 기울기를 한꺼번에 어림하고 아르첼라–아스콜리 정리로 극한을 얻는다. 출처는 한 끝이 자유로운 문제를 증명하고 두 끝이 고정된 문제는 비교할 함수를 바꾸면 된다고 적는다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "§1 의 기본 문제와 토넬리의 정리를 말하는 문단 (pp.2–3)"
    checked: original
    note: "출처는 조각마다 연속미분가능한 함수만 허용할 때에는 만족스러운 일반적인 존재 정리가 없다고 적고 절대연속함수를 쓴다. 이 항목은 가정을 더해 그 좁은 함수류 안에서 존재를 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{PC}^1[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언과 $L_y$, $L_{pp}$, $\mathfrak{J}_L$, 변분 문제와 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이며, 전역 최소와 약한 극소는 [[weak-and-strong-minimum|약한 극소와 강한 극소]], 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. 고르게 초선형, 이산 범함수 $\mathsf{S}_K$와 $E_K$, 사전식 최소점은 [[discrete-minimizers|이산화한 변분 문제]]의 것이다. $a < b$이다. $\Omega$는 $\mathbb{R}^3$의 열린집합이고 $a \le x \le b$인 모든 $(x, u, q) \in \mathbb{R}^3$이 $\Omega$에 든다고 하자. $L : \Omega \to \mathbb{R}$가 다음 네 조건을 만족한다고 하자. 뒤의 세 조건은 $a \le x \le b$인 점에 관한 것이다.

- (매끄러움) $L$은 $\Omega$에서 [[second-partial-derivatives|두 번 연속미분가능]]하다.
- (볼록) $a \le x \le b$인 모든 $(x, u, q)$에서 $L_{pp}(x, u, q) > 0$이다.
- (초선형) $L$은 $[a, b]$에서 고르게 초선형이다.
- (**성장 조건**, growth condition) 모든 실수 $R > 0$에 대하여 실수 $C \ge 0$이 있어, $a \le x \le b$이고 $|u| \le R$인 모든 $(x, u, q)$에서
  $$
  \begin{aligned}
  &|L_y(x, u, q)| \\
  &\quad \le C\,\bigl(1 + |L(x, u, q)|\bigr)
  \end{aligned}
  $$
  이다.

다음이 성립한다.

1. (존재) 모든 실수 $A$, $B$에 대하여 $L$, $a$, $b$, $A$, $B$의 변분 문제에 전역 최소가 있다.
2. (정칙성) 이 변분 문제의 약한 극소는 모두, 특히 전역 최소는 모두, 두 번 연속미분가능한 극값곡선이다. 여기에는 처음의 두 조건만 쓴다.
3. (이산 문제의 최소점에서 얻기) $A$, $B$가 실수이고 $\mu$가 변분 문제에서 $\mathfrak{J}_L$의 최솟값이라 하자. 자연수 $K$마다 $\mathsf{S}_K$의 사전식 최소점을 $u^K$라 하고, $x_k = a + k(b - a)/K$에서 $u^K_k$이고 이웃한 $x_k$ 사이에서 일차함수인 함수를 $Y_K : [a, b] \to \mathbb{R}$라 하자.
   - (i) $K$번째 항이 $\mathsf{S}_K(u^K)$인 수열은 $\mu$로 수렴한다.
   - (ii) $L$, $a$, $b$, $A$, $B$만으로 정해지는 첨자열 $r$이 있어 $(Y_{r(j)})$는 전역 최소인 함수로 고르게 수렴한다.
   - (iii) 전역 최소가 $y$ 하나뿐이면 $(Y_K)$ 자신이 $y$로 고르게 수렴한다.
4. (하나가 아닐 수 있다) $\Omega = \mathbb{R}^3$, $L(x, u, q) = \tfrac{1}{2}q^2 + (u^2 - 1)^2$이면 네 조건이 성립한다. $a = 0$, $b > \tfrac{\pi}{2}$, $A = B = 0$이면 이 변분 문제의 전역 최소는 둘 이상이다.
:::

:::english
Let $a < b$, and let $\Omega \subseteq \mathbb{R}^3$ be open and contain every $(x, u, q)$ with $a \le x \le b$. Suppose $L : \Omega \to \mathbb{R}$ satisfies the following four conditions, the last three being conditions at points with $a \le x \le b$.

- (Smoothness) $L$ is twice continuously differentiable on $\Omega$.
- (Convexity) $L_{pp}(x, u, q) > 0$ for all $(x, u, q)$ with $a \le x \le b$.
- (Superlinearity) $L$ is uniformly superlinear on $[a, b]$.
- (**Growth condition**) For every real $R > 0$ there is a real $C \ge 0$ with $|L_y(x, u, q)| \le C\,(1 + |L(x, u, q)|)$ for all $(x, u, q)$ with $a \le x \le b$ and $|u| \le R$.

The following hold.

1. (Existence) For all real $A$, $B$ the variational problem of $L$, $a$, $b$, $A$, $B$ has a global minimum.
2. (Regularity) Every weak minimum of this problem, in particular every global minimum, is a twice continuously differentiable extremal. Only the first two conditions are used here.
3. (From the discrete minimum points) Let $A$, $B$ be real and let $\mu$ be the minimum value of $\mathfrak{J}_L$ in the problem. For each natural number $K$ let $u^K$ be the lexicographically least minimum point of $\mathsf{S}_K$, and let $Y_K : [a, b] \to \mathbb{R}$ take the value $u^K_k$ at $x_k = a + k(b - a)/K$ and be affine between neighbouring $x_k$.
   - (i) The sequence $\mathsf{S}_K(u^K)$ converges to $\mu$.
   - (ii) There is an index sequence $r$, determined by $L$, $a$, $b$, $A$, $B$ alone, such that $(Y_{r(j)})$ converges uniformly to a global minimum.
   - (iii) If there is only one global minimum $y$, then $(Y_K)$ itself converges uniformly to $y$.
4. (There may be more than one) For $\Omega = \mathbb{R}^3$ and $L(x, u, q) = \tfrac{1}{2}q^2 + (u^2 - 1)^2$ the four conditions hold. If $a = 0$, $b > \tfrac{\pi}{2}$ and $A = B = 0$, this problem has at least two global minima.
:::

## 직관

지금까지는 방정식을 풀어 후보를 찾은 다음 그것이 최소인지 따졌습니다. 이 정리는 순서를 뒤집습니다. 방정식을 풀지 않고도 최소가 있다는 것을 먼저 알 수 있고, 그러면 방정식의 해가 있다는 것이 덤으로 나옵니다.

증명은 오일러의 생각대로 합니다. 구간을 $K$등분한 문제의 최소점을 꺾은선으로 그리고 $K$를 키웁니다. 문제는 극한입니다. 꺾은선이 어딘가에서 끝없이 가팔라지면 극한이 끊어질 수 있습니다. [[functionals-without-a-minimum|최소가 없는 범함수]]의 첫 예가 그렇게 무너집니다. 그래서 증명의 대부분은 모든 $K$에 통하는 기울기의 한도를 찾는 일이고, 네 조건이 차례로 쓰입니다.

- 초선형 조건은 기울기의 크기의 **평균**을 누릅니다. 그래서 적어도 한 칸에서는 기울기가 크지 않습니다.
- 성장 조건은 $L_p$의 값이 칸을 옮겨 가며 바뀌는 양을 모두 더해도 정해진 한도를 넘지 못하게 합니다. 그래서 한 칸에서 크지 않던 $L_p$가 모든 칸에서 크지 않습니다.
- 볼록 조건과 초선형 조건을 함께 쓰면 $L_p$가 크지 않은 곳에서는 기울기도 크지 않습니다. 이웃한 칸의 기울기가 비슷하다는 것도 볼록 조건에서 나옵니다.

기울기까지 고르게 수렴하므로 극한의 비용이 비용의 극한과 같아지고, 이산 문제의 최소점이 가진 "누구보다 작다"는 성질이 극한으로 넘어갑니다.

## 증명

:::idea
이산 문제의 최소점에서 높이, $L_p$의 값, 기울기, 이웃한 기울기의 차를 $K$에 무관한 상수로 차례로 누른다. 꺾은선과, 기울기를 이은 꺾은선에 아르첼라–아스콜리 정리를 함께 써서 극한을 얻는다.
:::

:::hint
일차함수의 값을 넣은 점과 견주면 $\mathsf{S}_K(u^K)$가 $K$에 무관한 수 이하임을 알 수 있다. 여기에 초선형 조건을 써서 $h\sum_k|p_k|$를 눌러 보라.
:::

:::hint
기울기가 평균 이하인 칸이 하나 있다. 이산 오일러–라그랑주 방정식으로 거기서부터 다른 칸의 $z_k$를 어림하라.
:::

:::hint
볼록함수의 접선에서 $L(x, u, 0) \ge L(x, u, p) - p\,L_p(x, u, p)$이다. $|L_p| \le M$일 때 초선형 조건을 $m = M + 1$로 쓰면 어떻게 되는가?
:::

:::proof
"이산 (n)"은 이산화한 변분 문제의 번호, "조각 (n)"은 조각마다 연속미분가능한 함수의 번호이다. $\ell = b - a$로 둔다. $\mathbb{R}^3$의 닫혀 있고 유계인 집합은 콤팩트이고 그 위의 연속함수는 최댓값과 최솟값을 갖는다([[heine-borel-in-rn|하이네–보렐 정리]]의 (3), (4)). 아래에서 말하는 상수는 모두 $L$, $a$, $b$, $A$, $B$로 정해지고 $K$에 따르지 않는다.

**(2).** $y$가 약한 극소이고 $c \in [a, b]$이면 모든 실수 $q$에서 $(c, y(c), q) \in \Omega$이고 $L_{pp}(c, y(c), q) > 0$이다. [[erdmann-corner-conditions|바이어슈트라스–에르트만 꺾인 점 조건]]의 (3)의 (ii)를 $k = 2$로 쓰면 $y$는 두 번 연속미분가능한 극값곡선이다. 약한 극소가 적분 꼴을 만족한다는 것은 오일러–라그랑주 방정식의 (1)이다. 전역 최소는 약한 극소이다.

**어림 1: 높이.** 자연수 $K$를 잡고 $h = \ell/K$, $u = u^K$, $p_k = p_k(u)$, $z_k = L_p(x_k, u_k, p_k)$로 쓴다. $\kappa_0 = (B - A)/\ell$, $\varphi(x) = A + \kappa_0(x - a)$라 하고, $[a, b]$에서 $L(x, \varphi(x), \kappa_0)$의 최댓값에 $\ell$을 곱한 수를 $C_1$이라 하자. $\varphi$의 값을 넣은 $E_K$의 점의 기울기는 모두 $\kappa_0$이고 $u$는 최소점이므로 $\mathsf{S}_K(u) \le C_1$이다. $m = 1$에 대한 초선형 조건의 상수를 $\beta_1$이라 하면
$$
\begin{aligned}
h\sum_{k=1}^{K}|p_k| &\le \mathsf{S}_K(u) - \beta_1\ell \\
&\le C_1 - \beta_1\ell
\end{aligned}
$$
이다. 오른쪽을 $C_2$라 하자. $u_k - A = h\sum_{i \le k} p_i$이므로 모든 $k$에서 $|u_k| \le |A| + C_2$이다. $R_1 = |A| + C_2 + 1$로 둔다.

**어림 2: $L_p$의 값.** $m = 0$에 대한 초선형 조건의 상수를 $\beta_0$이라 하면 $L \ge \beta_0 \ge -|\beta_0|$이므로 $|L| \le L + 2|\beta_0|$이다. 따라서
$$
\begin{aligned}
&h\sum_{k=1}^{K}|L(x_k, u_k, p_k)| \\
&\quad \le C_1 + 2|\beta_0|\ell
\end{aligned}
$$
이다. 오른쪽을 $C_3$이라 하자. $R = R_1$에 대한 성장 조건의 상수를 $C$라 하면
$$
\begin{aligned}
&h\sum_{k=1}^{K}|L_y(x_k, u_k, p_k)| \\
&\quad \le C(\ell + C_3)
\end{aligned}
$$
이다. 오른쪽을 $C_4$라 하자. 모든 $k$에서 $|p_k| > C_2/\ell$이면 $h\sum_k|p_k| > C_2$이므로, $|p_i| \le C_2/\ell$인 $i$가 있다. $[a, b] \times [-R_1, R_1] \times [-C_2/\ell, C_2/\ell]$에서 $|L_p|$의 최댓값을 $C_5$라 하면 $|z_i| \le C_5$이다. 이산 (3)에 의해 임의의 $z_k$와 $z_i$의 차는 $h\,L_y(x_j, u_j, p_j)$ 꼴의 항을 서로 다른 $j$에 대해 더한 것이거나 그 부호를 바꾼 것이므로 모든 $k$에서 $|z_k| \le C_5 + C_4$이다. 이 수를 $M$이라 하자.

**어림 3: 기울기.** $x_k$와 $u_k$를 고정하면 $q$의 함수 $L(x_k, u_k, q)$의 이계도함수는 $L_{pp} > 0$이므로 이 함수는 볼록이다([[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)). 같은 항목의 (1)에 의해 $p_k$에서의 접선은 $q = 0$에서 함수의 값 이하이다. 곧
$$
L(x_k, u_k, p_k) - z_k p_k \le L(x_k, u_k, 0)
$$
이다. $[a, b] \times [-R_1, R_1] \times \{0\}$에서 $|L|$의 최댓값을 $C_6$이라 하고 $m = M + 1$에 대한 초선형 조건의 상수를 $\beta_2$라 하면
$$
\begin{aligned}
(M + 1)|p_k| + \beta_2 &\le L(x_k, u_k, p_k) \\
&\le C_6 + M|p_k|
\end{aligned}
$$
이다. 따라서 모든 $k$에서 $|p_k| \le C_6 - \beta_2$이다. 이 수를 $R_2$라 하자.

**어림 4: 이웃한 기울기의 차.** $Q = [a, b] \times [-R_1, R_1] \times [-R_2, R_2]$라 하자. $Q$는 콤팩트이고 $\Omega$에 포함된다. $Q$에서 $L_{pp}$의 최솟값을 $\kappa$라 하면 $\kappa > 0$이다. $Q$에서 $|L_y|$, $|L_{px}|$, $|L_{py}|$가 모두 $D$ 이하인 $D$를 잡는다. 여기서 $L_{px} = \partial_1 L_p$, $L_{py} = \partial_2 L_p$이다. $1 \le k \le K - 1$이라 하자. $L_p$의 세 변수를 하나씩 바꾸며 [[mean-value-theorem|평균값 정리]]를 쓰면([[partial-derivative|편도함수와 방향 미분계수]]의 (2)), 중간의 점이 모두 $Q$에 들므로
$$
\begin{aligned}
&|L_p(x_{k+1}, u_{k+1}, p_k) - z_k| \\
&\quad \le D\,(h + |u_{k+1} - u_k|) \\
&\quad \le D(1 + R_2)h, \\
&|z_{k+1} - L_p(x_{k+1}, u_{k+1}, p_k)| \\
&\quad \ge \kappa\,|p_{k+1} - p_k|
\end{aligned}
$$
이다. 이산 (3)에 의해 $|z_{k+1} - z_k| \le Dh$이므로
$$
\begin{gathered}
|p_{k+1} - p_k| \le C_7 h, \\
C_7 = \frac{D(2 + R_2)}{\kappa}
\end{gathered}
$$
이다.

**극한.** (3)의 꺾은선 $Y_K$는 $k$번째 칸에서 기울기가 $p_k$이므로 $R_2$-립시츠이고 $Y_K(a) = A$이다(조각 (5)의 (iv)). 함수 $W_K : [a, b] \to \mathbb{R}$를 $[x_0, x_1]$에서 상수 $p_1$, $2 \le k \le K$이면 $[x_{k-1}, x_k]$에서 $p_{k-1}$과 $p_k$를 잇는 일차함수로 정한다. 어림 4에 의해 $W_K$는 $C_7$-립시츠이고 $|W_K| \le R_2$이며, 칸의 안쪽의 모든 $x$에서
$$
|Y_K'(x) - W_K(x)| \le C_7 h
$$
이다. $s$를 아무 첨자열이라 하자. [[arzela-ascoli-on-an-interval|닫힌구간의 아르첼라–아스콜리 정리]]의 (3), (4)를 두 열 $(Y_{s(j)})$, $(W_{s(j)})$에 쓰면 첨자열 $q$와 연속함수 $y$, $w$가 있어, $r = s \circ q$로 두면 $(Y_{r(j)})$는 $y$로, $(W_{r(j)})$는 $w$로 고르게 수렴한다. $q$는 두 열로 정해지므로 $r$은 $L$, $a$, $b$, $A$, $B$와 $s$만으로 정해진다.

조각 (6)과 (3)에 의해 모든 $x \in [a, b]$에서
$$
\begin{aligned}
&\Bigl|Y_K(x) - A - \int_a^x W_K\Bigr| \\
&\quad \le C_7 h\ell = \frac{C_7\ell^2}{K}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\Bigl|\int_a^x W_K - \int_a^x w\Bigr| \\
&\quad \le \ell\,\max_{[a, b]}|W_K - w|
\end{aligned}
$$
이다. $K = r(j)$로 두고 $j$를 키우면 $y(x) = A + \int_a^x w$이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]의 (4)에 의해 $y$는 연속미분가능하고 $y' = w$이다. $y(a) = A$이고 $y(b) = \lim_j Y_{r(j)}(b) = B$이므로 $y$는 허용함수이다. 또 $|y| \le R_1$, $|w| \le R_2$이다([[limits-preserve-inequalities|극한과 부등식]]의 (3)).

**값의 수렴.** $K = r(j)$라 하고 $x$가 $k$번째 칸의 점이면
$$
\begin{aligned}
|x - x_k| &\le h, \\
|y(x) - u_k| &\le |y(x) - Y_K(x)| \\
&\quad + R_2 h, \\
|w(x) - p_k| &\le |w(x) - W_K(x)| \\
&\quad + C_7 h
\end{aligned}
$$
이다. 셋째 식은 칸의 안쪽에서 쓴다. $(x, y(x), w(x))$와 $(x_k, u_k, p_k)$는 모두 $Q$에 든다. $L$은 $Q$에서 고르게 연속이고([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상]]의 (1)) 오른쪽 셋은 $x$와 $k$에 무관하게 $0$으로 가므로, 모든 $\varepsilon > 0$에 대하여 $j$가 크면 모든 칸의 안쪽에서 $|L(x, y(x), w(x)) - L(x_k, u_k, p_k)| \le \varepsilon$이다. 칸마다 적분해 더하면 $|\mathfrak{J}_L(y) - \mathsf{S}_K(u^K)| \le \varepsilon\ell$이다. 따라서
$$
\lim_{j \to \infty}\mathsf{S}_{r(j)}(u^{r(j)}) = \mathfrak{J}_L(y)
$$
이다.

**(1).** $g$가 아무 허용함수라 하자. 이산 (4)의 $g^{[K]}$에 대하여 $\mathsf{S}_K(u^K) \le \mathsf{S}_K(g^{[K]})$이고, $K = r(j)$로 두고 $j$를 키우면 오른쪽은 $\mathfrak{J}_L(g)$로 간다(이산 (4)와 부분수열의 (3)). 따라서 $\mathfrak{J}_L(y) \le \mathfrak{J}_L(g)$이고 $y$는 전역 최소이다.

**(3).** 지금까지 보인 것을 정리하면 다음과 같다. 모든 첨자열 $s$에 대하여, $L$, $a$, $b$, $A$, $B$와 $s$만으로 정해지는 첨자열 $q$가 있어 $r = s \circ q$에 대해 $(Y_{r(j)})$는 어떤 전역 최소로 고르게 수렴하고 $\mathsf{S}_{r(j)}(u^{r(j)})$는 $\mu$로 수렴한다. 이것을 (가)라 하자.

(ii)는 (가)에서 $s(j) = j$로 둔 것이다.

(i)이 거짓이라 하자. $\varepsilon > 0$이 있어 $|\mathsf{S}_K(u^K) - \mu| \ge \varepsilon$인 자연수 $K$가 끝없이 많다. 그런 $K$를 작은 것부터 차례로 늘어놓은 첨자열을 $s$라 하면 $(\mathsf{S}_{s(j)}(u^{s(j)}))$의 어떤 부분수열도 $\mu$로 수렴하지 않는다. 이것은 (가)에 어긋난다.

(iii)이 거짓이라 하자. $\varepsilon > 0$이 있어 $|Y_K(x) - y(x)| \ge \varepsilon$인 $x$가 있는 자연수 $K$가 끝없이 많다. 그런 $K$를 차례로 늘어놓은 첨자열 $s$에 (가)를 쓰면 $(Y_{s(j)})$의 한 부분수열이 전역 최소로, 곧 $y$로 고르게 수렴한다. 이것은 모순이다.

**(4).** $L$은 다항식이므로 두 번 연속미분가능하고 $L_{pp} = 1$이다. $\tfrac{1}{2}q^2 \ge m|q| - \tfrac{1}{2}m^2$이고 $(u^2 - 1)^2 \ge 0$이므로 $L$은 고르게 초선형이다. $L_y = 4u(u^2 - 1)$은 $q$에 따르지 않으므로 $|u| \le R$에서 $|L_y|$의 최댓값을 $C$로 두면 성장 조건이 성립한다.

$a = 0$, $b > \tfrac{\pi}{2}$, $A = B = 0$이라 하고 (1)이 주는 전역 최소를 $y$라 하자. 상수함수 $0$에서 $L_{pp} = 1$, $L_{yp} = 0$, $L_{yy} = -4$이므로 [[second-variation|둘째 변분]]은 $\int_0^b\bigl((\eta')^2 - 4\eta^2\bigr)$이다. $2b > \pi$이므로 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 (4)에 의해 이것이 음수인 $\eta \in \mathsf{PC}^1_0[0, b]$가 있다. 둘째 변분의 (4)에 의해 상수함수 $0$은 약한 극소가 아니므로 $y$는 상수함수 $0$이 아니다. $L(x, -u, -q) = L(x, u, q)$이므로 $-y$도 허용함수이고 $\mathfrak{J}_L(-y) = \mathfrak{J}_L(y)$이다. 따라서 $y$와 $-y$는 서로 다른 전역 최소이다.
:::

## 예시와 반례

:::example[네 조건을 확인하기]
$L(x, u, q) = q^4 + q^2 + u^2q^2$이라 합시다. $L_{pp} = 12q^2 + 2 + 2u^2 > 0$이고 $L \ge q^2 \ge m|q| - \tfrac{1}{4}m^2$이므로 볼록 조건과 초선형 조건이 성립합니다. $L_y = 2uq^2$이고 $q^2 \le L$이므로 $|u| \le R$이면 $|L_y| \le 2R\,|L|$입니다. $L_y$가 $q$와 함께 끝없이 커져도 $L$보다 빨리 커지지만 않으면 성장 조건은 성립합니다. 따라서 모든 끝값에서 최소가 있습니다.
:::

:::example[이산 문제의 값이 다가가는 모습]
$L = \tfrac{1}{2}q^2 + 1 - \cos u$, $[a, b] = [0, 3]$, $A = 0$, $B = 2$에서 $\mathsf{S}_K$의 최솟값을 셈하면 대략 다음과 같습니다.

| $K$ | 최솟값 |
|---|---|
| $1$ | $4.915$ |
| $4$ | $2.432$ |
| $16$ | $1.986$ |
| $64$ | $1.884$ |

(3)의 (i)에 의해 이 값들은 $\mathfrak{J}_L$의 최솟값으로 갑니다. 그 값은 약 $1.851$입니다.
:::

:::counterexample[성장 조건이 성립하지 않는 라그랑지언]
$L = q^2 e^{u^2q^2}$에서는 $L_y = 2uq^4e^{u^2q^2} = 2uq^2L$입니다. $u = 1$이면 $|L_y|/(1 + |L|)$가 $q$와 함께 끝없이 커지므로 성장 조건이 성립하지 않습니다. 이 정리로는 최소가 있는지 알 수 없습니다. 최소가 없다는 뜻은 아닙니다. 실제로 $A = B$이면 상수함수가 값 $0$을 주는 전역 최소입니다.
:::

## 역사와 맥락

소가(K. Soga)의 논문은, 최소화하는 곡선의 존재를 절대연속함수라는 더 넓은 함수류에서 다루는 일반적인 방법을 세운 사람이 토넬리이고 그 방법을 직접법이라 부른다고 적습니다. 같은 글에 따르면 토넬리 이전에는 최소의 존재를 직접 진술하지 않았고, 필요조건을 널리 논했습니다. 유한 차원의 문제로 근사하는 위의 방법은 그 논문이 오일러의 정신을 따랐다고 밝힌 것입니다.

## 확인 질문

:::check[$L = \sqrt{1 + q^2}$은 네 조건 가운데 어느 것을 어기는가? 그래도 최소가 있는가?]
초선형 조건을 어깁니다. $m = 2$이면 $\sqrt{1 + q^2} - 2|q|$가 아래로 유계가 아닙니다. 그래도 두 점을 잇는 선분이 전역 최소입니다. 네 조건은 존재를 보장하는 조건이지 꼭 있어야 하는 조건이 아닙니다.
:::

:::check[증명에서 기울기가 $C_2/\ell$ 이하인 칸이 하나 있다는 것만 알면 왜 모자라는가?]
한 칸의 기울기가 작아도 다른 칸의 기울기는 $K$와 함께 끝없이 커질 수 있습니다. 이산 오일러–라그랑주 방정식과 성장 조건이 한 칸의 정보를 모든 칸으로 옮겨 줍니다.
:::
