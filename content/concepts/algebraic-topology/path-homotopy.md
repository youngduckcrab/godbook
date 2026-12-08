---
title: 경로 호모토피와 경로류
title_en: Path Homotopy and Path Classes
aliases: [경로 호모토피, 경로 호모토픽, 경로류, path homotopy, path homotopic, path class, homotopy class of paths]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 시작점과 끝점이 같은 두 연속 경로 사이에서, 두 끝점을 붙잡아 둔 채 한 경로를 다른 경로로 연속으로 바꾸는 호모토피를 경로 호모토피라 하고, 경로 호모토픽인 연속 경로 전체를 경로류라 한다. 시각마다의 단면이 같은 끝점의 연속 경로라는 것, 실수와 복소평면의 부분집합에서의 직선 경로 호모토피, 연속함수와의 합성, 부분공간, 거꾸로 가는 연속 경로를 다룬다.
requires: [set, subset, power-set, topology-examples, function, function-composition, cartesian-product, real-number-arithmetic, order-properties-of-reals, interval, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, product-topology, maps-into-a-product, complex-field, continuous-path, homotopy-of-maps, straight-line-homotopy]
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, path homotopic 의 Definition (content/homotopy.tex:17–23), Example euclidean-path-homotopy 의 둘째 문단 (59–61), homotopy class 의 문단 (73); The fundamental group 소절의 유도 준동형 Theorem 의 증명 (254)"
    checked: original
    note: "경로 호모토피의 정의는 출처 Definition(homotopy.tex:17–23: x 에서 y 로 가는 두 경로 γ, γ' 에 대하여 γ 에서 γ' 로의 호모토피 F : [0, 1] × [0, 1] → X 가 모든 t 에서 F(0, t) = x, F(1, t) = y 를 만족하는 것)와 같다. 출처는 이것을 γ ∼_p γ' 로 쓰고, 이 항목은 기호를 두지 않고 '경로 호모토픽'이라 말로 쓴다. 출처는 [γ] 를 경로 호모토피의 동치류, 줄여서 homotopy class 라 부르고(73줄), 이 항목은 '경로류'라 부른다. 출처의 [γ] 는 동치관계임을 보인 뒤의 동치류이고, 이 항목은 [γ] 를 조건으로 정한 집합으로 먼저 정의하며 동치류와 같다는 것은 이 단원의 '호모토피는 동치관계이다' 항목이 보인다. (2)는 출처의 Example euclidean-path-homotopy 둘째 문단(59–61: ℝⁿ 에서 x 에서 y 로 가는 두 경로는 경로 호모토픽이고, x = y 이면 모든 경로가 null-homotopic)을 ℂ 와 ℝ 의 부분집합으로 옮긴 것이다. 예 '실수 위의 두 연속 경로'는 이 문단의 직선 경로 호모토피를 ℝ 의 두 경로 s, s² 에 쓴 것과 같다. (3)은 출처가 유도 준동형의 Theorem(245–252)의 증명에서 경로 호모토피 F 에 대해 f ∘ F 가 f ∘ γ 에서 f ∘ γ' 로의 호모토피라고 적는 것(254줄)과 같다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Definition 1.1 과 그 뒤 문단, p. 1; 1절의 함자성 문단, p. 3"
    checked: original
    note: "출처 Definition 1.1 은 x₀ 에서 x₁ 로 가는 두 경로가 끝점 {0, 1} 에 상대적으로 호모토픽일 때 path homotopic 이라 하고 u₀ ≃ u₁ 로 쓴다. 그 뒤 문단은 이것을 h(s, 0) = u₀(s), h(s, 1) = u₁(s), h(0, t) = x₀, h(1, t) = x₁ 인 h : I × I → X 로 풀어 쓰고, 한 경로류의 모든 경로가 같은 시작점과 끝점을 갖는다고 적는다. 이것이 (6)이다. p. 3 의 문단은 경로 호모토픽인 경로의 상이 경로 호모토픽이라고(homotopic paths have homotopic images) 적고, 이것이 (3)이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$는 [[continuous-path]]의 것이고, 호모토피는 [[homotopy-of-maps]]의 것이며, 직선 호모토피는 [[straight-line-homotopy]]의 것이다. 닫힌구간 $[0, 1]$([[interval]])에는 보통 위상의 $\mathbb{R}$의 부분공간 위상을, $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 주고, 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다. 아래에서 $X$, $Y$는 위상공간이다.

