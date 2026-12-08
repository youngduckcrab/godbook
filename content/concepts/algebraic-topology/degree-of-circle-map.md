---
title: 원 위 사상의 감는 수와 호모토피 분류
title_en: Winding Numbers of Maps of the Circle and Their Homotopy Classification
aliases: [원에서 원으로의 사상의 호모토피 분류, 원 위 사상의 감는 수, 거듭제곱 사상 zⁿ, 원 위의 거듭제곱 사상, homotopy classification of maps of the circle, maps from the circle to itself, power maps of the circle]
kind: theorem
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 원 𝕋 에서 𝕋 로의 연속함수 f 에 대하여 닫힌 연속 경로 f∘e₀ 의 0 둘레의 감는 수를 생각한다. 두 연속함수가 호모토픽인 것은 정확히 이 감는 수가 같을 때이고, 감는 수가 n 인 연속함수는 z 를 zⁿ 으로 보내는 거듭제곱 사상과 호모토픽이다. f(1) = 1 이면 f 가 유도하는 준동형은 경로류를 그 n제곱으로 보내고, 합성의 감는 수는 감는 수의 곱이다.
requires: [set, function, cartesian-product, function-composition, injective-surjective-bijective, real-number-arithmetic, interval, complex-number, complex-field, power-of-a-complex-number, unit-circle-parametrization, topological-space, continuous-map, subspace-topology, subspace-and-continuity, composition-of-continuous-maps, product-topology, closed-interval-is-compact, product-of-compact-spaces, metric-space-is-hausdorff, hausdorff-subspace-and-product, quotient-map, universal-property-of-quotient-maps, open-or-closed-surjection-is-a-quotient-map, circle-from-interval, continuous-path, covering-map, path-homotopy, homotopy-of-maps, homotopy-is-an-equivalence-relation, straight-line-homotopy, fundamental-group, induced-homomorphism, fundamental-group-of-circle, winding-number, properties-of-winding-number, group-homomorphism, group-isomorphism, power-in-a-group, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절, 3.4 Applications of π₁(S¹), Corollary 3.5 와 증명 (cc.tex:1100–1109, p. 9); 1절, 1.10 Change of base point and unbased homotopies 의 Lemma 1.11 뒤 문단 (cc.tex:479–483, p. 4); 3.4 Lemma 3.8 과 증명 (cc.tex:1182–1212, p. 10); 4.1절 Fundamental groups of knot and link complements (cc.tex:1719–1720, p. 14)"
    checked: original
    note: "출처 Corollary 3.5 는 n제곱 사상 p_n : (S¹, 1) → (S¹, 1), z → zⁿ 이 π₁(S¹, 1) 위에 [ω] → [ω]ⁿ 을 유도한다고 진술하고, (p_n)_*[ω₁] = [ω₁ⁿ] = [ω_n] 으로 증명한다. 이 항목의 (2)의 q_n 이 출처의 p_n 이고(이 사이트에서 p 는 피복 사상의 이름이라 글자를 바꿨다), (5)는 그 진술을 1 을 1 로 보내는 모든 연속함수로 넓힌 것이다. 출처는 밑점을 지키지 않는 사상과 호모토피를 free maps and free homotopies 라 부르고(p. 4), 이 항목의 '호모토픽'은 그 free homotopy 이다. Lemma 3.8 은 홀함수 S¹ → S¹ 이 홀수배를 유도한다는 것이다. 4.1절은 degree m map S¹ → S¹ 이라는 말을 정의 없이 쓴다. 이 항목은 '차수'라는 이름과 기호 대신 감는 수 W(f∘e₀, 0) 을 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy ★, 4.5.1 소절 Homotopy, Definition 4.5.1 (p. 109); Exercise 4.5.4 (p. 112)"
    checked: original
    note: "출처 Definition 4.5.1 의 닫힌 경로의 호모토피(H(a, s) = H(b, s) 를 요구한다)는 이 항목의 증명에서 쓰는 G(0, t) = G(1, t) 인 함수와 같은 조건이다. 출처 Exercise 4.5.4 는 ℂ ∖ {0} 의 닫힌 조각마다 C¹ 경로가 그 안에서 상이 단위원에 드는 경로와, 다시 어떤 정수 n 의 e^{int} 와 호모토픽임을 보이라고 한다. 이 항목의 (3)이 원 위의 연속함수에 대해 같은 발상(감는 수가 n 이면 n번 도는 것과 호모토픽)을 진술한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
원 $\mathbb{T}$와 그 곱은 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 거듭제곱 $z^n$은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이다. 함수 $e : \mathbb{R} \to \mathbb{T}$, 곧 $e(t) = \exp(2\pi i t)$와 그 제한 $e_0 : [0, 1] \to \mathbb{T}$, 그리고 $\mathbb{C}$, $\mathbb{R}$, 그 부분집합의 위상은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. $e$를 통한 들어올림은 [[covering-map|피복 사상]]의 것이다. 호모토피, 호모토픽, 영호모토픽은 [[homotopy-of-maps|사상의 호모토피]]의 것이고, 경로 호모토픽과 경로류는 [[path-homotopy]]의 것이며, 닫힌 연속 경로와 기본군은 [[fundamental-group]]의 것이다. 유도 준동형 $f_*$는 [[induced-homomorphism|유도 준동형]]의 것이고, 닫힌 연속 경로 $\eta_n$과 들어올림 대응 $\phi_0$은 [[fundamental-group-of-circle|원의 기본군]]의 것이며, 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 군의 원소의 거듭제곱 $a^n$은 [[power-in-a-group|군의 거듭제곱]]의 것이다. 아래에서 $\mathbb{T} \times [0, 1]$과 $[0, 1] \times [0, 1]$에는 곱위상을 준다.

**감는 수.** $f : \mathbb{T} \to \mathbb{T}$가 연속이면 합성 $f \circ e_0 : [0, 1] \to \mathbb{T}$를 값이 모두 $\mathbb{T} \subseteq \mathbb{C}$에 드는 $\mathbb{C}$의 연속 경로로 본다. 아래 (1)의 (i)에 의해 감는 수 $W(f \circ e_0, 0)$이 정해진다. 이 정수를 **$f$의 감는 수**라 한다.

**거듭제곱 사상.** 정수 $n$마다 $z \in \mathbb{T}$에서의 값이 $z^n$인 함수 $q_n : \mathbb{T} \to \mathbb{T}$를 둔다. 아래 (2)가 이 값이 $\mathbb{T}$에 든다는 것을 말한다. 기호 $q_n$은 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.

다음이 성립한다.

1. (원 위의 함수와 $[0, 1]$ 위의 함수)
   - (i) $f : \mathbb{T} \to \mathbb{T}$가 연속이면 $f \circ e_0$은 $(f \circ e_0)(0) = (f \circ e_0)(1) = f(1)$인 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않는다. $W(f \circ e_0, 0)$은 정수이고, $\tilde u$가 $e$를 통한 $f \circ e_0$의 들어올림이면 $W(f \circ e_0, 0) = \tilde u(1) - \tilde u(0)$이다.
   - (ii) $g : [0, 1] \to \mathbb{T}$가 연속이고 $g(0) = g(1)$이면 $f \circ e_0 = g$인 함수 $f : \mathbb{T} \to \mathbb{T}$가 정확히 하나 있고, 이 $f$는 연속이다.
   - (iii) $G : [0, 1] \times [0, 1] \to \mathbb{T}$가 연속이고 모든 $t \in [0, 1]$에서 $G(0, t) = G(1, t)$이면, 모든 $(s, t) \in [0, 1] \times [0, 1]$에서 $F(e_0(s), t) = G(s, t)$인 함수 $F : \mathbb{T} \times [0, 1] \to \mathbb{T}$가 정확히 하나 있고, 이 $F$는 연속이다.
2. (거듭제곱 사상) 모든 정수 $n$과 $z \in \mathbb{T}$에서 $z^n \in \mathbb{T}$이다. $q_n$은 연속이고, $q_n \circ e_0 = \eta_n$이며, $W(q_n \circ e_0, 0) = n$이다. $q_1$은 항등함수이고, $q_0$은 모든 값이 $1$인 상수함수이며, 모든 $z \in \mathbb{T}$에서 $q_{-1}(z) = \overline{z}$이다. 모든 정수 $m$, $n$에서 $q_m \circ q_n = q_{mn}$이다. 또 상수함수 $\mathbb{T} \to \mathbb{T}$의 감는 수는 $0$이다.
3. (호모토피 분류) $f, g : \mathbb{T} \to \mathbb{T}$가 연속이라 하자.
   - (i) $f$가 $g$와 호모토픽인 것은 정확히 $W(f \circ e_0, 0) = W(g \circ e_0, 0)$일 때이다.
   - (ii) $n = W(f \circ e_0, 0)$이면 $f$는 $q_n$과 호모토픽이고, 정수 $m \ne n$에 대하여 $q_m$과는 호모토픽이 아니다.
   - (iii) $f$가 영호모토픽인 것은 정확히 $W(f \circ e_0, 0) = 0$일 때이다.
4. (밑점을 지키는 경우) $f, g : \mathbb{T} \to \mathbb{T}$가 연속이고 $f(1) = g(1) = 1$이면 $f \circ e_0$과 $g \circ e_0$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고, $W(f \circ e_0, 0) = \phi_0([f \circ e_0])$이다. 다음 세 조건은 서로 동치이다.
   - (a) $f$가 $g$와 호모토픽이다.
   - (b) $f \circ e_0$과 $g \circ e_0$이 $\mathbb{T}$에서 경로 호모토픽이다.
   - (c) $W(f \circ e_0, 0) = W(g \circ e_0, 0)$이다.
5. (유도 준동형) $f : \mathbb{T} \to \mathbb{T}$가 연속이고 $f(1) = 1$이며 $n = W(f \circ e_0, 0)$이면, $f_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}, 1)$은 모든 $a \in \pi_1(\mathbb{T}, 1)$을 $a^n$으로 보낸다. 특히 $f_*([\eta_1]) = [\eta_n]$이다.
6. (합성) $f, g : \mathbb{T} \to \mathbb{T}$가 연속이면
   $$
   \begin{aligned}
   &W((g \circ f) \circ e_0, 0) \\
   &\quad = W(g \circ e_0, 0) \cdot W(f \circ e_0, 0)
   \end{aligned}
   $$
   이다.
