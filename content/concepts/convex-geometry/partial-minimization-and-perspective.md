---
title: 부분 최소화와 원근 함수
title_en: Partial Minimization and the Perspective Function
aliases: [부분 최소화, 원근 함수, 하한 합성곱, partial minimization, perspective function, infimal convolution]
kind: proposition
field: convex-geometry
msc: ["52A41", "26B25"]
level: undergrad
summary: 볼록함수의 변수 가운데 일부를 움직여 값의 하한을 취한 함수는 남은 변수의 볼록함수이다. 이것으로 볼록집합까지의 거리와 하한 합성곱이 볼록이라는 것을 얻고, 볼록함수를 양수로 늘이고 줄인 원근 함수도 볼록임을 보인다. 정의역이 유계이면 하한을 취해도 에피그래프가 닫혀 있지만 일반으로는 그렇지 않다.
requires: [euclidean-metric-on-rn, convex-set, convex-function, rn-identifications-and-concatenation, epigraph-and-closed-convex-function, upper-bound-and-supremum, distance-to-a-set, heine-borel-in-rn, cantor-intersection-theorem, convexity-by-derivatives]
proof: full
sources:
  - ref: habring-convex-optimization
    loc: "2.2 Convex functions, Example 2.22 의 (ii) p.26, Theorem 2.24 와 증명, Example 2.25 p.27, Example 2.27 p.28"
    checked: original
    note: "Theorem 2.24 는 정의역이 두 볼록집합의 곱 C × D 이고 하한이 유한하다고 가정한 (1)이다. 이 항목은 정의역을 아무 볼록집합으로 넓히고, 증명에서 값이 하한으로 가는 열 대신 양수 ε 하나에 점 두 개를 쓴다. Example 2.25 는 집합까지의 거리가 볼록이라고 적고 집합이 볼록이라는 가정을 적지 않는다. 볼록이 아니면 성립하지 않으므로 (2)는 볼록집합으로 가정하고, 반례 '볼록이 아닌 집합까지의 거리'에 두 점 집합을 든다. Example 2.27 은 (3)의 원근 함수를 볼록함수의 예로 증명 없이 적는다. 예시 '제곱의 원근 함수'의 첫 함수는 Example 2.22 의 (ii)와 같은 대상이다."
  - ref: chewi-lectures-on-optimization
    loc: "9.1 (Optional) Connection with classical mechanics, Definition 9.4 p.70"
    checked: original
    note: "하한 합성곱의 정의와 이름은 Definition 9.4 이다. 출처는 공간 전체에서 정의되고 +∞ 를 값으로 가질 수 있는 함수로 적고, (4)는 두 정의역의 합에서 하한이 있을 때로 적는다."
  - ref: khademi-azarshab-duality-zoo
    loc: "2.3 Extended-real-valued functions and conjugacy p.5, 5.4 Indicators, support functions, and perspectives, Definition 5.9 p.14"
    checked: original
    note: "p.5 는 하한 합성곱의 정의이다. Definition 5.9 는 닫힌 볼록함수의 원근 함수를 τ 가 0 인 곳까지 정의하고, 거기에서의 값을 함수가 멀리서 커지는 비율로 정한다. (3)은 τ 가 양수인 곳에서만 정의하고, 함수가 닫힌 볼록함수라고 가정하지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 볼록집합과 볼록함수는 [[convex-set|볼록집합]]과 [[convex-function|볼록함수]]의 것이고, $x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이며, 에피그래프와 닫힌 볼록함수는 [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 것이다. 하한은 [[upper-bound-and-supremum|상한과 하한]]의 것이고, 공집합이 아니고 아래로 유계인 집합에만 쓴다.

