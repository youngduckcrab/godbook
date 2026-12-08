---
title: 들어올림 대응
title_en: Lifting Correspondence
aliases: [들어올림 대응과 유도 준동형의 단사, 끝점 대응, lifting correspondence, endpoint map of lifts]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 피복 사상 p 와 섬유의 점 y₀ 이 주어지면, 밑점에서의 닫힌 연속 경로의 경로류에 y₀ 에서 시작하는 들어올림의 끝점을 대응시키는 함수가 기본군에서 섬유로 잘 정의된다. 피복 공간이 경로연결이면 이 함수는 전사이고, 피복 공간의 기본군이 원소 하나뿐이면 단사이다. p 가 유도하는 준동형은 늘 단사이고, 그 상은 들어올림이 다시 닫힌 연속 경로가 되는 경로류 전체이다.
requires: [set, function, function-composition, injective-surjective-bijective, image-and-preimage, group, group-homomorphism, interval, topological-space, topology-examples, continuous-map, product-topology, continuous-path, path-connected-space, path-connected-subsets-of-reals, path-homotopy, homotopy-is-an-equivalence-relation, groupoid-laws-for-paths, fundamental-group, induced-homomorphism, unit-circle-parametrization, circle-from-interval, covering-map, exponential-covering-of-circle, path-lifting, homotopy-lifting]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres 절의 lifting correspondence 의 정의, content/homotopy.tex:351–355; Proposition lifting-correspondence-props 와 그 증명, content/homotopy.tex:357–369; Example euclidean-path-homotopy, content/homotopy.tex:51–62"
    checked: original
    note: "출처는 피복 사상 p : E → B, p(e) = b 인 점 e 에 대하여 φ_e([γ]) = γ̃(1)(γ̃ 는 γ̃(0) = e 인 γ 의 lifting)로 정한 φ_e : π₁(B, b) → p⁻¹({b}) 를 lifting correspondence 라 부르고, 호모토피 들어올림으로 잘 정의됨을 보인다(355). 이것이 정의와 (1)이다. 출처 Proposition lifting-correspondence-props 는 E 가 경로연결이면 φ_e 가 전사이고 E 가 simply-connected 이면 전단사라는 것이다. 출처의 simply-connected 는 경로연결이고 π₁ 의 원소가 하나뿐인 것이다(228). 이 항목은 단사에 쓰이는 가정만 떼어 (3)을 'π₁(Y, y₀) 의 원소가 하나뿐이면 φ_{y₀} 은 단사이다'로 두고, 두 가정을 합친 (4)가 출처의 둘째 문장이다. (2)와 (3)의 증명은 출처의 증명(362–368)과 같은 길이다: 전사는 e 에서 점으로 가는 연속 경로를 p 로 내린 것으로, 단사는 γ̃ ∗ (γ̃′)⁻ 이 상수 연속 경로와 경로 호모토픽이라는 것과 경로류의 곱의 계산으로 γ̃ 와 γ̃′ 이 경로 호모토픽임을 얻고 p 를 합성한다. 출처는 (5)–(7)을 명제로 진술하지 않는다. 출처는 이 명제를 바로 다음의 Theorem fundamental-group-of-spheres 의 n = 1 증명(372–384)에서 p : ℝ → S¹, e = 0 에 쓰며, φ_e([γ_m]) = m 을 γ_m 의 들어올림 t 에서 mt 로 얻는다. 예시 '$e$를 통한 들어올림 대응'이 이것과 같은 계산이다. 같은 증명(383)은 γ_n 을 m 에서 들어올린 m + γ̃_n 과 γ̃_m 을 이어 φ_e([γ_m ⋆ γ_n]) = m + n 을 얻는데, 이것은 (7)을 그 경우에 쓴 계산이다. 그 증명의 379 줄의 'Since φ_e was a projection' 의 projection 은 bijection 이어야 한다. 예시 '$e$를 통한 들어올림 대응'이 쓰는 π₁(ℝ, 0) 의 원소가 하나뿐이라는 것은 출처 Example euclidean-path-homotopy(homotopy.tex:51–62)가 ℝⁿ 에서 모든 닫힌 경로가 null-homotopic 이라고 적는 것과 같은 내용이다. 출처 연습문제(content/exercises.tex:152)는 π₁(ℝPⁿ) 을 구하며 사영 Sⁿ → ℝPⁿ 이 피복 사상임을 보이라는 힌트를 준다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Corollary 2.7, pp. 6–7; Definition 2.8, p. 7; Corollary 2.9, p. 7; Lemma 2.11, p. 7"
    checked: original
    note: "출처 Corollary 2.7 (1)은 들어올림의 끝점을 적어 오른쪽 작용 p⁻¹(x₀) × π₁(X, x₀) → p⁻¹(x₀), y · [u] = ũ_y(1)(ũ_y 는 y 에서 시작하는 u 의 들어올림)을 정한다. 이 항목의 φ_{y₀}(a) 는 y₀ · a 이다. 출처 Definition 2.8 의 약속 F(p)(uv) = F(p)(v) ∘ F(p)(u) 를 y₀ 에 적으면 y₀ · (ab) = (y₀ · a) · b 이고, 이것이 (7)이다. 출처 Corollary 2.7 (2)는 p_* : π₁(Y, y₀) → π₁(X, x₀) 가 단사이고 그 상이 y₀ 에서의 닫힌 연속 경로로 들어올려지는 x₀ 에서의 닫힌 연속 경로 전체라는 것이다. 이것이 (5)와 (6)이다. 출처 Corollary 2.9 의 마지막 문장도 같은 것을 적는다. 출처 Corollary 2.7 (2)의 첫 줄은 피복 사상을 'p : X → Y' 로 적지만 같은 따름정리의 머리에서는 p : Y → X 이고, 'subbgroup', 'lloft' 는 subgroup, lift 의 오식이다. 출처 Lemma 2.11 의 머리도 피복 사상을 'p : X → Y' 로 적지만 본문은 Y 를 피복 공간으로 읽어야 뜻이 맞는다. 출처 Lemma 2.11 (1)은 바탕 공간이 경로연결일 때 피복 공간이 경로연결인 것과 기본군이 섬유에 추이적으로 작용하는 것이 같다는 것이다. 작용이 추이적이면 y₀ 의 궤도가 섬유 전체이므로 φ_{y₀} 는 전사이고, (2)는 바탕 공간에 가정을 두지 않은 그 한 방향을 φ_{y₀} 하나로 적은 것이다. 출처 Lemma 2.11 (2)는 두 공간이 경로연결일 때 p⁻¹(x₀) 가 π₁(Y, y₀) 에 대한 π₁(X, x₀) 의 오른쪽 잉여류와 전단사로 대응한다는 것이고, 피복 공간의 기본군이 원소 하나뿐인 경우가 (4)이다. 출처는 Theorem 3.1 의 증명(p. 8)에서 ℝ 이 simply connected 이고 섬유 p⁻¹(1) 이 ℤ 라는 것과 u_n(t) = nt 로 이 대응을 원에 쓴다. 예시 '$e$를 통한 들어올림 대응'이 이것과 같은 계산이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
