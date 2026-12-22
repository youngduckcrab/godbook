---
title: 초평면과 반공간
title_en: Hyperplanes and Half-Spaces
aliases: [초평면, 닫힌 반공간, 열린 반공간, 초평면으로 하는 분리, 엄격한 분리, hyperplane, closed half-space, open half-space, separating hyperplane, strict separation]
kind: definition
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: 영벡터가 아닌 a 와 실수 β 에 대하여 a 와의 내적이 β 인 점 전체가 ℝⁿ 의 초평면이고, β 이하인 점 전체가 닫힌 반공간이다. 이들이 볼록이라는 것, 점과 초평면 사이의 거리, 초평면을 나타내는 a 와 β 가 상수배를 빼고 하나라는 것을 보이고, 두 집합의 분리와 엄격한 분리를 정의한다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, open-set-in-metric-space, distance-to-a-set, standard-basis, inner-product-space, linear-map, continuity-of-maps-into-rn, open-and-closed-sets-of-reals, continuity-criteria, continuous-map, cauchy-schwarz-inequality, upper-bound-and-supremum, least-upper-bound-property]
sources:
  - ref: habring-convex-optimization
    loc: "2.1 convex sets, Definition 2.7 과 뒤의 문단, Definition 2.8, p.18"
    checked: original
    note: "출처는 내적공간에서 0 이 아닌 a 와 실수 b 로 초평면과 반공간을 정의한다. 반공간은 내적이 b 이하인 쪽이고, 이 항목의 닫힌 반공간과 같다. 정의 뒤의 문단은 a 가 법선벡터라는 것을 말하고, a 의 노름으로 |b| 를 나눈 수가 초평면과 원점 사이의 거리라는 것을 연습으로 남긴다. 이 항목의 (3)은 아무 점 x 에서의 거리를 증명한다. 예시 '평면의 직선과 원점 사이의 거리'가 원점의 경우를 수로 계산한다."
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, 절의 첫머리부터 Definition 2.1 까지, p.15 (반공간은 2.1 Convex Sets, p.12 에도)"
    checked: original
    note: "출처는 아핀공간에서 상수가 아닌 아핀 형식 f 의 핵으로 초평면을 나타내고, f 가 0 이상인 쪽과 0 이하인 쪽을 닫힌 반공간이라 한다. 출처의 분리(separates)는 초평면이 정하는 두 닫힌 반공간에 두 집합이 하나씩 든다는 뜻이다. 어느 쪽에 드는지를 정하지 않으므로, a 나 −a 가 이 항목의 뜻으로 분리하는 것과 같다. 상한으로 β 를 얻는 (4)의 (i)의 계산은 Corollary 3.8 의 증명(p.29)에도 있다. 출처의 'strictly separates' 는 두 집합이 서로 다른 열린 반공간에 든다는 뜻이다. 이 항목의 엄격한 분리는 두 실수 사이의 간격을 요구하므로 그보다 강하다. '열린 부등호로 갈리지만 엄격하지 않은 분리'가 두 뜻이 다르다는 것을 보인다. f 에 음수를 곱하면 두 반공간이 바뀐다는 것도 출처에 있다. 2.1절은 두 닫힌 반공간이 볼록이고 그 교집합이 초평면이라는 것, f 를 고르는 것이 둘 가운데 한쪽을 고르는 것이라는 것을 적는다. 확인 질문 '부호를 바꾼 벡터'가 같은 내용이다."
  - ref: nathanson-polytopes-farkas
    loc: "2. Convex sets and polyhedra, p.2"
    checked: original
    note: "출처는 벡터 a 와 수 b 에 대하여 a 와의 내적이 b 이하인 점의 집합을 닫힌 반공간이라 하고 H(a, b) 로 쓴다. 이 항목의 H(a, β) 는 초평면이므로 같은 글자의 뜻이 다르다. 출처는 a = 0 을 허락하고, 그때 이 집합이 공집합이거나 전체라는 것을 적는다. 닫힌 반공간이 볼록이라는 계산도 있다. 'a 가 영벡터일 때'에서 같은 경우를 다룬다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, 그리고 [[euclidean-metric-on-rn|유클리드 거리]] $d(x, y) = \lVert x - y \rVert$와 그 거리위상을 준다. $0_{\mathbb{R}^n}$은 영벡터이다. 볼록집합은 [[convex-set]]의 것이고, 열린집합과 닫힌집합은 [[open-set-in-metric-space]]의 것이며, 점과 집합 사이의 거리 $\operatorname{dist}(x, A)$는 [[distance-to-a-set]]의 것이다.

