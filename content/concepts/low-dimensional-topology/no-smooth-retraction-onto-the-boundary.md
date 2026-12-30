---
title: 경계로의 매끄러운 수축사상은 없다
title_en: "No Smooth Retraction onto the Boundary"
aliases: ["매끄러운 수축사상", "정칙값으로 보는 브라우어 고정점 정리", "smooth retraction onto the boundary"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "55M20"]
level: undergrad
summary: "경계가 공집합이 아닌 콤팩트 다양체에서 경계로 가는 매끄러운 사상은 경계의 모든 점을 고정할 수 없다. 고정한다면 정칙값의 역상이 경계점이 하나뿐인 콤팩트 1차원 다양체가 된다. 닫힌 공에 쓰면 브라우어 고정점 정리의 다른 증명을 얻는다."
requires: [manifold-with-boundary, smooth-map-on-a-subset, sard-theorem-for-manifolds, preimage-in-a-manifold-with-boundary, boundary-points-of-a-one-manifold, open-ball, contraction-mapping, heine-borel-in-rn, smooth-approximation-on-compact-sets]
proof: full
sources:
  - ref: allcock-shivkumar-differential-topology
    loc: "Corollary 2.3.7–2.3.9, p. 23"
    checked: original
    note: "세 따름정리가 (1), (2), (3)에 대응하고 증명의 줄기도 같다. 출처의 2.3.7 은 경계가 공집합이 아니라는 가정을 적지 않는다. (2)에서 출처는 f(x) 에서 x 로 가는 반직선이 경계와 만나는 점을 잡고 매끄러움은 분명하다고 적으며, 이 항목은 그 점을 식으로 적어 매끄러움을 확인한다. (3)에서 출처는 바이어슈트라스 정리로 다항식 근사를 잡고 상을 줄이는 줄거리만 적고, 이 항목은 매끄러운 근사와 1 + ε 으로 나누기로 자세히 적는다."
  - ref: benedetti-differential-topology
    loc: "10.5절, Proposition 10.8 (p.197); 12.1절, Theorem 12.1 (p.215)"
    checked: original
    note: "Proposition 10.8 은 콤팩트 연결 다양체 X 를 경계로 하는 W 에서 X 로 가는, X 위에서 항등사상인 매끄러운 사상이 없다는 것을 보인다. 한 점의 역상이 1차원 다양체이고 그 끈의 다른 끝이 갈 곳이 없다는 증명은 (1)과 같은 발상이고, 출처는 정칙값을 고르는 대신 횡단성 정리로 사상을 고친다. Theorem 12.1 은 (3)과 같은 진술이고, f(x) 에서 x 를 지나는 반직선으로 구면으로 가는 사상을 만들어 Proposition 10.8 에 어긋남을 보인다."
  - ref: carbery-brouwer-borsuk-ulam
    loc: "1. Brouwer fixed point theorem, p. 1"
    checked: original
    note: "브라우어 고정점 정리를 f(x) 에서 x 를 지나 구면에 닿는 점을 잡아 수축사상이 없다는 것으로 바꾸는 길은 (2)와 같다. 출처는 수축사상이 없다는 것을 스토크스 정리로 보이고, 이 항목은 1차원 역상의 경계점을 센다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체와 경계 $\operatorname{bdry} M$은 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 매끄러운 사상은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. $n$은 자연수이고 $C(0, 1) = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$은 [[open-ball|닫힌 공]]이다. 함수 $f$의 고정점은 [[contraction-mapping|축소 사상과 고정점]]에서와 같이 $f(x) = x$인 점 $x$이다. 다음이 성립한다.

1. (수축사상이 없다) $N$, $m$이 자연수이고 $M \subseteq \mathbb{R}^N$이 경계가 있는 콤팩트 $m$차원 다양체이며 $B = \operatorname{bdry} M \ne \emptyset$이라 하자. 매끄러운 사상 $r : M \to B$로서 모든 $x \in B$에서 $r(x) = x$인 것은 없다.
2. (매끄러운 사상의 고정점) $f : C(0, 1) \to C(0, 1)$이 매끄러우면 $f$는 고정점을 갖는다.
3. (연속함수의 고정점) $f : C(0, 1) \to C(0, 1)$이 연속이면 $f$는 고정점을 갖는다.
:::

:::english
Let $n$ be a natural number and $C(0, 1) = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$. A fixed point of $f$ is a point $x$ with $f(x) = x$.

1. (No retraction) Let $M \subseteq \mathbb{R}^N$ be a compact $m$-dimensional manifold with boundary, $m \ge 1$, with $B = \operatorname{bdry} M \ne \emptyset$. There is no smooth map $r : M \to B$ with $r(x) = x$ for all $x \in B$.
2. (Fixed points of smooth maps) If $f : C(0, 1) \to C(0, 1)$ is smooth, then $f$ has a fixed point.
3. (Fixed points of continuous functions) If $f : C(0, 1) \to C(0, 1)$ is continuous, then $f$ has a fixed point.
:::

## 직관