피복 사상, 섬유 $p^{-1}(\{x_0\})$, 들어올림은 [[covering-map|피복 사상]]의 것이고, $y_0$에서 시작하는 들어올림은 [[path-lifting|경로 들어올림]]의 (1)의 것이다. 연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy|경로 호모토피와 경로류]]의 것이다. 기본군 $\pi_1(X, x_0)$과 닫힌 연속 경로는 [[fundamental-group]]의 것이고, 유도 준동형 $p_*$는 [[induced-homomorphism]]의 것이다. 경로연결은 [[path-connected-space|경로연결 공간]]의 것이고, 단사, 전사, 전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다.

아래에서 $p : Y \to X$는 피복 사상이고, $y_0 \in Y$이며, $x_0 = p(y_0)$이다.

**들어올림 대응.** $x_0$에서의 닫힌 연속 경로 $\gamma$에 대하여 $\tilde\gamma$를 $y_0$에서 시작하는 $\gamma$의 들어올림이라 할 때
$$
\phi_{y_0}([\gamma]) = \tilde\gamma(1)
$$
로 정한 함수 $\phi_{y_0} : \pi_1(X, x_0) \to p^{-1}(\{x_0\})$를 ($y_0$에서의) **들어올림 대응**(lifting correspondence)이라 한다. 아래 (1)이 이 식이 함수를 정한다는 것을 말한다.

