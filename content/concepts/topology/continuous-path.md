---
title: 연속 경로
title_en: Paths in a Topological Space
aliases: [부분 연속 경로, subpath, 상수 연속 경로, 거꾸로 가는 연속 경로, 이은 연속 경로, 연속 경로의 이음, path, continuous path, reverse path, concatenation of paths]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 닫힌구간 [0, 1] 에서 위상공간으로 가는 연속함수를 연속 경로라 한다. 상수 연속 경로, 거꾸로 가는 연속 경로, 끝점과 시작점이 맞는 두 연속 경로를 이은 연속 경로가 다시 연속 경로라는 것과, 연속함수와의 합성, 부분집합 안의 연속 경로, 상이 연결이고 콤팩트라는 것, 다른 닫힌구간 위의 연속함수에서 연속 경로를 얻는 법, 부분 연속 경로를 보인다.
requires: [set, subset, set-operations, function, function-composition, image-and-preimage, preimage-and-set-operations, adding-or-removing-an-element, recursion-theorem, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, topological-space, closed-set, subspace-topology, continuous-map, composition-of-continuous-maps, subspace-and-continuity, standard-topology-on-reals, metric-subspace-topology, open-and-closed-sets-of-reals, homeomorphism-examples, pasting-lemma, connected-space, connected-subsets-of-reals, continuous-image-of-connected, compact-space, closed-interval-is-compact, continuous-image-of-compact]
sources:
  - ref: fuglede-basic-topology
    loc: "Paths and path-connectedness 절의 Definition (content/connectedness.tex:152–154); Connected components and path-connected components 절의 거꾸로 가는 경로와 이은 경로의 문단 (246–250); Definitions and first examples 절의 예 two-point-topologies (content/topological-spaces.tex:18–28), The subspace topology 절의 Remark pasting-closed (447–452); Introduction to homotopy theory 절의 Homotopy 소절의 상수 경로 e_x 와 재매개화 γ ∘ φ (content/homotopy.tex:88, 100, 133), The fundamental group 소절의 f ∘ (γ ⋆ γ′) 의 등식 (256–258); 연습문제 2.7 (content/exercises.tex:85)"
    checked: original
    note: "연속 경로의 정의는 출처 Definition(connectedness.tex:152–154: x 에서 y 로 가는 path 는 γ(0) = x, γ(1) = y 인 연속함수 γ : [0, 1] → X)과 같다. 출처는 이것을 path 라 부르고, 이 항목은 '연속 경로'라 부른다. (2)와 (3)의 식은 출처의 γ^{inv}(t) = γ(1 − t) 와 γ₁ ⋆ γ₂ (246–249)와 같은 함수이고, 이 항목은 기호를 γ⁻ 와 γ ∗ δ 로 쓴다. 출처는 γ^{inv} 의 연속을 'Then γ^{inv} is continuous' 라고만 적고(246), 이은 경로의 연속을 닫힌 조각판 붙이기 보조정리(Remark pasting-closed, topological-spaces.tex:447–452)를 [0, ½] 과 [½, 1] 에 쓰면 바로 나온다고 적는다(250). 이 항목은 재매개화하는 일차함수 1 − t, 2t, 2t − 1 의 연속과 공역을 [0, 1] 로 줄이는 단계, t = ½ 에서 두 식이 같아 함수가 하나로 정해진다는 단계를 써 넣었다. 출처 연습문제 2.7(exercises.tex:85)은 이은 경로의 연속을 수열로 하는 연속 판정으로 보이라고 하는데, 이 항목은 붙이기 보조정리를 쓴다. (1)의 상수 경로는 출처가 경로 성분의 반사성 증명(connectedness.tex:258)과 homotopy.tex:88 의 e_x 로 쓰는 것과 같은 함수이다. (8)의 부분 연속 경로는 출처가 homotopy.tex:133 에서 쓰는 γ_t(s) = γ(ts) 와 같은 꼴이다(a = 0, b = t 인 경우). (4)의 f ∘ (γ ∗ δ) = (f ∘ γ) ∗ (f ∘ δ) 는 출처가 기본군의 준동형을 보이는 곳에서 이은 경로의 정의로부터 바로 나온다고 적는 등식(homotopy.tex:256–258)과 같다. (2)와 (7)에서 연속 경로에 연속함수를 앞에 합성해 다시 연속 경로를 얻는 것은 출처가 homotopy.tex:100 에서 φ(0) = 0, φ(1) = 1 인 연속함수 φ : [0, 1] → [0, 1] 로 γ ∘ φ 를 만드는 것과 같은 발상이다. 예시 '밀착위상을 준 두 점 공간의 연속 경로'의 두 위상은 출처의 예 two-point-topologies(topological-spaces.tex:18–28)의 𝒯₁ 과 𝒯₄ 이다. (6)의 '상이 연결'은 출처가 Proposition path-connected-implies-connected 의 증명(connectedness.tex:160–162)에서 쓰는 단계와 같다."
  - ref: beck-first-course-complex-analysis
    loc: "Elementary Topology of the Plane 절의 Definition def_smooth 와 그 뒤 문단, source/sec_topologyintro.ptx:239–276, 322–331, 358–364"
    checked: original
    note: "이 출처는 ℂ 의 path 를 닫힌구간 [a, b] 위의 연속함수 γ : [a, b] → ℂ 로 정하고(239–250), 매개화가 닫힌 유계 구간 위에서 정의되고 연속이어야 한다고 적는다(322–331). (7)은 [a, b] 위의 연속함수를 [0, 1] 위의 연속 경로로 바꾸는 것이어서 이 정의와 이 항목의 정의를 잇는다. 출처는 'any path is connected' 라고 적고 증명은 위상수학의 준비가 더 필요하다고 미룬다(358–361). (6)의 '상이 연결'이 이것에 해당한다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 연습문제 2.6 의 n ≥ 1 오류를 원문 대조, 공집합의 경로연결 약속, 이음의 t = 1/2 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 닫힌집합은 [[closed-set]]의 것이며, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 부분공간 위상 $\mathcal{T}|_A$는 [[subspace-topology]]의 것이고, 연결 부분집합은 [[connected-space|연결공간]]의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이다. 닫힌구간 $[a, b]$는 [[interval]]의 것이고($a < b$일 때만 쓴다), $\mathbb{R}$에는 보통 위상([[standard-topology-on-reals]]의 (5))을, $\mathbb{R}$의 부분집합에는 그 부분공간 위상([[metric-subspace-topology]]의 (2))을 준다. 합성 $g \circ f$는 [[function-composition|함수의 합성]]의 것이고, 상 $f(A)$는 [[image-and-preimage|상과 역상]]의 것이다. $\tfrac{1}{2}$은 $2^{-1}$이다. 아래에서 $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$는 위상공간이다.