1. (부분 최소화) $K \subseteq \mathbb{R}^{n+m}$이 공집합이 아닌 볼록집합이고 $F : K \to \mathbb{R}$가 볼록이라 하자. $x \frown y \in K$인 $y \in \mathbb{R}^m$이 있는 $x \in \mathbb{R}^n$ 전체의 집합을 $K_1$이라 하고, $x \in K_1$마다 $E_x = \{F(x \frown y) : y \in \mathbb{R}^m,\ x \frown y \in K\}$가 아래로 유계라 하자. $h(x) = \inf E_x$로 $h : K_1 \to \mathbb{R}$를 정한다.
   - (i) $K_1$은 볼록집합이고 $h$는 볼록이다.
   - (ii) $\{F(z) : z \in K\}$가 아래로 유계인 것은 정확히 $\{h(x) : x \in K_1\}$이 아래로 유계일 때이고, 이때 두 집합의 하한은 같다.
2. (집합까지의 거리) $K \subseteq \mathbb{R}^n$이 공집합이 아닌 볼록집합이면, $x$에서의 값이 [[distance-to-a-set|거리]] $\operatorname{dist}(x, K)$인 함수와 $\operatorname{dist}(x, K)^2$인 함수는 $\mathbb{R}^n$에서 볼록이다.
3. (원근 함수) $K \subseteq \mathbb{R}^n$이 공집합이 아닌 볼록집합이고 $f : K \to \mathbb{R}$가 함수라 하자. $D = \{x \frown \tau e_1 : \tau > 0,\ \tau^{-1}x \in K\}$는 $\mathbb{R}^{n+1}$의 볼록집합이다. $g(x \frown \tau e_1) = \tau f(\tau^{-1}x)$로 정한 $g : D \to \mathbb{R}$를 $f$의 **원근 함수**(perspective function)라 한다. $g$가 볼록인 것은 정확히 $f$가 볼록일 때이다.
4. (하한 합성곱) $K, D \subseteq \mathbb{R}^n$이 공집합이 아닌 볼록집합이고 $f : K \to \mathbb{R}$, $g : D \to \mathbb{R}$가 볼록이라 하자. $G = \{y + z : y \in K,\ z \in D\}$의 점 $x$마다 $\{f(y) + g(z) : y \in K,\ z \in D,\ y + z = x\}$가 아래로 유계이면, $x$에서의 값이 이 집합의 하한인 함수 $G \to \mathbb{R}$는 볼록이다. 이 함수를 $f$와 $g$의 **하한 합성곱**(infimal convolution)이라 한다. $f$와 $g$의 값의 집합이 모두 아래로 유계이면 이 가정이 성립한다.
5. (하한을 취한 함수의 에피그래프) (1)에서
   - (i) $K$가 유계이고 $\operatorname{epi} F$가 닫힌집합이면, 모든 $x \in K_1$에서 $h(x) = F(x \frown y)$인 $y$가 있고 $h$는 닫힌 볼록함수이다. 이때 $E_x$가 아래로 유계라는 것은 가정하지 않아도 된다.
   - (ii) $K = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_1x_2 \ge 1\}$에서 값이 $0$인 함수 $F$는 닫힌 볼록함수이지만, $n = m = 1$로 보아 얻은 $h$는 닫힌 볼록함수가 아니다.
:::

:::english
$n$, $m$ are natural numbers and $\mathbb{R}^n$ carries the euclidean metric. Convex sets and convex functions are as in their own entries, $x \frown y$ is the concatenated vector, and epigraphs and closed convex functions are as in the entry on epigraphs and closed convex functions. The infimum is as in the entry on suprema and infima, and it is used only for nonempty sets that are bounded below.

1. (Partial minimization) Let $K \subseteq \mathbb{R}^{n+m}$ be a nonempty convex set and $F : K \to \mathbb{R}$ convex. Let $K_1$ be the set of all $x \in \mathbb{R}^n$ for which there is $y \in \mathbb{R}^m$ with $x \frown y \in K$, and suppose that for each $x \in K_1$ the set $E_x = \{F(x \frown y) : y \in \mathbb{R}^m,\ x \frown y \in K\}$ is bounded below. Define $h : K_1 \to \mathbb{R}$ by $h(x) = \inf E_x$.
   - (i) $K_1$ is a convex set and $h$ is convex.
   - (ii) $\{F(z) : z \in K\}$ is bounded below exactly when $\{h(x) : x \in K_1\}$ is, and then the two sets have the same infimum.
