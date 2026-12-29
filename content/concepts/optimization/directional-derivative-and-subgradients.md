---
title: 한쪽 방향 미분계수와 부분기울기
title_en: One-Sided Directional Derivatives and Subgradients
aliases: [한쪽 방향 미분계수, 한쪽 방향 미분계수와 부분기울기, one-sided directional derivative, max formula, support function of the subdifferential]
kind: theorem
field: optimization
msc: ["90C25", "26B25"]
level: undergrad
summary: 볼록함수는 정의역의 내부의 점에서 모든 방향으로 한쪽 방향 미분계수를 가지고, 그 값은 부분기울기와 방향의 내적 가운데 최댓값이다. 부분기울기가 하나뿐인 것은 미분가능한 것과 같고, 편도함수가 모두 있는 것과도 같다. 가장 짧은 부분기울기의 반대쪽이 가장 가파르게 내려가는 방향이다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, interior-and-closure, subgradient, one-sided-derivative, standard-basis, partial-derivative, upper-bound-and-supremum, minimizers-of-closed-convex-functions, existence-of-subgradients, slope-inequalities-for-convex-functions, jensen-inequality, limits-of-monotone-functions, total-derivative, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "3 Subgradients, Lemma 3.5 의 증명과 그 뒤 문단 p.32"
    checked: original
    note: "(3.9)는 부분기울기와 방향의 내적이 차분몫 이하라는 것으로, (3)의 한쪽 포함이다. p.32 는 부분기울기가 하나뿐이면 미분가능하다는 것을 증명하지 않고 적는다. (6)은 그 증명이며, 편도함수가 모두 있다는 조건을 함께 넣었다. 나머지 번호는 이 사이트의 항목에서 증명했다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.5, 8.3 Supergradients and inexact subproblems, Property 8.6 다음 문단 p.27"
    checked: original
    note: "p.5 는 부분기울기의 정의이다. p.27 은 최솟값 함수의 오른쪽 방향 미분계수를 최솟값을 주는 점들에 대한 내적의 최솟값으로 적는다. (4)는 부분기울기 전체에 대한 내적의 최댓값이다."
  - ref: optlib-lean
    loc: "Optlib/Convex/Subgradient.lean:279(그래디언트)"
    checked: original
    note: "(6)에서 (가)로부터 (나)를 얻는 부분에 해당하는 정리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 [[convex-set|볼록집합]]이고 $f : K \to \mathbb{R}$는 [[convex-function|볼록함수]]이며 $p$는 $K$의 [[interior-and-closure|내부]] $\operatorname{Int} K$의 점이다. $\partial f(p)$는 [[subgradient|부분기울기]] 전체의 집합이고, 내부의 점에서의 미분가능과 $\operatorname{grad} f(p)$도 거기의 것이다. 오른쪽 미분계수 $\varphi'_+(0)$은 [[one-sided-derivative|한쪽 미분계수]]의 것이다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다.

**한쪽 방향 미분계수.** $h \in \mathbb{R}^n$이라 하고 $J_h = \{t \in \mathbb{R} : p + th \in K\}$, $\varphi_h(t) = f(p + th)$($t \in J_h$)로 두자. 아래 (1)에 의해 $J_h$는 $0$을 끝점으로 갖지 않는 구간이고 $\varphi_h$는 $0$에서 오른쪽 미분가능하다.
$$
\begin{aligned}
f'(p; h) &= (\varphi_h)'_+(0) \\
&= \lim_{t \to 0^+} \frac{f(p + th) - f(p)}{t}
\end{aligned}
$$
를 $f$의 $p$에서의 $h$ 쪽 **한쪽 방향 미분계수**(one-sided directional derivative)라 한다. $h$는 단위벡터가 아니어도 되고 $0_{\mathbb{R}^n}$이어도 된다. [[partial-derivative|편도함수와 방향 미분계수]]의 "$h$ 방향의 미분계수"는 $t$가 음수인 쪽도 보는 극한이므로 이것과 다른 말이고, 둘의 관계는 (1)의 (iii)이다. $K \subseteq \mathbb{R}$이면 부분기울기에서처럼 $xe_1$과 $x$를 같은 것으로 본다.

다음이 성립한다.

