---
title: 단일연결 영역의 코시 정리
title_en: Cauchy's Theorem for Simply Connected Regions
aliases: [단일연결 영역의 원시함수, primitives on simply connected regions]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "복소평면의 열린집합 G 가 단일연결이면 G 위의 모든 정칙함수는 G 위의 복소 원시함수를 갖고, 상이 G 에 드는 모든 닫힌 경로열을 따른 적분이 0 이다. 증명은 국소 원시함수가 만드는 피복 공간으로 G 의 항등함수를 들어올린다. 또 영역 위의 정칙함수가 원시함수를 갖는 것은 정확히 모든 닫힌 경로열을 따른 적분이 0 일 때이다."
requires: [complex-number, complex-field, complex-plane-as-metric-space, open-set-in-metric-space, power-of-a-complex-number, subspace-topology, topological-space, continuous-map, inverse-function, connected-space, path-connected-space, path-component, locally-path-connected-space, open-connected-sets-are-path-connected, simply-connected-space, complex-derivative, zero-derivative-on-a-region, path-in-the-complex-plane, path-integral, primitive-and-path-integral, star-shaped-open-set, cauchy-theorem-for-star-shaped-sets, integrals-over-circles, complex-exponential-function, modulus-of-complex-number, definition-of-pi, roots-of-unity, natural-logarithm, principal-logarithm, homeomorphism, covering-map, lifting-criterion, covering-of-local-primitives, homotopy-invariance-of-path-integrals]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.3절 Simply connected domains, 절 첫머리의 글, Definition 4.3.1, Exercise 4.3.1 (p.99), Theorem 4.3.2, Theorem 4.3.3 과 증명 (p.100), Proposition 4.3.6 (p.101–102); 4.5절, Definition 4.5.9, Proposition 4.5.10, Theorem 4.5.12 (p.113); 3.2절, Proposition 3.2.11 (p.67), Corollary 3.2.12, Exercise 3.2.19 (p.68); Exercise 3.2.6 (p.62); 10.2절, Exercise 10.2.17 (p.230)"
    checked: original
    note: "출처 Definition 4.3.1 의 단일연결은 영역 U 안의 모든 순환이 U 에서 0 과 호몰로지라는 것(U 밖의 점 둘레의 감는 수가 모두 0)이고, 이 항목의 단일연결(경로연결이고 기본군이 자명한 것)과 정의가 다르다. 출처는 호모토피로 정한 것을 Definition 4.5.9 에 'simply connected in the sense of homotopy' 로 따로 둔다. Exercise 4.3.1 은 별 모양 영역이 단일연결이고 원점을 뺀 평면이 아님을 보이는 문제이다. Theorem 4.3.2 와 Theorem 4.5.12 는 단일연결 영역의 닫힌 경로에서 적분이 0 이라는 코시 정리로, 두 정의에 하나씩 대응한다. Theorem 4.3.3 은 단일연결 영역 위의 정칙함수가 원시함수를 갖는다는 것이고, 증명은 점 p 를 정하고 점 z 마다 p 에서 z 로 가는 경로 γ 를 잡아 적분으로 원시함수를 정한다. 이 항목의 (4)의 증명도 정한 점에서 z 로 가는 경로열을 따른 적분으로 원시함수를 정한다. Proposition 4.3.6 은 단일연결, 닫힌 경로 위의 적분이 0, 원시함수의 존재, 로그의 존재를 비롯한 조건들이 같은 말임을 적는다. Exercise 3.2.6(p.62)은 1/z 가 원점을 뺀 평면에서 원시함수를 갖지 않는다는 것으로, 반례 '원점을 뺀 평면' 과 겹친다. Exercise 3.2.19(p.68)는 교집합이 공집합이 아니고 연결인 두 별 모양 영역의 합집합에서 코시 정리를 보이는 문제이다. Exercise 10.2.17(p.230)은 끝점이 같은 두 연속 경로가 늘 끝점을 고정한 호모토피로 옮겨지는 영역에서 모든 정칙함수가 원시함수를 가짐을 보이라는 문제이다."
  - ref: isabelle-hol-complex-analysis
    loc: "보조정리 contour_integral_zero, Riemann_Mapping.thy:436–440; 보조정리 global_primitive, Riemann_Mapping.thy:442–554; 명제 simply_connected_eq_global_primitive, Riemann_Mapping.thy:742–746"
    checked: original
    note: "출처의 contour_integral_zero 는 감는 수의 조건에서 모든 정칙함수의 닫힌 경로 위의 적분이 0 임을 얻는 보조정리이다. global_primitive 는 연결인 열린집합 S 에서 모든 정칙함수의 모든 닫힌 경로 위의 적분이 0 이면 원시함수가 있다는 것을 증명한다. 정한 점에서 z 로 가는 경로를 선택 연산자로 하나 골라 적분으로 값을 정하는데, 이 항목의 (4)는 '그런 경로열이 있고 적분이 그 수이다' 로 값을 정해 경로를 고르지 않는다. simply_connected_eq_global_primitive 는 열린집합이 단일연결인 것과, 연결이고 모든 정칙함수가 원시함수를 갖는 것이 같은 말이라는 것이다. 이 항목의 (1)은 그 한 방향이다."
  - ref: beck-first-course-complex-analysis
    loc: "Antiderivatives Again 절의 단일연결의 정의, Example ex_simplyconn, Corollary cor_simplyconnectedprimitive 와 그 뒤의 글, Corollary antidercor2, source/sec_antiderivagain.ptx:56–142; Antiderivatives 절의 Example ex_antiderivnotexist, Theorem thm_FTC1 과 증명, source/sec_antiderivatives.ptx:142–155, 160–271"
    checked: original
    note: "출처는 영역 G 안의 모든 닫힌 경로가 G 에서 한 점으로 줄어들 때 G 를 단일연결이라 하고, Corollary cor_simplyconnectedprimitive 로 단일연결 영역 위의 정칙함수가 원시함수를 갖는다고 진술한다. 그 뒤의 글이 원점을 뺀 평면 위의 1/z 를 원시함수가 없는 예로, ℂ 에서 0 이하인 실수를 뺀 영역 위의 1/z 를 원시함수가 있는 예로 든다. 반례 '원점을 뺀 평면' 과 겹치고, 그 함수에 원시함수가 없다는 것은 Example ex_antiderivnotexist 에 있다. Corollary antidercor2 는 단일연결 영역에서 정칙함수의 적분이 두 끝점을 잇는 경로에 따르지 않는다는 것이다. Theorem thm_FTC1 은 영역 위의 연속함수가 모든 닫힌 경로 위에서 적분이 0 이면 정한 점에서 z 로 가는 경로를 따른 적분이 원시함수라는 것으로, 이 항목의 (4)의 어려운 쪽과 같은 방법이다. 이 항목은 정칙함수에만 진술하고, 원판 위의 원시함수와 비교하여 도함수를 얻는다."
  - ref: greene-kim-riemann-mapping
    loc: "1절 The Theorem's exact statement and the first steps in the proof, Theorem 1.1 앞의 두 문단 (p.3)"
    checked: original
    note: "출처는 연결이고 모든 정칙함수가 원시함수를 갖는 열린집합을 'holomorphically simply connected' 라 하고, 위상의 뜻으로 단일연결이면 이 성질이 있다는 것을 보이기 쉽다고만 적는다. (1)이 그 진술이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. $\mathbb{C}$의 거리와 위상은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 단일연결은 [[simply-connected-space|단일연결 공간]]의 것이고, 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 복소 원시함수는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 것이다. 경로열과 그 시작점, 끝점, 상, 닫힌 경로열은 [[path-in-the-complex-plane|경로]], 경로열의 경로 적분 $\int_\Gamma f$는 [[path-integral|경로 적분]]의 것이다.

