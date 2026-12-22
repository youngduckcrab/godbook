---
title: 들어올림 판정법
title_en: The Lifting Criterion
aliases: [들어올림 정리, 연속함수의 들어올림, 기본군으로 하는 들어올림 판정, 단일연결 공간에서의 들어올림, lifting criterion, lifting theorem, general lifting criterion]
kind: theorem
field: algebraic-topology
msc: ["57M10", "55Q05"]
level: undergrad
summary: 경로연결이고 국소 경로연결인 공간에서 X 로 가는 연속함수는, 그 유도 준동형의 상이 피복 사상의 유도 준동형의 상에 포함될 때, 그리고 그때에만 피복 공간으로 들어올려진다. 들어올림의 값은 밑점에서 그 점까지 가는 아무 연속 경로를 들어올린 끝점이다. 단일연결이고 국소 경로연결인 공간에서는 언제나 들어올려진다.
requires: [inverse-function, topological-space, neighborhood, subspace-topology, continuous-map, subspace-and-continuity, composition-of-continuous-maps, homeomorphism, connected-space, continuous-path, path-connected-space, locally-path-connected-space, open-connected-sets-are-path-connected, quotient-of-locally-connected, topology-examples, complex-number, modulus-of-complex-number, star-shaped-open-set, unit-circle-parametrization, circle-from-interval, path-homotopy, fundamental-group, induced-homomorphism, group-homomorphism, retraction, simply-connected-space, covering-map, uniqueness-of-lifts, path-lifting, lifting-correspondence, exponential-covering-of-circle, winding-number, fundamental-group-of-circle, degree-of-circle-map]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "Theorem 2.12 (Lifting Theorem), p. 8"
    checked: original
    note: "출처 (1)은 B 가 연결이면 f : B → X 의 들어올림으로서 b₀ 을 y₀ 으로 보내는 것이 많아야 하나라는 것이고, (2)는 B 가 경로연결이고 국소 경로연결일 때 그런 들어올림이 있는 것이 f∗π₁(B, b₀) ⊂ p∗π₁(Y, y₀) 과 같은 말이라는 것이다. (2)의 증명은 b₀ 에서 b 로 가는 아무 경로 u_b 를 잡아 f̃(b) = y₀ · [f u_b] 로 정하고, 두 경로가 같은 값을 준다는 것을 Lemma 2.11 로 보인다. 연속은 근방 하나를 잡은 뒤 'It is evident what f̃ does on this neighborhood of b.' 라고만 적는다. 이 항목의 (1)과 (3)이 그 진술과 식이고, 연속은 판을 통한 역함수로 끝까지 적었다. 출처의 B, b₀ 은 여기의 Z, z₀ 이다. 증명 뒤에 출처는 f : B → S¹ 의 n제곱근이 있을 조건을 증명 없이 적는다."
  - ref: chen-napkin
    loc: "Covering projections 장, Lifting theorem 절의 정리 General lifting criterion 과 그 뒤의 질문과 remark, topology/cover-project.tex:293–370"
    checked: original
    note: "출처는 Y 가 경로연결이고 국소 경로연결일 때 같은 판정을 증명 없이 진술한다(출처의 Y, E, B 는 여기의 Z, Y, X 이다). 바로 뒤의 질문은 Y = [0, 1] 로 두면 무엇이 되는지 묻고, 첫째 remark 는 [0, 1] × [0, 1] 이 단일연결이라 호모토피가 들어올려진다고 적는다. 확인 질문 '$Z = [0, 1]$이고 $z_0 = 0$이면 (4)는 무엇을 말하는가?' 는 그 질문과 같은 것을 묻는다. 둘째 remark 는 바르샤바 원을 들어 국소 경로연결 조건이 정말로 필요하다고 적는다. 직관의 마지막 문단은 그 말을 옮긴 것이고 이 항목은 그 예를 증명하지 않는다. Lifting theorem 절의 마지막 문장(370줄)은 이 판정법의 또 다른 응용으로 complex logarithm 장을 가리킨다. 예시 '별 모양 열린집합 위의 연속인 편각'과 같은 쪽의 응용이다."
  - ref: mathlib4-free-groups
    loc: "Homotopy/Lifting.lean:503–521 (existsUnique_continuousMap_lifts), Homotopy/Lifting.lean:523–549 (existsUnique_continuousMap_lifts_of_range_le)"
    checked: original
    note: "앞의 정리는 단일연결이고 국소 경로연결인 공간에서 가는 연속함수가, 한 점의 들어올림을 정하면 정확히 하나로 들어올려진다는 것이고, 뒤의 정리는 경로연결이고 국소 경로연결인 공간에서 유도 준동형의 상이 포함되면 그렇다는 것이다. (4)와, (1)에서 포함이면 들어올림이 하나 있다는 방향에 해당한다. 뒤의 정리의 증명도 끝점이 같은 두 경로를 하나는 거꾸로 이어 닫힌 경로로 만든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상 $p : Y \to X$, 들어올림, 고르게 덮인 열린집합, 판의 족은 [[covering-map|피복 사상]]의 것이고, "$y_0$에서 시작하는 들어올림"은 [[path-lifting|경로 들어올림]]의 (1)의 것이다. 연속 경로는 [[continuous-path]], 경로연결 공간은 [[path-connected-space|경로연결 공간]], 국소 경로연결 공간은 [[locally-path-connected-space|국소 경로연결 공간]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]]의 것이다. 기본군은 [[fundamental-group]]의 것이고, 유도 준동형 $f_*$, $p_*$는 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 것이다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], $e(t) = \exp(2\pi i t)$인 피복 사상 $e : \mathbb{R} \to \mathbb{T}$는 [[exponential-covering-of-circle|e 는 피복 사상이다]], $q_n(z) = z^n$인 함수 $q_n : \mathbb{T} \to \mathbb{T}$와 그 감는 수는 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 것이다.