**연속 경로.** 연속함수 $\gamma : [0, 1] \to X$를 $X$의 **연속 경로**(path)라 한다. $\gamma(0)$을 $\gamma$의 **시작점**, $\gamma(1)$을 **끝점**이라 하고, $X$의 점 $x$, $y$에 대하여 $\gamma(0) = x$이고 $\gamma(1) = y$이면 $\gamma$를 **$x$에서 $y$로 가는 연속 경로**라 한다. 연속 경로 $\gamma$의 **상**은 $\gamma([0, 1]) = \{\gamma(t) : 0 \le t \le 1\}$이다. 문맥이 분명한 증명 안에서는 "연속 경로"를 "경로"로 줄여 쓴다.

**이름에 관하여.** 강의 '복소해석'의 "경로"는 "C¹ 경로"의 줄임으로, $a < b$인 닫힌구간 $[a, b]$에서 $\mathbb{C}$로 가는 연속미분가능한 함수이다. 이 강의의 연속 경로는 정의역이 늘 $[0, 1]$이고 공역이 위상공간이며 미분을 요구하지 않는다. 그래서 이 강의는 "경로"라는 말을 홀로 쓰지 않고 "연속 경로"라 쓴다. 아래 (2)의 기호 $\gamma^-$는 그 강의의 뒤집은 경로의 기호와 같고, 정의역이 $[0, 1]$일 때 두 식은 같은 $\gamma(1 - t)$이다.

다음이 성립한다.

1. (상수 연속 경로) $x \in X$이면 모든 $t \in [0, 1]$에서 값이 $x$인 함수 $[0, 1] \to X$는 $x$에서 $x$로 가는 연속 경로이고, 그 상은 $\{x\}$이다. 이것을 $x$의 **상수 연속 경로**라 한다.
2. (거꾸로 가는 연속 경로) $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로이면, $\gamma^-(t) = \gamma(1 - t)$로 정한 함수 $\gamma^- : [0, 1] \to X$는 $y$에서 $x$로 가는 연속 경로이다. $\gamma^-$의 상은 $\gamma$의 상과 같고 $(\gamma^-)^- = \gamma$이다. $\gamma^-$를 $\gamma$를 **거꾸로 가는 연속 경로**라 한다.
3. (이은 연속 경로) $\gamma$, $\delta$가 $X$의 연속 경로이고 $\gamma(1) = \delta(0)$이라 하자. 그러면
   $$
   \begin{aligned}
   (\gamma \ast \delta)(t) &= \gamma(2t) \\
   &\qquad (0 \le t \le \tfrac{1}{2}), \\
   (\gamma \ast \delta)(t) &= \delta(2t - 1) \\
   &\qquad (\tfrac{1}{2} \le t \le 1)
   \end{aligned}
   $$
   를 만족하는 함수 $\gamma \ast \delta : [0, 1] \to X$가 있고 하나뿐이다($t = \tfrac{1}{2}$에서 두 식의 값은 $\gamma(1) = \delta(0)$으로 같다). $\gamma \ast \delta$는 $\gamma(0)$에서 $\delta(1)$로 가는 연속 경로이고, 그 상은 $\gamma$의 상과 $\delta$의 상의 합집합이다. $\gamma \ast \delta$를 $\gamma$와 $\delta$를 **이은 연속 경로**라 한다. $\gamma(1) \ne \delta(0)$이면 $\gamma \ast \delta$는 정의하지 않는다.