1. (존재) $h \in \mathbb{R}^n$이라 하자.
   - (i) $J_h$는 $a < 0 < b$인 $a$, $b$를 원소로 갖는 구간이고 $\varphi_h$는 볼록이며 $0$에서 오른쪽 미분가능하다. $f'(p; h)$는 $t > 0$이고 $p + th \in K$인 $t$에 대한 차분몫 $\bigl(f(p + th) - f(p)\bigr)t^{-1}$ 전체의 집합의 [[upper-bound-and-supremum|하한]]이다.
   - (ii) 모든 $x \in K$에서 $f(x) \ge f(p) + f'(p; x - p)$이다.
   - (iii) $-f'(p; -h) \le f'(p; h)$이다. 등호가 성립하는 것은 정확히 $f|_{\operatorname{Int} K}$가 $p$에서 $h$ 방향으로 미분가능할 때이고, 이때 $h$ 방향의 미분계수는 $f'(p; h)$이다.
2. ($h$의 함수로서 볼록) $h$에서의 값이 $f'(p; h)$인 함수 $\mathbb{R}^n \to \mathbb{R}$는 볼록이다. $s \ge 0$이고 $h, k \in \mathbb{R}^n$이면 $f'(p; sh) = sf'(p; h)$이고 $f'(p; h + k) \le f'(p; h) + f'(p; k)$이다. 특히 $f'(p; 0_{\mathbb{R}^n}) = 0$이다.
3. (부분기울기를 읽는 법) $\partial f(p)$는 모든 $h \in \mathbb{R}^n$에서 $\langle z, h \rangle \le f'(p; h)$인 $z \in \mathbb{R}^n$ 전체의 집합이다.
4. (최댓값 공식) 모든 $h \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &f'(p; h) \\
   &\quad = \max\{\langle z, h \rangle : z \in \partial f(p)\}
   \end{aligned}
   $$
   이다. 곧 모든 $z \in \partial f(p)$에서 $\langle z, h \rangle \le f'(p; h)$이고, 등호가 성립하는 $z \in \partial f(p)$가 있다.
5. ($n = 1$) $K \subseteq \mathbb{R}$이면 $f'_-(p) \le f'_+(p)$이고 $\partial f(p) = \{m \in \mathbb{R} : f'_-(p) \le m \le f'_+(p)\}$이다.
6. (부분기울기가 하나뿐이라는 것) 다음 셋은 서로 같은 말이다.
   - (가) $f$는 $p$에서 미분가능하다.
   - (나) $\partial f(p)$는 원소가 하나인 집합이다.
   - (다) 모든 $j \in \{1, \dots, n\}$에서 $f|_{\operatorname{Int} K}$의 $j$번째 편도함수가 $p$에서 있다.

   이때 $\partial f(p) = \{\operatorname{grad} f(p)\}$이다.
7. (가장 가파르게 내려가는 방향) $p$가 $f$의 [[minimizers-of-closed-convex-functions|최소점]]이 아니라 하고, $g$를 [[existence-of-subgradients|가장 짧은 부분기울기]] $\operatorname{near}_{\partial f(p)}(0_{\mathbb{R}^n})$이라 하자. $g \ne 0_{\mathbb{R}^n}$이고, $\lVert u \rVert = 1$인 모든 $u \in \mathbb{R}^n$에서 $f'(p; u) \ge -\lVert g \rVert$이다. 등호는 정확히 $u = -\lVert g \rVert^{-1}g$일 때 성립한다. 따라서 $0 < t < \delta$이면 $p - tg \in K$이고 $f(p - tg) < f(p)$인 양수 $\delta$가 있다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ be a convex set, $f : K \to \mathbb{R}$ a convex function and $p$ a point of the interior $\operatorname{Int} K$. $\partial f(p)$ is the set of all subgradients, and differentiability at an interior point and $\operatorname{grad} f(p)$ are as in that entry. The right-hand derivative $\varphi'_+(0)$ is as in the entry on one-sided derivatives. $e_1, \dots, e_n$ is the standard basis.

**One-sided directional derivatives.** For $h \in \mathbb{R}^n$ put $J_h = \{t \in \mathbb{R} : p + th \in K\}$ and $\varphi_h(t) = f(p + th)$ for $t \in J_h$. By (1) below, $J_h$ is an interval that does not have $0$ as an endpoint, and $\varphi_h$ is differentiable from the right at $0$. The number
$$
\begin{aligned}
f'(p; h) &= (\varphi_h)'_+(0) \\
&= \lim_{t \to 0^+} \frac{f(p + th) - f(p)}{t}
\end{aligned}
$$
is called the **one-sided directional derivative** of $f$ at $p$ towards $h$. The vector $h$ need not be a unit vector and may be $0_{\mathbb{R}^n}$. The "directional derivative in the direction $h$" of the earlier entry is a limit that also looks at negative $t$, so it is a different notion; the relation between the two is (1)(iii). If $K \subseteq \mathbb{R}$, then $xe_1$ and $x$ are identified as for subgradients.