**경로 호모토피.** $\gamma$, $\delta$가 $x$에서 $y$로 가는 $X$의 연속 경로라 하자. 함수 $F : [0, 1] \times [0, 1] \to X$가 **$\gamma$에서 $\delta$로의 경로 호모토피**(path homotopy)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- (i) $F$는 $\gamma$에서 $\delta$로의 호모토피이다. 곧 $F$는 연속이고, 모든 $s \in [0, 1]$에서 $F(s, 0) = \gamma(s)$이고 $F(s, 1) = \delta(s)$이다.
- (ii) 모든 $t \in [0, 1]$에서 $F(0, t) = x$이고 $F(1, t) = y$이다.

$X$의 두 연속 경로 $\gamma$, $\delta$에 대하여, $\gamma(0) = \delta(0)$이고 $\gamma(1) = \delta(1)$이며 $\gamma$에서 $\delta$로의 경로 호모토피가 있을 때 $\gamma$는 $\delta$와 **경로 호모토픽**(path homotopic)이라 한다. 이 사이트는 이 관계에 기호를 두지 않는다.

**경로류.** $X$의 연속 경로 $\gamma$에 대하여
$$
\begin{aligned}
[\gamma] = \{&\delta \in \mathscr{P}([0, 1] \times X) : \\
&\delta \text{는 } X \text{의 연속 경로이고} \\
&\delta \text{는 } \gamma \text{와 경로 호모토픽}\}
\end{aligned}
$$
를 $\gamma$의 **경로류**(path class)라 한다. 어느 공간에서의 경로 호모토피인지 밝혀야 할 때는 "$X$에서 경로 호모토픽", "$X$에서의 경로류"라 한다.

다음이 성립한다.

1. (단면) $F$가 $x$에서 $y$로 가는 두 연속 경로 $\gamma$에서 $\delta$로의 경로 호모토피이면, 모든 $t \in [0, 1]$에서 $s$를 $F(s, t)$로 보내는 함수 $F_t$는 $x$에서 $y$로 가는 $X$의 연속 경로이고, $F_0 = \gamma$, $F_1 = \delta$이다.
2. (직선 경로 호모토피) $S$가 $\mathbb{C}$의 부분집합이거나 $\mathbb{R}$의 부분집합이고, $\gamma$, $\delta$가 $x$에서 $y$로 가는 $S$의 연속 경로이며, 모든 $s$, $t \in [0, 1]$에서 $(1 - t)\gamma(s) + t\,\delta(s) \in S$라 하자($S \subseteq \mathbb{C}$이면 실수 $1 - t$, $t$는 $\iota(1 - t)$, $\iota(t)$로 읽는다). 그러면 $\gamma$에서 $\delta$로의 직선 호모토피는 $\gamma$에서 $\delta$로의 경로 호모토피이고, 따라서 $\gamma$는 $S$에서 $\delta$와 경로 호모토픽이다. 특히 $S = \mathbb{C}$이거나, $S \subseteq \mathbb{R}$이고 $S$가 [[straight-line-homotopy|직선 호모토피]]의 (2)의 조건($u$, $w \in S$이고 $u < y < w$이면 $y \in S$)을 만족하면(모든 구간, $[0, 1]$, $\mathbb{R}$이 그렇다), 다음이 성립한다.
   - (i) 같은 점에서 시작해 같은 점에서 끝나는 $S$의 두 연속 경로는 $S$에서 경로 호모토픽이다.
   - (ii) $x \in S$이면 $x$에서 $x$로 가는 $S$의 연속 경로는 모두 $x$의 상수 연속 경로와 $S$에서 경로 호모토픽이다.