**기호에 관하여.** $\phi_{y_0}$의 글자 $\phi$는 강의 '정수론 입문'의 오일러 피 함수 $\varphi(n)$과 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 함수 $\varphi_1$, $\varphi_2$, $\varphi_3$의 글자 $\varphi$와 다른 꼴이다. 이 강의에서 $\phi_{y_0}$은 늘 아래첨자에 피복 공간의 점을 적고 기본군의 원소에만 쓴다.

다음이 성립한다.

1. (잘 정의된다) $a \in \pi_1(X, x_0)$이면 $a$의 원소 $\gamma$를 어떻게 골라도 $y_0$에서 시작하는 $\gamma$의 들어올림의 끝점은 같고, 그 점은 $p^{-1}(\{x_0\})$에 든다.
2. (경로연결이면 전사) $Y$가 경로연결이면 $\phi_{y_0}$은 전사이다. 자세히는, $q \in p^{-1}(\{x_0\})$이고 $\sigma$가 $y_0$에서 $q$로 가는 $Y$의 연속 경로이면 $p \circ \sigma$는 $x_0$에서의 닫힌 연속 경로이고 $\phi_{y_0}([p \circ \sigma]) = q$이다.
3. (기본군이 원소 하나이면 단사) $\pi_1(Y, y_0)$의 원소가 하나뿐이면 $\phi_{y_0}$은 단사이다.
4. (전단사) $Y$가 경로연결이고 $\pi_1(Y, y_0)$의 원소가 하나뿐이면 $\phi_{y_0}$은 전단사이다.
5. (유도 준동형은 단사) $p_* : \pi_1(Y, y_0) \to \pi_1(X, x_0)$는 단사인 준동형이다. 자세히는, $\sigma$, $\tau$가 $y_0$에서의 닫힌 연속 경로이고 $p \circ \sigma$가 $p \circ \tau$와 경로 호모토픽이면 $\sigma$는 $Y$에서 $\tau$와 경로 호모토픽이다.
6. (유도 준동형의 상) $\gamma$가 $x_0$에서의 닫힌 연속 경로이고 $\tilde\gamma$가 $y_0$에서 시작하는 $\gamma$의 들어올림이라 하자. $[\gamma]$가 $p_*$의 상 $p_*(\pi_1(Y, y_0))$에 드는 것은 정확히 $\tilde\gamma(1) = y_0$일 때, 곧 $\tilde\gamma$가 $y_0$에서의 닫힌 연속 경로일 때이다. 그때 $p_*([\tilde\gamma]) = [\gamma]$이다. 다르게 말하면 $p_*$의 상은 $\phi_{y_0}(a) = y_0$인 $a \in \pi_1(X, x_0)$ 전체의 집합이다.
7. (곱의 대응) $a = [\gamma]$, $b = [\delta]$가 $\pi_1(X, x_0)$의 원소이면, $\phi_{y_0}(ab)$는 $\phi_{y_0}(a)$에서 시작하는 $\delta$의 들어올림의 끝점이다.
:::

:::english
Covering maps, the fibre $p^{-1}(\{x_0\})$ and lifts are as in the entry on covering maps, and the lift starting at $y_0$ is as in (1) of the entry on path lifting. Paths (continuous paths), constant paths, the reverse path $\gamma^-$ and the concatenation $\gamma \ast \delta$ are as in the entry on paths in a topological space, and "path homotopic" and the path class $[\gamma]$ are as in the entry on path homotopy and path classes. The fundamental group $\pi_1(X, x_0)$ and loops are as in the entry on the fundamental group, and the induced homomorphism $p_*$ is as in the entry on induced homomorphisms. Path-connectedness is as in the entry on path-connected spaces, and injective, surjective and bijective are as in the entry on those words.

Below, $p : Y \to X$ is a covering map, $y_0 \in Y$ and $x_0 = p(y_0)$.

**Lifting correspondence.** For a loop $\gamma$ based at $x_0$, let $\tilde\gamma$ be the lift of $\gamma$ starting at $y_0$. The function $\phi_{y_0} : \pi_1(X, x_0) \to p^{-1}(\{x_0\})$ given by
$$
\phi_{y_0}([\gamma]) = \tilde\gamma(1)
$$
is called the **lifting correspondence** (at $y_0$). Item (1) below says that this formula defines a function.