2. (Distance to a set) If $K \subseteq \mathbb{R}^n$ is a nonempty convex set, then the function whose value at $x$ is the distance $\operatorname{dist}(x, K)$ and the function whose value is $\operatorname{dist}(x, K)^2$ are convex on $\mathbb{R}^n$.
3. (Perspective function) Let $K \subseteq \mathbb{R}^n$ be a nonempty convex set and $f : K \to \mathbb{R}$ a function. $D = \{x \frown \tau e_1 : \tau > 0,\ \tau^{-1}x \in K\}$ is a convex subset of $\mathbb{R}^{n+1}$. The function $g : D \to \mathbb{R}$ defined by $g(x \frown \tau e_1) = \tau f(\tau^{-1}x)$ is called the **perspective function** of $f$. $g$ is convex exactly when $f$ is convex.
4. (Infimal convolution) Let $K, D \subseteq \mathbb{R}^n$ be nonempty convex sets and $f : K \to \mathbb{R}$, $g : D \to \mathbb{R}$ convex. If for each point $x$ of $G = \{y + z : y \in K,\ z \in D\}$ the set $\{f(y) + g(z) : y \in K,\ z \in D,\ y + z = x\}$ is bounded below, then the function $G \to \mathbb{R}$ whose value at $x$ is the infimum of this set is convex. This function is called the **infimal convolution** of $f$ and $g$. The assumption holds if the sets of values of $f$ and of $g$ are both bounded below.
5. (The epigraph after taking infima) In (1):
   - (i) If $K$ is bounded and $\operatorname{epi} F$ is closed, then for every $x \in K_1$ there is $y$ with $h(x) = F(x \frown y)$, and $h$ is a closed convex function. In this case it need not be assumed that $E_x$ is bounded below.
   - (ii) On $K = \{x \in \mathbb{R}^2 : x_1 > 0,\ x_1x_2 \ge 1\}$ the function $F$ with value $0$ is a closed convex function, but the function $h$ obtained with $n = m = 1$ is not a closed convex function.
:::

## 직관

변수가 두 묶음인 함수를 산의 모양으로 생각합시다. $y$ 쪽에서 산을 들여다보면 $x$마다 가장 낮은 높이만 보입니다. (1)은 그릇 모양의 산은 이렇게 들여다본 그림자도 그릇 모양이라는 말입니다. 에피그래프로 말하면, 볼록집합을 좌표 몇 개를 잊어 납작하게 눌러도 볼록집합이라는 것과 같은 이야기입니다. 다만 가장 낮은 높이에 닿는 점이 없을 수 있어서, 그림자의 가장자리는 닫혀 있지 않을 수 있습니다. (5)가 이 틈을 다룹니다.

한 변수씩 볼록한 것으로는 모자랍니다. $x$와 $y$를 함께 움직이는 선분 위에서도 볼록이어야 (1)의 증명이 돌아갑니다. $x$에 맞는 $y$와 $x'$에 맞는 $y'$이 서로 다르므로, 두 점을 잇는 선분은 비스듬히 지나갑니다.

원근 함수의 이름은 그림에서 왔습니다. $D$의 점 $x \frown \tau e_1$을 원점에서 바라보면 높이 $1$인 벽에서는 $\tau^{-1}x$로 보입니다. $g$는 벽에 그려진 $f$를 원점을 지나는 반직선을 따라 비례하게 늘인 함수입니다.

## 증명

:::idea
(1)은 두 점 $x$, $x'$에서 하한에 $\varepsilon$만큼 가까운 $y$, $y'$을 하나씩 골라 $F$의 볼록 부등식을 쓴다. (2)와 (4)는 (1)의 경우이다. (3)은 두 점의 볼록 결합을 $\tau$로 나누면 다시 볼록 결합이 되는 것을 쓴다. (5)의 (i)은 콤팩트 집합의 감소열로 하한에 닿는 점을 찾는다.
:::