3. (연속함수와의 합성) $f : X \to Y$가 연속이고 $F$가 $\gamma$에서 $\delta$로의 경로 호모토피이면 $f \circ F$는 $f \circ \gamma$에서 $f \circ \delta$로의 경로 호모토피이다. 따라서 $\gamma$가 $\delta$와 경로 호모토픽이면 $f \circ \gamma$는 $Y$에서 $f \circ \delta$와 경로 호모토픽이다.
4. (부분공간) $A \subseteq X$이고 $\gamma$, $\delta$가 $x$에서 $y$로 가는 $A$의 연속 경로라 하자([[continuous-path]]의 (5)에 의해 이것은 값이 모두 $A$에 속하는 $X$의 연속 경로와 같다). 값이 모두 $A$에 속하는 함수 $F : [0, 1] \times [0, 1] \to X$가 $X$에서 $\gamma$에서 $\delta$로의 경로 호모토피인 것은 정확히, 같은 집합 $F$를 $A$로의 함수로 본 것이 $A$에서 $\gamma$에서 $\delta$로의 경로 호모토피일 때이다. 특히 $\gamma$가 $A$에서 $\delta$와 경로 호모토픽이면 $X$에서도 그렇다.
5. (거꾸로 가는 연속 경로) $F$가 $\gamma$에서 $\delta$로의 경로 호모토피이면, $(s, t)$에서의 값이 $F(1 - s, t)$인 함수는 $\gamma^-$에서 $\delta^-$로의 경로 호모토피이다. 따라서 $\gamma$가 $\delta$와 경로 호모토픽이면 $\gamma^-$는 $\delta^-$와 경로 호모토픽이다.
6. (경로류의 원소) $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로이면 $[\gamma]$의 모든 원소는 $x$에서 $y$로 가는 $X$의 연속 경로이다.
:::

:::english
Paths (continuous paths), constant paths and the reverse path $\gamma^-$ are as in the entry on paths in a topological space, homotopies as in the entry on homotopies of continuous maps, and straight-line homotopies as in the entry on straight-line homotopies. The closed interval $[0, 1]$ carries the subspace topology of the usual topology of $\mathbb{R}$, $[0, 1] \times [0, 1]$ carries the product topology, and subsets carry the subspace topology. The power set $\mathscr{P}$ is as in the entry on power sets. Below, $X$ and $Y$ are topological spaces.

**Path homotopy.** Let $\gamma$, $\delta$ be paths in $X$ from $x$ to $y$. A function $F : [0, 1] \times [0, 1] \to X$ is a **path homotopy from $\gamma$ to $\delta$** exactly when both of the following hold.

- (i) $F$ is a homotopy from $\gamma$ to $\delta$; that is, $F$ is continuous and $F(s, 0) = \gamma(s)$ and $F(s, 1) = \delta(s)$ for every $s \in [0, 1]$.
- (ii) $F(0, t) = x$ and $F(1, t) = y$ for every $t \in [0, 1]$.

For two paths $\gamma$, $\delta$ in $X$, if $\gamma(0) = \delta(0)$, $\gamma(1) = \delta(1)$ and there is a path homotopy from $\gamma$ to $\delta$, we say that $\gamma$ is **path homotopic** to $\delta$. This site uses no symbol for this relation.

**Path classes.** For a path $\gamma$ in $X$,
$$
\begin{aligned}
[\gamma] = \{&\delta \in \mathscr{P}([0, 1] \times X) : \\
&\delta \text{ is a path in } X \text{ and} \\
&\delta \text{ is path homotopic to } \gamma\}
\end{aligned}
$$
is called the **path class** of $\gamma$. When the space must be specified we say "path homotopic in $X$" and "the path class in $X$".

The following hold.

1. (Slices) If $F$ is a path homotopy from $\gamma$ to $\delta$, two paths from $x$ to $y$, then for every $t \in [0, 1]$ the function $F_t$ sending $s$ to $F(s, t)$ is a path in $X$ from $x$ to $y$, and $F_0 = \gamma$, $F_1 = \delta$.
2. (Straight-line path homotopy) Let $S$ be a subset of $\mathbb{C}$ or of $\mathbb{R}$, let $\gamma$, $\delta$ be paths in $S$ from $x$ to $y$, and suppose $(1 - t)\gamma(s) + t\,\delta(s) \in S$ for all $s$, $t \in [0, 1]$ (if $S \subseteq \mathbb{C}$, the real numbers $1 - t$, $t$ are read as $\iota(1 - t)$, $\iota(t)$). Then the straight-line homotopy from $\gamma$ to $\delta$ is a path homotopy from $\gamma$ to $\delta$, and hence $\gamma$ is path homotopic to $\delta$ in $S$. In particular, if $S = \mathbb{C}$, or if $S \subseteq \mathbb{R}$ satisfies the condition of (2) in the entry on straight-line homotopies ($u$, $w \in S$ and $u < y < w$ imply $y \in S$; every interval, $[0, 1]$ and $\mathbb{R}$ do), then the following hold.
   - (i) Any two paths in $S$ with the same initial point and the same terminal point are path homotopic in $S$.
   - (ii) If $x \in S$, every path in $S$ from $x$ to $x$ is path homotopic in $S$ to the constant path at $x$.