**On notation.** The letter $\phi$ in $\phi_{y_0}$ is a different glyph from the letter $\varphi$ of Euler's phi function $\varphi(n)$ in the course on elementary number theory and of the functions $\varphi_1$, $\varphi_2$, $\varphi_3$ in the entry on products of path classes and the groupoid laws. In this course $\phi_{y_0}$ always carries a point of the covering space as subscript and is applied only to elements of a fundamental group.

The following hold.

1. (Well defined) If $a \in \pi_1(X, x_0)$, then the endpoint of the lift starting at $y_0$ of an element $\gamma$ of $a$ does not depend on the choice of $\gamma$, and that point lies in $p^{-1}(\{x_0\})$.
2. (Surjective if path-connected) If $Y$ is path-connected, then $\phi_{y_0}$ is surjective. More precisely, if $q \in p^{-1}(\{x_0\})$ and $\sigma$ is a path in $Y$ from $y_0$ to $q$, then $p \circ \sigma$ is a loop based at $x_0$ and $\phi_{y_0}([p \circ \sigma]) = q$.
3. (Injective if the fundamental group has one element) If $\pi_1(Y, y_0)$ has exactly one element, then $\phi_{y_0}$ is injective.
4. (Bijective) If $Y$ is path-connected and $\pi_1(Y, y_0)$ has exactly one element, then $\phi_{y_0}$ is bijective.
5. (The induced homomorphism is injective) $p_* : \pi_1(Y, y_0) \to \pi_1(X, x_0)$ is an injective homomorphism. More precisely, if $\sigma$, $\tau$ are loops based at $y_0$ and $p \circ \sigma$ is path homotopic to $p \circ \tau$, then $\sigma$ is path homotopic to $\tau$ in $Y$.
6. (Image of the induced homomorphism) Let $\gamma$ be a loop based at $x_0$ and let $\tilde\gamma$ be the lift of $\gamma$ starting at $y_0$. Then $[\gamma]$ lies in the image $p_*(\pi_1(Y, y_0))$ exactly when $\tilde\gamma(1) = y_0$, that is, when $\tilde\gamma$ is a loop based at $y_0$. In that case $p_*([\tilde\gamma]) = [\gamma]$. In other words, the image of $p_*$ is the set of all $a \in \pi_1(X, x_0)$ with $\phi_{y_0}(a) = y_0$.
7. (Products) If $a = [\gamma]$ and $b = [\delta]$ are elements of $\pi_1(X, x_0)$, then $\phi_{y_0}(ab)$ is the endpoint of the lift of $\delta$ starting at $\phi_{y_0}(a)$.
:::

## 직관

$x_0$에서의 닫힌 연속 경로를 $y_0$에서부터 위층으로 따라 걸으면, 아래에서는 출발점으로 돌아왔어도 위에서는 $x_0$ 위에 놓인 다른 점에 도착할 수 있습니다. 도착점은 $x_0$ 위의 점, 곧 섬유 $p^{-1}(\{x_0\})$의 점입니다. 닫힌 연속 경로를 두 끝을 붙잡은 채 연속으로 바꾸어도 도착점은 변하지 않으므로(호모토피 들어올림), 도착점은 경로류만으로 정해집니다. 이것이 들어올림 대응 $\phi_{y_0}$입니다.

위층에서 $y_0$과 섬유의 점 $q$를 잇는 연속 경로가 있으면 그것을 아래로 내린 것이 $q$에 도착하는 닫힌 연속 경로이므로, 위층이 경로연결이면 모든 도착점이 실제로 나옵니다. 두 닫힌 연속 경로가 같은 점에 도착하면 위층의 두 들어올림은 끝점이 같고, 위층에서 닫힌 연속 경로가 모두 오므라든다면 두 들어올림을 서로 이어 붙이는 호모토피를 위에서 만들어 아래로 내릴 수 있습니다. 그래서 위층의 기본군이 원소 하나이면 도착점이 같은 두 경로류는 같은 경로류입니다.