아래에서 $p : Y \to X$는 피복 사상이고, $Z$는 위상공간이며, $f : Z \to X$는 연속이다. $z_0 \in Z$와 $y_0 \in Y$는 $f(z_0) = p(y_0)$인 점이고, $x_0$은 이 점 $f(z_0)$이다. $f_*(\pi_1(Z, z_0))$과 $p_*(\pi_1(Y, y_0))$은 각각 $z_0$에서의 $f_*$의 상과 $y_0$에서의 $p_*$의 상이고, 둘 다 $\pi_1(X, x_0)$의 부분집합이다.

1. (판정) $Z$가 경로연결이고 국소 경로연결이라 하자. $f$의 들어올림 $\tilde f : Z \to Y$로서 $\tilde f(z_0) = y_0$인 것이 있는 것은 정확히
   $$
   f_*(\pi_1(Z, z_0)) \subseteq p_*(\pi_1(Y, y_0))
   $$
   일 때이다. 있으면 하나뿐이다.
2. (필요한 조건) $Z$가 아무 위상공간이어도, $f$의 들어올림 $\tilde f$로서 $\tilde f(z_0) = y_0$인 것이 있으면 $f_*(\pi_1(Z, z_0)) \subseteq p_*(\pi_1(Y, y_0))$이다.
3. (들어올림의 식) $\tilde f$가 $\tilde f(z_0) = y_0$인 $f$의 들어올림이고 $\delta$가 $z_0$에서 $z$로 가는 $Z$의 연속 경로이면, $\tilde f(z)$는 $y_0$에서 시작하는 $f \circ \delta$의 들어올림의 끝점이다.
4. (단일연결 공간) $Z$가 단일연결이고 국소 경로연결이면, $f$의 들어올림 $\tilde f$로서 $\tilde f(z_0) = y_0$인 것이 정확히 하나 있다.
5. (원에서 원으로 가는 함수) $g : \mathbb{T} \to \mathbb{T}$가 연속이고 $g(1) = 1$이라 하자. $e$를 통한 $g$의 들어올림이 있는 것은 정확히 $g$의 감는 수가 $0$일 때이다. 특히 정수 $n$에 대하여 $e$를 통한 $q_n$의 들어올림이 있는 것은 정확히 $n = 0$일 때이고, $\mathbb{T}$의 항등함수 $q_1$은 $e$를 통한 들어올림이 없다.
:::