:::

:::english
The circle $\mathbb{T}$ and its multiplication are as in the entry on the parametrization of $\mathbb{T}$, and powers $z^n$ as in the entry on powers of complex numbers. The map $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, its restriction $e_0 : [0, 1] \to \mathbb{T}$, and the topologies on $\mathbb{C}$, $\mathbb{R}$ and their subsets are as in the entry on the circle obtained from an interval. Lifts through $e$ are as in the entry on covering maps. Homotopies, "homotopic" and "null-homotopic" are as in the entry on homotopies of maps; "path homotopic" and path classes as in the entry on path homotopies; loops and the fundamental group as in the entry on the fundamental group. Induced homomorphisms $f_*$ are as in the corresponding entry; the loops $\eta_n$ and the lifting correspondence $\phi_0$ as in the entry on the fundamental group of the circle; the winding number $W(\gamma, a)$ as in the entry on winding numbers. Powers $a^n$ of group elements are as in the entry on powers in a group. Below, $\mathbb{T} \times [0, 1]$ and $[0, 1] \times [0, 1]$ carry the product topology.

**Winding number.** If $f : \mathbb{T} \to \mathbb{T}$ is continuous, regard the composite $f \circ e_0 : [0, 1] \to \mathbb{T}$ as a path in $\mathbb{C}$ with values in $\mathbb{T} \subseteq \mathbb{C}$. By (1)(i) below, the winding number $W(f \circ e_0, 0)$ is defined. This integer is called the **winding number of $f$**.

