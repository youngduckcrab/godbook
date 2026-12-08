---
title: 경로 들어올림
title_en: Path Lifting
aliases: [연속 경로의 들어올림, 경로 들어올림 보조정리, y₀ 에서 시작하는 들어올림, path lifting, path lifting lemma, unique path lifting]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 피복 사상 p 와 연속 경로 γ, γ 의 시작점 위의 점 y₀ 이 주어지면, p 를 거쳐 γ 가 되고 y₀ 에서 시작하는 연속 경로가 정확히 하나 있다. 이은 연속 경로의 들어올림은 들어올림을 이은 것이고, 거꾸로 가는 연속 경로의 들어올림은 들어올림을 거꾸로 간 것이며, 상수 연속 경로의 들어올림은 상수이다.
requires: [set, subset, function, function-composition, image-and-preimage, adding-or-removing-an-element, family-of-sets, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, archimedean-property, well-ordering-principle, metric-space, open-ball, topological-space, subspace-topology, continuous-map, composition-of-continuous-maps, subspace-and-continuity, compact-space, closed-interval-is-compact, open-and-closed-sets-of-reals, metric-subspace-topology, lebesgue-number-lemma, pasting-lemma, max-metric-and-product-topology, connected-space, connected-subsets-of-reals, continuous-path, complex-number, unit-circle-parametrization, circle-from-interval, covering-map, exponential-covering-of-circle, uniqueness-of-lifts]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres 절의 Lemma path-lifting-lemma, content/homotopy.tex:341–344; Proofs of lifting lemmas 절의 그 증명, content/homotopy.tex:426–443"
    checked: original
    note: "출처 Lemma path-lifting-lemma 는 피복 사상 p : E → B, p(e) = b 인 점 e, γ(0) = b 인 연속 경로 γ 에 대하여 γ̃(0) = e 인 γ 의 lifting γ̃ : [0, 1] → E 가 하나뿐이라는 것이다. (1)과 같은 진술이다. 출처의 증명은 고르게 덮인 열린집합들의 덮개의 역상에 르베그 수 보조정리(Lemma lebesgue-number-lemma)를 써서 [0, 1] 을 분할하고, 분할의 구간마다 그 구간을 보내는 열린집합 U 와 이미 정한 끝점을 품는 조각 V 를 골라 (p|_V)⁻¹ ∘ γ 로 이어 정의하며, 붙인 함수가 연속이라는 것은 닫힌 조각의 붙이기(Remark pasting-closed)로 본다. 이 항목의 증명은 같은 덮개와 르베그 수를 쓰되, 분할을 1/n < δ 인 가장 작은 자연수 n 의 등분으로 정하고, 'k/n 까지의 들어올림이 있다'는 명제를 귀납으로 증명한다. 출처의 유일성 증명(437–442)은 구간마다 연결 성분의 논법을 쓰고, 이 항목은 uniqueness-of-lifts 의 (2)를 [0, 1] 전체에 한 번 쓴다. (2)–(5)는 출처가 이 보조정리에 적지 않고 뒤에서 쓴다: Proposition lifting-correspondence-props 의 증명(362)은 E 의 연속 경로 γ̃ 가 p ∘ γ̃ 의 들어올림이라고 적고((5)), n = 1 인 정리의 증명(383)은 γ_n 의 들어올림 m + γ̃_n 을 γ̃_m 에 이은 것이 γ_m ⋆ γ_n 의 들어올림이라고 적는다((2)의 한 경우). 예시 '$e(3s)$의 들어올림'은 같은 증명(379)이 γ_m 의 들어올림을 t ↦ mt 로 적는 것의 m = 3 인 경우와 같은 대상이고, 그 예시의 2 에서 시작하는 들어올림 3s + 2 는 383 의 m + γ̃_n 과 같은 꼴이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Corollary 2.6 (Unique path lifting), p. 6; Theorem 2.5 의 증명 첫 문단(B 가 한 점인 경우), p. 6"
    checked: original
    note: "출처 Corollary 2.6 은 x₀ 에서 x₁ 로 가는 연속 경로 u 와 섬유 p⁻¹(x₀) 의 점 y₀ 에 대하여 ũ(0) = y₀ 인 들어올림 ũ 가 하나뿐이라는 것과, 경로 호모토픽인 두 경로의 들어올림이 경로 호모토픽이라는 것을 함께 적는다. 앞의 것이 (1)이다. 출처는 이것을 Theorem 2.5(호모토피 들어올림)에서 B 를 한 점으로 두어 얻고, Theorem 2.5 의 증명 첫 문단이 그 경우의 존재를 르베그 보조정리의 분할로 보인다. 그 문단은 분할의 각 구간이 고르게 덮인 근방으로 옮겨진다고 한 뒤, 다음 문장에서 U 를 u(t_{i−1}) 의 고르게 덮인 근방이라고만 적는다. 그 뒤의 (p|(U × {ℓ}))⁻¹ ∘ u|[t_{i−1}, t_i] 가 뜻이 있으려면 U 는 u([t_{i−1}, t_i]) 를 품는, 분할이 주는 근방이어야 한다. 이 항목의 증명은 그 근방을 쓴다. 출처 Definition 2.8(p. 7, monodromy functor)의 F(p)(uv) = F(p)(v) ∘ F(p)(u) 는 이은 경로의 들어올림의 끝점에 관한 것으로 (2)와 같은 내용에 기댄다. 예시 '$e(3s)$의 들어올림'은 출처 Theorem 3.1 의 증명(p. 8)이 0 에서 n 으로 가는 경로 u_n(t) = nt 를 p ∘ u_n = ω_n 의 들어올림으로 쓰는 것의 n = 3 인 경우와 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