4. (연속함수와의 합성) $f : X \to Y$가 연속이고 $\gamma$가 $x$에서 $y$로 가는 $X$의 연속 경로이면, $f \circ \gamma$는 $f(x)$에서 $f(y)$로 가는 $Y$의 연속 경로이고 그 상은 $f(\gamma([0, 1]))$이다. 또 $f \circ (\gamma^-) = (f \circ \gamma)^-$이고, $\delta$가 $X$의 연속 경로이며 $\gamma(1) = \delta(0)$이면 $f \circ (\gamma \ast \delta) = (f \circ \gamma) \ast (f \circ \delta)$이다.
5. (부분집합 안의 연속 경로) $A \subseteq X$이고 $A$에 부분공간 위상 $\mathcal{T}_X|_A$를 준다고 하자. 함수 $\gamma : [0, 1] \to X$의 값이 모두 $A$에 속하면 같은 집합 $\gamma$는 $[0, 1]$에서 $A$로의 함수이기도 하고, 이때 $\gamma$가 $X$의 연속 경로인 것은 정확히 $\gamma$가 $A$의 연속 경로일 때이다. 거꾸로 $A$의 연속 경로는 모두 이렇게 얻는다. 곧 $A$의 연속 경로는 정확히 상이 $A$의 부분집합인 $X$의 연속 경로이고, 시작점과 끝점은 어느 쪽으로 보아도 같다.
6. (상) $\gamma$가 $X$의 연속 경로이면 그 상 $\gamma([0, 1])$은 $X$의 공집합이 아닌 연결 부분집합이고 콤팩트 부분집합이다.
7. (다른 닫힌구간 위의 연속함수) $a < b$인 실수 $a$, $b$와 연속함수 $\varphi : [a, b] \to X$에 대하여, $\gamma(t) = \varphi(a + t(b - a))$로 정한 함수 $\gamma : [0, 1] \to X$는 $\varphi(a)$에서 $\varphi(b)$로 가는 연속 경로이고, 그 상은 $\varphi([a, b])$이다.
8. (부분 연속 경로) $\gamma$가 $X$의 연속 경로이고 $a$, $b$가 $[0, 1]$의 점이면, $s \in [0, 1]$에서의 값이 $\gamma((1 - s)a + sb)$인 함수 $[0, 1] \to X$는 $\gamma(a)$에서 $\gamma(b)$로 가는 연속 경로이고, 그 상은 $\gamma([0, 1])$의 부분집합이다. 특히 $0 \le a \le b \le 1$이면 모든 $s \in [0, 1]$에서 $a \le (1 - s)a + sb \le b$이다. 이것을 $\gamma$의 $a$에서 $b$까지의 **부분 연속 경로**라 한다.
:::

:::english
Topological spaces and open sets are as in the entry on topological spaces, closed sets as in the entry on closed sets, and continuity as in the entry on continuous maps between topological spaces. The subspace topology $\mathcal{T}|_A$ is as in the entry on the subspace topology, connected subsets as in the entry on connected spaces, and compact subsets as in the entry on compact spaces. The closed interval $[a, b]$ is as in the entry on intervals (used only when $a < b$); $\mathbb{R}$ carries the standard topology and subsets of $\mathbb{R}$ carry its subspace topology. The composite $g \circ f$ is as in the entry on composition of functions, and the image $f(A)$ is as in the entry on images and preimages. $\tfrac{1}{2}$ means $2^{-1}$. Below, $(X, \mathcal{T}_X)$ and $(Y, \mathcal{T}_Y)$ are topological spaces.

**Paths.** A continuous function $\gamma : [0, 1] \to X$ is called a **path** (continuous path) in $X$. $\gamma(0)$ is the **initial point** and $\gamma(1)$ the **terminal point** of $\gamma$; for points $x$, $y$ of $X$, if $\gamma(0) = x$ and $\gamma(1) = y$, then $\gamma$ is called a **path from $x$ to $y$**. The **image** of a path $\gamma$ is $\gamma([0, 1]) = \{\gamma(t) : 0 \le t \le 1\}$. Inside proofs where the context is clear, we shorten "continuous path" to "path".

**On the name.** In the course 'Complex Analysis', a "path" is short for a "C¹ path", a continuously differentiable function from a closed interval $[a, b]$ with $a < b$ into $\mathbb{C}$. A continuous path in this course always has domain $[0, 1]$, takes values in a topological space, and no differentiability is required. For this reason this course does not use the word "path" alone but says "continuous path". The notation $\gamma^-$ in (2) below is the same as the notation for the reversed path in that course, and when the domain is $[0, 1]$ the two formulas are the same $\gamma(1 - t)$.