들어올림 대응은 아래 공간의 기본군을 위층의 섬유라는 집합으로 옮깁니다. 위층의 기본군이 원소 하나이고 위층이 경로연결이면 그 옮김이 전단사여서, 아래 공간의 기본군의 원소가 섬유의 점과 하나씩 짝지어집니다. 실직선 $\mathbb{R}$을 원 $\mathbb{T}$에 감는 $e$에서는 섬유가 정수 전체입니다(예시 '$e$를 통한 들어올림 대응').

$p_*$가 단사라는 것은 위층의 닫힌 연속 경로가 아래로 내려서 오므라들면 위에서도 이미 오므라든다는 말입니다. 아래의 호모토피를 위로 들어올리면 되기 때문입니다.

## 증명

:::idea
(1)은 호모토피 들어올림의 (3)의 (iii)이다. (2)는 위층의 연속 경로 $\sigma$가 $p \circ \sigma$의 들어올림이라는 것(경로 들어올림의 (5))이다. (3)은 끝점이 같은 두 들어올림 $\tilde\gamma$, $\tilde\delta$로 $y_0$에서의 닫힌 연속 경로 $\tilde\gamma \ast \tilde\delta^-$를 만들고, 그것이 상수 연속 경로와 경로 호모토픽이라는 것에서 경로류의 계산으로 $[\tilde\gamma] = [\tilde\delta]$를 얻은 뒤 $p$를 합성한다. (5)는 $\sigma$, $\tau$가 $p \circ \sigma$, $p \circ \tau$의 들어올림이라는 것과 호모토피 들어올림의 (3)의 (iii)이다. (6)과 (7)은 (1), (5)와 경로 들어올림의 (2), (5)에서 나온다.
:::

:::hint
(3)에서 $\tilde\gamma$와 $\tilde\delta$는 $y_0$에서 같은 점 $q$로 가는 연속 경로입니다. $[\tilde\gamma] = [\tilde\gamma][c_q] = [\tilde\gamma]\bigl([\tilde\delta^-][\tilde\delta]\bigr)$로 시작해 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 (3)과 (4)를 쓰십시오. 여기서 $c_q$는 $q$의 상수 연속 경로입니다.
:::

:::proof
아래에서 "들어올림 (5)"는 [[path-lifting|경로 들어올림]]의 번호, "호모토피 들어올림 (3)"은 [[homotopy-lifting|호모토피 들어올림]]의 번호, "군양 (4)"는 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 번호, "기본군 (1)"은 [[fundamental-group]]의 번호, "동치 (5)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계]]의 번호이다. $x_0$에서의 닫힌 연속 경로 $\gamma$에 대하여 $\tilde\gamma$는 늘 $y_0$에서 시작하는 $\gamma$의 들어올림이다(들어올림 (1)에 의해 있고 하나뿐이다). $c_y$는 점 $y$의 상수 연속 경로이다.

**(1).** $a \in \pi_1(X, x_0)$이라 하자. 기본군 (1)에 의해 $a$는 공집합이 아니고 그 원소는 모두 $x_0$에서의 닫힌 연속 경로이다. $\gamma \in a$이면 $p(\tilde\gamma(1)) = \gamma(1) = x_0$이므로 $\tilde\gamma(1) \in p^{-1}(\{x_0\})$이다. $\gamma, \delta \in a$이면 기본군 (1)에 의해 $[\gamma] = a = [\delta]$이므로 $\gamma$는 $\delta$와 경로 호모토픽이다. 둘은 $x_0$에서 $x_0$으로 가는 연속 경로이므로 호모토피 들어올림 (3)의 (iii)에 의해 $\tilde\gamma(1) = \tilde\delta(1)$이다. 따라서 $\phi_{y_0}(a)$는 $a$의 원소를 어떻게 골라도 같은 점으로 정해진다.

**(2).** $q \in p^{-1}(\{x_0\})$이고 $\sigma$가 $y_0$에서 $q$로 가는 $Y$의 연속 경로라 하자. [[continuous-path]]의 (4)에 의해 $p \circ \sigma$는 $p(y_0) = x_0$에서 $p(q) = x_0$으로 가는 $X$의 연속 경로, 곧 $x_0$에서의 닫힌 연속 경로이다. 들어올림 (5)에 의해 $\sigma$는 $\sigma(0) = y_0$에서 시작하는 $p \circ \sigma$의 들어올림이므로 $\phi_{y_0}([p \circ \sigma]) = \sigma(1) = q$이다. $Y$가 경로연결이면 [[path-connected-space|경로연결 공간]]의 정의에 의해 섬유의 모든 점 $q$에 대하여 $y_0$에서 $q$로 가는 연속 경로가 있으므로 $\phi_{y_0}$은 전사이다.