**Power maps.** For each integer $n$, let $q_n : \mathbb{T} \to \mathbb{T}$ be the function with value $z^n$ at $z \in \mathbb{T}$. Statement (2) below says that this value lies in $\mathbb{T}$. The symbol $q_n$ has this meaning in this entry and wherever it is cited.

The following hold.

1. (Functions on the circle and on $[0, 1]$)
   - (i) If $f : \mathbb{T} \to \mathbb{T}$ is continuous, then $f \circ e_0$ is a path in $\mathbb{C}$ with $(f \circ e_0)(0) = (f \circ e_0)(1) = f(1)$, and $0$ is not in its image. $W(f \circ e_0, 0)$ is an integer, and if $\tilde u$ is a lift of $f \circ e_0$ through $e$, then $W(f \circ e_0, 0) = \tilde u(1) - \tilde u(0)$.
   - (ii) If $g : [0, 1] \to \mathbb{T}$ is continuous and $g(0) = g(1)$, then there is exactly one function $f : \mathbb{T} \to \mathbb{T}$ with $f \circ e_0 = g$, and this $f$ is continuous.
   - (iii) If $G : [0, 1] \times [0, 1] \to \mathbb{T}$ is continuous and $G(0, t) = G(1, t)$ for all $t \in [0, 1]$, then there is exactly one function $F : \mathbb{T} \times [0, 1] \to \mathbb{T}$ with $F(e_0(s), t) = G(s, t)$ for all $(s, t) \in [0, 1] \times [0, 1]$, and this $F$ is continuous.