The following hold.

1. (Constant paths) If $x \in X$, then the function $[0, 1] \to X$ whose value at every $t \in [0, 1]$ is $x$ is a path from $x$ to $x$, and its image is $\{x\}$. It is called the **constant path** at $x$.
2. (Reverse paths) If $\gamma$ is a path in $X$ from $x$ to $y$, then the function $\gamma^- : [0, 1] \to X$ defined by $\gamma^-(t) = \gamma(1 - t)$ is a path from $y$ to $x$. The image of $\gamma^-$ equals the image of $\gamma$, and $(\gamma^-)^- = \gamma$. $\gamma^-$ is called the **reverse** of $\gamma$.
3. (Concatenation) Let $\gamma$, $\delta$ be paths in $X$ with $\gamma(1) = \delta(0)$. Then there is exactly one function $\gamma \ast \delta : [0, 1] \to X$ satisfying
   $$
   \begin{aligned}
   (\gamma \ast \delta)(t) &= \gamma(2t) \\
   &\qquad (0 \le t \le \tfrac{1}{2}), \\
   (\gamma \ast \delta)(t) &= \delta(2t - 1) \\
   &\qquad (\tfrac{1}{2} \le t \le 1)
   \end{aligned}
   $$
   (at $t = \tfrac{1}{2}$ both formulas give $\gamma(1) = \delta(0)$). $\gamma \ast \delta$ is a path from $\gamma(0)$ to $\delta(1)$, and its image is the union of the images of $\gamma$ and $\delta$. $\gamma \ast \delta$ is called the **concatenation** of $\gamma$ and $\delta$. If $\gamma(1) \ne \delta(0)$, then $\gamma \ast \delta$ is not defined.
4. (Composition with continuous maps) If $f : X \to Y$ is continuous and $\gamma$ is a path in $X$ from $x$ to $y$, then $f \circ \gamma$ is a path in $Y$ from $f(x)$ to $f(y)$, and its image is $f(\gamma([0, 1]))$. Moreover $f \circ (\gamma^-) = (f \circ \gamma)^-$, and if $\delta$ is a path in $X$ with $\gamma(1) = \delta(0)$, then $f \circ (\gamma \ast \delta) = (f \circ \gamma) \ast (f \circ \delta)$.
5. (Paths in a subset) Let $A \subseteq X$ and give $A$ the subspace topology $\mathcal{T}_X|_A$. If all values of a function $\gamma : [0, 1] \to X$ lie in $A$, then the same set $\gamma$ is also a function from $[0, 1]$ to $A$, and $\gamma$ is a path in $X$ exactly when $\gamma$ is a path in $A$. Conversely, every path in $A$ arises in this way. That is, the paths in $A$ are exactly the paths in $X$ whose image is a subset of $A$, and the initial and terminal points are the same from either point of view.
6. (Images) If $\gamma$ is a path in $X$, then its image $\gamma([0, 1])$ is a nonempty connected subset of $X$ and a compact subset of $X$.
7. (Continuous functions on other closed intervals) For real numbers $a < b$ and a continuous function $\varphi : [a, b] \to X$, the function $\gamma : [0, 1] \to X$ defined by $\gamma(t) = \varphi(a + t(b - a))$ is a path from $\varphi(a)$ to $\varphi(b)$, and its image is $\varphi([a, b])$.
8. (Subpaths) If $\gamma$ is a path in $X$ and $a$, $b$ are points of $[0, 1]$, then the function $[0, 1] \to X$ whose value at $s \in [0, 1]$ is $\gamma((1 - s)a + sb)$ is a path from $\gamma(a)$ to $\gamma(b)$, and its image is a subset of $\gamma([0, 1])$. In particular, if $0 \le a \le b \le 1$, then $a \le (1 - s)a + sb \le b$ for all $s \in [0, 1]$. It is called the **subpath** of $\gamma$ from $a$ to $b$.
:::

## 직관

연속 경로는 시간 $0$에서 출발해 시간 $1$에 도착하는 여행을 공간 안에 그린 것입니다. 시각 $t$에 있는 곳이 $\gamma(t)$이고, 연속이라는 조건은 순간이동 없이 움직인다는 뜻입니다. 비유가 정의와 맞는 곳은 "출발 시각과 도착 시각이 늘 $0$과 $1$로 정해져 있다"는 것과 "가는 길에 멈추거나 되돌아가도 된다"는 것입니다. 정의는 $\gamma$가 단사이기를 요구하지 않으므로, 한 점에 머무르는 상수 연속 경로도 연속 경로입니다.