The following hold.

1. (Existence) Let $h \in \mathbb{R}^n$.
   - (i) $J_h$ is an interval containing some $a$, $b$ with $a < 0 < b$, and $\varphi_h$ is convex and differentiable from the right at $0$. The number $f'(p; h)$ is the infimum of the set of all difference quotients $\bigl(f(p + th) - f(p)\bigr)t^{-1}$ with $t > 0$ and $p + th \in K$.
   - (ii) $f(x) \ge f(p) + f'(p; x - p)$ for all $x \in K$.
   - (iii) $-f'(p; -h) \le f'(p; h)$. Equality holds if and only if $f|_{\operatorname{Int} K}$ is differentiable at $p$ in the direction $h$, and then the derivative in the direction $h$ is $f'(p; h)$.
2. (Convex as a function of $h$) The function $\mathbb{R}^n \to \mathbb{R}$ whose value at $h$ is $f'(p; h)$ is convex. If $s \ge 0$ and $h, k \in \mathbb{R}^n$, then $f'(p; sh) = sf'(p; h)$ and $f'(p; h + k) \le f'(p; h) + f'(p; k)$. In particular $f'(p; 0_{\mathbb{R}^n}) = 0$.
3. (Reading off the subgradients) $\partial f(p)$ is the set of all $z \in \mathbb{R}^n$ with $\langle z, h \rangle \le f'(p; h)$ for all $h \in \mathbb{R}^n$.
4. (Max formula) For all $h \in \mathbb{R}^n$
   $$
   \begin{aligned}
   &f'(p; h) \\
   &\quad = \max\{\langle z, h \rangle : z \in \partial f(p)\}.
   \end{aligned}
   $$
   That is, $\langle z, h \rangle \le f'(p; h)$ for all $z \in \partial f(p)$, and there is $z \in \partial f(p)$ for which equality holds.
5. ($n = 1$) If $K \subseteq \mathbb{R}$, then $f'_-(p) \le f'_+(p)$ and $\partial f(p) = \{m \in \mathbb{R} : f'_-(p) \le m \le f'_+(p)\}$.
6. (Having only one subgradient) The following three are equivalent.
   - (a) $f$ is differentiable at $p$.
   - (b) $\partial f(p)$ is a set with exactly one element.
   - (c) For all $j \in \{1, \dots, n\}$ the $j$-th partial derivative of $f|_{\operatorname{Int} K}$ at $p$ exists.

   In this case $\partial f(p) = \{\operatorname{grad} f(p)\}$.
7. (The direction of steepest descent) Suppose $p$ is not a minimizer of $f$, and let $g$ be the shortest subgradient $\operatorname{near}_{\partial f(p)}(0_{\mathbb{R}^n})$. Then $g \ne 0_{\mathbb{R}^n}$, and $f'(p; u) \ge -\lVert g \rVert$ for all $u \in \mathbb{R}^n$ with $\lVert u \rVert = 1$. Equality holds if and only if $u = -\lVert g \rVert^{-1}g$. Consequently there is $\delta > 0$ such that $p - tg \in K$ and $f(p - tg) < f(p)$ whenever $0 < t < \delta$.
:::

## 직관

뾰족한 산골짜기의 바닥에 서서 한쪽으로 한 걸음 떼면 길이 얼마나 가파른지는 어느 쪽을 보느냐에 따라 다릅니다. 앞으로 갈 때의 기울기와 뒤로 갈 때의 기울기가 하나의 직선으로 이어지지 않아도, 앞만 보면 기울기는 분명히 있습니다. 한쪽 방향 미분계수는 이렇게 한쪽만 보고 잰 기울기입니다. 볼록함수에서는 걸음을 줄일수록 차분몫이 줄어들기만 하고 아래로는 막혀 있어서, 이 값이 언제나 있습니다.