:::english
Covering maps $p : Y \to X$, lifts, evenly covered open sets and families of sheets are as in the entry on covering maps, and "the lift starting at $y_0$" is as in (1) of the entry on path lifting. Paths, path-connected, locally path-connected and simply connected spaces, fundamental groups, and the induced homomorphisms $f_*$, $p_*$ are as in the corresponding entries. The circle $\mathbb{T}$, the covering map $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, the maps $q_n : \mathbb{T} \to \mathbb{T}$, $q_n(z) = z^n$, and winding numbers of maps of the circle are as in the corresponding entries.

Below, $p : Y \to X$ is a covering map, $Z$ is a topological space and $f : Z \to X$ is continuous. The points $z_0 \in Z$ and $y_0 \in Y$ satisfy $f(z_0) = p(y_0)$, and $x_0$ is this point $f(z_0)$. $f_*(\pi_1(Z, z_0))$ and $p_*(\pi_1(Y, y_0))$ are the images of $f_*$ at $z_0$ and of $p_*$ at $y_0$; both are subsets of $\pi_1(X, x_0)$.

1. (Criterion) Let $Z$ be path-connected and locally path-connected. There is a lift $\tilde f : Z \to Y$ of $f$ with $\tilde f(z_0) = y_0$ exactly when $f_*(\pi_1(Z, z_0)) \subseteq p_*(\pi_1(Y, y_0))$. If there is one, it is unique.
2. (Necessary condition) For an arbitrary topological space $Z$, if there is a lift $\tilde f$ of $f$ with $\tilde f(z_0) = y_0$, then $f_*(\pi_1(Z, z_0)) \subseteq p_*(\pi_1(Y, y_0))$.
3. (Formula for the lift) If $\tilde f$ is a lift of $f$ with $\tilde f(z_0) = y_0$ and $\delta$ is a path in $Z$ from $z_0$ to $z$, then $\tilde f(z)$ is the endpoint of the lift of $f \circ \delta$ starting at $y_0$.
4. (Simply connected spaces) If $Z$ is simply connected and locally path-connected, then there is exactly one lift $\tilde f$ of $f$ with $\tilde f(z_0) = y_0$.
5. (Maps of the circle) Let $g : \mathbb{T} \to \mathbb{T}$ be continuous with $g(1) = 1$. There is a lift of $g$ through $e$ exactly when the winding number of $g$ is $0$. In particular, for an integer $n$ there is a lift of $q_n$ through $e$ exactly when $n = 0$, and the identity map $q_1$ of $\mathbb{T}$ has no lift through $e$.
:::

## 직관

연속 경로는 시작점만 정하면 언제나 피복 공간으로 들어올려집니다. $Z$가 구간이 아닌 공간이면 $z_0$에서 $z$로 가는 길이 여러 갈래입니다. 그래서 $f$를 들어올리려면 어느 길을 따라 들어올려도 같은 점에 도착해야 합니다. 이 조건이 깨질 수 있는 곳은 $z_0$으로 돌아오는 닫힌 연속 경로입니다. $Z$ 안의 닫힌 연속 경로를 $f$로 내려보낸 것이 위층에서 닫히지 않으면 $z_0$에서의 값이 둘이 되어 버립니다.

$y_0$에서 시작해 들어올렸을 때 위층에서도 닫히는 닫힌 연속 경로의 경로류는 정확히 $p_*(\pi_1(Y, y_0))$의 원소입니다. (1)은 $Z$에서 오는 닫힌 연속 경로가 모두 그 안에 들기만 하면 다른 장애물은 없다는 것입니다. 공간과 연속함수에 관한 물음이 부분군 둘의 포함으로 바뀝니다.