**(3).** $\pi_1(Y, y_0)$의 원소가 하나뿐이라 하고, $a = [\gamma]$, $b = [\delta]$가 $\pi_1(X, x_0)$의 원소이며 $\phi_{y_0}(a) = \phi_{y_0}(b)$라 하자. (1)에 의해 $\tilde\gamma(1) = \tilde\delta(1)$이고, 이 점을 $q$라 한다. 곧 $\tilde\gamma$와 $\tilde\delta$는 $y_0$에서 $q$로 가는 $Y$의 연속 경로이다. [[continuous-path]]의 (2)에 의해 $\tilde\delta^-$는 $q$에서 $y_0$으로 가므로, 같은 항목의 (3)에 의해 $\tilde\gamma \ast \tilde\delta^-$는 $y_0$에서 $y_0$으로 가는 연속 경로, 곧 $y_0$에서의 닫힌 연속 경로이다. [[fundamental-group]]의 (4)에 의해 $\pi_1(Y, y_0) = \{[c_{y_0}]\}$이므로 $[\tilde\gamma \ast \tilde\delta^-] = [c_{y_0}]$이다. 그러면
$$
\begin{aligned}
[\tilde\gamma]
&= [\tilde\gamma][c_q]
= [\tilde\gamma]\bigl([\tilde\delta^-][\tilde\delta]\bigr) \\
&= \bigl([\tilde\gamma][\tilde\delta^-]\bigr)[\tilde\delta]
= [\tilde\gamma \ast \tilde\delta^-][\tilde\delta] \\
&= [c_{y_0}][\tilde\delta]
= [\tilde\delta]
\end{aligned}
$$
이다. 첫째 등호는 군양 (4)이고($\tilde\gamma$는 $q$에서 끝난다), 둘째 등호는 군양 (5)의 (ii)에 의해 $[\tilde\delta^-][\tilde\delta]$가 $\tilde\delta$의 끝점 $q$의 상수 연속 경로의 경로류라는 것이다. 셋째 등호는 군양 (3), 넷째 등호는 군양 (2)의 (i), 다섯째 등호는 앞 문단, 여섯째 등호는 군양 (4)이다($\tilde\delta$는 $y_0$에서 시작한다). 동치 (5)의 (ii)에 의해 $\tilde\gamma$는 $\tilde\delta$와 경로 호모토픽이다. [[path-homotopy|경로 호모토피와 경로류]]의 (3)을 연속함수 $p$에 쓰면 $p \circ \tilde\gamma = \gamma$는 $p \circ \tilde\delta = \delta$와 경로 호모토픽이고, 기본군 (1)에 의해 $a = [\gamma] = [\delta] = b$이다. 따라서 $\phi_{y_0}$은 단사이다.

**(4).** (2)와 (3)에 의해 $\phi_{y_0}$은 전사이고 단사이므로 전단사이다.

**(5).** [[induced-homomorphism]]의 (2)에 의해 $p_*$는 준동형이다. $\sigma$, $\tau$가 $y_0$에서의 닫힌 연속 경로이고 $p \circ \sigma$가 $p \circ \tau$와 경로 호모토픽이라 하자. [[continuous-path]]의 (4)에 의해 둘은 $x_0$에서의 닫힌 연속 경로이고, 들어올림 (5)에 의해 $y_0$에서 시작하는 그 들어올림은 각각 $\sigma$, $\tau$이다. 호모토피 들어올림 (3)의 (iii)을 $\gamma = p \circ \sigma$, $\delta = p \circ \tau$에 쓰면 $\sigma$는 $Y$에서 $\tau$와 경로 호모토픽이다.