**초평면과 반공간.** $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이고 $\beta$가 실수라 하자.
$$
H(a, \beta) = \{x \in \mathbb{R}^n : \langle a, x \rangle = \beta\}
$$
를 $\mathbb{R}^n$의 **초평면**(hyperplane)이라 하고, $\{x \in \mathbb{R}^n : \langle a, x \rangle \le \beta\}$를 **닫힌 반공간**(closed half-space), $\{x \in \mathbb{R}^n : \langle a, x \rangle < \beta\}$를 **열린 반공간**(open half-space)이라 한다. $\langle -a, x \rangle = -\langle a, x \rangle$이므로 $\{x : \langle a, x \rangle \ge \beta\}$는 $-a$와 $-\beta$가 정하는 닫힌 반공간이고, $\{x : \langle a, x \rangle > \beta\}$는 $-a$와 $-\beta$가 정하는 열린 반공간이다.

**분리.** $A$, $B$가 $\mathbb{R}^n$의 공집합이 아닌 부분집합이고 $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이라 하자.

- $a$가 $A$와 $B$를 **분리한다**(separate)는 것은 정확히 모든 $x \in A$와 모든 $y \in B$에서 $\langle a, x \rangle \le \langle a, y \rangle$일 때이다.
- $a$가 $A$와 $B$를 **엄격하게 분리한다**(separate strictly)는 것은 정확히, $\beta_1 < \beta_2$이고 모든 $x \in A$와 모든 $y \in B$에서 $\langle a, x \rangle \le \beta_1$, $\beta_2 \le \langle a, y \rangle$인 실수 $\beta_1$, $\beta_2$가 있을 때이다.

두 집합을 말하는 차례가 뜻에 들어 있다. $a$가 $A$와 $B$를 (엄격하게) 분리하는 것은 정확히 $-a$가 $B$와 $A$를 (엄격하게) 분리할 때이다.

다음이 성립한다. 아래에서 $a, a' \in \mathbb{R}^n$은 영벡터가 아니고 $\beta$, $\beta'$은 실수이다.

1. (볼록, 열림과 닫힘) 초평면과 닫힌 반공간은 공집합이 아닌 닫힌 볼록집합이고, 열린 반공간은 공집합이 아닌 열린 볼록집합이다. 셋 다 $\mathbb{R}^n$과 다르다.
2. (같은 초평면) $H(a, \beta) = H(a', \beta')$인 것은 정확히 $a' = sa$이고 $\beta' = s\beta$인 실수 $s \ne 0$이 있을 때이다.
3. (거리) $x \in \mathbb{R}^n$이면
   $$
   \operatorname{dist}(x, H(a, \beta)) = \frac{|\langle a, x \rangle - \beta|}{\lVert a \rVert}
   $$
   이다. $\langle a, x \rangle > \beta$이면 닫힌 반공간 $\{y : \langle a, y \rangle \le \beta\}$와 $x$ 사이의 거리도 이 수이다. 두 경우 모두 점 $x - (\langle a, x \rangle - \beta)\lVert a \rVert^{-2}\, a$가 $H(a, \beta)$에 들고 $x$와의 거리가 이 수이다.
4. (분리의 판정) $A$, $B$가 $\mathbb{R}^n$의 공집합이 아닌 부분집합이라 하자.
   - (i) $a$가 $A$와 $B$를 분리하는 것은 정확히, 모든 $x \in A$와 모든 $y \in B$에서 $\langle a, x \rangle \le \beta \le \langle a, y \rangle$인 실수 $\beta$가 있을 때이다.
   - (ii) $a$가 $A$와 $B$를 엄격하게 분리하면, 모든 $x \in A$와 모든 $y \in B$에서 $\langle a, x \rangle < \beta < \langle a, y \rangle$인 실수 $\beta$가 있고, 모든 $x \in A$와 모든 $y \in B$에서 $\lVert x - y \rVert \ge \delta$인 실수 $\delta > 0$이 있다.