가정 두 개는 다른 일을 합니다. 경로연결은 $Z$의 모든 점에서 값을 정하는 데 쓰고, 국소 경로연결은 그렇게 정한 함수가 연속임을 보이는 데 씁니다. 가까운 두 점을 짧은 길로 이을 수 있어야 길을 따라 정한 값도 가까이 있기 때문입니다. 국소 경로연결이라는 가정을 뺄 수 있는지에 관하여, 출처 Napkin 은 '바르샤바 원'이라는 단일연결 공간에서 원으로 가는 연속함수를 들어 이 가정이 필요하다고 적습니다. 이 항목은 그 예를 증명하지 않습니다.

## 증명

:::idea
(3)은 $\tilde f \circ \delta$가 $f \circ \delta$의 들어올림이라는 것이고, (2)는 $f = p \circ \tilde f$를 기본군으로 옮긴 것이다. (1)에서 포함이 성립하면 (3)의 식으로 $\tilde f$를 정한다. 두 연속 경로 $\delta$, $\delta'$이 같은 끝점을 주는 것은 $\delta$로 갔다가 $\delta'$을 거꾸로 돌아오는 닫힌 연속 경로에서 나온다. 연속은 점마다, 고르게 덮인 열린집합의 역상 안에 경로연결인 근방을 잡고 그 위에서 $\tilde f$가 $f$에 판의 역함수를 합성한 것임을 보여서 얻는다.
:::

:::hint
$z_0$에서 $z$로 가는 두 연속 경로 $\delta$, $\delta'$으로 $z_0$에서의 닫힌 연속 경로를 만드십시오. 그것을 $f$와 합성한 것의 들어올림은 어디에서 끝나는가?
:::

:::hint
연속은 $Z$의 점 하나의 근방에서만 따지면 됩니다. 그 근방의 점까지 가는 연속 경로로 어떤 것을 고르면 들어올림의 마지막 부분을 식으로 쓸 수 있는가?
:::

:::proof
아래에서 "대응 (6)"은 [[lifting-correspondence|들어올림 대응]]의 번호, "경로 들어올림 (2)"는 [[path-lifting|경로 들어올림]]의 번호, "연속 경로 (4)"는 [[continuous-path]]의 번호, "원 위 사상 (5)"는 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 번호이다.

**(3)의 증명.** 연속 경로 (4)에 의해 $\tilde f \circ \delta$는 $y_0$에서 $\tilde f(z)$로 가는 $Y$의 연속 경로이다. $p \circ (\tilde f \circ \delta) = f \circ \delta$이므로 이것은 $y_0$에서 시작하는 $f \circ \delta$의 들어올림이고, 경로 들어올림 (1)에 의해 그런 들어올림은 하나뿐이다. 그 끝점은 $\tilde f(z)$이다.

**(2)의 증명.** $f = p \circ \tilde f$이므로 유도 준동형의 (3)에 의해 $z_0$에서의 $f_*$는 $y_0$에서의 $p_*$와 $z_0$에서의 $\tilde f_*$의 합성이다. 따라서 모든 $a \in \pi_1(Z, z_0)$에서 $f_*(a) = p_*(\tilde f_*(a)) \in p_*(\pi_1(Y, y_0))$이다.

