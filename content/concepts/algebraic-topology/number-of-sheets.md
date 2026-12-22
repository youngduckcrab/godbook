---
title: 피복 사상의 장수
title_en: The Number of Sheets of a Covering Map
aliases: [장수, 섬유의 원소의 개수, 장수와 부분군의 지표, 단사인 피복 사상, number of sheets, n-sheeted covering, finite covering]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 경로연결 공간의 피복 사상은 섬유마다 점의 개수가 같고, 그것이 유한할 때 장수라 한다. 피복 공간도 경로연결이면 장수는 유도 준동형의 상이 기본군에서 갖는 지표이다. 단일연결 공간의 경로연결인 피복 공간은 그 공간과 위상동형이고, 원 위의 n제곱은 장수가 n 인 피복 사상이다.
requires: [injective-surjective-bijective, equal-cardinality, finite-set, number-of-elements-is-unique, natural-numbers-are-infinite, topological-space, topology-examples, product-topology, subspace-topology, subspace-and-continuity, composition-of-continuous-maps, homeomorphism, homeomorphism-examples, interval, continuous-path, path-connected-space, continuous-image-of-path-connected, left-coset, lagrange-theorem, homomorphism-kernel-and-image, power-in-a-group, roots-of-unity, unit-circle-parametrization, circle-from-interval, path-homotopy, fundamental-group, induced-homomorphism, simply-connected-space, covering-map, path-lifting, lifting-correspondence, exponential-covering-of-circle, fundamental-group-of-circle, degree-of-circle-map, special-unitary-group, rotation-group, su2-to-so3, su2-covers-so3, fundamental-group-acts-on-a-fiber]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "Example 2.4, p. 6; Corollary 2.7 (1), pp. 6–7; Lemma 2.11 (2), p. 7; 8절 Lemma 8.3 과 그 앞 문단, p. 28"
    checked: original
    note: "출처 Corollary 2.7 (1)은 x₁ 에서 x₂ 로 가는 경로를 곱하면 x₁ 위의 섬유가 x₂ 위의 섬유로 전단사로 옮겨진다고 적는다. (1)이 그것이다. Lemma 2.11 (2)는 X 와 Y 가 경로연결이면 |π₁(X, x₀) : π₁(Y, y₀)| = |p⁻¹(x₀)| 이라고 적는다. (2)가 그것이고, 유한하지 않은 경우를 나눈 것과 잉여류의 좌우를 맞춘 것은 이 항목의 길이다. Example 2.4 는 p_n(z) = zⁿ 이 섬유가 ℤ/nℤ 인 원의 피복 사상이라고 n ∈ ℤ 전체에 대하여 증명 없이 적는데, n = 0 이면 p_0 은 상수함수라 전사가 아니다. (4)는 n ≥ 1 에서 판을 밝혀 증명한다. 출처의 p_n 은 이 사이트의 q_n 이다. (4)의 (ii)는 같은 예의 섬유가 ℤ 인 p_∞ 이다. 8절은 Sp(1) → SO(3) 이 double covering 이고 SO(3) 의 기본군이 {±1} 이라고 적는다. (4)의 (iii)과 확인 질문 '$\\pi_1(\\operatorname{SO}(3), I_3)$의 원소는 몇 개인가?'와 같은 결과이다."
  - ref: niu-finitely-generated-free-groups
    loc: "Theorem 11, p. 9"
    checked: original
    note: "출처는 두 공간이 경로연결일 때 'The number of sheets' 가 기본군의 상의 지표와 같다는 것을 증명 없이 적는다. (2)의 진술이다."
  - ref: chen-napkin
    loc: "Covering projections 장, The algebra of fundamental groups 절의 예 Subgroups of ℤ, topology/cover-project.tex:600–614; Even coverings and covering projections 절의 예 Tautological covering projection 과 Covering of S¹ by itself, topology/cover-project.tex:65–75, 144–148; Regular coverings 절의 예 Fundamental group of ℝP², topology/cover-project.tex:552–562"
    checked: original
    note: "출처는 ℤ 의 자명한 부분군에 ℝ → S¹ 을, n ≥ 1 인 nℤ 에 z ↦ zⁿ 을 짝짓는다. (4)의 (i)의 부분군 {[η_{nk}] : k ∈ ℤ} 가 그 nℤ 이다. 예시 '$q_3$의 세 판'은 출처의 예 Covering of S¹ by itself 와 같은 z ↦ z³ 이며, 출처는 이것이 왜 피복인지를 독자에게 묻는다. 반례 '단일연결 공간 위의 두 조각짜리 피복 공간'은 B 를 n 벌 늘어놓는 예 Tautological covering projection 에서 n = 2 인 꼴이다. ℝP² 의 예는 섬유의 크기가 2 라는 것에서 기본군의 원소의 개수를 얻는다. (2)의 단일연결인 경우와 같은 셈이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