세 가지 조작이 연속 경로를 만듭니다. 제자리에 머무르기((1)), 같은 길을 거꾸로 걷기((2)), 그리고 한 여행이 끝난 곳에서 다음 여행을 시작해 두 배의 빠르기로 차례로 걷기((3))입니다. 이음에서 시간 $[0, 1]$을 반으로 나누어 앞 절반에 $\gamma$를, 뒤 절반에 $\delta$를 걷기 때문에 식에 $2t$와 $2t - 1$이 나옵니다. 두 조각 $[0, \tfrac{1}{2}]$과 $[\tfrac{1}{2}, 1]$은 닫힌집합이어서 위상수학 입문의 [[pasting-lemma|붙이기 보조정리]]의 닫힌 조각판으로 연속이 됩니다. 끝점과 시작점이 맞지 않으면 $t = \tfrac{1}{2}$에서 두 식이 다른 값을 주어 함수가 되지 않습니다.

(5)는 "어느 공간 안의 연속 경로인가"를 정리합니다. 부분집합 $A$ 안을 걷는 연속 경로는, $A$를 벗어나지 않는 $X$의 연속 경로와 같은 것입니다. (7)은 정의역이 $[0, 1]$이 아닌 연속함수를 시간의 눈금만 바꾸어 연속 경로로 다시 읽는 방법입니다.

## 성질의 증명

:::proof
아래에서 "부분공간 연속 (3)"처럼 쓴 것은 [[subspace-and-continuity]]의 번호이고, "순서 (2)의 (ii)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이다. 식으로 정한 함수가 함수라는 것은 [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수)에 의한다.

**준비: 일차함수를 닫힌구간으로 제한한 것.** $c$, $e$가 실수이고 $c \ne 0$이면 [[homeomorphism-examples]]의 (1)에 의해 $L(s) = cs + e$로 정한 $L : \mathbb{R} \to \mathbb{R}$는 위상동형사상이고, 특히 연속이다. $S$, $T$가 $\mathbb{R}$의 부분집합이고 모든 $s \in S$에서 $L(s) \in T$이면, 부분공간 연속 (2)에 의해 제한 $L|_S : S \to \mathbb{R}$는 연속이고, 부분공간 연속 (3)의 (i)에 의해 공역을 $T$로 줄인 함수 $S \to T$도 연속이다. 아래에서 이것을 "일차함수 $cs + e$를 $S$에서 $T$로의 함수로 본 것은 연속이다"라고 쓴다.

**(1).** [[continuous-map]]의 (2)에 의해 상수함수는 연속이다. 시작점과 끝점은 둘 다 $x$이다. $[0, 1]$은 공집합이 아니므로([[interval]]의 (3)에 의해 $0 \in [0, 1]$) 상은 $\{x\}$이다.

**(2).** $0 \le t \le 1$이면 $0 \le 1 - t \le 1$이다. 실제로 순서 (3)의 (i)에 의해 $t \le 1$은 $0 \le 1 - t$와 같고, 순서 (2)의 (ii)로 양변에 $t$를 더하면 $1 - t \le 1$은 $1 \le 1 + t$와, 다시 순서 (2)의 (ii)로 양변에서 $1$을 빼면 $0 \le t$와 같다. 순서 (5)의 (ii)와 (3)의 (ii)에 의해 $-1 < 0$이고 순서 (1)의 (i)에 의해 $-1 \ne 0$이므로 준비에 의해 일차함수 $(-1)t + 1 = 1 - t$를 $[0, 1]$에서 $[0, 1]$로의 함수로 본 $r$은 연속이다. $\gamma^- = \gamma \circ r$이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\gamma^-$는 연속이다. $\gamma^-(0) = \gamma(1) = y$이고 $\gamma^-(1) = \gamma(0) = x$이다.

$t \in [0, 1]$이면 $(\gamma^-)^-(t) = \gamma^-(1 - t) = \gamma(1 - (1 - t)) = \gamma(t)$이므로 정의역이 같고 값이 모두 같은 두 함수로서 $(\gamma^-)^- = \gamma$이다. 상: $\gamma^-(t) = \gamma(1 - t)$이고 $1 - t \in [0, 1]$이므로 $\gamma^-([0, 1]) \subseteq \gamma([0, 1])$이다. 거꾸로 $s \in [0, 1]$이면 $1 - s \in [0, 1]$이고 $\gamma(s) = \gamma(1 - (1 - s)) = \gamma^-(1 - s)$이므로 $\gamma([0, 1]) \subseteq \gamma^-([0, 1])$이다.

**(3).** $h_0 = \tfrac{1}{2}$로 두자. 순서 (5)의 (ii)에 의해 $0 < 1$이므로 순서 (8)에 의해 $0 < h_0 < 1$이다. 따라서 $A = [0, h_0]$와 $B = [h_0, 1]$은 닫힌구간이고, $[0, 1]$의 부분집합이다.