:::hint
(3)에서 $\omega = (1 - t)\tau + t\sigma$로 두면 $\omega^{-1}\bigl((1 - t)x + ty\bigr)$는 $\tau^{-1}x$와 $\sigma^{-1}y$의 볼록 결합입니다.
:::

:::proof
**(1)의 (i).** $K_1$은 $K$를 $x \frown y$를 $x$로 보내는 선형사상으로 보낸 상이므로 볼록집합의 (2)의 (iii)에 의해 볼록이다. $x, x' \in K_1$, $0 \le t \le 1$이고 $\varepsilon > 0$이라 하자. [[upper-bound-and-supremum|상한과 하한]]의 (4)에 의해 $F(x \frown y) < h(x) + \varepsilon$이고 $F(x' \frown y') < h(x') + \varepsilon$인 $y$, $y'$이 있다. $x'' = (1 - t)x + tx'$, $y'' = (1 - t)y + ty'$이면 $x'' \frown y''$은 두 점의 볼록 결합이므로 $K$에 들고
$$
\begin{aligned}
h(x'') &\le F(x'' \frown y'') \\
&\le (1 - t)F(x \frown y) \\
&\quad + tF(x' \frown y') \\
&\le (1 - t)h(x) + th(x') + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $h$는 볼록이다.

**(1)의 (ii).** 실수 $b$가 $\{F(z) : z \in K\}$의 하계인 것은 정확히 모든 $x \in K_1$에서 $b$가 $E_x$의 하계일 때이고, 이것은 정확히 모든 $x \in K_1$에서 $b \le h(x)$일 때이다. 두 집합의 하계가 같으므로 하한도 같다.

**(2).** $\{x \frown y : x \in \mathbb{R}^n,\ y \in K\}$는 $\mathbb{R}^{2n}$의 볼록집합이고, $x \frown y$를 $x - y$로 보내는 사상은 선형이다. 볼록함수의 (5)의 (ii)와 (2)의 (iii), (v)에 의해 $F(x \frown y) = \lVert x - y \rVert$는 이 집합에서 볼록이다. $K_1 = \mathbb{R}^n$이고 $h(x) = \operatorname{dist}(x, K)$이므로 (1)에 의해 볼록이다. $u^2$은 $\{u \in \mathbb{R} : 0 \le u\}$에서 단조증가인 볼록함수이므로 볼록함수의 (2)의 (iv)에 의해 제곱도 볼록이다.

**(3).** $x \frown \tau e_1$과 $y \frown \sigma e_1$이 $D$의 점이고 $0 \le t \le 1$이라 하자. $\omega = (1 - t)\tau + t\sigma$는 양수이다. $s = t\sigma\omega^{-1}$로 두면 $1 - s = (1 - t)\tau\omega^{-1}$이고 $0 \le s \le 1$이며
$$
\begin{aligned}
&\omega^{-1}\bigl((1 - t)x + ty\bigr) \\
&\quad = (1 - s)\tau^{-1}x + s\sigma^{-1}y
\end{aligned}
$$
이다. 오른쪽은 $K$의 점이므로 $D$는 볼록집합이다. $f$가 볼록이면, 이 점에서의 $f$의 값에 $\omega$를 곱해
$$
\begin{aligned}
&g\bigl((1 - t)(x \frown \tau e_1) + t(y \frown \sigma e_1)\bigr) \\
&\quad \le \omega(1 - s)f(\tau^{-1}x) + \omega sf(\sigma^{-1}y) \\
&\quad = (1 - t)\tau f(\tau^{-1}x) \\
&\qquad + t\sigma f(\sigma^{-1}y)
\end{aligned}
$$
를 얻는다. 곧 $g$는 볼록이다. 거꾸로 $g$가 볼록이면, 모든 $x \in K$에서 $f(x) = g(x \frown e_1)$이고 $x$, $y$의 볼록 결합에 $e_1$을 이어 붙인 것은 $x \frown e_1$, $y \frown e_1$의 볼록 결합이므로 $f$는 볼록이다.

**(4).** $K' = \{x \frown y : y \in K,\ x - y \in D\}$는 두 선형사상 $x \frown y$를 $y$로, $x - y$로 보내는 것에 관한 $K$와 $D$의 역상의 교집합이므로 볼록이다. $F(x \frown y) = f(y) + g(x - y)$는 볼록함수의 (2)의 (i), (iii), (v)에 의해 $K'$에서 볼록이다. $K'$에 대한 (1)의 $K_1$은 $G$이고 $h(x)$는 (4)의 하한이다. $f$와 $g$의 값이 각각 $b$와 $c$ 이상이면 $f(y) + g(z) \ge b + c$이다.

**(5)의 (i).** 실수 $\beta$와 $x \in \mathbb{R}^n$에 대하여, 모든 양수 $\delta$마다 $\lVert u - x \rVert \le \delta$이고 $F(u \frown y) \le \beta + \delta$인 $u \frown y \in K$가 있으면 $F(x \frown y) \le \beta$이고 $x \frown y \in K$인 $y$가 있다는 것을 먼저 보인다. 자연수 $k$마다
$$
\begin{aligned}
&C_k = \{u \frown y \in K : \\
&\quad F(u \frown y) \le \beta + \tfrac{1}{k}, \\
&\quad \lVert u - x \rVert \le \tfrac{1}{k}\}
\end{aligned}
$$
로 두면, 닫힌 볼록함수의 (2)와 $\lVert u - x \rVert$의 연속에 의해 $C_k$는 닫힌집합이고 $K$가 유계이므로 유계이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 $C_k$는 콤팩트이고, 공집합이 아니며, $C_{k+1} \subseteq C_k$이다. [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 의해 모든 $C_k$에 드는 점 $u \frown y$가 있다. 이 점에서 $u = x$이고 $F(x \frown y) \le \beta$이다.

$x \in K_1$이라 하자. $E_x$가 아래로 유계가 아니면 자연수 $k$마다 $\{x \frown y \in K : F(x \frown y) \le -k\}$는 공집합이 아니고, 같은 까닭으로 콤팩트이며 감소한다. 모두에 드는 점에서는 $F$의 값이 모든 $-k$ 이하여야 하므로 모순이다. 따라서 $h(x)$가 있다. $\beta = h(x)$로 두면 모든 $\delta > 0$마다 $F(x \frown y) \le \beta + \delta$인 $y$가 있으므로, 먼저 보인 사실에 의해 $F(x \frown y) \le h(x)$이고 $x \frown y \in K$인 $y$가 있다. 이 $y$에서 등호가 성립한다.

$h$가 볼록이라는 것은 (1)이다. 닫힌 볼록함수의 (2)의 (c)를 $h$에 대하여 확인한다. 모든 양수 $\delta$마다 $\lVert u - x \rVert < \delta$이고 $h(u) \le \beta + \delta$인 $u \in K_1$이 있으면, 방금 본 것에 의해 $F(u \frown y) = h(u) \le \beta + \delta$인 $y$가 있다. 먼저 보인 사실에 의해 $x \in K_1$이고 $h(x) \le \beta$이다.

**(5)의 (ii).** $x_1 > 0$이면 $x_1x_2 \ge 1$은 $x_2 \ge x_1^{-1}$과 같다. $x^{-1}$은 [[convexity-by-derivatives|도함수로 하는 볼록 판정]]의 (5)의 (iii)에 의해 $\mathbb{R}_{>0}$에서 볼록이고 $K$는 그 에피그래프이므로, 닫힌 볼록함수의 (1)에 의해 $K$는 볼록집합이다. 또 $K = \{x \in \mathbb{R}^2 : x_1 \ge 0,\ x_1x_2 \ge 1\}$이므로 닫힌집합이다. 상수함수 $F$는 닫힌 볼록함수의 (4)의 (i)에 의해 닫힌 볼록함수이다. $x > 0$이면 $(x, x^{-1}) \in K$이므로 $K_1$은 $\mathbb{R}_{>0}$을 $\mathbb{R}^1$로 옮긴 집합이고 $h$는 값이 $0$이다. $\{x \in K_1 : h(x) \le 0\} = K_1$은 닫힌집합이 아니다.
:::

## 예시와 반례

:::example[이차함수에서 한 변수를 없애기]
$F(x, y) = x^2 + 2xy + 2y^2$은 $\mathbb{R}^2$에서 볼록입니다. $F(x, y) = \tfrac{1}{2}x^2 + 2(y + \tfrac{1}{2}x)^2$이므로 $x$를 정하면 $y = -\tfrac{1}{2}x$에서 가장 작고 $h(x) = \tfrac{1}{2}x^2$입니다. (1)이 말하는 대로 볼록입니다. $h$는 $F$에 $y = 0$을 넣은 $x^2$보다 완만합니다. $y$를 고를 자유가 있기 때문입니다.
:::

:::example[제곱의 원근 함수]
$f(x) = x^2$의 원근 함수는 $g(x, \tau) = \tau(x/\tau)^2 = x^2/\tau$입니다($\tau > 0$). (3)은 이 함수가 볼록이라는 것을 $x^2$이 볼록이라는 것만으로 줍니다. $f(x) = -\ln x$에서는 $g(x, \tau) = \tau\ln\tau - \tau\ln x$이고, $x, \tau > 0$에서 볼록입니다.
:::

:::counterexample[볼록이 아닌 집합까지의 거리]
$K = \{-1, 1\} \subseteq \mathbb{R}$까지의 거리는 $-1$과 $1$에서 $0$이고 그 가운데 점 $0$에서 $1$이므로 볼록이 아닙니다. (2)에서 $K$가 볼록이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[변수마다 볼록이지만 부분 최소화가 볼록이 아닌 경우]
$K = \{(x, y) : 0 \le y \le 1\}$에서 $F(x, y) = xy$라 합시다. $x$를 정하면 $y$의, $y$를 정하면 $x$의 볼록함수입니다. 그러나 $h(x) = \min\{0, x\}$이고, $h(-1) = -1$, $h(1) = 0$인데 $h(0) = 0 > -\tfrac{1}{2}$이므로 $h$는 볼록이 아닙니다. $F$는 두 변수를 함께 볼 때 볼록이 아닙니다.
:::

## 확인 질문

:::check[볼록함수 두 개 가운데 작은 값]
$f_1$, $f_2$가 $\mathbb{R}$에서 볼록일 때 $\min\{f_1(x), f_2(x)\}$는 볼록입니까? (1)과 어긋나지 않습니까?

---

볼록이 아닐 수 있습니다. $f_1(x) = (x - 1)^2$, $f_2(x) = (x + 1)^2$이면 최솟값을 취한 함수는 $1$과 $-1$에서 $0$이고 $0$에서 $1$입니다. (1)에서는 $y$가 볼록집합 위를 움직이고 $F$가 $x$와 $y$에 대하여 함께 볼록입니다. 번호 $1$과 $2$ 사이에는 이어 주는 선분이 없습니다.
:::

:::check[하한 합성곱의 한 경우]
$D = \{0_{\mathbb{R}^n}\}$이고 $g(0_{\mathbb{R}^n}) = 0$이면 $f$와 $g$의 하한 합성곱은 무엇입니까?

---

$f$ 자신입니다. $G = K$이고 $y + z = x$, $z \in D$인 것은 $y = x$, $z = 0_{\mathbb{R}^n}$뿐이므로 하한을 취하는 집합이 $\{f(x)\}$입니다.
:::