피복 사상과 들어올림, 판의 족은 [[covering-map|피복 사상]]의 것이고, 연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이다. 닫힌구간 $[0, 1]$에는 $\mathbb{R}$의 보통 위상의 부분공간 위상을 준다. 아래에서 $p : Y \to X$는 피복 사상이고, 연속 경로 $\gamma : [0, 1] \to X$의 들어올림은 [[covering-map|피복 사상]]의 뜻, 곧 연속함수 $\tilde\gamma : [0, 1] \to Y$로서 $p \circ \tilde\gamma = \gamma$인 것이다. 들어올림 $\tilde\gamma$는 $Y$의 연속 경로이다.

1. (있고 하나뿐이다) $\gamma$가 $X$의 연속 경로이고 $y_0 \in Y$이며 $p(y_0) = \gamma(0)$이면, $\gamma$의 들어올림 $\tilde\gamma$로서 $\tilde\gamma(0) = y_0$인 것이 정확히 하나 있다. 이것을 **$y_0$에서 시작하는 $\gamma$의 들어올림**이라 한다. 그 끝점 $\tilde\gamma(1)$은 $p(\tilde\gamma(1)) = \gamma(1)$을 만족한다.
2. (이은 연속 경로) $\gamma$, $\delta$가 $X$의 연속 경로이고 $\gamma(1) = \delta(0)$이며, $\tilde\gamma$가 $y_0$에서 시작하는 $\gamma$의 들어올림이라 하자. 그러면 $\tilde\gamma(1)$에서 시작하는 $\delta$의 들어올림 $\tilde\delta$가 있고, $\tilde\gamma \ast \tilde\delta$가 정의되며, $\tilde\gamma \ast \tilde\delta$는 $y_0$에서 시작하는 $\gamma \ast \delta$의 들어올림이다. 그 끝점은 $\tilde\delta(1)$이다.
3. (거꾸로 가는 연속 경로) $\tilde\gamma$가 $y_0$에서 시작하는 $\gamma$의 들어올림이면, $\tilde\gamma^-$는 $\tilde\gamma(1)$에서 시작하는 $\gamma^-$의 들어올림이고 그 끝점은 $y_0$이다.
4. (상수 연속 경로) $x \in X$이고 $y_0 \in Y$이며 $p(y_0) = x$이면, $y_0$에서 시작하는 $x$의 상수 연속 경로의 들어올림은 $y_0$의 상수 연속 경로이다.
5. ($Y$의 연속 경로) $\sigma$가 $Y$의 연속 경로이면 $p \circ \sigma$는 $X$의 연속 경로이고, $\sigma$는 $\sigma(0)$에서 시작하는 $p \circ \sigma$의 들어올림이다.
:::