3. (Composition with a continuous function) If $f : X \to Y$ is continuous and $F$ is a path homotopy from $\gamma$ to $\delta$, then $f \circ F$ is a path homotopy from $f \circ \gamma$ to $f \circ \delta$. Hence if $\gamma$ is path homotopic to $\delta$, then $f \circ \gamma$ is path homotopic to $f \circ \delta$ in $Y$.
4. (Subspaces) Let $A \subseteq X$ and let $\gamma$, $\delta$ be paths in $A$ from $x$ to $y$ (by (5) of the entry on paths these are the same as paths in $X$ all of whose values lie in $A$). A function $F : [0, 1] \times [0, 1] \to X$ all of whose values lie in $A$ is a path homotopy in $X$ from $\gamma$ to $\delta$ exactly when the same set $F$, regarded as a function into $A$, is a path homotopy in $A$ from $\gamma$ to $\delta$. In particular, if $\gamma$ is path homotopic to $\delta$ in $A$, then also in $X$.
5. (Reverse paths) If $F$ is a path homotopy from $\gamma$ to $\delta$, then the function whose value at $(s, t)$ is $F(1 - s, t)$ is a path homotopy from $\gamma^-$ to $\delta^-$. Hence if $\gamma$ is path homotopic to $\delta$, then $\gamma^-$ is path homotopic to $\delta^-$.
6. (Elements of a path class) If $\gamma$ is a path in $X$ from $x$ to $y$, then every element of $[\gamma]$ is a path in $X$ from $x$ to $y$.
:::

## 직관

연속 경로를 실 한 가닥으로 보면, 경로 호모토피는 실의 두 끝을 핀으로 꽂아 둔 채 실을 공간 안에서 미끄러뜨려 다른 모양으로 옮기는 것입니다. 시각 $t$의 실의 모양이 연속 경로 $F_t$이고((1)), 두 끝은 어느 시각에도 $x$와 $y$에 머뭅니다(조건 (ii)). 핀이 없으면 실을 한쪽 끝으로 감아 들여 한 점으로 오므릴 수 있습니다. 실제로 연속 경로 $\gamma$에 대하여 $F(s, t) = \gamma\bigl((1 - t)s\bigr)$는 $\gamma$에서 $\gamma(0)$의 상수 연속 경로로의 호모토피입니다([[straight-line-homotopy|직선 호모토피]]의 (2)와 [[homotopy-of-maps]]의 (3)). 그래서 끝을 붙잡지 않으면 모든 연속 경로가 상수 연속 경로와 호모토픽이 되어 어느 쪽으로 돌아갔는지가 드러나지 않고, 끝을 붙잡아 두어야 "구멍을 어느 쪽으로 돌아갔는가" 같은 차이가 남을 수 있습니다.

공간이 선분을 늘 품으면 실을 곧게 당겨 옮기면 됩니다. 이것이 (2)의 직선 경로 호모토피이고, 두 끝점은 두 연속 경로가 같은 값을 주는 점이어서 [[straight-line-homotopy|직선 호모토피]]의 (3)에 의해 움직이지 않습니다. 그래서 복소평면 전체나 실수의 구간 안에서는 끝점이 같은 연속 경로가 모두 경로 호모토픽이고, 경로류는 끝점만으로 정해집니다.

경로류 $[\gamma]$는 $\gamma$와 경로 호모토픽인 연속 경로를 모두 모은 집합입니다. 이 단원의 '호모토피는 동치관계이다' 항목에서 경로 호모토픽이라는 관계가 동치관계임을 보이면, 경로류는 그 동치류가 되고 연속 경로 전체를 겹치지 않게 나눕니다.

## 성질의 증명

:::proof
아래에서 "호모토피 (1)의 (i)"처럼 쓴 것은 [[homotopy-of-maps]]의 번호이다. 두 함수가 같다는 것은 [[function]]의 "함수의 같음"에 따라 정의역이 같고 모든 점에서 값이 같다는 것으로 보인다.

**(1).** 경로 호모토피 $F$는 정의의 (i)에 의해 $\gamma$에서 $\delta$로의 호모토피이므로, 호모토피 (1)의 (i)을 $X$ 자리에 $[0, 1]$을 두고 쓰면 $F_t : [0, 1] \to X$는 연속, 곧 $X$의 연속 경로이고 $F_0 = \gamma$, $F_1 = \delta$이다. 정의의 (ii)에 의해 $F_t(0) = F(0, t) = x$이고 $F_t(1) = F(1, t) = y$이다.