이제 $p_*(a) = p_*(b)$인 $a, b \in \pi_1(Y, y_0)$을 잡고 $\sigma \in a$, $\tau \in b$라 하자. 기본군 (1)에 의해 $a = [\sigma]$, $b = [\tau]$이고, 유도 준동형의 정의에 의해 $p_*(a) = [p \circ \sigma]$이고 $p_*(b) = [p \circ \tau]$이므로 $[p \circ \sigma] = [p \circ \tau]$이다. 기본군 (1)에 의해 $p \circ \sigma$는 $p \circ \tau$와 경로 호모토픽이므로, 앞 문단에 의해 $\sigma$는 $\tau$와 경로 호모토픽이고, 기본군 (1)에 의해 $a = [\sigma] = [\tau] = b$이다. 따라서 $p_*$는 단사이다.

**(6).** $\tilde\gamma(1) = y_0$이라 하자. 그러면 $\tilde\gamma$는 $y_0$에서의 닫힌 연속 경로이고 $[\tilde\gamma] \in \pi_1(Y, y_0)$이며, 유도 준동형의 정의에 의해 $p_*([\tilde\gamma]) = [p \circ \tilde\gamma] = [\gamma]$이다. 따라서 $[\gamma]$는 $p_*$의 상에 든다.

거꾸로 $[\gamma] = p_*(a)$인 $a \in \pi_1(Y, y_0)$이 있다고 하자. $\sigma \in a$를 잡으면 기본군 (1)에 의해 $a = [\sigma]$이므로 $[\gamma] = [p \circ \sigma]$이다. 들어올림 (5)에 의해 $y_0$에서 시작하는 $p \circ \sigma$의 들어올림은 $\sigma$이므로, (1)에 의해 $\phi_{y_0}([p \circ \sigma]) = \sigma(1) = y_0$이다. $[\gamma] = [p \circ \sigma]$이므로 $\tilde\gamma(1) = \phi_{y_0}([\gamma]) = y_0$이다.

$\phi_{y_0}([\gamma]) = \tilde\gamma(1)$이므로, 앞의 두 문단은 $p_*(\pi_1(Y, y_0))$의 원소가 정확히 $\phi_{y_0}$의 값이 $y_0$인 원소라는 것이다.

**(7).** 기본군 (2)에 의해 $ab = [\gamma \ast \delta]$이다. $\tilde\delta'$을 $\tilde\gamma(1) = \phi_{y_0}(a)$에서 시작하는 $\delta$의 들어올림이라 하면 들어올림 (2)에 의해 $y_0$에서 시작하는 $\gamma \ast \delta$의 들어올림은 $\tilde\gamma \ast \tilde\delta'$이고, 그 끝점은 [[continuous-path]]의 (3)에 의해 $\tilde\delta'(1)$이다. 따라서 $\phi_{y_0}(ab) = \tilde\delta'(1)$이다.
:::

## 예시와 반례