$G$가 $\mathbb{C}$의 열린집합이고 단일연결이면 $G$는 경로연결이므로 영역이다([[path-connected-space|경로연결 공간]]의 (3)). 이런 $G$를 **단일연결 영역**이라 한다. 공집합도 단일연결 영역이다.

1. (**원시함수**) $G$가 단일연결 영역이면 모든 정칙함수 $f : G \to \mathbb{C}$는 $G$ 위의 복소 원시함수를 갖는다.
2. (**코시 정리**) $G$가 단일연결 영역이고 $f : G \to \mathbb{C}$가 정칙함수라 하자.
   - (i) $\Gamma$가 상이 $G$의 부분집합인 닫힌 경로열이면 $\int_\Gamma f = 0$이다.
   - (ii) $\Gamma$와 $\Delta$가 상이 $G$의 부분집합인 경로열이고 시작점이 서로 같고 끝점이 서로 같으면 $\int_\Gamma f = \int_\Delta f$이다.
3. (한 점에서의 값을 정한 원시함수) $G$가 단일연결 영역이고 $f : G \to \mathbb{C}$가 정칙함수이며 $z_0 \in G$라 하자. $F(z_0) = 0$인 $G$ 위의 $f$의 복소 원시함수 $F$가 정확히 하나 있다. $\Gamma$가 $z_0$에서 시작해 $z$에서 끝나고 상이 $G$의 부분집합인 경로열이면 $F(z) = \int_\Gamma f$이다.
4. (영역에서의 판정) $G$가 영역이고 $f : G \to \mathbb{C}$가 정칙함수라 하자. $G$는 단일연결이 아니어도 된다. $f$가 $G$ 위의 복소 원시함수를 갖는 것은 정확히, 상이 $G$의 부분집합인 모든 닫힌 경로열 $\Gamma$에서 $\int_\Gamma f = 0$일 때이다.
:::