- $A \cup B = [0, 1]$이고 $A \cap B = \{h_0\}$. $t \in [0, 1]$이면 순서 (1)의 (iii)에 의해 $t \le h_0$이거나 $h_0 < t$이므로 $t \in A$이거나 $t \in B$이다. $t \in A \cap B$이면 $t \le h_0$이고 $h_0 \le t$이므로 순서 (1)의 (ii)에 의해 $t = h_0$이다. $h_0$은 $A$와 $B$에 모두 속한다.
- 두 일차함수. $t \in A$이면 순서 (4)의 (iii)에 의해 $0 \le 2t \le 2h_0 = 1$이다. $t \in B$이면 같은 방식으로 $1 \le 2t \le 2$이고, 순서 (2)의 (ii)에 의해 $0 \le 2t - 1 \le 1$이다. [[real-number-arithmetic]]의 (K7)에 의해 $2 \ne 0$이므로 준비에 의해 $2t$를 $A$에서 $[0, 1]$로의 함수로 본 $u$와, $2t - 1$을 $B$에서 $[0, 1]$로의 함수로 본 $v$는 연속이다. 여기서 $A$, $B$의 위상은 $\mathbb{R}$의 부분공간 위상이고, [[subspace-topology]]의 (4)에 의해 이것은 $[0, 1]$의 부분공간 위상과 같다.
- 함수가 하나로 정해진다. $g = \gamma \circ u : A \to X$, $h = \delta \circ v : B \to X$로 두면 $A \cap B = \{h_0\}$에서 $g(h_0) = \gamma(1)$, $h(h_0) = \delta(0)$이고 가정에 의해 둘은 같다. [[pasting-lemma]]의 (1)에 의해 $g \cup h$는 $[0, 1]$에서 $X$로의 함수이고 $(g \cup h)|_A = g$, $(g \cup h)|_B = h$이며, 이런 함수는 $g \cup h$ 하나뿐이다. 이것이 진술의 식을 만족하는 함수이므로 $\gamma \ast \delta = g \cup h$이다.
- 연속. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $g$와 $h$는 연속이다. [[open-and-closed-sets-of-reals]]의 (2)에 의해 $A$와 $B$는 보통 거리에서 닫힌집합이고, [[closed-set]]의 (6)과 [[standard-topology-on-reals]]의 (5)에 의해 보통 위상에서 닫힌집합이다. $A$, $B \subseteq [0, 1]$이므로 [[subspace-topology]]의 (3)의 (i)에 의해 둘은 $[0, 1]$에서 닫힌집합이다. [[pasting-lemma]]의 (3)에 의해 $\gamma \ast \delta$는 연속이다.
- 끝점과 상. $(\gamma \ast \delta)(0) = g(0) = \gamma(0)$이고 $(\gamma \ast \delta)(1) = h(1) = \delta(1)$이다. $u$는 전사이다: $s \in [0, 1]$이면 순서 (4)의 (iii)에 의해 $0 \le h_0 s \le h_0$이므로 $h_0 s \in A$이고 $u(h_0 s) = s$이다. 같은 방식으로 $s \in [0, 1]$이면 $h_0(s + 1) \in B$이고 $v(h_0(s + 1)) = s$이므로 $v$도 전사이다. 따라서 [[preimage-and-set-operations]]의 (1)의 (ii)와 (4)에 의해
  $$
  \begin{aligned}
  &(\gamma \ast \delta)([0, 1]) \\
  &\quad = (\gamma \ast \delta)(A) \cup (\gamma \ast \delta)(B) \\
  &\quad = g(A) \cup h(B) \\
  &\quad = \gamma(u(A)) \cup \delta(v(B)) \\
  &\quad = \gamma([0, 1]) \cup \delta([0, 1])
  \end{aligned}
  $$
  이다.