부분기울기는 그래프 아래에 놓인 평평한 판의 기울기였습니다. $h$ 쪽으로 걸을 때 판은 $\langle z, h \rangle$의 빠르기로 올라가고, 그래프는 그보다 느리게 올라갈 수 없습니다. (4)는 판을 잘 고르면 $h$ 쪽으로는 그래프와 똑같은 빠르기로 올라간다고 말합니다. 그래서 모든 방향의 기울기를 알면 부분기울기를 모두 알고, 거꾸로도 마찬가지입니다.

판이 하나뿐이면 모든 방향의 기울기가 그 판 하나로 정해집니다. 이것이 미분가능하다는 말과 같다는 것이 (6)입니다. 볼록이 아닌 함수는 편도함수가 모두 있어도 미분가능하지 않을 수 있지만, 볼록함수는 좌표축 쪽의 값이 그 사이의 값을 위에서 눌러 주므로 좌표축만 살펴도 충분합니다.

## 증명

:::idea
선분 위의 한 변수 볼록함수에서 [[slope-inequalities-for-convex-functions|기울기의 단조성]]으로 (1)을 얻는다. (4)에서는 $h$에서의 값이 $f'(p; h)$인 함수가 $\mathbb{R}^n$ 전체에서 볼록이므로 그것의 $h$에서의 부분기울기를 하나 잡는다. (6)에서는 $f$에서 판을 뺀 $0$ 이상의 볼록함수를 좌표축 위의 값의 평균으로 위에서 누른다.
:::

:::hint
(2)의 볼록성은 $t$ 하나를 고정한 차분몫이 $h$에 대하여 볼록이라는 것에서 나온다. $f'(p; h)$와 $f'(p; k)$에 $\varepsilon$만큼 가까운 차분몫을 주는 같은 $t$를 잡을 수 있는가?
:::

:::hint
(4)에서 $G(h) = f'(p; h)$라 하고 $z \in \partial G(h)$를 잡자. 정의의 부등식에 $0_{\mathbb{R}^n}$과 $2h$를 넣으면 $G(h) = \langle z, h \rangle$이다.
:::

:::hint
(6)에서 $h = \tfrac{1}{n}\bigl((nh_1)e_1 + \cdots + (nh_n)e_n\bigr)$이다. 여기에 [[jensen-inequality|옌센 부등식]]을 쓴다.
:::

:::proof
$h \in \mathbb{R}^n$에 대하여 $G(h) = f'(p; h)$로 쓴다. $t \in J_h$, $t \ne 0$에서
$$
Q_h(t) = \bigl(f(p + th) - f(p)\bigr)t^{-1}
$$
으로 두자. 이것은 $\varphi_h$의 $0$에서의 차분몫이다.

**(1)의 (i).** 볼록함수의 (2)의 (iii)을 $t$를 $th$로 보내는 선형사상과 $p$에 쓰면 $J_h$는 $\mathbb{R}$의 볼록집합이고 $\varphi_h$는 볼록이다. 볼록집합의 (4)에 의해 $J_h$는 구간이다. $p \in \operatorname{Int} K$이므로 $B(p, r) \subseteq K$인 양수 $r$가 있고, $|t|\lVert h \rVert < r$이면 $t \in J_h$이다. 따라서 $a < 0 < b$인 $a, b \in J_h$가 있다. 기울기 부등식의 (2)에 의해 $Q_h$는 단조증가이므로, $t > 0$이면 $Q_h(t) \ge Q_h(a)$이다. 곧 $t > 0$에서의 값의 집합은 아래로 유계이고, [[limits-of-monotone-functions|단조함수의 극한]]의 (2)의 (i)에 의해 $Q_h$는 $0$에서 오른쪽에서 그 하한으로 수렴한다.

**(1)의 (ii).** $h = x - p$이면 $1 \in J_h$이고 $Q_h(1) = f(x) - f(p)$는 하한 $f'(p; h)$ 이상이다.