**(2).** 가정에 의해 [[straight-line-homotopy|직선 호모토피]]의 (1) 또는 (2)를 $X$ 자리에 $[0, 1]$을, $f$, $g$ 자리에 $\gamma$, $\delta$를 두고 쓸 수 있고, 직선 호모토피 $F$는 $S$ 안에서 $\gamma$에서 $\delta$로의 호모토피이다. $\gamma(0) = x = \delta(0)$이므로 [[straight-line-homotopy|직선 호모토피]]의 (3)에 의해 모든 $t$에서 $F(0, t) = \gamma(0) = x$이고, 같은 방식으로 $F(1, t) = y$이다. 따라서 $F$는 경로 호모토피이고, 두 연속 경로는 시작점과 끝점이 같으므로 $\gamma$는 $S$에서 $\delta$와 경로 호모토픽이다.

$S = \mathbb{C}$이면 조건은 늘 성립한다([[straight-line-homotopy|직선 호모토피]]의 (1)). $S \subseteq \mathbb{R}$이 진술의 조건을 만족하면 [[straight-line-homotopy|직선 호모토피]]의 (2)에 의해 $a$, $b \in S$이고 $t \in [0, 1]$일 때 $(1 - t)a + tb \in S$이므로, $a = \gamma(s)$, $b = \delta(s)$로 두면 조건이 성립한다. 따라서 (i)이 성립한다. (ii)는 (i)에서 $\delta$를 $x$의 상수 연속 경로([[continuous-path]]의 (1))로 둔 것이다.

**(3).** 호모토피 (3)에 의해 $f \circ F$는 $f \circ \gamma$에서 $f \circ \delta$로의 호모토피이다. [[continuous-path]]의 (4)에 의해 $f \circ \gamma$와 $f \circ \delta$는 $f(x)$에서 $f(y)$로 가는 $Y$의 연속 경로이고, 모든 $t$에서 $(f \circ F)(0, t) = f(x)$, $(f \circ F)(1, t) = f(y)$이다.

**(4).** 호모토피 (5)를 $X$ 자리에 $[0, 1]$을, $Y$ 자리에 $X$를, $A$ 자리에 $A$를 두고 쓰면, $F$가 $X$에서 $\gamma$에서 $\delta$로의 호모토피인 것은 정확히 $A$로의 함수로 본 $F$가 $A$에서 호모토피일 때이다. 경로 호모토피의 조건 (ii)는 값에 관한 것이어서 두 쪽에서 같다. $\gamma$가 $A$에서 $\delta$와 경로 호모토픽이면, 그 경로 호모토피는 값이 모두 $A$에 속하므로 방금 본 것에 의해 $X$에서의 경로 호모토피이다.

**(5).** $i : [0, 1] \to [0, 1]$을 항등함수라 하면 [[continuous-map]]의 (1)에 의해 $i$는 $[0, 1]$의 연속 경로이므로, [[continuous-path]]의 (2)에 의해 $r = i^-$, 곧 $r(s) = 1 - s$인 함수 $r : [0, 1] \to [0, 1]$은 연속이다. $[0, 1] \times [0, 1]$의 두 사영을 $\pi_1$, $\pi_2$라 하면 [[maps-into-a-product]]의 (1)의 (i)에 의해 둘은 연속이고, 같은 항목의 (4)의 (i)을 $g_1 = r \circ \pi_1$, $g_2 = \pi_2$로 쓰면 $(s, t)$에서의 값이 $(1 - s, t)$인 함수 $\rho : [0, 1] \times [0, 1] \to [0, 1] \times [0, 1]$은 연속이다. 진술의 함수는 $G = F \circ \rho$이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. $G(s, 0) = F(1 - s, 0) = \gamma(1 - s) = \gamma^-(s)$이고 $G(s, 1) = \delta^-(s)$이다. [[real-number-arithmetic]]에 의해 $1 - 0 = 1$, $1 - 1 = 0$이므로 $G(0, t) = F(1, t) = y$이고 $G(1, t) = F(0, t) = x$이다. [[continuous-path]]의 (2)에 의해 $\gamma^-$와 $\delta^-$는 $y$에서 $x$로 가는 연속 경로이므로 $G$는 $\gamma^-$에서 $\delta^-$로의 경로 호모토피이다.