**(4).** [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $f \circ \gamma$는 연속이고, $(f \circ \gamma)(0) = f(x)$, $(f \circ \gamma)(1) = f(y)$이다. 상은 [[preimage-and-set-operations]]의 (4)에 의해 $(f \circ \gamma)([0, 1]) = f(\gamma([0, 1]))$이다. $t \in [0, 1]$이면 $(f \circ (\gamma^-))(t) = f(\gamma(1 - t)) = (f \circ \gamma)(1 - t) = (f \circ \gamma)^-(t)$이다. $\gamma(1) = \delta(0)$이면 $(f \circ \gamma)(1) = f(\delta(0)) = (f \circ \delta)(0)$이므로 $(f \circ \gamma) \ast (f \circ \delta)$가 정의되고, $t \le \tfrac{1}{2}$이면 두 함수의 값은 모두 $f(\gamma(2t))$, $\tfrac{1}{2} \le t$이면 모두 $f(\delta(2t - 1))$이다. 정의역이 같고 값이 모두 같으므로 두 함수는 같다.

**(5).** 부분공간 연속 (3)을 $Z = [0, 1]$, $Y = A$에 쓴다. 값이 모두 $A$에 속하는 $\gamma : [0, 1] \to X$에 대하여 같은 집합을 $A$로의 함수로 본 것이 연속인 것은 정확히 $\gamma : [0, 1] \to X$가 연속일 때이다((3)의 (i)). 거꾸로 $\beta : [0, 1] \to A$가 $A$의 연속 경로이면 $A \subseteq X$이므로 같은 집합 $\beta$는 값이 모두 $A$에 속하는 $[0, 1]$에서 $X$로의 함수이고, 방금 본 것에 의해 $X$의 연속 경로이다. 집합이 같으므로 $0$과 $1$에서의 값도 같다.

**(6).** [[interval]]의 (3)에 의해 $0 \in [0, 1]$이므로 $\gamma(0) \in \gamma([0, 1])$이고 상은 공집합이 아니다. [[connected-subsets-of-reals]]의 (2)에 의해 $[0, 1]$은 $\mathbb{R}$의 연결 부분집합, 곧 부분공간 위상으로 연결공간이므로 [[continuous-image-of-connected]]의 (1)에 의해 $\gamma([0, 1])$은 $X$의 연결 부분집합이다. [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)에 의해 $[0, 1]$은 콤팩트 공간이므로 [[continuous-image-of-compact]]의 (1)에 의해 $\gamma([0, 1])$은 $X$의 콤팩트 부분집합이다.

**(7).** $a < b$이므로 순서 (3)의 (i)에 의해 $0 < b - a$이고 $b - a \ne 0$이다. $0 \le t \le 1$이면 순서 (4)의 (iii)에 의해 $0 \le t(b - a) \le b - a$이고, 순서 (2)의 (ii)로 $a$를 더하면 $a \le a + t(b - a) \le b$이다. 준비에 의해 일차함수 $(b - a)t + a$를 $[0, 1]$에서 $[a, b]$로의 함수로 본 $w$는 연속이고, $\gamma = \varphi \circ w$는 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. $\gamma(0) = \varphi(a)$, $\gamma(1) = \varphi(b)$이다. $w$는 전사이다: $s \in [a, b]$이면 $0 \le s - a \le b - a$이고, [[order-properties-of-reals]]의 (6)의 (i)에 의해 $0 < (b - a)^{-1}$이므로 순서 (4)의 (iii)에 의해 $t = (s - a)(b - a)^{-1}$은 $0 \le t \le 1$을 만족하며 $w(t) = s$이다. 따라서 [[preimage-and-set-operations]]의 (4)에 의해 $\gamma([0, 1]) = \varphi(w([0, 1])) = \varphi([a, b])$이다.

**(8).** [[real-number-arithmetic]]의 법칙으로 $(1 - s)a + sb = a + s(b - a)$이다. $s \in [0, 1]$에서 이 값이 $[0, 1]$에 드는 것을 보인다. 순서 (1)의 (iv)에 의해 $a \le b$이거나 $b \le a$이다. $a \le b$이면 순서 (3)의 (i)에 의해 $0 \le b - a$이고, 순서 (4)의 (iii)에 의해 $0 \le s(b - a) \le b - a$이므로 순서 (2)의 (ii)로 $a$를 더해 $a \le a + s(b - a) \le b$이다. $b \le a$이면 $a + s(b - a) = b + (1 - s)(a - b)$이고, (2)의 증명에서 본 것처럼 $0 \le 1 - s \le 1$이므로 같은 방식으로 $b \le b + (1 - s)(a - b) \le a$이다. 어느 경우든 값은 $[0, 1]$에 드는 두 수 $a$, $b$ 사이에 있으므로 순서 (1)의 (v)에 의해 $0$ 이상이고 $1$ 이하이다. 이 값을 $[0, 1]$에서 $[0, 1]$로의 함수로 본 것을 $m$이라 하자. $a = b$이면 $m$은 상수함수이므로 [[continuous-map]]의 (2)에 의해 연속이고, $a \ne b$이면 [[real-number-arithmetic]]의 (K12)의 (v)에 의해 $b - a \ne 0$이므로 준비에 의해 일차함수 $(b - a)s + a$인 $m$은 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\gamma \circ m$은 연속이고, $(\gamma \circ m)(0) = \gamma(a)$, $(\gamma \circ m)(1) = \gamma(b)$이다. [[preimage-and-set-operations]]의 (4)와 (7)에 의해 그 상은 $\gamma(m([0, 1])) \subseteq \gamma([0, 1])$이다.
:::

## 예시와 반례

:::example[밀착위상을 준 두 점 공간의 연속 경로]
$a \ne b$이고 $X = \{a, b\}$에 밀착위상 $\{\emptyset, X\}$를 줍시다. $0 \le t < 1$이면 $\gamma(t) = a$, $\gamma(1) = b$인 함수 $\gamma : [0, 1] \to X$는 [[continuous-map]]의 (4)에 의해 연속이므로 $a$에서 $b$로 가는 연속 경로입니다. 값이 $t = 1$에서 갑자기 바뀌어도 공역의 열린집합이 $\emptyset$과 $X$뿐이어서 연속입니다. 같은 함수를 이산위상 $\mathscr{P}(X)$를 준 $X$로의 함수로 보면 $\gamma^{-1}(\{b\}) = \{1\}$이 $[0, 1]$에서 열려 있지 않으므로 연속 경로가 아닙니다. $\{1\}$이 열려 있다면 $1 \in I$이고 $I \cap [0, 1] \subseteq \{1\}$인 열린구간 $I = (c, e)$가 있어야 하는데([[metric-subspace-topology]]의 (3)), $m = \max\{c, \tfrac{1}{2}\}$로 두면 $c < 1$이고 $\tfrac{1}{2} < 1$이므로 $m < 1$이고, $c \le m$이며 $\tfrac{1}{2} \le m$입니다([[absolute-value]]의 (10)). [[order-properties-of-reals]]의 (8)에 의해 $m < \tfrac{m + 1}{2} < 1$이므로 $\tfrac{m + 1}{2}$은 $I \cap [0, 1]$에 들고 $1$이 아니어서 모순입니다.
:::

:::example[구간 위에서 걷는 연속 경로와 그 이음]
$\mathbb{R}$에서 $\gamma(t) = 2t$와 $\delta(t) = 2 + t$로 정한 $\gamma, \delta : [0, 1] \to \mathbb{R}$는 [[homeomorphism-examples]]의 (1)과 [[subspace-and-continuity]]의 (2)에 의해 연속 경로이고, $\gamma$는 $0$에서 $2$로, $\delta$는 $2$에서 $3$으로 갑니다. $\gamma(1) = 2 = \delta(0)$이므로 이은 연속 경로가 있고, $0 \le t \le \tfrac{1}{2}$이면 $(\gamma \ast \delta)(t) = 4t$, $\tfrac{1}{2} \le t \le 1$이면 $(\gamma \ast \delta)(t) = 2 + (2t - 1) = 2t + 1$입니다. $t = \tfrac{1}{2}$에서 두 식은 모두 $2$입니다. 상은 $[0, 2] \cup [2, 3] = [0, 3]$입니다. 앞 절반에서는 빠르기 $4$로, 뒤 절반에서는 빠르기 $2$로 움직이므로 이은 연속 경로는 일정한 빠르기로 걷지 않습니다.
:::

:::counterexample[끝점과 시작점이 맞지 않는 두 연속 경로]
$\mathbb{R}$에서 $\gamma$를 $0$의 상수 연속 경로, $\delta$를 $1$의 상수 연속 경로라 합시다. $\gamma(1) = 0 \ne 1 = \delta(0)$이므로 (3)의 식은 $t = \tfrac{1}{2}$에서 $\gamma(1) = 0$과 $\delta(0) = 1$의 두 값을 요구하고, 이런 함수는 없습니다. 앞 조각을 $0 \le t < \tfrac{1}{2}$로 줄여 값을 하나로 정해도, $\{0, 1\}$이 연결이 아니므로([[connected-subsets-of-reals]]의 (1)) (6)에 의해 그 함수는 연속 경로가 아닙니다.
:::

## 확인 질문

:::check[$\gamma$가 $x$에서 $y$로 가는 연속 경로일 때 $\gamma \ast \gamma^-$와 $\gamma^- \ast \gamma$는 정의되는가? 정의되면 시작점과 끝점은 무엇인가?]
둘 다 정의됩니다. $\gamma(1) = y = \gamma^-(0)$이므로 $\gamma \ast \gamma^-$가 정의되고, (3)에 의해 $\gamma(0) = x$에서 $\gamma^-(1) = x$로 가는 연속 경로입니다. $\gamma^-(1) = x = \gamma(0)$이므로 $\gamma^- \ast \gamma$도 정의되고 $y$에서 $y$로 갑니다. 두 경로의 상은 (2)와 (3)에 의해 모두 $\gamma$의 상입니다. 그래도 $\gamma \ast \gamma^-$는 일반적으로 $x$의 상수 연속 경로와 같은 함수가 아닙니다. 예컨대 $\mathbb{R}$에서 $\gamma(t) = t$이면 $(\gamma \ast \gamma^-)(\tfrac{1}{2}) = \gamma(1) = 1 \ne 0$입니다.
:::

:::check[$\mathbb{R}$의 부분집합 $A = \{x \in \mathbb{R} : 0 < x\}$에서 $\gamma(t) = 1 + t$는 $A$의 연속 경로인가?]
그렇습니다. $\gamma(t) = 1 + t$로 정한 $\gamma : [0, 1] \to \mathbb{R}$는 [[homeomorphism-examples]]의 (1)과 [[subspace-and-continuity]]의 (2)에 의해 연속이므로 $\mathbb{R}$의 연속 경로입니다. $0 \le t$이면 $0 < 1 \le 1 + t$([[order-properties-of-reals]]의 (5)의 (ii)와 (2)의 (ii))이므로 모든 값이 $A$에 속하고, (5)에 의해 $\gamma$는 $1$에서 $2$로 가는 $A$의 연속 경로입니다.
:::