**(1)의 (iii).** $t < 0$이면 $Q_h(t) = -Q_{-h}(-t)$이다. 따라서 $\varphi_h$는 $0$에서 왼쪽 미분가능하고 $(\varphi_h)'_-(0) = -f'(p; -h)$이다. $s < 0 < t$이면 $Q_h(s) \le Q_h(t)$이므로, $t$에 대한 하한을 잡으면 $Q_h(s) \le f'(p; h)$, 곧 $-f'(p; h) \le Q_{-h}(-s)$이고, 다시 $s$에 대한 하한을 잡으면 $-f'(p; h) \le f'(p; -h)$이다. 한쪽 미분계수의 (2)에 의해 두 한쪽 미분계수가 같은 것은 정확히 $\varphi_h$가 $0$에서 미분가능할 때이고, 이때 $\varphi_h'(0) = f'(p; h)$이다. $\operatorname{Int} K$는 열린집합이고 $\varphi_h$를 $0$을 품는 작은 열린구간으로 제한한 것이 $h$ 방향의 미분계수의 정의에 나오는 함수이므로, 이것은 $f|_{\operatorname{Int} K}$가 $h$ 방향으로 미분가능하다는 것과 같다.

**(2).** $h, k \in \mathbb{R}^n$이고 $0 \le \lambda \le 1$이라 하고 $m = (1 - \lambda)h + \lambda k$로 두자. $\varepsilon$을 양수라 하자. (1)의 (i)에 의해 $Q_h(t_1) < G(h) + \varepsilon$인 $t_1 > 0$과 $Q_k(t_2) < G(k) + \varepsilon$인 $t_2 > 0$이 있다. $t = \min\{t_1, t_2\}$로 두면 $Q_h$와 $Q_k$가 단조증가이므로 $t$에서도 두 부등식이 성립한다. $p + tm = (1 - \lambda)(p + th) + \lambda(p + tk) \in K$이고 $f$가 볼록이므로
$$
\begin{aligned}
G(m) &\le Q_m(t) \\
&\le (1 - \lambda)Q_h(t) + \lambda Q_k(t) \\
&< (1 - \lambda)G(h) + \lambda G(k) + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$이 아무 양수이므로 $G$는 볼록이다.

$s = 0$이면 $\varphi_{0_{\mathbb{R}^n}}$이 상수함수이므로 $G(0_{\mathbb{R}^n}) = 0$이다. $s > 0$이면 $Q_{sh}(t) = sQ_h(st)$이고, $t$가 $J_{sh}$의 양수 전체를 지날 때 $st$는 $J_h$의 양수 전체를 지나므로 $G(sh) = sG(h)$이다. 끝으로 $G(h + k) = 2G\bigl(\tfrac{1}{2}h + \tfrac{1}{2}k\bigr) \le G(h) + G(k)$이다.

**(3).** $z \in \partial f(p)$이면, $t > 0$이고 $p + th \in K$일 때 $f(p + th) - f(p) \ge t\langle z, h \rangle$이므로 $\langle z, h \rangle \le Q_h(t)$이다. 하한을 잡으면 $\langle z, h \rangle \le G(h)$이다. 거꾸로 $z$가 (3)의 조건을 만족하고 $x \in K$이면, (1)의 (ii)에 의해 $f(x) \ge f(p) + G(x - p) \ge f(p) + \langle z, x - p \rangle$이다.

**(4).** $h \in \mathbb{R}^n$이라 하자. $G : \mathbb{R}^n \to \mathbb{R}$는 (2)에 의해 볼록이고 $h$는 $\mathbb{R}^n$의 내부의 점이므로, 부분기울기의 존재의 (1)에 의해 $z \in \partial G(h)$가 있다. 곧 모든 $k \in \mathbb{R}^n$에서 $G(k) \ge G(h) + \langle z, k - h \rangle$이다. $k = 0_{\mathbb{R}^n}$에서 $0 \ge G(h) - \langle z, h \rangle$이고, $k = 2h$에서 $2G(h) \ge G(h) + \langle z, h \rangle$이다. 따라서 $G(h) = \langle z, h \rangle$이고, 이것을 넣으면 모든 $k$에서 $G(k) \ge \langle z, k \rangle$이다. (3)에 의해 $z \in \partial f(p)$이다. 모든 $w \in \partial f(p)$에서 $\langle w, h \rangle \le G(h)$인 것은 (3)이다.

**(5).** $f'(p; e_1) = f'_+(p)$이고 (1)의 (iii)의 증명에 의해 $f'(p; -e_1) = -f'_-(p)$이다. $\mathbb{R}^1$의 벡터는 $s \ge 0$인 $se_1$이거나 $-se_1$이므로, (2)에 의해 (3)의 조건은 $me_1$에 대하여 $m \le f'_+(p)$이고 $-m \le -f'_-(p)$라는 것이다. $f'_-(p) \le f'_+(p)$는 (1)의 (iii)이다.