2. (Power maps) For every integer $n$ and $z \in \mathbb{T}$, $z^n \in \mathbb{T}$. The map $q_n$ is continuous, $q_n \circ e_0 = \eta_n$, and $W(q_n \circ e_0, 0) = n$. $q_1$ is the identity, $q_0$ is the constant function with value $1$, and $q_{-1}(z) = \overline{z}$ for all $z \in \mathbb{T}$. For all integers $m$, $n$, $q_m \circ q_n = q_{mn}$. The winding number of a constant function $\mathbb{T} \to \mathbb{T}$ is $0$.
3. (Homotopy classification) Let $f, g : \mathbb{T} \to \mathbb{T}$ be continuous.
   - (i) $f$ is homotopic to $g$ exactly when $W(f \circ e_0, 0) = W(g \circ e_0, 0)$.
   - (ii) If $n = W(f \circ e_0, 0)$, then $f$ is homotopic to $q_n$, and it is not homotopic to $q_m$ for any integer $m \ne n$.
   - (iii) $f$ is null-homotopic exactly when $W(f \circ e_0, 0) = 0$.
4. (Base-point-preserving maps) If $f, g : \mathbb{T} \to \mathbb{T}$ are continuous and $f(1) = g(1) = 1$, then $f \circ e_0$ and $g \circ e_0$ are loops in $\mathbb{T}$ based at $1$, and $W(f \circ e_0, 0) = \phi_0([f \circ e_0])$. The following three conditions are equivalent.
   - (a) $f$ is homotopic to $g$.
   - (b) $f \circ e_0$ and $g \circ e_0$ are path homotopic in $\mathbb{T}$.
   - (c) $W(f \circ e_0, 0) = W(g \circ e_0, 0)$.
5. (Induced homomorphism) If $f : \mathbb{T} \to \mathbb{T}$ is continuous, $f(1) = 1$ and $n = W(f \circ e_0, 0)$, then $f_* : \pi_1(\mathbb{T}, 1) \to \pi_1(\mathbb{T}, 1)$ sends every $a \in \pi_1(\mathbb{T}, 1)$ to $a^n$. In particular $f_*([\eta_1]) = [\eta_n]$.
6. (Composition) If $f, g : \mathbb{T} \to \mathbb{T}$ are continuous, then
   $$
   \begin{aligned}
   &W((g \circ f) \circ e_0, 0) \\
   &\quad = W(g \circ e_0, 0) \cdot W(f \circ e_0, 0).
   \end{aligned}
   $$
:::

## 직관

원에서 원으로 가는 연속함수 $f$는 점 $z$가 원을 한 바퀴 도는 동안 $f(z)$가 원을 몇 바퀴 도는지로 셀 수 있습니다. 그 수가 $f$의 감는 수입니다. $z$를 $e_0(s)$로 쓰면 "$z$가 한 바퀴"는 "$s$가 $0$에서 $1$까지"이므로, 감는 수는 닫힌 연속 경로 $f \circ e_0$의 $0$ 둘레의 감는 수입니다.

(3)은 이 수 하나가 호모토피류를 모두 가린다는 것입니다. 바퀴 수는 연속으로 변형하는 동안 정수에서 정수로 연속으로 바뀌므로 변하지 않습니다(호모토피 불변). 거꾸로 바퀴 수가 $n$이면 $f \circ e_0$의 들어올림, 곧 "누적한 각"을 직선으로 $ns$까지 옮기면 $f$가 $z^n$으로 바뀝니다. 이 변형의 매 순간에 누적한 각의 시작과 끝이 정수 $n$만큼 차이 나므로, 변형 중의 함수도 원 위의 함수로 잘 정해집니다.

여기서 호모토피는 밑점을 지키지 않아도 됩니다. 그래서 (4)처럼 $f(1) = g(1) = 1$이라는 조건을 두어야 $f \circ e_0$과 $g \circ e_0$의 경로 호모토피와 같은 이야기가 됩니다.