5. ($n = 1$) $n = 1$이면 $H(a, \beta)$는 한 점 집합 $\{\beta a_1^{-1} e_1\}$이다. 여기서 $e_1$은 [[standard-basis|표준기저]]의 원소이고 $a = a_1 e_1$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric $d(x, y) = \lVert x - y \rVert$ with its metric topology. $0_{\mathbb{R}^n}$ is the zero vector. Convex sets, open and closed sets and the distance $\operatorname{dist}(x, A)$ from a point to a set are as in their own entries.

**Hyperplanes and half-spaces.** Let $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$, and let $\beta$ be a real number. The set
$$
H(a, \beta) = \{x \in \mathbb{R}^n : \langle a, x \rangle = \beta\}
$$
is called a **hyperplane** of $\mathbb{R}^n$, the set $\{x \in \mathbb{R}^n : \langle a, x \rangle \le \beta\}$ a **closed half-space**, and $\{x \in \mathbb{R}^n : \langle a, x \rangle < \beta\}$ an **open half-space**. Since $\langle -a, x \rangle = -\langle a, x \rangle$, the set $\{x : \langle a, x \rangle \ge \beta\}$ is the closed half-space, and $\{x : \langle a, x \rangle > \beta\}$ the open half-space, determined by $-a$ and $-\beta$.

**Separation.** Let $A$, $B$ be nonempty subsets of $\mathbb{R}^n$ and let $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$.

- $a$ **separates** $A$ and $B$ if and only if $\langle a, x \rangle \le \langle a, y \rangle$ for all $x \in A$ and all $y \in B$.
- $a$ **strictly separates** $A$ and $B$ if and only if there are real numbers $\beta_1 < \beta_2$ such that $\langle a, x \rangle \le \beta_1$ and $\beta_2 \le \langle a, y \rangle$ for all $x \in A$ and all $y \in B$.

The order in which the two sets are named is part of the meaning: $a$ (strictly) separates $A$ and $B$ if and only if $-a$ (strictly) separates $B$ and $A$.

The following hold. Below, $a, a' \in \mathbb{R}^n$ are nonzero and $\beta$, $\beta'$ are real numbers.

1. (Convexity, openness and closedness) Hyperplanes and closed half-spaces are nonempty closed convex sets, and open half-spaces are nonempty open convex sets. None of them equals $\mathbb{R}^n$.
2. (Equal hyperplanes) $H(a, \beta) = H(a', \beta')$ if and only if there is a real number $s \ne 0$ with $a' = sa$ and $\beta' = s\beta$.
3. (Distance) If $x \in \mathbb{R}^n$, then
   $$
   \operatorname{dist}(x, H(a, \beta)) = \frac{|\langle a, x \rangle - \beta|}{\lVert a \rVert}.
   $$
   If $\langle a, x \rangle > \beta$, this number is also the distance from $x$ to the closed half-space $\{y : \langle a, y \rangle \le \beta\}$. In both cases the point $x - (\langle a, x \rangle - \beta)\lVert a \rVert^{-2}\, a$ lies in $H(a, \beta)$ and its distance from $x$ is this number.
4. (Criteria for separation) Let $A$, $B$ be nonempty subsets of $\mathbb{R}^n$.
   - (i) $a$ separates $A$ and $B$ if and only if there is a real number $\beta$ with $\langle a, x \rangle \le \beta \le \langle a, y \rangle$ for all $x \in A$ and all $y \in B$.
   - (ii) If $a$ strictly separates $A$ and $B$, then there is a real number $\beta$ with $\langle a, x \rangle < \beta < \langle a, y \rangle$ for all $x \in A$ and all $y \in B$, and there is a real number $\delta > 0$ with $\lVert x - y \rVert \ge \delta$ for all $x \in A$ and all $y \in B$.
5. ($n = 1$) If $n = 1$, then $H(a, \beta)$ is the one-point set $\{\beta a_1^{-1} e_1\}$, where $e_1$ is the element of the standard basis and $a = a_1 e_1$.
:::