**(6).** (가)이면 (나)인 것과 마지막 문장은 부분기울기의 (3)의 (iii)이다.

(나)이면 (다)이다. $\partial f(p) = \{z\}$이면 (4)에 의해 모든 $h$에서 $G(h) = \langle z, h \rangle$이므로 $G(-e_j) = -G(e_j)$이고, (1)의 (iii)에 의해 $f|_{\operatorname{Int} K}$는 $p$에서 $e_j$ 방향으로 미분가능하다.

(다)이면 (가)이다. (4)에 의해 $\partial f(p)$는 공집합이 아니므로 $z \in \partial f(p)$를 하나 잡는다. $j \in \{1, \dots, n\}$이라 하자. (3)에 의해 $z_j \le G(e_j)$이고 $-z_j \le G(-e_j)$이며, (1)의 (iii)에 의해 $G(-e_j) = -G(e_j)$이다. 따라서 $G(e_j) = z_j$이고 $G(-e_j) = -z_j$이다. $D = \{h \in \mathbb{R}^n : p + h \in K\}$에서
$$
\psi(h) = f(p + h) - f(p) - \langle z, h \rangle
$$
로 정한 $\psi : D \to \mathbb{R}$는 볼록이고, $z \in \partial f(p)$이므로 $\psi \ge 0$이며, $\psi(0_{\mathbb{R}^n}) = 0$이다.

$\varepsilon$을 양수라 하자. $u$가 $e_1, -e_1, \dots, e_n, -e_n$ 가운데 하나이면 $G(u) = \langle z, u \rangle$이고, $s > 0$일 때 $\psi(su)s^{-1} = Q_u(s) - \langle z, u \rangle$이다. $Q_u$는 $0$에서 오른쪽에서 $G(u)$로 수렴하므로, $0 \le s < \delta_u$이면 $su \in D$이고 $\psi(su) \le \tfrac{\varepsilon}{n}s$인 양수 $\delta_u$가 있다. 이 $2n$개의 양수의 최솟값을 $\delta_0$이라 하자.

$\lVert h \rVert < \delta_0/n$이라 하자. 모든 $j$에서 $|nh_j| \le n\lVert h \rVert < \delta_0$이다. $(nh_j)e_j$는 $s = n|h_j|$에 대한 $se_j$이거나 $-se_j$이므로 $D$에 들고 $\psi\bigl((nh_j)e_j\bigr) \le \varepsilon|h_j|$이다. $h = \tfrac{1}{n}\bigl((nh_1)e_1 + \cdots + (nh_n)e_n\bigr)$이므로 옌센 부등식의 (1), (2)에 의해 $h \in D$이고
$$
\begin{aligned}
0 \le \psi(h) &\le \tfrac{1}{n}\Bigl(\psi\bigl((nh_1)e_1\bigr) + \cdots \\
&\qquad + \psi\bigl((nh_n)e_n\bigr)\Bigr) \\
&\le \tfrac{\varepsilon}{n}\bigl(|h_1| + \cdots + |h_n|\bigr) \\
&\le \varepsilon\lVert h \rVert
\end{aligned}
$$
이다. $\varepsilon$이 아무 양수이므로 [[total-derivative|전미분]]의 (5)의 (ii)에 의해 $f|_{\operatorname{Int} K}$는 $p$에서 미분가능하다.

**(7).** 부분기울기의 존재의 (4)에 의해 $g \ne 0_{\mathbb{R}^n}$이고 모든 $z \in \partial f(p)$에서 $\langle g, z \rangle \ge \lVert g \rVert^2$이다. $\lVert u \rVert = 1$이라 하자. (3)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $f'(p; u) \ge \langle g, u \rangle \ge -\lVert g \rVert$이다. 등호가 성립하면 $\langle g, u \rangle = -\lVert g \rVert$이고
$$
\begin{aligned}
&\lVert u + \lVert g \rVert^{-1}g \rVert^2 \\
&\quad = 1 + 2\lVert g \rVert^{-1}\langle g, u \rangle + 1 = 0
\end{aligned}
$$
이므로 $u = -\lVert g \rVert^{-1}g$이다. 거꾸로 $u = -\lVert g \rVert^{-1}g$이면 모든 $z \in \partial f(p)$에서 $\langle z, u \rangle = -\lVert g \rVert^{-1}\langle z, g \rangle \le -\lVert g \rVert$이므로 (4)에 의해 $f'(p; u) \le -\lVert g \rVert$이다. 따라서 등호가 성립한다.