## 증명

:::idea
$e_0$이 몫사상이므로 원 위의 함수와 호모토피는 $[0, 1]$ 위에서 양 끝의 값이 같은 함수로 주고받을 수 있다((1)). 감는 수가 같으면 들어올림을 직선 호모토피로 $s$에서의 값이 $ns$인 함수까지 옮겨 $q_n$과의 호모토피를 만들고, 호모토픽이면 감는 수의 호모토피 불변을 쓴다.
:::

:::hint
$f \circ e_0$의 들어올림 $\tilde u$와 $s$에서의 값이 $ns$인 함수($n = \tilde u(1) - \tilde u(0)$) 사이의 직선 호모토피 $K$에서 $K(1, t) - K(0, t)$를 계산해 보세요.
:::

:::proof
아래에서 "원 (2)"처럼 쓴 것은 [[fundamental-group-of-circle|원의 기본군]]의 번호이고, "닫힌구간 원 (3)"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의, "감는 수 (4)"는 [[winding-number|감는 수]]의, "감는 수의 성질 (2)"는 [[properties-of-winding-number|감는 수의 성질]]의, "보편 성질 (2)"는 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의, "동치 (3)"은 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 번호이다. $\mathbb{T}$로 가는 연속함수를 공역을 $\mathbb{C}$로 키워 보아도 연속이라는 것은 [[subspace-and-continuity|부분공간과 연속]]의 (3)의 (i)이다. 아래에서 이것을 따로 적지 않는다.

**(1).** (i) 닫힌구간 원 (1)의 (i)에 의해 $e_0$은 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $f \circ e_0$은 연속이다. 닫힌구간 원 (1)의 (ii)에 의해 $e_0(0) = e_0(1) = 1$이므로 $(f \circ e_0)(0) = (f \circ e_0)(1) = f(1)$이다. $f \circ e_0$의 값은 모두 $\mathbb{T}$에 드므로 감는 수 (4)에 의해 $0$은 그 상에 들지 않고 $W(f \circ e_0, 0) = \tilde u(1) - \tilde u(0)$이며, 감는 수 (1)의 (iv)에 의해 이것은 정수이다.