## 직관

평면에서 일차방정식 $a_1 x_1 + a_2 x_2 = \beta$는 직선이고, 공간에서 $a_1 x_1 + a_2 x_2 + a_3 x_3 = \beta$는 평면입니다(계수가 모두 $0$인 경우는 뺍니다). $a$는 그 직선이나 평면에 수직인 방향입니다. $\langle a, x \rangle$는 $x$가 $a$ 방향으로 얼마나 나아갔는지를 재고, 값이 똑같이 $\beta$인 점을 모두 모은 것이 초평면입니다. 값이 $\beta$ 이하인 쪽과 이상인 쪽이 두 닫힌 반공간입니다.

$a$를 $2a$로, $\beta$를 $2\beta$로 바꾸어도 같은 초평면입니다. (2)는 이렇게 상수를 곱하는 것 말고는 같은 초평면을 나타내는 다른 길이 없다고 말합니다. $s$가 음수이면 초평면은 그대로이지만 "이하"인 쪽과 "이상"인 쪽이 서로 바뀝니다.

분리는 두 집합 사이에 초평면을 하나 끼우는 일입니다. 분리한다고만 하면 두 집합이 그 초평면에 닿아도 됩니다. 엄격한 분리는 두께가 있는 띠를 끼울 수 있다는 말입니다. 띠의 안쪽 $\beta_1 < \langle a, x \rangle < \beta_2$에는 두 집합의 점이 하나도 없습니다. 그래서 두 집합은 (4)의 (ii)처럼 일정한 거리 이상 떨어져 있습니다.

## 증명

:::idea
내적이 둘째 자리에 대해 선형이고 연속이라는 것에서 (1)이 나온다. (2)는 $a'$에서 $a$ 방향 성분을 뺀 벡터 $v$로 초평면 위를 움직여 보면 $v = 0_{\mathbb{R}^n}$이 된다. (3)은 코시–슈바르츠 부등식으로 거리를 아래에서 누르고, 등호를 주는 점을 식으로 적는다.
:::

:::hint
(3)에서 $y \in H(a, \beta)$이면 $\langle a, x \rangle - \beta = \langle a, x - y \rangle$입니다. 오른쪽의 절댓값은 무엇 이하입니까?
:::