:::english
If $G$ is an open subset of $\mathbb{C}$ and $G$ is simply connected, then $G$ is path-connected and hence a region. Such a $G$ is called a **simply connected region**. The empty set is a simply connected region.

1. (**Primitives**) If $G$ is a simply connected region, every holomorphic function $f : G \to \mathbb{C}$ has a complex primitive on $G$.
2. (**Cauchy's theorem**) Let $G$ be a simply connected region and $f : G \to \mathbb{C}$ a holomorphic function.
   - (i) If $\Gamma$ is a closed chain of paths whose image is a subset of $G$, then $\int_\Gamma f = 0$.
   - (ii) If $\Gamma$ and $\Delta$ are chains of paths whose images are subsets of $G$, with the same initial point and the same end point, then $\int_\Gamma f = \int_\Delta f$.
3. (The primitive with a given value at one point) Let $G$ be a simply connected region, $f : G \to \mathbb{C}$ a holomorphic function, and $z_0 \in G$. There is exactly one complex primitive $F$ of $f$ on $G$ with $F(z_0) = 0$. If $\Gamma$ is a chain of paths that starts at $z_0$, ends at $z$ and has its image contained in $G$, then $F(z) = \int_\Gamma f$.
4. (A criterion on regions) Let $G$ be a region and $f : G \to \mathbb{C}$ a holomorphic function. $G$ need not be simply connected. Then $f$ has a complex primitive on $G$ if and only if $\int_\Gamma f = 0$ for every closed chain of paths $\Gamma$ whose image is a subset of $G$.
:::

## 직관

별 모양 열린집합에서는 중심에서 각 점으로 선분을 그어 그 위의 적분으로 원시함수를 만들었습니다. 별 모양이 아니면 그렇게 그을 선분이 없습니다. 구불구불한 영역에서는 길을 따라가야 하고, 길이 여럿이면 어느 길로 재도 같은 값이 나오는지가 문제입니다.

섬 위에서 해발 높이를 재는 일과 비슷합니다. 어디서나 땅의 기울기 $f$를 안다면, 출발점에서 길을 따라 걸으며 오르내림을 더해 높이를 잴 수 있습니다. 섬에 구멍이 없으면 두 길을 서로 밀어 옮길 수 있고, 옮기는 동안 잰 값이 변하지 않으므로 높이가 하나로 정해집니다. 구멍을 끼고 도는 두 길은 옮길 수 없으므로, 구멍의 양쪽에서 잰 값이 다를 수 있습니다.

증명은 길을 하나씩 재지 않고 한꺼번에 합니다. 국소 원시함수를 모두 모은 피복 공간에서, 원시함수는 $G$ 전체를 그 위로 연속으로 들어올린 것과 같습니다. 단일연결인 공간에서는 그런 들어올림이 늘 있습니다. 별 모양 열린집합은 단일연결이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (iii)) 별 모양 열린집합 위의 정칙함수에 대한 코시 정리는 이 정리의 특별한 경우입니다. 다만 이 정리의 증명은 원판에서의 코시 정리를 재료로 씁니다.

## 증명