(ii) 닫힌구간 원 (3)에 의해 $e_0$은 몫사상이다. $s, s' \in [0, 1]$이고 $e_0(s) = e_0(s')$이면 닫힌구간 원 (2)에 의해 $s = s'$이거나 $s$, $s'$이 둘 다 $\{0, 1\}$에 든다. 어느 경우에도 $g(0) = g(1)$에 의해 $g(s) = g(s')$이다. 보편 성질 (2)의 (i), (ii)에 의해 $f \circ e_0 = g$인 $f$가 정확히 하나 있고, $g$가 연속이므로 $f$도 연속이다.

(iii) $(s, t)$에서의 값이 $(e_0(s), t)$인 함수 $h : [0, 1] \times [0, 1] \to \mathbb{T} \times [0, 1]$를 둔다. $e_0$은 연속인 전사(닫힌구간 원 (1)의 (i), (iv))이고 $[0, 1]$의 항등함수는 연속인 전사([[continuous-map|위상공간 사이의 연속함수]]의 (1))이므로, [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (5)의 (ii)에 의해 $h$는 연속인 전사이다. [[closed-interval-is-compact|닫힌구간은 콤팩트하다]]의 (1)과 [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (2)에 의해 $[0, 1] \times [0, 1]$은 콤팩트이다. 닫힌구간 원 (4)에 의해 $\mathbb{T}$는 하우스도르프 공간이고, [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (3)의 (i)과 [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱]]의 (1)에 의해 $[0, 1]$도 하우스도르프 공간이므로, 같은 항목의 (2)의 (i)에 의해 $\mathbb{T} \times [0, 1]$은 하우스도르프 공간이다. 따라서 열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다의 (3)에 의해 $h$는 몫사상이다.

$h(s, t) = h(s', t')$이면 순서쌍의 같음에 의해 $t = t'$이고 $e_0(s) = e_0(s')$이므로, (ii)에서와 같이 $s = s'$이거나 $s$, $s'$이 둘 다 $\{0, 1\}$에 들고, 어느 경우에도 가정 $G(0, t) = G(1, t)$에 의해 $G(s, t) = G(s', t')$이다. 보편 성질 (2)의 (i), (ii)에 의해 $F \circ h = G$인 함수 $F$가 정확히 하나 있고 $F$는 연속이다. $F \circ h = G$는 모든 $(s, t)$에서 $F(e_0(s), t) = G(s, t)$라는 것이다.

**(2).** [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\mathbb{T}$는 곱셈군 $\mathbb{C}^{\times}$의 부분군이다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 $0$이 아닌 복소수의 거듭제곱 $z^n$은 군 $\mathbb{C}^{\times}$의 거듭제곱과 같으므로, [[power-in-a-group|군의 거듭제곱]]의 (5)에 의해 $z \in \mathbb{T}$이면 $z^n \in \mathbb{T}$이다.

원 (1)에 의해 $\eta_1 = e_0$이고 모든 $s$에서 $\eta_n(s) = \eta_1(s)^n$이므로 $q_n(e_0(s)) = e_0(s)^n = \eta_n(s)$, 곧 $q_n \circ e_0 = \eta_n$이다. $\eta_n$은 연속이므로 보편 성질 (1)에 의해 $q_n$은 연속이다. 원 (1)에 의해 $\eta_n$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고 $\phi_0([\eta_n]) = n$이므로 감는 수 (4)에 의해 $W(q_n \circ e_0, 0) = W(\eta_n, 0) = n$이다.

$z^1 = z$, $z^0 = 1$이고, 원 𝕋 의 매개화의 (1)에 의해 $z \in \mathbb{T}$이면 $z^{-1} = \overline{z}$이다. $z \in \mathbb{T}$는 $0$이 아니므로 복소수의 거듭제곱의 (3)의 (ii)에 의해 $(z^n)^m = z^{nm}$, 곧 $q_m(q_n(z)) = q_{mn}(z)$이다.

$c : \mathbb{T} \to \mathbb{T}$가 상수함수이면 $c \circ e_0$은 상수 연속 경로이므로 감는 수의 성질 (5)의 (i)에 의해 $W(c \circ e_0, 0) = 0$이다.

**(3).** (i) ($\Rightarrow$) $F$가 $f$에서 $g$로의 호모토피라 하자. (1)의 (iii)의 증명의 $h$로 $H = F \circ h$를 두면, 곧 $H(s, t) = F(e_0(s), t)$이면, $H : [0, 1] \times [0, 1] \to \mathbb{T}$는 연속함수의 합성의 (1)에 의해 연속이다. $e_0(0) = e_0(1)$이므로 모든 $t$에서 $H(0, t) = H(1, t)$이고, $H$의 값은 모두 $\mathbb{T}$에 들므로 $0$은 $H$의 상에 들지 않는다. $H_0 = f \circ e_0$이고 $H_1 = g \circ e_0$이므로 감는 수의 성질 (2)의 (i)에 의해 $W(f \circ e_0, 0) = W(g \circ e_0, 0)$이다.

($\Leftarrow$) 먼저 $n = W(f \circ e_0, 0)$일 때 $f$가 $q_n$과 호모토픽임을 보인다. 감는 수 (4)에 의해 $u_{f \circ e_0, 0} = f \circ e_0$이고, 감는 수 (1)의 (ii)에 의해 $e$를 통한 $f \circ e_0$의 들어올림 $\tilde u : [0, 1] \to \mathbb{R}$가 있으며, (1)의 (i)에 의해 $\tilde u(1) - \tilde u(0) = n$이다. 들어올림은 [[covering-map|피복 사상]]의 정의에 의해 연속이고, $s$에서의 값이 $ns$인 함수 $[0, 1] \to \mathbb{R}$도 연속이다. [[straight-line-homotopy|직선 호모토피]]의 (2)를 $X = [0, 1]$, $S = \mathbb{R}$에 쓰면
$$
K(s, t) = (1 - t)\,\tilde u(s) + t\,ns
$$
인 $K : [0, 1] \times [0, 1] \to \mathbb{R}$는 연속이다. 모든 $t$에서
$$
\begin{aligned}
&K(1, t) - K(0, t) \\
&\quad = (1 - t)\bigl(\tilde u(1) - \tilde u(0)\bigr) + tn \\
&\quad = (1 - t)n + tn = n
\end{aligned}
$$
이므로 닫힌구간 원 (1)의 (ii)에 의해 $e(K(1, t)) = e(K(0, t))$이다. 닫힌구간 원 (1)의 (i)에 의해 $G = e \circ K : [0, 1] \times [0, 1] \to \mathbb{T}$는 연속이고 $G(0, t) = G(1, t)$이므로, (1)의 (iii)에 의해 $F(e_0(s), t) = G(s, t)$인 연속함수 $F : \mathbb{T} \times [0, 1] \to \mathbb{T}$가 있다. 모든 $s$에서
$$
\begin{aligned}
F(e_0(s), 0) &= e(\tilde u(s)) = f(e_0(s)), \\
F(e_0(s), 1) &= e(ns) = q_n(e_0(s))
\end{aligned}
$$
이고(첫째는 $\tilde u$가 $f \circ e_0$의 들어올림이라는 것, 둘째는 $\eta_n(s) = e(ns)$와 (2)이다), 닫힌구간 원 (1)의 (iv)에 의해 $e_0$은 전사이므로 모든 $z \in \mathbb{T}$에서 $F(z, 0) = f(z)$, $F(z, 1) = q_n(z)$이다. 따라서 $F$는 $f$에서 $q_n$으로의 호모토피이다.

이제 $W(f \circ e_0, 0) = W(g \circ e_0, 0) = n$이면 앞 문단에 의해 $f$와 $g$가 모두 $q_n$과 호모토픽이므로, 동치 (3)의 (ii), (iii)에 의해 $f$는 $g$와 호모토픽이다.

(ii) 앞의 ($\Leftarrow$)에서 $f$가 $q_n$과 호모토픽임을 보였다. $f$가 $q_m$과도 호모토픽이면 (i)과 (2)에 의해 $n = W(q_m \circ e_0, 0) = m$이다.

(iii) $f$가 모든 값이 $y_0$인 상수함수 $c$와 호모토픽이면 (i)과 (2)에 의해 $W(f \circ e_0, 0) = W(c \circ e_0, 0) = 0$이다. 거꾸로 $W(f \circ e_0, 0) = 0$이면 (ii)에 의해 $f$는 모든 값이 $1$인 상수함수 $q_0$과 호모토픽이다.

**(4).** (1)의 (i)에 의해 $f \circ e_0$은 $f(1) = 1$에서 시작하고 끝나는 $\mathbb{T}$의 연속 경로, 곧 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고, 감는 수 (4)에 의해 $W(f \circ e_0, 0) = \phi_0([f \circ e_0])$이다. $g$도 같다. (a)와 (c)가 동치인 것은 (3)의 (i)이다. 원 (2)에 의해 $f \circ e_0$과 $g \circ e_0$이 경로 호모토픽인 것은 정확히 $\phi_0([f \circ e_0]) = \phi_0([g \circ e_0])$일 때, 곧 (c)일 때이다.

**(5).** 유도 준동형의 정의와 $\eta_1 = e_0$에 의해 $f_*([\eta_1]) = [f \circ e_0]$이다. (4)에 의해 $\phi_0([f \circ e_0]) = n = \phi_0([\eta_n])$이고 원 (2)에 의해 $\phi_0$은 단사이므로 $f_*([\eta_1]) = [\eta_n]$이다.

$a \in \pi_1(\mathbb{T}, 1)$이고 $k = \phi_0(a)$라 하자. 원 (4)에 의해 $a = [\eta_k]$이다. [[power-in-a-group|군의 거듭제곱]]의 (6)에 의해 $(\mathbb{Z}, +)$에서 $k$는 $1$의 $k$배 $k \cdot 1$이고, 원 (4)의 동형사상 $\phi_0^{-1}$에 [[group-homomorphism|군 준동형]]의 (3)을 덧셈 표기로((6)) 쓰면 $a = \phi_0^{-1}(k \cdot 1) = \phi_0^{-1}(1)^k = [\eta_1]^k$이다. [[induced-homomorphism|유도 준동형]]의 (2)에 의해 $f_*$는 준동형이므로 군 준동형의 (3)에 의해
$$
f_*(a) = f_*([\eta_1])^k = [\eta_n]^k
$$
이다. 원 (3)의 준동형 $\phi_0$에 같은 (3)을 쓰고 군의 거듭제곱의 (6)으로 읽으면 $\phi_0([\eta_n]^k) = k \cdot n = kn$이고 $\phi_0(a^n) = n \cdot k = nk$이다. [[real-number-arithmetic|실수의 계산 법칙]]의 (K1)에 의해 둘은 같고 $\phi_0$은 단사이므로 $f_*(a) = a^n$이다.

**(6).** $n = W(f \circ e_0, 0)$, $m = W(g \circ e_0, 0)$이라 하자. (3)의 (ii)에 의해 $f$는 $q_n$과, $g$는 $q_m$과 호모토픽이므로 동치 (6)에 의해 $g \circ f$는 $q_m \circ q_n$과 호모토픽이고, (2)에 의해 $q_m \circ q_n = q_{mn}$이다. 연속함수의 합성의 (1)에 의해 $g \circ f$는 연속이므로 (3)의 (i)과 (2)에 의해 $W((g \circ f) \circ e_0, 0) = W(q_{mn} \circ e_0, 0) = mn$이다.
:::

## 예시와 반례

:::example[$iz^2$을 값으로 하는 사상의 감는 수]
$f(z) = i z^2$인 $f : \mathbb{T} \to \mathbb{T}$를 봅시다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(1/4) = \exp(i\pi/2) = i$이고, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (6)의 준동형 $E$로 $e(t) = E(2\pi t)$이므로 $e(a + b) = e(a)e(b)$이고, 따라서
$$
f(e_0(s)) = e\bigl(\tfrac{1}{4}\bigr)\, e(2s) = e\bigl(\tfrac{1}{4} + 2s\bigr)
$$
입니다. 이 함수 $[0, 1] \to \mathbb{T}$는 연속이고 $s = 0$과 $s = 1$에서 값이 $i$로 같으므로, (1)의 (ii)에 의해 $f$는 연속입니다. $s$에서의 값이 $\tfrac{1}{4} + 2s$인 함수가 $e$를 통한 들어올림이므로 (1)의 (i)에 의해 감는 수는 $\tfrac{9}{4} - \tfrac{1}{4} = 2$이고, (3)의 (ii)에 의해 $f$는 $q_2$와 호모토픽입니다. (3)의 증명의 $K$는 $K(s, t) = (1 - t)\bigl(\tfrac{1}{4} + 2s\bigr) + 2ts = \tfrac{1 - t}{4} + 2s$이고, 내려 보낸 호모토피는 $F(z, t) = e\bigl(\tfrac{1 - t}{4}\bigr) z^2$입니다. 곧 앞에 곱한 $i$를 원을 따라 $1$까지 천천히 돌려 놓는 변형입니다. $f(1) = i \ne 1$이므로 이 호모토피는 밑점을 지키지 않습니다.
:::

:::counterexample[호모토픽이지만 경로 호모토픽은 아닌 경우]
(4)의 가정 $f(1) = g(1) = 1$이 없으면 (a)에서 (b)가 나오지 않을 수 있습니다. $f(z) = -z$인 $f$와 항등함수 $q_1$을 봅시다. $f \circ e_0 = -e_0$은 연속이고, [[properties-of-winding-number|감는 수의 성질]]의 (1)에서 $c = -1$, $b = 0$, $a = 0$으로 두면 $W(-e_0, 0) = W(e_0, 0) = 1$입니다. 그래서 (3)의 (i)에 의해 $f$는 $q_1$과 호모토픽입니다. 그러나 $f \circ e_0$은 $-1$에서 시작하고 $q_1 \circ e_0 = e_0$은 $1$에서 시작하므로, 둘은 시작점이 달라 경로 호모토픽이 아닙니다([[path-homotopy]]의 경로 호모토피는 시작점과 끝점이 같은 두 연속 경로 사이에서만 정의됩니다).
:::

## 확인 질문

:::check[$f : \mathbb{T} \to \mathbb{T}$가 연속이고 $f(1) = 1$이며 감는 수가 $3$이면 $f_*([\eta_2])$는 무엇인가?]
$[\eta_6]$이다. (5)에 의해 $f_*([\eta_2]) = [\eta_2]^3$이고, [[fundamental-group-of-circle|원의 기본군]]의 (4)의 $[\eta_m][\eta_n] = [\eta_{m+n}]$을 두 번 쓰면 $[\eta_2]^3 = [\eta_6]$이다.
:::

:::check[$q_{-1}$, 곧 $z$를 $\overline{z}$로 보내는 켤레 사상을 두 번 합성한 함수의 감는 수는?]
$1$이다. (6)에 의해 $(-1) \cdot (-1) = 1$이다. (2)의 $q_{-1} \circ q_{-1} = q_1$로도 바로 보인다.
:::