경계의 점 $y$를 하나 고르고, $r$이 $y$로 보내는 점을 모두 모아 봅시다. $y$가 정칙값이면 그 모임은 $y$에서 시작하는 끈을 품습니다. 끈에는 다른 쪽 끝이 있어야 하고, 끈의 끝은 $M$의 경계에만 있을 수 있습니다. 그런데 경계의 점 $x$는 제자리에 머물러 $r(x) = x$이므로, $y$로 가는 경계점은 $y$ 자신뿐입니다. 끈의 다른 쪽 끝이 갈 곳이 없습니다.

(3)은 [[brouwer-fixed-point-theorem|브라우어 고정점 정리]]의 (1)과 같은 진술이고, 여기서는 호몰로지를 쓰지 않는 다른 증명을 줍니다. $M$이 닫힌 공일 때의 (1)은 [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (3)에서도 나옵니다. 그 항목은 연속인 수축사상까지 다룹니다. [[no-smooth-retraction-of-a-box|스토크스 정리로 보는 상자의 수축사상]]은 상자에 대해 적분으로 비슷한 결론을 얻습니다. (1)은 공이나 상자가 아닌 $M$에도 쓸 수 있습니다.

## 증명

:::idea
정칙값 $y \in B$를 잡으면 $r^{-1}(y)$는 콤팩트 $1$차원 다양체이고 경계점이 $y$ 하나뿐이다. 이런 것은 없다. 고정점이 없는 매끄러운 사상이 있으면 $f(x)$에서 $x$를 지나 구면까지 뻗어 수축사상을 만들 수 있다. 연속함수는 매끄러운 사상으로 근사한다.
:::

:::hint
$y \in B$가 $r$과 $r|_B$의 정칙값이면 $r^{-1}(y)$의 경계점은 몇 개인가?
:::

:::hint
$x$에서 단위벡터 $u$ 쪽으로 나아가 단위구면에 닿을 때까지의 거리 $t \ge 0$은 이차방정식 $\lVert x + tu \rVert^2 = 1$의 근이다. 근호 안의 수가 $0$이 되는 것은 언제인가?
:::

:::proof
**(1).** 그런 $r$이 있다고 하자. $B$는 $m - 1$차원 다양체이고(경계가 있는 다양체의 (2)의 (i)) 공집합이 아니다. 따라서 [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 $r : M \to B$와 $r|_B$ 모두의 정칙값인 $y \in B$가 있다. $m \ge m - 1$이므로 [[preimage-in-a-manifold-with-boundary|경계가 있는 다양체에서의 역상]]의 (2)에 의해 $S = r^{-1}(y)$는 경계가 있는 콤팩트 $1$차원 다양체이고
$$
\begin{aligned}
\operatorname{bdry} S &= S \cap B \\
&= \{x \in B : x = y\} = \{y\}
\end{aligned}
$$
이다. 이것은 [[boundary-points-of-a-one-manifold|1차원 다양체의 경계점은 짝수 개]]의 (5)에 어긋난다.

**(2).** $D = C(0, 1)$로 쓴다. $D$는 콤팩트이고 경계가 있는 $n$차원 다양체이며 $\operatorname{bdry} D = \{x : \lVert x \rVert = 1\}$이다(경계가 있는 다양체의 (9)의 (ii)). 모든 $x \in D$에서 $f(x) \ne x$라 하자. $u(x) = \lVert x - f(x) \rVert^{-1}(x - f(x))$는 매끄러운 사상 $D \to \mathbb{R}^n$이고 $\lVert u(x) \rVert = 1$이다.
$$
\begin{aligned}
w(x) &= 1 - \lVert x \rVert^2 + \langle x, u(x) \rangle^2, \\
t(x) &= -\langle x, u(x) \rangle + \sqrt{w(x)}
\end{aligned}
$$
로 두고, 모든 $x \in D$에서 $w(x) > 0$임을 보인다. $\lVert x \rVert < 1$이면 분명하다. $\lVert x \rVert = 1$이면
$$
\begin{aligned}
&\lVert x - f(x) \rVert^2 \\
&\quad = 1 - 2\langle x, f(x) \rangle + \lVert f(x) \rVert^2 \\
&\quad \le 2\bigl(1 - \langle x, f(x) \rangle\bigr) \\
&\quad = 2\langle x, x - f(x) \rangle
\end{aligned}
$$
이고 왼쪽이 양수이므로 $\langle x, u(x) \rangle > 0$이고 $w(x) = \langle x, u(x) \rangle^2 > 0$이다. 따라서 $w$와 $t$는 매끄럽고(부분집합 위의 매끄러운 사상의 (8)), $r(x) = x + t(x)u(x)$로 정한 $r : D \to \mathbb{R}^n$도 매끄럽다.
$$
\begin{aligned}
&\lVert r(x) \rVert^2 \\
&= \lVert x \rVert^2 + 2t(x)\langle x, u(x) \rangle + t(x)^2 \\
&= \lVert x \rVert^2 - \langle x, u(x) \rangle^2 \\
&\quad + \bigl(t(x) + \langle x, u(x) \rangle\bigr)^2 \\
&= \lVert x \rVert^2 - \langle x, u(x) \rangle^2 + w(x) \\
&= 1
\end{aligned}
$$
이므로 $r$의 값은 $\operatorname{bdry} D$에 있다. $\lVert x \rVert = 1$이면 $\langle x, u(x) \rangle > 0$이므로 $\sqrt{w(x)} = \langle x, u(x) \rangle$이고 $t(x) = 0$, $r(x) = x$이다. 이것은 $M = D$에 대한 (1)에 어긋난다.

**(3).** 모든 $x \in D$에서 $f(x) \ne x$라 하자. $x$에서의 값이 $\lVert f(x) - x \rVert$인 함수는 콤팩트 집합 $D$에서 연속이고 양수이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)에 의해 양수인 최솟값 $\mu$를 갖는다. $\varepsilon = \mu/3$으로 두자. [[smooth-approximation-on-compact-sets|콤팩트 집합 위의 연속 사상의 매끄러운 근사]]의 (1)에 의해 모든 $x \in D$에서 $\lVert F(x) - f(x) \rVert < \varepsilon$인 매끄러운 $F : \mathbb{R}^n \to \mathbb{R}^n$이 있다. $x \in D$에서 $\lVert F(x) \rVert < 1 + \varepsilon$이므로 $g(x) = (1 + \varepsilon)^{-1}F(x)$로 정한 $g : D \to D$는 매끄럽다. 또
$$
\lVert g(x) - F(x) \rVert = \frac{\varepsilon}{1 + \varepsilon}\lVert F(x) \rVert < \varepsilon
$$
이므로 $\lVert g(x) - f(x) \rVert < 2\varepsilon$이고
$$
\begin{aligned}
\lVert g(x) - x \rVert &\ge \lVert f(x) - x \rVert \\
&\quad - \lVert g(x) - f(x) \rVert \\
&> 3\varepsilon - 2\varepsilon > 0
\end{aligned}
$$
이다. 곧 $g$는 고정점이 없는 매끄러운 사상이고, 이것은 (2)에 어긋난다.
:::

## 예시와 반례

:::example[원기둥]
$M = \{te_1 \frown x : 0 \le t \le 1,\ x \in \mathbb{S}^1\} \subseteq \mathbb{R}^3$의 경계는 $t = 0$과 $t = 1$인 두 원입니다. (1)에 의해 두 원의 모든 점을 고정하는 매끄러운 $r : M \to \operatorname{bdry} M$은 없습니다. 한쪽 원으로만 보내는 것은 할 수 있습니다. $te_1 \frown x$에서의 값이 $0_{\mathbb{R}^1} \frown x$인 사상은 매끄럽고 $t = 0$인 원의 모든 점을 고정합니다. 이 사상은 $t = 1$인 원의 점을 고정하지 않으므로 (1)에 어긋나지 않습니다.
:::

:::counterexample[콤팩트가 아니면 있을 수 있다]
$M = \{te_1 : 0 \le t < 1\}$의 경계는 $\{0_{\mathbb{R}^1}\}$이고, 모든 값이 $0_{\mathbb{R}^1}$인 상수 사상은 매끄럽고 경계를 고정합니다. 이때 $0_{\mathbb{R}^1}$의 역상은 $M$ 전체이고 경계점이 하나인 $1$차원 다양체입니다. 콤팩트가 아니어서 다른 쪽 끝이 없어도 됩니다.
:::

:::counterexample[열린 공에서는 고정점이 없을 수 있다]
$\{x \in \mathbb{R}^n : \lVert x \rVert < 1\}$에서 자기 자신으로 가는 사상 $f(x) = \frac{1}{2}(x + e_1)$은 매끄럽지만 고정점이 없습니다. $f(x) = x$이면 $x = e_1$인데 이 점은 열린 공에 없습니다. 닫힌 공에서는 $e_1$이 고정점입니다.
:::

## 확인 질문

:::check[(1)에서 $m = 1$이면 $B$는 유한집합이다. 이때 (1)이 말하는 것을 $M = \{te_1 : 0 \le t \le 1\}$에서 직접 확인할 수 있는가?]
할 수 있습니다. $r : M \to \{0_{\mathbb{R}^1}, e_1\}$이 연속이면 연결집합 $M$의 상은 연결이므로 한 점이고, $r(0_{\mathbb{R}^1}) = 0_{\mathbb{R}^1}$과 $r(e_1) = e_1$이 함께 성립할 수 없습니다.
:::

:::check[(2)의 증명에서 $\lVert x \rVert = 1$일 때 $\langle x, u(x) \rangle > 0$이라는 것은 왜 필요한가?]
두 곳에서 쓰입니다. $w(x) > 0$이어야 제곱근이 매끄럽고, $\langle x, u(x) \rangle \ge 0$이어야 $\sqrt{\langle x, u(x) \rangle^2} = \langle x, u(x) \rangle$이 되어 $t(x) = 0$, 곧 $r(x) = x$입니다.
:::