:::idea
(1)은 앞에서 만든 것을 맞추는 일입니다. 피복 사상 $p_f : Y_f \to G$를 통해 $G$의 항등함수를 들어올리면, 들어올림은 $z$를 $(z, F(z))$로 보내는 연속함수이고, 그런 $F$는 원시함수입니다. 들어올림 판정법이 단일연결과 함께 국소 경로연결을 요구하므로 그것만 확인하면 됩니다.

(4)에서 어려운 쪽은 적분이 모두 $0$일 때 원시함수를 만드는 것입니다. 정한 점에서 $z$까지의 적분을 $F(z)$로 놓습니다.
:::

:::hint
(1)에서 $G$의 항등함수의 들어올림 $s : G \to Y_f$를 생각하세요. $s(z)$의 첫째 성분은 무엇인가요?
:::

:::hint
(4)에서 정한 점 $z_0$에서 경로열로 갈 수 있는 점 전체가 열려 있고 닫혀 있음을 보이세요. 원판 안에서는 선분 경로 하나를 덧붙이면 됩니다.
:::

:::proof
**(1)의 증명.** $G = \emptyset$이면 공집합 위의 함수가 원시함수이다. $G \ne \emptyset$이라 하고 $z_0 \in G$를 하나 정하자.

먼저 $G$가 국소 경로연결 공간임을 보인다. [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (4)에 의해 $\mathbb{C}$의 모든 열린집합의 경로 성분은 $\mathbb{C}$의 열린집합이다. 따라서 [[locally-path-connected-space|국소 경로연결 공간]]의 (2)에 의해 $\mathbb{C}$는 국소 경로연결이고, 그 항목의 (3)에 의해 열린집합 $G$도 그렇다.

[[covering-of-local-primitives|국소 원시함수가 만드는 피복 공간]]의 (2)에 의해 $p_f : Y_f \to G$는 피복 사상이다. $G$의 항등함수 $i_G : G \to G$는 연속이고 $i_G(z_0) = z_0 = p_f(z_0, 0)$이다. $G$가 단일연결이고 국소 경로연결이므로 [[lifting-criterion|들어올림 판정법]]의 (4)에 의해, $p_f \circ s = i_G$이고 $s(z_0) = (z_0, 0)$인 연속함수 $s : G \to Y_f$가 있다. $s(z)$는 집합 $G \times \mathbb{C}$의 원소이고 첫째 성분이 $p_f(s(z)) = z$이므로, 둘째 성분을 $F(z)$라 하면 함수 $F : G \to \mathbb{C}$가 정해지고 $s(z) = (z, F(z))$이다. $s$가 연속이므로 [[covering-of-local-primitives|국소 원시함수가 만드는 피복 공간]]의 (3)을 $W = G$에 쓰면 $F$는 $G$ 위의 $f$의 복소 원시함수이다.

**(2)의 증명.** (1)에 의해 $f$의 원시함수가 있고, $f$는 정칙함수이므로 연속이다. (i)은 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (3), (ii)는 그 항목의 (2)의 (iii)이다.

**(3)의 증명.** (1)의 원시함수를 $H$라 하면 $z$에서의 값이 $H(z) - H(z_0)$인 함수 $F$는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (5)의 (i)에 의해 원시함수이고 $F(z_0) = 0$이다. $F_1$도 그런 원시함수이면 $G$가 영역이므로 그 항목의 (5)의 (ii)에 의해 $F_1 - F$는 상수이고, $z_0$에서 $0$이므로 $F_1 = F$이다. $\Gamma$가 $z_0$에서 $z$로 가는 경로열이면 그 항목의 (2)의 (ii)에 의해 $\int_\Gamma f = F(z) - F(z_0) = F(z)$이다.

**(4)의 증명.** 원시함수가 있으면 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (3)에 의해 모든 닫힌 경로열에서 적분이 $0$이다.

거꾸로 상이 $G$의 부분집합인 모든 닫힌 경로열에서 적분이 $0$이라 하자. 아래에서 "$G$의 경로열"은 상이 $G$의 부분집합인 경로열이다. $G = \emptyset$이면 공집합 위의 함수가 원시함수이므로 $G \ne \emptyset$이라 하고 $z_0 \in G$를 하나 정하자.

*모든 점에 닿는다.* $z_0$에서 $z$로 가는 $G$의 경로열이 있는 $z \in G$ 전체의 집합을 $A$라 하자. 상수 경로 $\sigma_{z_0, z_0}$에 의해 $z_0 \in A$이다. $D \subseteq G$가 점 $z_1 \in G$를 중심으로 하는 열린 공이고 $z, z' \in D$이면, [[path-in-the-complex-plane|경로]]의 (2)에 의해 선분 경로 $\sigma_{z, z'}$의 상은 $D$의 부분집합이다. 따라서 $z \in A$이면 $z_0$에서 $z$로 가는 $G$의 경로열에 $\sigma_{z, z'}$을 이어 $z' \in A$를 얻는다. 곧 $D$의 한 점이 $A$에 들면 $D \subseteq A$이다. 그러므로 $z_1 \in A$이면 $D \subseteq A$이고, $z_1 \notin A$이면 $D \cap A = \emptyset$이다. [[topological-space]]의 (3)에 의해 $A$와 $G - A$는 모두 $G$의 열린집합이다. $G$는 연결이고 $A \ne \emptyset$이므로 [[connected-space|연결공간]]의 (1)에 의해 $A = G$이다.

*값이 하나로 정해진다.* $z \in G$이고 $\Gamma$, $\Delta$가 $z_0$에서 $z$로 가는 $G$의 경로열이라 하자. $\Delta = (\delta_1, \dots, \delta_l)$이면 뒤집은 경로로 만든 $\Lambda = (\delta_l^-, \dots, \delta_1^-)$은 $z$에서 $z_0$으로 가는 $G$의 경로열이다([[path-in-the-complex-plane|경로]]의 (4)). $\Gamma$와 $\Lambda$를 이은 경로열과 $\Delta$와 $\Lambda$를 이은 경로열은 모두 $G$의 닫힌 경로열이므로, 가정과 [[path-integral|경로 적분]]의 (6)에 의해
$$
\int_\Gamma f + \int_\Lambda f = 0 = \int_\Delta f + \int_\Lambda f
$$
이고 $\int_\Gamma f = \int_\Delta f$이다. 따라서 $z \in G$마다, $z_0$에서 $z$로 가는 $G$의 경로열 $\Gamma$가 있어 $w = \int_\Gamma f$인 복소수 $w$가 정확히 하나 있다. 이 $w$를 $F(z)$라 하면 함수 $F : G \to \mathbb{C}$가 정해진다.

*원시함수이다.* $z_1 \in G$라 하고 $D \subseteq G$를 $z_1$을 중심으로 하는 열린 공이라 하자. [[cauchy-theorem-for-star-shaped-sets|별 모양 집합의 원시함수와 코시 정리]]의 (5)에 의해 $D$ 위의 $f|_D$의 복소 원시함수 $F_D$가 있다. $z \in D$이고 $\Gamma$가 $z_0$에서 $z_1$로 가는 $G$의 경로열이면, $\Gamma$에 $\sigma_{z_1, z}$를 이은 것은 $z_0$에서 $z$로 가는 $G$의 경로열이므로
$$
\begin{aligned}
F(z) &= F(z_1) + \int_{\sigma_{z_1, z}} f \\
&= F(z_1) + F_D(z) - F_D(z_1)
\end{aligned}
$$
이다. 둘째 등호는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (2)의 (i)이다. 곧 $F|_D$는 $F_D$에 상수를 더한 함수이므로 그 항목의 (5)의 (i)에 의해 $D$ 위의 $f|_D$의 원시함수이다. [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $F$는 $z_1$에서 복소 미분가능하고 $F'(z_1) = f(z_1)$이다. $z_1$은 $G$의 아무 점이었으므로 $F$는 $G$ 위의 $f$의 복소 원시함수이다.
:::

## 예시와 반례

:::example[별 모양이 아닌 단일연결 영역]
[[principal-logarithm|주 로그]]의 $\Omega$는 $\mathbb{C}$에서 $0$ 이하인 실수를 뺀 집합입니다. 한쪽을 자른 고리
$$
G = \{z \in \Omega : 1 < |z| < 2\}
$$
를 봅시다. $G$는 별 모양이 아닙니다. $p \in G$라 합시다. $p$가 실수가 아니면 $-p$도 $G$의 점이고, 두 점을 잇는 선분은 $G$에 들지 않는 $0$을 지납니다. $p$가 실수이면 $1 < p < 2$이고, [[roots-of-unity|1 의 n제곱근]]의 $\omega = \omega_3$은 실수가 아니고 절댓값이 $1$이므로 $q = p\omega$는 $G$의 점입니다. 그 항목의 (6)에 의해 $1 + \omega = -\omega^2$이므로 $p$와 $q$의 중점 $-\frac{p}{2}\omega^2$의 절댓값은 $\frac{p}{2} < 1$이고, 중점은 $G$에 들지 않습니다.

그러나 $G$는 단일연결입니다. $S = \{w \in \mathbb{C} : 0 < \operatorname{Re} w < \ln 2,\ -\pi < \operatorname{Im} w < \pi\}$로 두면, [[principal-logarithm|주 로그]]의 (2), (3), (5)에 의해 $z$를 $\operatorname{Log} z$로 보내는 함수 $G \to S$는 연속인 전단사이고 역함수는 $w$를 $\exp(w)$로 보내는 연속함수입니다. $S$는 두 점을 잇는 선분을 모두 품는 열린집합이므로 별 모양 열린집합이고, 단일연결입니다. 단일연결은 위상동형사상으로 옮겨지므로([[simply-connected-space|단일연결 공간]]의 (3)) $G$도 단일연결입니다. 별 모양 열린집합의 코시 정리는 이 $G$에 바로 쓸 수 없지만 이 항목의 (1)과 (2)는 쓸 수 있습니다.
:::

:::counterexample[원점을 뺀 평면]
$G = \mathbb{C} - \{0\}$은 영역이고 $f(z) = 1/z$는 $G$ 위의 정칙함수입니다. 원 경로 $\gamma_{0,1}$을 따른 적분은 $2\pi i$이고([[integrals-over-circles|원 경로 위의 적분]]의 (1)), $f$는 $G$ 위의 원시함수를 갖지 않습니다. 단일연결이라는 가정을 빼면 (1)과 (2)가 모두 깨집니다. 증명에서 이 가정은 들어올림 판정법을 쓰는 한 곳에 들어갑니다.
:::

:::counterexample[단일연결이 아니어도 원시함수를 갖는 함수는 있다]
같은 $G = \mathbb{C} - \{0\}$에서 $f(z) = 1/z^2$은 원시함수 $-1/z$를 갖습니다([[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (4)). (4)에 의해 모든 닫힌 경로열에서 적분이 $0$입니다. 정칙함수 하나가 원시함수를 갖는다는 것에서 $G$가 단일연결이라는 결론은 나오지 않습니다.
:::

## 확인 질문

:::check[(1)의 원시함수를 (4)로 얻을 수도 있나요?]
있습니다. $G$가 단일연결이면 닫힌 경로열을 이어 매긴 연속 경로는 [[simply-connected-space|단일연결 공간]]의 (2)에 의해 상수 연속 경로와 경로 호모토픽이고, [[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]의 (4)에 의해 적분이 $0$입니다. 그러면 (4)가 원시함수를 줍니다. 본문의 증명은 들어올림 판정법으로 같은 결론에 바로 갑니다.
:::

:::check[(4)의 증명에서 G 가 연결이라는 가정은 어디에 쓰였나요?]
정한 점 $z_0$에서 모든 점으로 경로열이 갈 수 있다는 것에 쓰였습니다. $G$가 연결이 아니면 $z_0$에서 닿지 않는 점이 있어서 적분 하나로 $F$를 정의할 수 없습니다.
:::

:::check[f 가 연속이기만 하면 (1)이 성립하나요?]
성립하지 않습니다. $f(z) = \operatorname{Re} z$는 $\mathbb{C}$ 위의 연속함수이지만, $0$, $1$, $1 + i$를 꼭짓점으로 하는 삼각형의 둘레를 도는 닫힌 경로열 $(\sigma_{0,1}, \sigma_{1,1+i}, \sigma_{1+i,0})$을 따른 적분이 $\frac{1}{2} + i - \frac{1+i}{2} = \frac{i}{2}$입니다. 원시함수가 있다면 이 적분은 $0$이어야 합니다. $\mathbb{C}$는 단일연결이므로 깨진 것은 $f$가 정칙이라는 가정입니다.
:::