:::example[$e$를 통한 들어올림 대응]
[[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 피복 사상입니다. $y_0 = 0$으로 두면 $x_0 = e(0) = 1$입니다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 실수 $t$에서 $e(t) = 1 = e(0)$인 것은 정확히 $t = t - 0 \in \mathbb{Z}$일 때이므로 섬유는 $e^{-1}(\{1\}) = \mathbb{Z}$입니다.

[[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $\mathbb{R}$은 경로연결입니다. [[path-homotopy|경로 호모토피와 경로류]]의 (2)의 (ii)에 의해 $0$에서의 $\mathbb{R}$의 닫힌 연속 경로는 모두 $0$의 상수 연속 경로와 경로 호모토픽이므로, [[fundamental-group]]의 (4)에 의해 $\pi_1(\mathbb{R}, 0)$의 원소는 하나뿐입니다. 따라서 (4)에 의해
$$
\phi_0 : \pi_1(\mathbb{T}, 1) \to \mathbb{Z}
$$
는 전단사입니다.

정수 $n$마다 $\sigma_n(s) = sn$으로 정한 $\sigma_n : [0, 1] \to \mathbb{R}$은 [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)을 $x = 0$, $y = n$에 쓴 것이므로 $0$에서 $n$으로 가는 연속 경로입니다. (2)에 의해 $e \circ \sigma_n$은 $1$에서의 닫힌 연속 경로이고 $\phi_0([e \circ \sigma_n]) = n$입니다. $\phi_0$이 전단사이므로 $\pi_1(\mathbb{T}, 1)$의 원소는 모두 어떤 정수 $n$에 대한 $[e \circ \sigma_n]$이고, 그런 $n$은 하나뿐입니다. 기본군의 곱이 이 대응에서 어떻게 보이는지는 (7)이 말합니다.
:::

:::counterexample[한 점 위의 두 겹 피복]
$X = \{x\}$를 한 점 공간으로 두고, $D = \{1, 2\}$에 이산위상을 주며, $Y = X \times D$에 곱위상을 줍니다. [[covering-map|피복 사상]]의 (4)에 의해 사영 $p : Y \to X$는 피복 사상입니다. $y_0 = (x, 1)$로 둡니다.

$[0, 1]$에서 $\{x\}$로 가는 함수는 $x$의 상수 연속 경로 $c_x$ 하나뿐이므로 $\pi_1(X, x) = \{[c_x]\}$입니다. [[path-lifting|경로 들어올림]]의 (4)에 의해 $y_0$에서 시작하는 $c_x$의 들어올림은 $y_0$의 상수 연속 경로이므로 $\phi_{y_0}([c_x]) = y_0$입니다. 섬유는 $p^{-1}(\{x\}) = Y = \{(x, 1), (x, 2)\}$이고 $(x, 2)$는 $\phi_{y_0}$의 값이 아니므로, $\phi_{y_0}$은 전사가 아닙니다.

(2)의 대우에 의해 $Y$는 경로연결이 아닙니다. 경로연결이라는 가정 없이는 (2)와 (4)의 결론이 깨지는 경우입니다. 한편 $\phi_{y_0}$의 정의역은 원소가 하나뿐이므로 $\phi_{y_0}$은 단사이고, $\pi_1(Y, y_0)$의 원소가 하나뿐인지와 관계없이 (3)의 결론은 성립합니다.
:::

## 확인 질문

:::check[$p$가 항등함수 $i_X : X \to X$이면 $\phi_{x_0}$과 $p_*$는 어떤 함수인가?]
[[covering-map|피복 사상]]의 (3)에 의해 위상동형사상 $i_X$는 피복 사상입니다. $x_0$에서의 닫힌 연속 경로 $\gamma$는 $i_X \circ \gamma = \gamma$이므로 [[path-lifting|경로 들어올림]]의 (5)에 의해 $x_0$에서 시작하는 $\gamma$의 들어올림은 $\gamma$ 자신이고, 끝점은 $x_0$입니다. 그래서 $\phi_{x_0}$은 모든 원소를 섬유 $\{x_0\}$의 유일한 점 $x_0$으로 보냅니다. $\pi_1(X, x_0)$의 원소가 둘 이상이면 $\phi_{x_0}$은 단사가 아니지만, 그때 $\pi_1(Y, y_0) = \pi_1(X, x_0)$의 원소도 하나뿐이 아니므로 (3)과 어긋나지 않습니다. $p_* = (i_X)_*$는 [[induced-homomorphism]]의 (3)에 의해 $\pi_1(X, x_0)$ 위의 항등함수이고, (6)이 말하는 대로 그 상은 $\phi_{x_0}$의 값이 $x_0$인 원소 전체, 곧 $\pi_1(X, x_0)$ 전체입니다.
:::

:::check[예시 '$e$를 통한 들어올림 대응'에서 $e_*$의 상은 무엇인가?]
점 $y$의 상수 연속 경로를 $c_y$라 합시다. 예시에서 본 대로 $\pi_1(\mathbb{R}, 0)$의 원소는 하나뿐이므로 [[fundamental-group]]의 (4)에 의해 $\pi_1(\mathbb{R}, 0) = \{[c_0]\}$이고, [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 (6)의 (iii)에 의해 $e \circ c_0$은 $1$의 상수 연속 경로 $c_1$이므로 $e_*$의 상은 $\{[c_1]\}$입니다. (6)에 의해 이것은 $\phi_0$의 값이 $0$인 원소 전체이고, 실제로 $\phi_0([c_1]) = 0$입니다([[path-lifting|경로 들어올림]]의 (4)). 그래서 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로 가운데 $0$에서 시작하는 들어올림이 다시 $0$으로 돌아오는 것은 정확히 $1$의 상수 연속 경로와 경로 호모토픽인 것입니다.
:::