:::english
Covering maps, lifts and families of sheets are as in the entry on covering maps, and paths (continuous paths), constant paths, reverse paths $\gamma^-$ and concatenations $\gamma \ast \delta$ are as in the entry on paths in a topological space. The closed interval $[0, 1]$ carries the subspace topology of the usual topology of $\mathbb{R}$. Below, $p : Y \to X$ is a covering map, and a lift of a path $\gamma : [0, 1] \to X$ is in the sense of the entry on covering maps, that is, a continuous function $\tilde\gamma : [0, 1] \to Y$ with $p \circ \tilde\gamma = \gamma$. A lift $\tilde\gamma$ is a path in $Y$.

1. (Existence and uniqueness) If $\gamma$ is a path in $X$, $y_0 \in Y$ and $p(y_0) = \gamma(0)$, then there is exactly one lift $\tilde\gamma$ of $\gamma$ with $\tilde\gamma(0) = y_0$. It is called **the lift of $\gamma$ starting at $y_0$**. Its endpoint $\tilde\gamma(1)$ satisfies $p(\tilde\gamma(1)) = \gamma(1)$.
2. (Concatenation) Let $\gamma$, $\delta$ be paths in $X$ with $\gamma(1) = \delta(0)$, and let $\tilde\gamma$ be the lift of $\gamma$ starting at $y_0$. Then there is a lift $\tilde\delta$ of $\delta$ starting at $\tilde\gamma(1)$, $\tilde\gamma \ast \tilde\delta$ is defined, and $\tilde\gamma \ast \tilde\delta$ is the lift of $\gamma \ast \delta$ starting at $y_0$. Its endpoint is $\tilde\delta(1)$.
3. (Reverse path) If $\tilde\gamma$ is the lift of $\gamma$ starting at $y_0$, then $\tilde\gamma^-$ is the lift of $\gamma^-$ starting at $\tilde\gamma(1)$, and its endpoint is $y_0$.
4. (Constant path) If $x \in X$, $y_0 \in Y$ and $p(y_0) = x$, then the lift of the constant path at $x$ starting at $y_0$ is the constant path at $y_0$.
5. (Paths in $Y$) If $\sigma$ is a path in $Y$, then $p \circ \sigma$ is a path in $X$, and $\sigma$ is the lift of $p \circ \sigma$ starting at $\sigma(0)$.
:::

## 직관

아래 공간 $X$에서 연속 경로 $\gamma$를 따라 걷는 사람의 발자국을, 위층 $Y$에서 $y_0$부터 따라 걷는다고 생각합니다. 아주 짧은 구간 동안 $\gamma$는 고르게 덮인 열린집합 하나 안에 머물고, 그 위에서 $Y$는 서로 떨어진 판들입니다. 지금 서 있는 점의 판을 골라 그 판 위에서 $\gamma$를 그대로 따라가면 됩니다. 판 위에서 $p$는 위상동형사상이므로 그렇게 따라간 자취는 연속입니다.

구간을 얼마나 짧게 잘라야 하는지가 문제인데, $[0, 1]$이 콤팩트라는 것이 "모든 곳에서 통하는 하나의 길이" $\delta$(르베그 수)를 줍니다. 그래서 $[0, 1]$을 길이 $\tfrac{1}{n} < \delta$인 $n$개의 구간으로 등분하고 한 구간씩 이어 붙입니다. 매 단계에서 판을 바꿔 탈 수는 없습니다. 끝점에서 이미 정해진 점을 품는 판은 하나뿐이고, 들어올림은 한 점에서 정해지면 전체가 정해집니다(들어올림의 유일성).

(2)–(5)는 이 하나뿐임에서 곧바로 나옵니다. 후보를 하나 만들어 $p$를 거치면 원래 연속 경로가 되는지와 시작점이 맞는지만 보면 됩니다.

## 증명

:::idea
고르게 덮인 열린집합의 역상들로 $[0, 1]$을 덮고 르베그 수 $\delta$를 얻는다. $\tfrac{1}{n} < \delta$인 등분의 각 구간은 고르게 덮인 열린집합 하나로 옮겨지므로 그 위에서는 판 하나의 역으로 들어올릴 수 있다. "$[0, \tfrac{m}{n}]$ 위의 들어올림이 있다"를 $m$에 대한 귀납으로 증명하고, 하나뿐임은 $[0, 1]$이 연결이라는 것과 들어올림의 유일성에서 얻는다.
:::