:::proof
$x \in \mathbb{R}^n$에서의 값이 $\langle a, x \rangle$인 함수를 $\ell : \mathbb{R}^n \to \mathbb{R}$로 쓴다. [[inner-product-space|내적과 내적공간]]의 (1)에 의해 $\ell$은 [[linear-map|선형사상]]이고, [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 연속이다. $a \ne 0_{\mathbb{R}^n}$이므로 $\ell(a) = \lVert a \rVert^2 > 0$이다. 실수 $c$에 대하여 $w_c = c\lVert a \rVert^{-2}a$로 두면 $\ell(w_c) = c$이다.

**정의의 마지막 문장의 증명.** $\langle a, x \rangle \le \langle a, y \rangle$인 것은 정확히 $\langle -a, y \rangle \le \langle -a, x \rangle$인 것이다. 또 $\beta_1 < \beta_2$, $\langle a, x \rangle \le \beta_1$, $\beta_2 \le \langle a, y \rangle$인 것은 정확히 $-\beta_2 < -\beta_1$, $\langle -a, y \rangle \le -\beta_2$, $-\beta_1 \le \langle -a, x \rangle$인 것이다.

**(1)의 증명.** 초평면, 닫힌 반공간, 열린 반공간은 차례로 $\{\beta\}$, $\{s \in \mathbb{R} : s \le \beta\}$, $\{s \in \mathbb{R} : s < \beta\}$의 $\ell$에 의한 역상이다. 이 셋은 [[convex-set|볼록집합]]의 (4)에 의해 벡터공간 $\mathbb{R}$의 볼록집합이므로, 같은 항목의 (2)의 (iii)에 의해 그 역상은 볼록이다. [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (1)과 (2)에 의해 앞의 둘은 닫힌집합이고 뒤의 것은 열린집합이다. $\ell$이 연속이므로 [[continuity-criteria|연속의 판정]]의 (1)과 연속의 정의([[continuous-map|위상공간 사이의 연속함수]])에 의해 그 역상도 차례로 닫힌집합, 닫힌집합, 열린집합이다. $w_\beta$는 초평면과 닫힌 반공간에 들고 $w_{\beta - 1}$은 열린 반공간에 들므로 셋 다 공집합이 아니다. $w_{\beta + 1}$은 셋 가운데 어디에도 들지 않는다.

**(2)의 증명.** $a' = sa$, $\beta' = s\beta$이고 $s \ne 0$이면 $\langle a', x \rangle = s\langle a, x \rangle$이므로 $\langle a', x \rangle = \beta'$인 것은 정확히 $\langle a, x \rangle = \beta$인 것이다. 거꾸로 $H(a, \beta) = H(a', \beta')$이라 하자. $s = \langle a', a \rangle \lVert a \rVert^{-2}$, $v = a' - sa$로 두면 $\langle a, v \rangle = \langle a, a' \rangle - s\lVert a \rVert^2 = 0$이다. 따라서 $w_\beta$와 $w_\beta + v$는 둘 다 $H(a, \beta)$에 들고, 가정에 의해 $\langle a', w_\beta \rangle = \beta' = \langle a', w_\beta + v \rangle$이다. 그러므로 $\langle a', v \rangle = 0$이고
$$
\langle v, v \rangle = \langle a', v \rangle - s\langle a, v \rangle = 0
$$
이다. 곧 $v = 0_{\mathbb{R}^n}$이고 $a' = sa$이다. $a' \ne 0_{\mathbb{R}^n}$이므로 $s \ne 0$이고, $\beta' = \langle a', w_\beta \rangle = s\langle a, w_\beta \rangle = s\beta$이다.

**(3)의 증명.** $\gamma = \langle a, x \rangle - \beta$, $w = x - \gamma\lVert a \rVert^{-2}a$로 두자. $\langle a, w \rangle = \langle a, x \rangle - \gamma = \beta$이므로 $w \in H(a, \beta)$이고, [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해 $\lVert x - w \rVert = |\gamma|\lVert a \rVert^{-1}$이다. $y \in H(a, \beta)$이면 $\gamma = \langle a, x - y \rangle$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\gamma| \le \lVert a \rVert \lVert x - y \rVert$이다. 곧 $\lVert x - w \rVert \le \lVert x - y \rVert$이다. 따라서 $\lVert x - w \rVert$는 $\{d(x, y) : y \in H(a, \beta)\}$의 최솟값이고, [[upper-bound-and-supremum|상계와 상한]]의 (2)에 의해 그 하한 $\operatorname{dist}(x, H(a, \beta))$와 같다. $\gamma > 0$이고 $\langle a, y \rangle \le \beta$이면 $\gamma \le \langle a, x - y \rangle \le \lVert a \rVert \lVert x - y \rVert$이므로, 같은 까닭으로 닫힌 반공간과 $x$ 사이의 거리도 $\lVert x - w \rVert$이다.

**(4)의 증명.** (i) 그런 $\beta$가 있으면 $a$는 $A$와 $B$를 분리한다. 거꾸로 $a$가 $A$와 $B$를 분리한다고 하자. $\{\langle a, x \rangle : x \in A\}$는 $A \ne \emptyset$이므로 공집합이 아니고, $B \ne \emptyset$이므로 위로 유계이다. [[least-upper-bound-property|최소상계 성질]]에 의해 그 상한 $\beta$가 있다. $x \in A$이면 $\langle a, x \rangle \le \beta$이고, $y \in B$이면 $\langle a, y \rangle$는 이 집합의 상계이므로 $\beta \le \langle a, y \rangle$이다.

(ii) $\beta_1 < \beta_2$가 엄격한 분리의 정의에서와 같으면 $\beta = \tfrac{1}{2}(\beta_1 + \beta_2)$가 첫째 조건을 만족한다. 또 $x \in A$, $y \in B$이면 코시–슈바르츠 부등식의 (2)에 의해
$$
\begin{aligned}
0 < \beta_2 - \beta_1 &\le \langle a, y - x \rangle \\
&\le \lVert a \rVert \lVert x - y \rVert
\end{aligned}
$$
이므로 $\delta = (\beta_2 - \beta_1)\lVert a \rVert^{-1}$로 잡으면 된다.

**(5)의 증명.** $n = 1$이면 $\langle a, x \rangle = a_1 x_1$이고 $a_1 \ne 0$이므로, $\langle a, x \rangle = \beta$인 것은 정확히 $x_1 = \beta a_1^{-1}$인 것이다.
:::

## 예시와 반례

:::example[평면의 직선과 원점 사이의 거리]
$\mathbb{R}^2$에서 $a = (3, 4)$, $\beta = 10$이면 $H(a, \beta)$는 직선 $3x_1 + 4x_2 = 10$입니다. $\lVert a \rVert = 5$이므로 (3)에 의해 원점과 이 직선 사이의 거리는 $\tfrac{10}{5} = 2$이고, 그 거리를 주는 점은 $\tfrac{10}{25}(3, 4) = \bigl(\tfrac{6}{5}, \tfrac{8}{5}\bigr)$입니다. 같은 직선을 $a' = (-6, -8)$, $\beta' = -20$으로도 나타낼 수 있고, 이때 (2)의 $s$는 $-2$입니다.
:::

:::counterexample[열린 부등호로 갈리지만 엄격하지 않은 분리]
$\mathbb{R}^1$에서 $A = \{te_1 : t < 0\}$, $B = \{te_1 : t > 0\}$으로 둡시다. $a = e_1$, $\beta = 0$이면 모든 $x \in A$, $y \in B$에서 $\langle a, x \rangle < 0 < \langle a, y \rangle$입니다. 그러나 $-\tfrac{\varepsilon}{2}e_1 \in A$와 $\tfrac{\varepsilon}{2}e_1 \in B$ 사이의 거리는 $\varepsilon$이고 $\varepsilon > 0$은 얼마든지 작게 잡을 수 있으므로, (4)의 (ii)에 의해 $A$와 $B$를 엄격하게 분리하는 벡터는 없습니다.
:::

:::counterexample[a 가 영벡터일 때]
정의에서 $a \ne 0_{\mathbb{R}^n}$을 빼면 $\langle a, x \rangle$가 늘 $0$인 경우가 들어옵니다. 그러면 $\{x : \langle a, x \rangle = \beta\}$는 $\beta = 0$일 때 $\mathbb{R}^n$ 전체이고 $\beta \ne 0$일 때 공집합입니다. 또 공집합이 아닌 아무 두 집합이나 영벡터가 "분리"하게 되어, 분리라는 말이 두 집합에 대해 아무것도 알려 주지 않습니다.
:::

## 확인 질문

:::check[같은 초평면에 드는 두 집합]
$A$와 $B$가 둘 다 초평면 $H(a, \beta)$의 공집합이 아닌 부분집합이면 $a$는 $A$와 $B$를 분리합니까?

---

분리합니다. 모든 $x \in A$, $y \in B$에서 $\langle a, x \rangle = \beta = \langle a, y \rangle$이므로 정의의 부등식이 등호로 성립합니다. $A = B$여도 됩니다. 분리한다는 것만으로는 두 집합이 만나지 않는다고 할 수 없습니다. 엄격하게 분리되면 두 집합은 만나지 않습니다. $\langle a, x \rangle \le \beta_1 < \beta_2 \le \langle a, x \rangle$인 $x$가 없기 때문입니다.
:::

:::check[부호를 바꾼 벡터]
$H(a, \beta) = H(-a, -\beta)$입니다. $\{x : \langle a, x \rangle \le \beta\}$와 $\{x : \langle -a, x \rangle \le -\beta\}$도 같은 집합입니까?

---

다릅니다. 뒤의 것은 $\{x : \langle a, x \rangle \ge \beta\}$이고, 두 집합의 교집합은 초평면 $H(a, \beta)$입니다. $\langle a, x \rangle = \beta - 1$인 점은 앞의 집합에만 듭니다. 초평면 하나가 닫힌 반공간 둘을 정하고, 그 가운데 어느 쪽인지는 $a$의 부호로 정해집니다.
:::