피복 사상과 섬유는 [[covering-map|피복 사상]]의 것이고, "$y$에서 시작하는 들어올림"은 [[path-lifting|경로 들어올림]]의 (1)의 것이다. 경로연결 공간은 [[path-connected-space|경로연결 공간]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]], 위상동형사상과 열린 사상은 [[homeomorphism|위상동형사상]]의 것이다. "크기가 같다"는 [[equal-cardinality|크기가 같은 집합]], 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]] 항목의 것이고, 부분군의 지표와 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]]의 것이다. $P_y = p_*(\pi_1(Y, y))$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 부분군이다.

아래에서 $p : Y \to X$는 피복 사상이다.

1. (섬유의 크기) $x, x' \in X$이고 $\alpha$가 $x$에서 $x'$으로 가는 $X$의 연속 경로라 하자. $y \in p^{-1}(\{x\})$를 $y$에서 시작하는 $\alpha$의 들어올림의 끝점으로 보내는 함수
   $$
   T_\alpha : p^{-1}(\{x\}) \to p^{-1}(\{x'\})
   $$
   는 전단사이고 그 역함수는 $T_{\alpha^-}$이다. 따라서 $X$가 경로연결이면 모든 섬유의 크기가 같다.

**장수.** $X$가 공집합이 아닌 경로연결 공간이라 하자. (1)에 의해 섬유 하나가 유한집합이면 모든 섬유가 유한집합이고 원소의 개수가 같다. 이때 $p$의 **장수가 유한하다**고 하고, 그 원소의 개수를 $p$의 **장수**(number of sheets)라 한다. $p$는 전사이므로 장수는 자연수이다. 섬유가 유한집합이 아니면 $p$의 장수가 유한하지 않다고 한다.

2. (장수와 지표) $X$와 $Y$가 경로연결이고 $y_0 \in Y$, $x_0 = p(y_0)$이라 하자.
   - (i) $p$의 장수가 유한한 것은 정확히 $\pi_1(X, x_0)$에서 $P_{y_0}$의 지표가 유한할 때이다. 그때 $p$의 장수는 $[\pi_1(X, x_0) : P_{y_0}]$이다.
   - (ii) $Y$가 단일연결이면, $p$의 장수가 유한한 것은 정확히 $\pi_1(X, x_0)$이 유한군일 때이고, 그때 장수는 $|\pi_1(X, x_0)|$이다.
3. (단사인 피복 사상)
   - (i) 피복 사상은 열린 사상이다.
   - (ii) 단사인 피복 사상은 위상동형사상이다. 따라서 $X$가 공집합이 아닌 경로연결 공간이면, $p$가 위상동형사상인 것은 정확히 $p$의 장수가 $1$일 때이다.
   - (iii) $X$가 단일연결이고 $Y$가 경로연결이면 $p$는 위상동형사상이다.
4. (예)
   - (i) $n$이 자연수이면 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 $q_n : \mathbb{T} \to \mathbb{T}$, 곧 $q_n(z) = z^n$은 장수가 $n$인 피복 사상이다. $1$ 위의 섬유는 [[roots-of-unity|1 의 n제곱근]] 전체의 집합 $\mu_n$이고, $1$에서의 $(q_n)_*$의 상은 $\{[\eta_{nk}] : k \in \mathbb{Z}\}$이다. 여기서 $\eta_m$은 [[fundamental-group-of-circle|원의 기본군]]의 닫힌 연속 경로이다.
   - (ii) [[exponential-covering-of-circle|e 는 피복 사상이다]]의 $e : \mathbb{R} \to \mathbb{T}$의 장수는 유한하지 않다.
   - (iii) [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$의 장수는 $2$이다.
:::

:::english
Covering maps and fibres are as in the entry on covering maps, and "the lift starting at $y$" is as in (1) of the entry on path lifting. Path-connected and simply connected spaces, homeomorphisms, open maps, "have the same cardinality", finite sets, numbers of elements, and the index $[G : H]$ of a subgroup are as in the corresponding entries. $P_y = p_*(\pi_1(Y, y))$ is the subgroup of the entry on how the fundamental group moves the points of a fibre.

Below, $p : Y \to X$ is a covering map.

1. (Size of the fibres) Let $x, x' \in X$ and let $\alpha$ be a path in $X$ from $x$ to $x'$. The function $T_\alpha : p^{-1}(\{x\}) \to p^{-1}(\{x'\})$ sending $y$ to the endpoint of the lift of $\alpha$ starting at $y$ is a bijection, with inverse $T_{\alpha^-}$. Hence if $X$ is path-connected, all fibres have the same cardinality.

**Number of sheets.** Let $X$ be a non-empty path-connected space. By (1), if one fibre is finite then all fibres are finite and have the same number of elements. In this case $p$ is said to have a finite number of sheets, and that number of elements is called the **number of sheets** of $p$. It is a natural number because $p$ is surjective. If the fibres are not finite, $p$ is said not to have a finite number of sheets.

2. (Number of sheets and index) Let $X$ and $Y$ be path-connected, $y_0 \in Y$ and $x_0 = p(y_0)$. (i) $p$ has a finite number of sheets exactly when $P_{y_0}$ has finite index in $\pi_1(X, x_0)$, and then the number of sheets is $[\pi_1(X, x_0) : P_{y_0}]$. (ii) If $Y$ is simply connected, $p$ has a finite number of sheets exactly when $\pi_1(X, x_0)$ is a finite group, and then the number of sheets is $|\pi_1(X, x_0)|$.
3. (Injective covering maps) (i) A covering map is an open map. (ii) An injective covering map is a homeomorphism. Hence if $X$ is a non-empty path-connected space, $p$ is a homeomorphism exactly when its number of sheets is $1$. (iii) If $X$ is simply connected and $Y$ is path-connected, then $p$ is a homeomorphism.
4. (Examples) (i) If $n$ is a natural number, the map $q_n : \mathbb{T} \to \mathbb{T}$, $q_n(z) = z^n$, is a covering map whose number of sheets is $n$. The fibre over $1$ is the set $\mu_n$ of all $n$th roots of unity, and the image of $(q_n)_*$ at $1$ is $\{[\eta_{nk}] : k \in \mathbb{Z}\}$, where $\eta_m$ is the loop of the entry on the fundamental group of the circle. (ii) The covering map $e : \mathbb{R} \to \mathbb{T}$ does not have a finite number of sheets. (iii) The number of sheets of $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is $2$.
:::

## 직관

고르게 덮인 열린집합 위에는 같은 모양의 판이 한 장이나 여러 장 놓여 있고, 판마다 섬유의 점이 하나씩 있습니다. 그래서 섬유의 점을 세는 것은 그 자리에 놓인 판을 세는 것입니다. (1)은 아래층에서 $x$에서 $x'$으로 걸어가는 동안 위층의 점들이 서로 부딪치거나 사라지지 않고 하나씩 따라온다는 것이고, 그래서 아래층이 경로연결이면 판의 장수가 어디서나 같습니다.

(2)는 이 기하적인 수를 군에서 읽습니다. 피복 공간이 클수록 아래의 닫힌 연속 경로가 위에서 닫히기 어려워 부분군 $P_{y_0}$은 작아지고 지표는 커집니다. 한쪽 끝은 위층이 단일연결이어서 $P_{y_0}$이 항등원 하나로 줄어든 경우이고, 다른 쪽 끝은 $P_{y_0}$이 전체여서 장수가 $1$인 경우, 곧 $p$가 위상동형사상인 경우입니다. $p$가 위상동형사상이라는 것은 두 공간이 위상동형이라는 것보다 센 말입니다. (4)의 $q_2$는 위층과 아래층이 똑같이 $\mathbb{T}$이지만 장수가 $2$입니다.

(3)의 (iii)은 단일연결 공간에는 새로운 경로연결 피복 공간이 없다는 뜻입니다. 위층의 두 점이 같은 점 위에 있으면 둘을 잇는 연속 경로가 아래에서는 닫히는데, 단일연결 공간의 닫힌 연속 경로는 섬유의 점을 옮기지 못합니다.

## 증명

:::idea
(1)은 들어올림을 거꾸로 걸으면 처음 점으로 돌아온다는 것이다. (2)는 섬유와 오른쪽 잉여류 사이의 전단사에, 오른쪽 잉여류와 왼쪽 잉여류의 개수가 같다는 것을 더한 것이다. (3)은 판 위에서 $p$가 위상동형사상이라는 것에서 나온다. (4)의 (i)에서는 $e$를 지나서 본다. $q_n(e(t)) = e(nt)$이므로, 실수에서 $n$배를 하는 위상동형사상이 길이 $1/n$인 열린구간을 길이 $1$인 열린구간으로 옮긴다.
:::

:::hint
(3)의 (iii)에서는 섬유의 두 점 $y$, $y'$을 $Y$의 연속 경로로 잇고 그것을 아래로 내리십시오. 그 경로류는 무엇인가?
:::

:::hint
(4)의 (i)에서 $w$의 둘레에는 $e$에 대해 고르게 덮인 열린집합 $U_w = \mathbb{T} - \{-w\}$를 그대로 쓰십시오. $e(ns) = w$인 실수 $s$마다 $s$를 가운데로 하는 길이 $1/n$인 열린구간을 $e$로 옮긴 것이 판입니다.
:::

:::proof
아래에서 "섬유 (5)"는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 번호, "원 위 사상 (2)"는 [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 번호, "SU(2) 피복 (4)"는 [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 번호이다.

**(1)의 증명.** $y \in p^{-1}(\{x\})$이면 $p(y) = x = \alpha(0)$이므로 [[path-lifting|경로 들어올림]]의 (1)에 의해 $y$에서 시작하는 $\alpha$의 들어올림 $\tilde\alpha$가 하나 있고 $p(\tilde\alpha(1)) = \alpha(1) = x'$이다. 그러므로 $T_\alpha$는 함수이다. 경로 들어올림의 (3)에 의해 $\tilde\alpha^-$는 $T_\alpha(y)$에서 시작하는 $\alpha^-$의 들어올림이고 $y$에서 끝나므로 $T_{\alpha^-}(T_\alpha(y)) = y$이다. $(\alpha^-)^- = \alpha$이므로 $\alpha$ 자리에 $\alpha^-$를 넣으면 모든 $y' \in p^{-1}(\{x'\})$에서 $T_\alpha(T_{\alpha^-}(y')) = y'$이다. [[homeomorphism|위상동형사상]]의 (5)의 첫 문장에 의해 $T_\alpha$는 전단사이고 $T_{\alpha^-}$는 그 역함수이다.

$X$가 경로연결이면 아무 두 점 $x$, $x'$에 대하여 $\alpha$가 있으므로 두 섬유의 크기가 같다. 한쪽이 원소를 $n$개 가지면 전단사가 있는 다른 쪽도 그렇다.

**(2)의 증명.** $x_0 \in X$이므로 $X \ne \emptyset$이고 장수를 말할 수 있다. $\mathcal{R}$를 $P_{y_0}$의 오른쪽 잉여류 전체의 집합이라 하자. 섬유 (5)의 (iii)에 의해 $\mathcal{R}$에서 $p^{-1}(\{x_0\})$으로의 전단사가 있으므로, 섬유가 유한집합인 것은 정확히 $\mathcal{R}$가 유한집합일 때이고 그때 원소의 개수가 같다. 라그랑주 정리의 (4)에 의해 $\mathcal{R}$가 유한집합인 것은 정확히 $P_{y_0}$의 지표가 유한할 때이고 그때 $|\mathcal{R}| = [\pi_1(X, x_0) : P_{y_0}]$이다. 이것이 (i)이다.

$Y$가 단일연결이면 $\pi_1(Y, y_0)$의 원소가 하나뿐이므로 [[lifting-correspondence|들어올림 대응]]의 (4)에 의해 $\phi_{y_0} : \pi_1(X, x_0) \to p^{-1}(\{x_0\})$은 전단사이다. 이것이 (ii)이다.

**(3)의 증명.** (i) $W$가 $Y$의 열린집합이고 $y \in W$라 하자. $p(y)$를 원소로 갖는 고르게 덮인 열린집합 $U$와 $U$ 위의 판의 족 $\mathcal{V}$가 있고, $y \in V$인 $V \in \mathcal{V}$가 있다. $W \cap V$는 $V$의 열린집합이고 $p|_V : V \to U$는 위상동형사상이므로 $p(W \cap V)$는 $U$의 열린집합이다. $U$가 $X$의 열린집합이므로 [[subspace-topology|부분공간 위상]]의 (3)의 (ii)에 의해 $p(W \cap V)$는 $X$의 열린집합이고, $p(y)$를 원소로 가지며 $p(W)$에 포함된다. $p(W)$의 점마다 이런 열린집합이 있으므로 [[topological-space]]의 (3)에 의해 $p(W)$는 $X$의 열린집합이다.

(ii) $p$가 단사이면 $p$는 연속인 전단사이고 (i)에 의해 열린 사상이므로, 위상동형사상의 (1)에 의해 위상동형사상이다. $X$가 공집합이 아닌 경로연결 공간일 때, 장수가 $1$이면 모든 섬유의 원소가 하나뿐이므로 $p$는 단사이고 위상동형사상이다. 거꾸로 $p$가 위상동형사상이면 전단사이므로 섬유마다 원소가 정확히 하나이다.

(iii) (ii)에 의해 $p$가 단사임을 보이면 된다. $p(y) = p(y')$이라 하고 이 점을 $x$라 하자. $Y$가 경로연결이므로 섬유 (3)의 (ii)에 의해 $y \cdot c = y'$인 $c \in \pi_1(X, x)$가 있다. $X$가 단일연결이므로 $c$는 항등원이고, 섬유 (1)에 의해 $y' = y \cdot c = y$이다.

**(4)의 증명.** (i) 먼저 모든 실수 $t$에서 $q_n(e(t)) = e(nt)$임을 보인다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iii)에 의해 $0 \le t' < 1$이고 $e(t') = e(t)$인 $t'$이 있고, (ii)에 의해 $k = t - t'$은 정수이다. 원 위 사상 (2)에 의해 $q_n \circ e_0 = \eta_n$이므로 $q_n(e(t)) = q_n(e_0(t')) = \eta_n(t') = e(nt')$이고, $nt = nt' + nk$이며 $nk$는 정수이므로 $e(nt') = e(nt)$이다.

$q_n$은 원 위 사상 (2)에 의해 연속이다. $w \in \mathbb{T}$라 하고 $e(t) = w$인 실수 $t$를 잡으면 $q_n(e(t/n)) = e(t) = w$이므로 $q_n$은 전사이다. 이제 $w$를 원소로 갖는 열린집합 $U_w = \mathbb{T} - \{-w\}$가 $q_n$에 대하여 고르게 덮여 있음을 보인다. [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)을 "원 (1)"로 인용한다. 원 (1)의 (iii)에 의해 $\{V_r : r \in \mathbb{R},\ e(r) = w\}$는 $e$에 대한 $U_w$ 위의 판의 족이다. 여기서 $V_r = (r - \tfrac{1}{2}, r + \tfrac{1}{2})$이다. 실수 $s$에 대하여
$$
J_s = \Bigl(s - \frac{1}{2n},\ s + \frac{1}{2n}\Bigr)
$$
로 두고
$$
\mathcal{V} = \{e(J_s) : s \in \mathbb{R},\ e(ns) = w\}
$$
로 둔다. $\mathcal{V}$가 $q_n$에 대한 $U_w$ 위의 판의 족임을 보인다. $n > 0$이므로 실수 $t$에 대하여 $t \in J_s$인 것은 정확히 $nt \in V_{ns}$일 때이다. 또 $1/(2n) \le 1/2$이므로 $J_s \subseteq V_s$이다.

(a)와 (d). $e(ns) = w$라 하자. 원 (1)의 (ii)에 의해 $e|_{V_s} : V_s \to U_{e(s)}$는 위상동형사상이다. $J_s$는 $V_s$의 열린집합이므로 $e(J_s)$는 $U_{e(s)}$의 열린집합이고, $U_{e(s)}$가 $\mathbb{T}$의 열린집합이므로 $e(J_s)$는 $\mathbb{T}$의 열린집합이다. [[subspace-and-continuity|부분공간 위상과 연속]]의 (5)에 의해 $e|_{J_s} : J_s \to e(J_s)$는 위상동형사상이고, [[homeomorphism-examples|위상동형의 예]]의 (1)과 그 (5)에 의해 $t$를 $nt$로 보내는 함수 $m_s : J_s \to V_{ns}$도 위상동형사상이다. 원 (1)의 (ii)에 의해 $e|_{V_{ns}} : V_{ns} \to U_w$도 그렇다. $q_n(e(t)) = e(nt)$이므로 $q_n$은 $e(J_s)$를 $U_w$ 안으로 보내고, 공역을 $U_w$로 둔 $q_n|_{e(J_s)}$는
$$
e|_{V_{ns}} \circ m_s \circ (e|_{J_s})^{-1}
$$
이다. 위상동형사상의 합성이므로 위상동형사상이다.

(c) 방금 본 것에 의해 $\mathcal{V}$의 원소는 모두 $q_n^{-1}(U_w)$에 포함된다. 거꾸로 $u \in q_n^{-1}(U_w)$이고 $u = e(t)$라 하자. $e(nt) = q_n(u) \in U_w$이므로 $nt \in V_r$이고 $e(r) = w$인 실수 $r$가 있다. $s = r/n$으로 두면 $e(ns) = w$이고 $nt \in V_{ns}$이므로 $t \in J_s$, 곧 $u \in e(J_s)$이다.

(b) $e(ns) = e(ns') = w$이고 $e(J_s) \cap e(J_{s'}) \ne \emptyset$이라 하자. $e(t) = e(t')$인 $t \in J_s$, $t' \in J_{s'}$이 있고 $k = t - t'$은 정수이다. $nt \in V_{ns}$이고, $nt = nt' + nk$는 $V_{ns' + nk}$의 원소이다. $e(ns' + nk) = e(ns') = w$이므로 $V_{ns}$와 $V_{ns' + nk}$는 $e$에 대한 $U_w$ 위의 같은 판의 족의 원소이고, 서로 만나므로 같다. 두 열린구간의 가운데 점을 견주면 $ns = ns' + nk$, 곧 $s = s' + k$이다. 따라서 $J_s = \{t'' + k : t'' \in J_{s'}\}$이고, $e(t'' + k) = e(t'')$이므로 $e(J_s) = e(J_{s'})$이다.

이로써 $q_n$은 피복 사상이다. $1$ 위의 섬유는 $z^n = 1$인 $z \in \mathbb{T}$ 전체이고, [[roots-of-unity|1 의 n제곱근]]의 (2)에 의해 $\mu_n \subseteq \mathbb{T}$이므로 $\mu_n$이다. 같은 항목의 (1)에 의해 원소가 $n$개이므로 장수는 $n$이다. $\mathbb{T}$는 닫힌구간의 두 끝을 붙인 원의 (4)에 의해 경로연결이다. 원 위 사상 (5)를 감는 수가 $n$인 $q_n$에 쓰면 $(q_n)_*([\eta_k]) = [\eta_k]^n$이다. 원의 기본군의 (4)에 의해 $k$를 $[\eta_k]$로 보내는 함수는 $(\mathbb{Z}, +)$에서 $\pi_1(\mathbb{T}, 1)$로의 동형사상이므로 $\pi_1(\mathbb{T}, 1)$의 원소는 모두 $[\eta_k]$ 꼴이고 $[\eta_k]^n = [\eta_{nk}]$이다. 따라서 $(q_n)_*$의 상은 $\{[\eta_{nk}] : k \in \mathbb{Z}\}$이다.

(ii) $1$ 위의 섬유는 원의 기본군의 (2)에 의해 $\mathbb{Z}$이고, [[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 2에 의해 $\mathbb{Z}$는 유한집합이 아니다.

(iii) SU(2) 피복 (4)에 의해 $\operatorname{SU}(2)$는 단일연결이고 따라서 경로연결이다. $\Phi_{\mathrm{rot}}$는 연속인 전사이므로 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 $\operatorname{SO}(3)$은 경로연결이다. SU(2) 피복 (2)에 의해 섬유마다 원소가 정확히 둘이다.
:::

## 예시와 반례

:::example[$q_3$의 세 판]
$w = 1$, $n = 3$으로 두면 $e(3s) = 1$인 실수 $s$는 $k/3$($k \in \mathbb{Z}$)입니다. $k$에 $3$을 더하면 $e(J_s)$가 그대로이므로 서로 다른 판은 $k = 0, 1, 2$의 셋이고, $k$번째 판은 $\exp(2\pi i k/3)$을 가운데로 하는 길이가 원둘레의 $1/3$인 열린 호입니다. 세 호는 $1$의 맞은편 점 $-1$의 역상인 세 점 $-1$, $\exp(\pi i/3)$, $\exp(-\pi i/3)$만 빼고 원을 모두 덮습니다.

지표로 세어도 같습니다. $1$에서의 $(q_3)_*$의 상은 $\{[\eta_{3k}] : k \in \mathbb{Z}\}$이고, $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$에서 $3\mathbb{Z}$에 해당합니다. [[lagrange-theorem|라그랑주 정리]]의 (5)에 의해 그 지표는 $3$입니다.
:::

:::counterexample[두 점 이산공간 위의 섬유의 크기]
$X = \{1, 2\}$와 $Y = \{1, 2, 3\}$에 이산위상을 주고 $p(1) = 1$, $p(2) = p(3) = 2$라 합시다. $X$의 한 점 집합은 모두 고르게 덮여 있으므로 $p$는 피복 사상입니다. 그런데 $1$ 위의 섬유는 원소가 하나이고 $2$ 위의 섬유는 원소가 둘입니다. $X$가 경로연결이 아니어서 (1)의 뒷부분을 쓸 수 없고, 이 $p$에는 장수를 말하지 않습니다.
:::

:::counterexample[단일연결 공간 위의 두 조각짜리 피복 공간]
$D = \{1, 2\}$에 이산위상을 주면 $\mathbb{R} \times D$에서 $\mathbb{R}$로 가는 사영은 [[covering-map|피복 사상]]의 (4)에 의해 장수가 $2$인 피복 사상입니다. $\mathbb{R}$은 단일연결이지만 이 사영은 단사가 아니므로 위상동형사상이 아닙니다. (3)의 (iii)에서 $Y$가 경로연결이라는 가정을 뺄 수 없습니다. 섬유의 두 점 $(0, 1)$과 $(0, 2)$는 $\mathbb{R} \times D$의 연속 경로로 이어지지 않습니다.
:::

## 확인 질문

:::check[$\pi_1(\operatorname{SO}(3), I_3)$의 원소는 몇 개인가?]
둘입니다. $\operatorname{SU}(2)$는 단일연결이고 $\Phi_{\mathrm{rot}}$의 장수는 $2$이므로 (2)의 (ii)에 의해 $\pi_1(\operatorname{SO}(3), I_3)$은 원소가 $2$개인 군입니다.
:::

:::check[(4)의 (i)을 $n = 0$이나 $n = -1$에서도 말할 수 있는가?]
$q_0$은 모든 값이 $1$인 상수함수라 전사가 아니므로 피복 사상이 아닙니다. $q_{-1}$은 $q_{-1} \circ q_{-1} = q_1$이 항등함수이므로 위상동형사상이고, 장수가 $1$인 피복 사상입니다. (4)의 (i)은 $n$이 자연수일 때만 말합니다.
:::

:::check[$X$와 $Y$가 공집합이면 (3)의 (iii)은 무엇을 말하는가?]
공집합은 단일연결이고 경로연결이며, 공집합에서 공집합으로 가는 함수는 하나뿐이고 위상동형사상입니다. (3)의 (iii)은 이 경우에도 참입니다. 장수는 $X$가 공집합이 아닐 때만 정했으므로 이 함수의 장수는 말하지 않습니다.
:::