:::hint
덮개는 고르지 말고 조건으로 정하십시오: $\{\gamma^{-1}(U) : U$는 $X$의 열린집합이고 $p$에 대하여 고르게 덮여 있다$\}$. 귀납의 한 단계에서는 이미 얻은 들어올림의 끝점을 품는 판을 [[covering-map|피복 사상]]의 (1)의 (i)로 얻고, (1)의 (iv)로 그 구간 위를 들어올립니다.
:::

:::proof
아래에서 "피복 (1)의 (iv)"는 [[covering-map|피복 사상]]의 번호, "연속 경로 (3)"은 [[continuous-path]]의 번호, "부분공간 연속 (2)"는 [[subspace-and-continuity|부분공간 위상과 연속]]의 번호이다. 실수의 계산과 부등식은 [[real-number-arithmetic]]의 (K) 법칙과 [[order-properties-of-reals]]로 한다. 닫힌구간 $[a, b]$는 $a < b$일 때만 쓴다.

**(1)의 있다.** $\gamma$와 $y_0$이 (1)의 가정을 만족한다고 하자.

*덮개와 르베그 수.* $[0, 1]$에 $\mathbb{R}$의 보통 거리의 부분공간 거리 $d$를 주면 [[metric-subspace-topology]]의 (2)에 의해 그 거리위상은 $[0, 1]$의 위상과 같고, [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 거리공간 $([0, 1], d)$는 콤팩트이다.
$X$의 열린집합 가운데 $p$에 대하여 고르게 덮인 것 전체의 집합족을 $\mathcal{E}$라 하고
$$
\mathcal{U} = \bigl\{\gamma^{-1}(U) : U \in \mathcal{E}\bigr\}
$$
로 둔다. $\mathcal{E}$와 $\mathcal{U}$는 조건으로 정한 집합족이다. $\gamma$가 연속이므로 $\mathcal{U}$의 원소는 $[0, 1]$의 열린집합이다. $t \in [0, 1]$이면 피복 사상의 정의의 (iii)에 의해 $\gamma(t) \in U$이고 고르게 덮인 열린집합 $U$가 있으므로 $t \in \gamma^{-1}(U) \in \mathcal{U}$이다. 따라서 $\mathcal{U}$는 $[0, 1]$의 열린 덮개이고, [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 $\mathcal{U}$의 르베그 수 $\delta > 0$이 있다. 곧 모든 $t \in [0, 1]$에 대하여 $B(t, \delta) \subseteq W$인 $W \in \mathcal{U}$가 있다. 여기서 $B(t, \delta)$는 $([0, 1], d)$의 공이고, [[open-ball]]의 (7)과 (5)에 의해 $|s - t| < \delta$인 $s \in [0, 1]$ 전체이다.

*등분.* [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\tfrac{1}{n} < \delta$인 자연수 $n$이 있으므로, [[well-ordering-principle|정렬 원리]]의 (2)에 의해 그런 자연수 가운데 가장 작은 것이 있다. 그것을 $n$이라 한다. $0 \le k \le n$인 정수 $k$마다 $t_k = \tfrac{k}{n}$으로 두면 $t_0 = 0$, $t_n = 1$, $0 \le t_k \le 1$이고 $k < n$이면 $t_k < t_{k+1}$이다. $0 \le k \le n - 1$이면 $J_k = [t_k, t_{k+1}]$로 둔다.

*주장 A.* $0 \le k \le n - 1$이면 $\gamma(J_k) \subseteq U$이고 고르게 덮인 $X$의 열린집합 $U$가 있다. 증명: $t_k \in [0, 1]$이므로 $B(t_k, \delta) \subseteq W$인 $W \in \mathcal{U}$가 있고, $\mathcal{U}$의 정의에 의해 $W = \gamma^{-1}(U)$인 고르게 덮인 열린집합 $U$가 있다. $s \in J_k$이면 $0 \le s - t_k \le \tfrac{1}{n} < \delta$이므로 [[absolute-value]]의 (1)에 의해 $|s - t_k| < \delta$이고, $s \in B(t_k, \delta) \subseteq \gamma^{-1}(U)$, 곧 $\gamma(s) \in U$이다.

*주장 B.* $0 \le k \le n - 1$이고 $y \in Y$이며 $p(y) = \gamma(t_k)$이면, 연속함수 $h : J_k \to Y$로서 $p \circ h = \gamma|_{J_k}$이고 $h(t_k) = y$인 것이 있다. 증명: 주장 A의 $U$와 그 위의 판의 족 $\mathcal{V}$를 잡는다. $p(y) = \gamma(t_k) \in U$이므로 피복 (1)의 (i)에 의해 $y \in V$인 $V \in \mathcal{V}$가 있다. 부분공간 연속 (2)에 의해 $\gamma|_{J_k}$는 연속이고 주장 A에 의해 그 값은 $U$에 든다. 피복 (1)의 (iv)를 $g = \gamma|_{J_k}$에 쓰면 연속함수 $h : J_k \to Y$로서 값이 모두 $V$에 들고 $p \circ h = \gamma|_{J_k}$인 것이 있다. $h(t_k)$와 $y$는 둘 다 $V$의 점이고 $p$의 값이 $\gamma(t_k)$이므로, 피복 (1)의 (ii)에 의해 $h(t_k) = y$이다.

*주장 C(귀납).* 자연수 $m$마다 명제 $\Psi_m$을 "$m \le n$이면 연속함수 $g : [0, t_m] \to Y$로서 $p \circ g = \gamma|_{[0, t_m]}$이고 $g(0) = y_0$인 것이 있다"로 둔다. [[mathematical-induction|수학적 귀납법]]으로 모든 자연수 $m$에서 $\Psi_m$을 보인다.

- $\Psi_1$: $1 \le n$이다. 주장 B를 $k = 0$, $y = y_0$에 쓰면 $J_0 = [0, t_1]$ 위의 그런 $h$가 있다.
- $\Psi_m$에서 $\Psi_{m+1}$: $m + 1 \le n$이라 하자. 그러면 $m \le n$이므로 $\Psi_m$에 의해 $[0, t_m]$ 위의 그런 $g$가 있다. $y = g(t_m)$으로 두면 $p(y) = \gamma(t_m)$이고 $m \le n - 1$이므로, 주장 B를 $k = m$에 쓰면 연속함수 $h : J_m \to Y$로서 $p \circ h = \gamma|_{J_m}$, $h(t_m) = y$인 것이 있다. $A_1 = [0, t_m]$, $A_2 = J_m = [t_m, t_{m+1}]$로 두면 $A_1 \cup A_2 = [0, t_{m+1}]$이고 $A_1 \cap A_2 = \{t_m\}$이며, $t_m$에서 $g(t_m) = y = h(t_m)$이다. [[pasting-lemma|붙이기 보조정리]]의 (1)에 의해 $G = g \cup h$는 $[0, t_{m+1}]$에서 $Y$로의 함수이고 $G|_{A_1} = g$, $G|_{A_2} = h$이다. [[open-and-closed-sets-of-reals]]의 (2)에 의해 $A_1$, $A_2$는 $\mathbb{R}$의 닫힌집합이므로 [[subspace-topology]]의 (3)의 (i)에 의해 $[0, t_{m+1}]$의 닫힌집합이고, 같은 항목의 (4)에 의해 $A_1$, $A_2$의 위상은 $[0, t_{m+1}]$의 부분공간으로 보아도 $\mathbb{R}$의 부분공간으로 보아도 같다. 그래서 붙이기 보조정리의 (3)에 의해 $G$는 연속이다. $A_1$과 $A_2$의 점에서 각각 $p(G(s)) = p(g(s)) = \gamma(s)$, $p(G(s)) = p(h(s)) = \gamma(s)$이므로 $p \circ G = \gamma|_{[0, t_{m+1}]}$이고, $G(0) = g(0) = y_0$이다. 따라서 $\Psi_{m+1}$이 성립한다.

$\Psi_n$에 의해 $t_n = 1$이므로 연속함수 $\tilde\gamma : [0, 1] \to Y$로서 $p \circ \tilde\gamma = \gamma$이고 $\tilde\gamma(0) = y_0$인 것이 있다. 이것이 $y_0$에서 시작하는 $\gamma$의 들어올림이다.

**(1)의 하나뿐이다.** $\tilde\gamma$, $\tilde\gamma'$이 둘 다 $\gamma$의 들어올림이고 $\tilde\gamma(0) = \tilde\gamma'(0) = y_0$이라 하자. [[connected-subsets-of-reals]]의 (2)에 의해 $[0, 1]$은 $\mathbb{R}$의 연결 부분집합이고, [[connected-space|연결공간]]의 (3)에 의해 연결공간이다. [[uniqueness-of-lifts|들어올림의 유일성]]의 (2)를 $Z = [0, 1]$, $f = \gamma$, $z_0 = 0$에 쓰면 $\tilde\gamma = \tilde\gamma'$이다. 끝점에 대해서는 $p(\tilde\gamma(1)) = \gamma(1)$이다.

**(2).** $p(\tilde\gamma(1)) = \gamma(1) = \delta(0)$이므로 (1)에 의해 $\tilde\gamma(1)$에서 시작하는 $\delta$의 들어올림 $\tilde\delta$가 있다. $\tilde\gamma(1) = \tilde\delta(0)$이므로 연속 경로 (3)에 의해 $\tilde\gamma \ast \tilde\delta$는 $\tilde\gamma(0) = y_0$에서 $\tilde\delta(1)$로 가는 $Y$의 연속 경로이다. 연속 경로 (4)를 $f = p$에 쓰면 $p \circ (\tilde\gamma \ast \tilde\delta) = (p \circ \tilde\gamma) \ast (p \circ \tilde\delta) = \gamma \ast \delta$이다. 따라서 $\tilde\gamma \ast \tilde\delta$는 $\gamma \ast \delta$의 들어올림이고 $y_0$에서 시작하므로, (1)의 하나뿐임에 의해 $y_0$에서 시작하는 $\gamma \ast \delta$의 들어올림이다.

**(3).** 연속 경로 (2)에 의해 $\tilde\gamma^-$는 $\tilde\gamma(1)$에서 $\tilde\gamma(0) = y_0$으로 가는 연속 경로이고, 연속 경로 (4)에 의해 $p \circ \tilde\gamma^- = (p \circ \tilde\gamma)^- = \gamma^-$이다. (1)의 하나뿐임에 의해 결론이 나온다.

**(4).** 연속 경로 (1)에 의해 $y_0$의 상수 연속 경로 $c$는 $[0, 1]$에서 $Y$로의 연속함수이고, 모든 $t$에서 $p(c(t)) = p(y_0) = x$이므로 $p \circ c$는 $x$의 상수 연속 경로이다. $c(0) = y_0$이므로 (1)의 하나뿐임에 의해 결론이 나온다.

**(5).** 연속 경로 (4)에 의해 $p \circ \sigma$는 $X$의 연속 경로이다. $\sigma$는 연속이고 $p \circ \sigma = p \circ \sigma$이므로 $p \circ \sigma$의 들어올림이고, $\sigma(0)$에서 시작한다. (1)의 하나뿐임에 의해 결론이 나온다.
:::

## 예시와 반례

:::example[$e(3s)$의 들어올림]
[[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 피복 사상입니다. $\gamma(s) = e(3s)$로 정한 $\gamma : [0, 1] \to \mathbb{T}$는 $1$에서 $1$로 가는 연속 경로입니다. $s$를 $3s$로 보내는 함수 $\sigma : [0, 1] \to \mathbb{R}$는 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속 경로이고 $e \circ \sigma = \gamma$이므로, (5)에 의해 $0$에서 시작하는 $\gamma$의 들어올림은 $\sigma$이고 그 끝점은 $3$입니다. [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (2)에 의해 $s$에서의 값이 $3s + 2$인 함수는 $2$에서 시작하는 $\gamma$의 들어올림이고 그 끝점은 $5$입니다.

$\gamma$는 시작점과 끝점이 같지만 그 들어올림은 시작점과 끝점이 다릅니다. 두 끝점의 차 $3$은 어디에서 시작해도 같은데, 같은 항목의 (3)의 (ii)에 의해 두 들어올림의 차가 한 정수로 고정되기 때문입니다.
:::

:::example[반원 두 개를 이은 연속 경로]
$\gamma(s) = e(\tfrac{s}{2})$, $\delta(s) = e(\tfrac{s + 1}{2})$로 정한 $\mathbb{T}$의 연속 경로는 $\gamma(1) = e(\tfrac{1}{2}) = \delta(0)$이고, [[continuous-path]]의 (3)의 식으로 $0 \le t \le \tfrac{1}{2}$에서 $(\gamma \ast \delta)(t) = e(t)$, $\tfrac{1}{2} \le t \le 1$에서 $(\gamma \ast \delta)(t) = e(\tfrac{2t - 1 + 1}{2}) = e(t)$입니다. $0$에서 시작하는 $\gamma$의 들어올림은 $s$를 $\tfrac{s}{2}$로 보내는 연속 경로이고 끝점은 $\tfrac{1}{2}$이며, $\tfrac{1}{2}$에서 시작하는 $\delta$의 들어올림은 $s$를 $\tfrac{s + 1}{2}$로 보내는 연속 경로입니다(둘 다 (5)). (2)에 의해 $0$에서 시작하는 $\gamma \ast \delta$의 들어올림은 이 둘을 이은 것이고, 그 값은 $t \le \tfrac{1}{2}$에서 $\tfrac{2t}{2} = t$, $t \ge \tfrac{1}{2}$에서 $\tfrac{2t - 1 + 1}{2} = t$입니다. 곧 $[0, 1]$의 항등함수이고 끝점은 $1$입니다.
:::

:::counterexample[$(0, 2)$로 제한한 $e$를 거치는 연속 경로]
[[covering-map|피복 사상]]의 반례 '$(0, 2)$로 제한한 $e$'의 연속 전사 $q : (0, 2) \to \mathbb{T}$를 봅니다. $\gamma(s) = e(\tfrac{1}{2} + s)$로 정한 $\mathbb{T}$의 연속 경로와, [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $q(\tfrac{3}{2}) = e(\tfrac{3}{2}) = e(\tfrac{1}{2}) = \gamma(0)$인 점 $\tfrac{3}{2}$에 대하여, 연속함수 $\lambda : [0, 1] \to (0, 2)$로서 $q \circ \lambda = \gamma$이고 $\lambda(0) = \tfrac{3}{2}$인 것은 없습니다.

그런 $\lambda$가 있다고 해 봅시다. 공역을 $\mathbb{R}$로 키운 $\lambda$는 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 연속이고 $e \circ \lambda = \gamma$이므로, 피복 사상 $e$를 통한 $\gamma$의 들어올림입니다. $s$를 $\tfrac{1}{2} + s$로 보내는 함수 $[0, 1] \to \mathbb{R}$는 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속이고 $e$와의 합성이 $\gamma$이므로 $\gamma$의 들어올림이며, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (2)에 의해 $s$를 $\tfrac{3}{2} + s$로 보내는 함수도 $\gamma$의 들어올림이고 $0$에서 값이 $\tfrac{3}{2}$입니다. (1)의 하나뿐임에 의해 $\lambda(s) = \tfrac{3}{2} + s$이고, $\lambda(\tfrac{1}{2}) = 2$는 $(0, 2)$에 들지 않습니다. 어긋납니다. $q$가 피복 사상이 아니어서 (1)이 성립하지 않는 경우입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $n$을 $\tfrac{1}{n} < \delta$인 가장 작은 자연수가 아니라 그런 자연수 아무것으로 잡아도 되는가?]
됩니다. 증명이 쓰는 것은 $\tfrac{1}{n} < \delta$뿐이므로, 그런 $n$이 있다는 것에서 하나를 잡아 이어 가면 같은 결론이 나옵니다. 가장 작은 것으로 정해 두면 $n$이 하나로 정해져 읽기 쉬울 뿐입니다. 들어올림 자체는 $n$에 따라 달라지지 않습니다. (1)의 하나뿐임에 의해 어느 $n$으로 만들어도 같은 함수입니다.
:::

:::check[시작점과 끝점이 같은 연속 경로 $\gamma \ast \gamma^-$의 들어올림은 시작점으로 돌아오는가?]
돌아옵니다. $\tilde\gamma$를 $y_0$에서 시작하는 $\gamma$의 들어올림이라 하면 (3)에 의해 $\tilde\gamma^-$는 $\tilde\gamma(1)$에서 시작하는 $\gamma^-$의 들어올림이므로, (2)에 의해 $y_0$에서 시작하는 $\gamma \ast \gamma^-$의 들어올림은 $\tilde\gamma \ast \tilde\gamma^-$이고 그 끝점은 $\tilde\gamma^-(1) = y_0$입니다. 예시 '$e(3s)$의 들어올림'의 $\gamma$처럼 시작점과 끝점이 같아도 들어올림이 돌아오지 않는 연속 경로와 견주어 보십시오.
:::