(2)에 의해 $f'(p; -g) = -\lVert g \rVert^2 < 0$이다. (1)의 (i)에 의해 $Q_{-g}(\delta) < 0$인 양수 $\delta \in J_{-g}$가 있고, $0 < t < \delta$이면 $t \in J_{-g}$이고 $Q_{-g}(t) \le Q_{-g}(\delta) < 0$이다.
:::

## 예시와 반례

:::example[방향마다 다른 기울기]
$\mathbb{R}^2$에서 $f(x) = 2|x_1| + |x_2|$이고 $p = (0, 1)$이라 합시다. $t > 0$이 작으면 $1 + th_2 > 0$이므로 $f(p + th) - f(p) = t(2|h_1| + h_2)$이고 $f'(p; h) = 2|h_1| + h_2$입니다. (3)에 의해 $\partial f(p) = \{(m, 1) : -2 \le m \le 2\}$입니다. 가장 짧은 부분기울기는 $(0, 1)$이고, 가장 가파르게 내려가는 방향은 $(0, -1)$이며 그쪽의 값은 $-1$입니다.
:::

:::example[두 직선이 만나는 꺾인 점]
$\mathbb{R}$에서 $f(x) = \max\{-x, 2x\}$이면 $f'_-(0) = -1$, $f'_+(0) = 2$이므로 (5)에 의해 $\partial f(0) = [-1, 2]$입니다. 오른쪽으로 갈 때의 기울기 $f'(0; 1) = 2$는 이 구간의 최댓값이고, 왼쪽으로 갈 때의 $f'(0; -1) = 1$은 $-m$($-1 \le m \le 2$)의 최댓값입니다.
:::

:::counterexample[부분기울기의 반대쪽이 늘 내려가는 쪽은 아니다]
첫째 예의 $f$와 $p$에서 $z = (2, 1)$은 부분기울기입니다. 그런데 $f'(p; -z) = 2 \cdot 2 - 1 = 3$이므로 $-z$ 쪽으로 조금 가면 함숫값이 오히려 커집니다. (7)은 가장 짧은 부분기울기에 대한 말이고, 다른 부분기울기로 바꾸면 거짓일 수 있습니다.
:::

:::counterexample[볼록이 아니면 편도함수만으로 부족하다]
$\mathbb{R}^2$에서 $f(0_{\mathbb{R}^2}) = 0$이고 $x \ne 0_{\mathbb{R}^2}$이면 $f(x) = x_1x_2\lVert x \rVert^{-2}$이라 합시다. 두 축 위에서 값이 $0$이므로 $0_{\mathbb{R}^2}$에서 두 편도함수가 모두 $0$입니다. 그러나 $s \ne 0$이면 $f(s, s) = \tfrac{1}{2}$이므로 $f$는 $0_{\mathbb{R}^2}$에서 연속이 아니고 미분가능하지도 않습니다. 이 함수는 볼록이 아니므로 (6)을 쓸 수 없습니다.
:::

## 확인 질문

:::check[노름의 한쪽 방향 미분계수]
$\mathbb{R}^n$에서 $f(x) = \lVert x \rVert$일 때 $f'(0_{\mathbb{R}^n}; h)$는 무엇입니까? $f$는 $0_{\mathbb{R}^n}$에서 미분가능합니까?

---

$t > 0$에서 $\lVert th \rVert t^{-1} = \lVert h \rVert$이므로 $f'(0_{\mathbb{R}^n}; h) = \lVert h \rVert$입니다. $f'(0_{\mathbb{R}^n}; -e_1) = 1$은 $-f'(0_{\mathbb{R}^n}; e_1) = -1$과 다르므로, (1)의 (iii)에 의해 첫째 편도함수가 없고 미분가능하지 않습니다.
:::

:::check[부등식의 방향]
$f$가 볼록이고 $p$에서 $f'(p; h) = 3$이고 $p + 2h \in K$일 때, $f(p + 2h)$에 대하여 무엇을 말할 수 있습니까?

---

$f(p + 2h) \ge f(p) + 6$입니다. (1)의 (ii)에 $x = p + 2h$를 넣고 (2)의 $f'(p; 2h) = 6$을 씁니다. 위쪽 상계는 이 정보만으로는 알 수 없습니다.
:::