**(1)의 증명.** 들어올림이 있으면 (2)에 의해 포함이 성립한다. $Z$는 경로연결이므로 [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결이고, [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)에 의해 $z_0$에서의 값이 $y_0$인 들어올림은 많아야 하나이다. 이제 $f_*(\pi_1(Z, z_0)) \subseteq p_*(\pi_1(Y, y_0))$이라 하고 들어올림을 만든다.

*값을 정하기.* $z \in Z$마다
$$
\begin{aligned}
L_z = \{&y \in Y : z_0 \text{에서 } z \text{로 가는} \\
&\text{연속 경로 } \delta \text{가 있어} \\
&y \text{는 } y_0 \text{에서 시작하는} \\
&f \circ \delta \text{의 들어올림의 끝점}\}
\end{aligned}
$$
로 둔다. $L_z$의 원소가 정확히 하나임을 보인다. $Z$가 경로연결이므로 $z_0$에서 $z$로 가는 연속 경로가 있고, $f \circ \delta$는 $f(z_0) = p(y_0)$에서 시작하므로 경로 들어올림 (1)에 의해 $L_z \ne \emptyset$이다.

$\delta$, $\delta'$이 $z_0$에서 $z$로 가는 연속 경로라 하자. $\lambda$를 $y_0$에서 시작하는 $f \circ \delta$의 들어올림, $\lambda'$을 $y_0$에서 시작하는 $f \circ \delta'$의 들어올림이라 하자. $\lambda(1) = \lambda'(1)$임을 보이면 된다. $\delta \ast \delta'^-$는 $z_0$에서의 닫힌 연속 경로이고, 연속 경로 (4)에 의해
$$
f \circ (\delta \ast \delta'^-) = (f \circ \delta) \ast (f \circ \delta')^-
$$
이다. 이 연속 경로를 $\gamma$라 하면 $[\gamma] = f_*([\delta \ast \delta'^-])$는 가정에 의해 $p_*(\pi_1(Y, y_0))$의 원소이므로, 대응 (6)에 의해 $y_0$에서 시작하는 $\gamma$의 들어올림은 $y_0$에서 끝난다. 한편 경로 들어올림 (2)에 의해 그 들어올림은 $\lambda \ast \mu$이고, 여기서 $\mu$는 $\lambda(1)$에서 시작하는 $(f \circ \delta')^-$의 들어올림이다. 따라서 $\mu(1) = y_0$이다. 경로 들어올림 (3)에 의해 $\mu^-$는 $\mu(1) = y_0$에서 시작하는 $((f \circ \delta')^-)^- = f \circ \delta'$의 들어올림이고 $\mu(0) = \lambda(1)$에서 끝난다. 들어올림은 하나뿐이므로 $\mu^- = \lambda'$이고 $\lambda'(1) = \lambda(1)$이다.

$z \in Z$를 $L_z$의 하나뿐인 원소로 보내는 함수를 $\tilde f : Z \to Y$라 하자. $f \circ \delta$의 들어올림의 끝점은 $p$에 의해 $f(\delta(1)) = f(z)$로 가므로 $p \circ \tilde f = f$이다. $\delta$로 $z_0$의 상수 연속 경로를 쓰면 경로 들어올림 (4)에 의해 $\tilde f(z_0) = y_0$이다.

*연속.* $z_1 \in Z$라 하자. $f(z_1)$을 원소로 갖는 고르게 덮인 열린집합 $U$와 $U$ 위의 판의 족 $\mathcal{V}$가 있다. $p(\tilde f(z_1)) = f(z_1) \in U$이므로 피복 사상의 (1)의 (i)에 의해 $\tilde f(z_1) \in V$인 $V \in \mathcal{V}$가 정확히 하나 있다. $f$는 연속이므로 $f^{-1}(U)$는 $z_1$의 근방이고, $Z$가 국소 경로연결이므로 $W \subseteq f^{-1}(U)$이고 경로연결 부분집합인 $z_1$의 근방 $W$가 있다. 이런 $W$를 하나 잡는다. $f$를 $W$로 제한한 함수에 피복 사상의 (1)의 (iv)를 쓰면,
$$
h(w) = (p|_V)^{-1}(f(w))
$$
로 정한 $h : W \to Y$는 연속이고 $p(h(w)) = f(w)$이다. $\tilde f(z_1)$은 $V$에 들고 $p$에 의해 $f(z_1)$로 가므로 $h(z_1) = \tilde f(z_1)$이다.

$w \in W$이면 $\tilde f(w) = h(w)$임을 보인다. $\delta$를 $z_0$에서 $z_1$로 가는 $Z$의 연속 경로라 하고 $\lambda$를 $y_0$에서 시작하는 $f \circ \delta$의 들어올림이라 하자. $\lambda(1) = \tilde f(z_1)$이다. 경로연결 공간의 (1)에 의해 $z_1$에서 $w$로 가는 연속 경로 $\tau$로서 상이 $W$에 드는 것이 있다. 연속 경로 (5)에 의해 $\tau$는 $W$의 연속 경로이고, $h \circ \tau$는 $h(z_1) = \lambda(1)$에서 $h(w)$로 가는 $Y$의 연속 경로이며 $p \circ (h \circ \tau) = f \circ \tau$이다. 곧 $h \circ \tau$는 $\lambda(1)$에서 시작하는 $f \circ \tau$의 들어올림이다. 경로 들어올림 (2)에 의해 $\lambda \ast (h \circ \tau)$는 $y_0$에서 시작하는 $(f \circ \delta) \ast (f \circ \tau) = f \circ (\delta \ast \tau)$의 들어올림이고 $h(w)$에서 끝난다. $\delta \ast \tau$는 $z_0$에서 $w$로 가는 연속 경로이므로 $h(w) \in L_w$, 곧 $\tilde f(w) = h(w)$이다.

따라서 $\tilde f$를 $W$로 제한한 함수는 $h$이고 연속이다. $W$는 $z_1$을 원소로 갖는 $Z$의 열린집합이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (4)에 의해 $\tilde f$는 $z_1$에서 연속이다. $z_1$은 $Z$의 아무 점이었으므로 $\tilde f$는 연속이고, $f$의 들어올림이다.

**(4)의 증명.** 단일연결 공간은 경로연결이고 $\pi_1(Z, z_0)$의 원소는 항등원 하나뿐이다. $f_*$는 준동형이므로 $f_*(\pi_1(Z, z_0))$은 $\pi_1(X, x_0)$의 항등원 하나로 이루어지고, $p_*$도 준동형이므로 그 항등원은 $p_*(\pi_1(Y, y_0))$에 든다. (1)에 의해 들어올림이 정확히 하나 있다.

**(5)의 증명.** $g$의 감는 수를 $n$이라 하자. 원 위 사상 (5)에 의해 모든 $a \in \pi_1(\mathbb{T}, 1)$에서 $g_*(a) = a^n$이고 $g_*([\eta_1]) = [\eta_n]$이다. 여기서 $\eta_n$은 [[fundamental-group-of-circle|원의 기본군]]의 것이다. $s \in \mathbb{R}$이 $e(s) = 1$을 만족하면, 단일연결 공간의 (4)의 (iii)에 의해 $\pi_1(\mathbb{R}, s)$의 원소가 하나뿐이므로 $e_*(\pi_1(\mathbb{R}, s))$는 $\pi_1(\mathbb{T}, 1)$의 항등원 하나로 이루어진다.

$e$를 통한 $g$의 들어올림 $\tilde g$가 있다고 하자. $s = \tilde g(1)$로 두면 $e(s) = g(1) = 1$이고, (2)에 의해 $g_*(\pi_1(\mathbb{T}, 1)) \subseteq e_*(\pi_1(\mathbb{R}, s))$이다. 따라서 $[\eta_n]$은 항등원이다. 원의 기본군의 (4)에 의해 항등원은 $[\eta_0]$이고 $n$을 $[\eta_n]$으로 보내는 함수는 단사이므로 $n = 0$이다.

거꾸로 $n = 0$이라 하자. 모든 $a$에서 $g_*(a) = a^0$은 항등원이므로 $g_*(\pi_1(\mathbb{T}, 1)) \subseteq e_*(\pi_1(\mathbb{R}, 0))$이다. $\mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)에 의해 경로연결이다. 또 그 항목의 (3)에 의해 $e_0 : [0, 1] \to \mathbb{T}$는 몫사상이고 [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (2)에 의해 $[0, 1]$은 국소 경로연결이므로, [[quotient-of-locally-connected|국소 연결 공간의 몫공간]]의 (2)에 의해 $\mathbb{T}$는 국소 경로연결이다. (1)에 의해 $\tilde g(1) = 0$인 들어올림 $\tilde g$가 있다.

원 위 사상 (2)에 의해 $q_n$은 연속이고 감는 수가 $n$이며, $q_n(1) = 1$이다. 따라서 뒤의 두 문장은 앞의 것에 $g = q_n$을 넣은 것이다. $q_1$은 항등함수이고 $1 \ne 0$이다.
:::

## 예시와 반례

:::example[별 모양 열린집합 위의 연속인 편각]
$G$가 $\mathbb{C}$의 [[star-shaped-open-set|별 모양 열린집합]]이고 $0 \notin G$라 합시다. 예컨대 실수부가 양수인 복소수 전체가 그렇습니다. [[retraction|수축사상]]의 (5)의 (iv)의 함수를 $G$로 제한한 $f(z) = z/|z|$는 연속함수 $f : G \to \mathbb{T}$입니다.

$G$는 [[simply-connected-space|단일연결 공간]]의 (4)의 (iii)에 의해 단일연결입니다. [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (4)에 의해 $\mathbb{C}$의 열린집합의 경로 성분은 모두 $\mathbb{C}$의 열린집합이므로, [[locally-path-connected-space|국소 경로연결 공간]]의 (2)와 (3)에 의해 $\mathbb{C}$와 그 열린집합 $G$는 국소 경로연결입니다. $z_0 \in G$와 $e(t_0) = z_0/|z_0|$인 실수 $t_0$을 잡으면 (4)에 의해 연속함수 $\theta : G \to \mathbb{R}$로서
$$
\begin{aligned}
z &= |z|\exp(2\pi i\,\theta(z)), \\
\theta(z_0) &= t_0
\end{aligned}
$$
인 것이 정확히 하나 있습니다. $2\pi\theta(z)$는 $z$의 편각이고, $G$ 전체에서 끊기지 않게 고른 것입니다.
:::

:::counterexample[두 점 이산공간에서 원으로 가는 상수함수]
$Z = \{1, 2\}$에 이산위상을 주고, $f : Z \to \mathbb{T}$를 모든 값이 $1$인 함수라 합시다. $Z$는 국소 경로연결이지만 경로연결은 아닙니다. $z_0 = 1$, $y_0 = 0$으로 두면, 정수 $k$마다 $\tilde f_k(1) = 0$, $\tilde f_k(2) = k$인 함수 $\tilde f_k : Z \to \mathbb{R}$은 $e$를 통한 $f$의 들어올림이고 $z_0$에서의 값이 모두 $0$입니다. $z_0$에서의 값을 정해도 들어올림이 하나로 정해지지 않습니다. $z_0$에서 $2$로 가는 연속 경로가 없어 (3)의 식이 점 $2$에서의 값에 대해 아무 말도 하지 않기 때문입니다.
:::

## 확인 질문

:::check[$Z = [0, 1]$이고 $z_0 = 0$이면 (4)는 무엇을 말하는가?]
$[0, 1]$은 단일연결이고 국소 경로연결이므로, (4)는 $\gamma : [0, 1] \to X$와 $p(y_0) = \gamma(0)$인 $y_0$에 대하여 $y_0$에서 시작하는 들어올림이 정확히 하나 있다는 것, 곧 [[path-lifting|경로 들어올림]]의 (1)입니다. 다만 (1)의 증명이 경로 들어올림을 쓰므로 이것이 경로 들어올림의 새 증명이 되지는 않습니다.
:::

:::check[$p$가 항등함수 $i_X : X \to X$이면 (1)의 조건은 언제 성립하는가?]
언제나 성립합니다. $y_0 = x_0$이고, 유도 준동형의 (3)에 의해 $(i_X)_*$는 $\pi_1(X, x_0)$ 위의 항등함수이므로 그 상은 $\pi_1(X, x_0)$ 전체입니다. 이때 들어올림은 $f$ 자신입니다.
:::

:::check[(1)의 증명에서 국소 경로연결은 어디에 쓰이는가?]
$z_1$의 근방 $f^{-1}(U)$ 안에 경로연결인 근방 $W$를 잡는 한 곳입니다. $W$의 점 $w$까지 $W$를 벗어나지 않고 갈 수 있어야 $f \circ \tau$가 $U$ 안에 머물고, 그래야 그 들어올림이 판 $V$ 안의 $h \circ \tau$가 됩니다. 값 $\tilde f(z)$를 정하는 데에는 쓰이지 않습니다.
:::