**(6).** $\delta \in [\gamma]$이면 $\delta$는 $X$의 연속 경로이고 $\gamma$와 경로 호모토픽이므로, 경로 호모토픽의 정의에 의해 $\delta(0) = \gamma(0) = x$이고 $\delta(1) = \gamma(1) = y$이다.
:::

## 예시와 반례

:::example[실수 위의 두 연속 경로]
$\gamma(s) = s$와 $\delta(s) = s^2$은 $0$에서 $1$로 가는 $\mathbb{R}$의 연속 경로이다. (2)에 의해 $F(s, t) = (1 - t)s + t s^2$은 $\gamma$에서 $\delta$로의 경로 호모토피이다. 실제로 $F(0, t) = 0$이고 $F(1, t) = (1 - t) + t = 1$이다. 시각 $t$의 단면 $F_t$는 $0$에서 $1$로 가는 연속 경로이고, $t$가 $0$에서 $1$로 갈수록 $s$의 값이 $s$에서 $s^2$으로 바뀐다. 따라서 $\delta \in [\gamma]$이다.
:::

:::example[밀착위상을 준 공간의 경로류]
$X$에 밀착위상을 주면 [[continuous-map]]의 (4)에 의해 $[0, 1] \times [0, 1]$에서 $X$로의 모든 함수는 연속이다. $\gamma$, $\delta$가 $x$에서 $y$로 가는 $X$의 연속 경로라 하자. $t = 0$이면 $F(s, t) = \gamma(s)$, $0 < t$이면 $s = 0$일 때 $x$, $0 < s$일 때 $\delta(s)$로 정한 함수 $F$를 보자. $F(s, 0) = \gamma(s)$이고, $t = 1$이면 $F(0, 1) = x = \delta(0)$, $0 < s$에서 $F(s, 1) = \delta(s)$이므로 $F(s, 1) = \delta(s)$이다. $F(0, t) = x$이고, $F(1, 0) = \gamma(1) = y$, $0 < t$이면 $F(1, t) = \delta(1) = y$이다. 따라서 $F$는 경로 호모토피이고, 같은 끝점을 갖는 두 연속 경로는 모두 경로 호모토픽이다. 곧 $x$에서 $y$로 가는 연속 경로 $\gamma$의 경로류 $[\gamma]$는 $x$에서 $y$로 가는 연속 경로 전체이다.
:::

:::counterexample[끝점을 붙잡지 않은 호모토피]
$X = \mathbb{R}$에서 $\gamma$를 $0$의 상수 연속 경로, $\delta$를 $1$의 상수 연속 경로라 하자. [[straight-line-homotopy|직선 호모토피]]의 (2)에 의해 $F(s, t) = t$는 $\gamma$에서 $\delta$로의 호모토피이다. 그러나 $\gamma(0) = 0 \ne 1 = \delta(0)$이므로 $\gamma$는 $\delta$와 경로 호모토픽이 아니다. 경로 호모토픽은 시작점과 끝점이 같아야 하고, 경로 호모토피는 두 끝을 움직이지 않는다. 연속 경로 사이의 호모토피와 경로 호모토피는 다른 관계이다.
:::

## 확인 질문

:::check[$\gamma$가 $x$에서 $y$로 가는 연속 경로이고 $x \ne y$일 때, $\gamma$의 경로류 $[\gamma]$에 $x$의 상수 연속 경로가 속하는가?]
속하지 않는다. (6)에 의해 $[\gamma]$의 원소는 모두 끝점이 $y$이고, $x$의 상수 연속 경로의 끝점은 $x \ne y$이다.
:::

:::check[$S = [0, 1]$에서 $0$에서 $0$으로 가는 연속 경로 $\gamma(s) = s(1 - s)$는 $0$의 상수 연속 경로와 $S$에서 경로 호모토픽인가?]
그렇다. $0 \le s \le 1$이면 $0 \le s(1 - s) \le 1$이므로 $\gamma$는 $[0, 1]$의 연속 경로이고, $\gamma(0) = \gamma(1) = 0$이다. $[0, 1]$은 구간이므로 (2)의 (ii)에 의해 $\gamma$는 $[0, 1]$에서 $0$의 상수 연속 경로와 경로 호모토픽이다. 직선 경로 호모토피는 $F(s, t) = (1 - t)s(1 - s)$이다.
:::
