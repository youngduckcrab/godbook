---
title: 몫공간 ℝ/ℤ 와 원 𝕋
title_en: The Quotient Space ℝ/ℤ and the Circle 𝕋
aliases: [실수를 정수로 나눈 몫공간, 차가 정수인 실수를 묶는 관계, 실수의 정수 바퀴, the real line modulo the integers, R mod Z]
kind: theorem
field: topology
msc: ["54B15"]
level: undergrad
summary: 차가 정수인 두 실수를 묶는 관계는 몫군 ℝ/ℤ 를 만드는 잉여류의 관계와 같고, 그 몫집합은 몫군 ℝ/ℤ 와 같은 집합이다. 실수 t 를 exp(2πit) 로 보내는 함수 e 는 실수에서 원 𝕋 로 가는 몫사상이고, 그 섬유는 정확히 이 관계의 동치류이므로 몫공간 ℝ/ℤ 는 𝕋 와 위상동형이다. 실수 전체는 콤팩트가 아니므로 [0, 1] 로 제한한 몫사상을 거쳐 보인다.
requires: [set, subset, function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, adding-or-removing-an-element, relation, equivalence-relation, equivalence-class, operation-on-equivalence-classes, prime-number, real-number-arithmetic, order-properties-of-reals, interval, group, number-groups, subgroup, subgroup-examples, left-coset, quotient-group, topological-space, subspace-topology, continuous-map, subspace-and-continuity, homeomorphism, compact-space, continuous-image-of-compact, hausdorff-space, connected-space, path-connected-space, continuous-image-of-path-connected, unit-circle-parametrization, periodicity-of-trigonometric-functions, collapsing-a-subset, quotient-topology, quotient-map, quotient-map-and-quotient-space, circle-from-interval]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 예(ℝ 위의 x ∼ y ⇔ x − y ∈ ℤ), content/homeomorphisms.tex:229–233"
    checked: original
    note: "출처는 ℝ 위에 x − y ∈ ℤ 이면 x ∼ y 로 정한 동치관계와 circle-from-interval 의 예와 같은 식의 f : ℝ → S¹ 에 대하여, f(x) = f(y) 인 것이 정확히 x ∼ y 일 때이므로 ∼ 가 ∼_f 와 같고, 이것으로 ℝ/∼ 가 S¹ 과 위상동형이라고 적는다(230). 출처는 이 예에서 f 가 몫사상이라는 것을 보이지 않는데, 앞의 Proposition quotients-are-equivalence-classes(207–210)가 위상동형을 주는 것은 f 가 몫사상일 때이다. 이 항목의 (2)가 그것을 증명한다. ℝ 은 콤팩트가 아니어서 앞의 예의 방법을 바로 쓸 수 없으므로, [0, 1] 로 제한한 e₀ 이 몫사상이라는 것(circle-from-interval 의 (3))과 역상의 제한으로 보인다. 출처는 이어서(232) ℝ/∼ 를 흔히 ℝ/ℤ 로 쓰지만 이 기호가 한 집합을 한 점으로 모은 공간의 기호 X/U 와 맞지 않으며, ℝ 과 ℤ 가 군이라 몫군을 만들 수 있다는 데서 온 기호라고 적는다. 이 항목의 (1)은 그 몫집합이 몫군 ℝ/ℤ 와 같은 집합이라는 것을 진술한다. 확인 질문 '$\\mathbb{R}$에서 $\\mathbb{Z}$를 한 점으로 모은 몫공간의 바탕 집합은 $\\mathbb{R}/\\mathbb{Z}$와 같은가?'는 이 경고가 가리키는 두 공간을 비교한 것이다. 출처는 이 예에서 동치관계라는 것을 증명하지 않고(연습문제 1.1 이 그것을 보이라고 한다), (1)은 그것을 잉여류의 관계로 보인다. 출처는 같은 식의 p : ℝ → S¹ 을 피복 사상의 예로 들고(content/homotopy.tex:330–333), 기본군의 계산에서 p⁻¹({(1, 0)}) = ℤ 라고 적는다(content/homotopy.tex:373). 예시 '세 실수의 동치류'의 끝 문장(동치류 ℤ 가 e(0) = 1 로 간다)과 같은 사실이다."
  - ref: fuglede-basic-topology
    loc: "연습문제 1.1, content/exercises.tex:8–12"
    checked: original
    note: "출처 연습문제 1.1 은 ℝ 위의 관계 C = {(x, y) : x − y ∈ ℤ} 가 동치관계임을 보이고 동치류 전체를 기술하라고 한다. (1)과 같은 관계이고, (1)은 동치류가 a + ℤ 라는 것으로 답한다. 예시 '세 실수의 동치류'는 같은 동치류를 구체적인 수로 적은 것이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 원환면 관계가 적힌 그대로 대칭·추이가 아님을 원문 대조, e 가 몫사상이라는 빈틈을 메운 길, 꼭짓점의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$와 그 제한 $e_0 : [0, 1] \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이며, $\mathbb{T}$와 $\mathbb{R}$의 위상도 그 항목과 같이 준다. 덧셈군 $(\mathbb{R}, +)$는 [[number-groups|수로 이루어진 군]]의 것이고, 부분군은 [[subgroup|부분군]], 관계 $\sim_H$와 덧셈 표기의 잉여류 $a + H$는 [[left-coset|잉여류]]의 것이며, 몫군은 [[quotient-group|몫군]]의 것이다. 몫사상은 [[quotient-map|몫사상]], 동치류와 몫공간은 [[quotient-topology|몫위상]], 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]]의 것이다.

**정수 차의 관계.** $\mathbb{R}$ 위의 관계 $\sim$을, 실수 $s$, $t$에 대하여 $s \sim t$인 것이 정확히 $t - s \in \mathbb{Z}$일 때로 정한다.

다음이 성립한다.

1. (몫군과 같은 집합) $\mathbb{Z}$는 덧셈군 $(\mathbb{R}, +)$의 부분군이고, $\sim$은 이 부분군에 대한 잉여류의 관계 $\sim_{\mathbb{Z}}$와 같은 관계이다. 따라서 $\sim$은 $\mathbb{R}$ 위의 동치관계이고, 실수 $a$의 동치류는 $a + \mathbb{Z} = \{a + k : k \in \mathbb{Z}\}$이며, 몫집합 $\mathbb{R}/{\sim}$는 몫군 $\mathbb{R}/\mathbb{Z}$의 집합 $\{a + \mathbb{Z} : a \in \mathbb{R}\}$와 같은 집합이다. 이 항목에서는 이 집합에 몫위상을 준 몫공간을 $\mathbb{R}/\mathbb{Z}$로 쓴다. 또 실수 $s$, $t$에 대하여 $s \sim t$인 것은 정확히 $s - t \in \mathbb{Z}$일 때이다.
2. (몫사상) 실수 $s$, $t$에 대하여 $e(s) = e(t)$인 것은 정확히 $s \sim t$일 때이고, $e : \mathbb{R} \to \mathbb{T}$는 몫사상이다.
3. (위상동형) 모든 실수 $a$에서 $\bar e(a + \mathbb{Z}) = e(a)$인 함수 $\bar e : \mathbb{R}/\mathbb{Z} \to \mathbb{T}$가 정확히 하나 있고, $\bar e$는 위상동형사상이다. 따라서 $\mathbb{R}/\mathbb{Z} \simeq \mathbb{T}$이다.
4. (몫공간의 위상) 몫공간 $\mathbb{R}/\mathbb{Z}$는 콤팩트이고, 경로연결이며, 따라서 연결이고, 하우스도르프 공간이다.
:::

:::english
The circle $\mathbb{T}$, the map $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, and its restriction $e_0 : [0, 1] \to \mathbb{T}$ are those of gluing the ends of a closed interval into a circle, and $\mathbb{T}$ and $\mathbb{R}$ carry the same topologies as there. The additive group $(\mathbb{R}, +)$, subgroups, the coset relation $\sim_H$, additive cosets $a + H$ and quotient groups are as in group theory.

**The relation of integer difference.** Define the relation $\sim$ on $\mathbb{R}$ by declaring $s \sim t$ exactly when $t - s \in \mathbb{Z}$, for real $s$, $t$.

The following hold.

1. (The same set as the quotient group) $\mathbb{Z}$ is a subgroup of the additive group $(\mathbb{R}, +)$, and $\sim$ is the same relation as the coset relation $\sim_{\mathbb{Z}}$ for this subgroup. Hence $\sim$ is an equivalence relation on $\mathbb{R}$, the equivalence class of a real number $a$ is $a + \mathbb{Z} = \{a + k : k \in \mathbb{Z}\}$, and the quotient set $\mathbb{R}/{\sim}$ is the same set as the set $\{a + \mathbb{Z} : a \in \mathbb{R}\}$ of the quotient group $\mathbb{R}/\mathbb{Z}$. In this entry we write $\mathbb{R}/\mathbb{Z}$ for the quotient space obtained by giving this set the quotient topology. Moreover, for real $s$, $t$, $s \sim t$ exactly when $s - t \in \mathbb{Z}$.
2. (Quotient map) For real $s$, $t$, $e(s) = e(t)$ exactly when $s \sim t$, and $e : \mathbb{R} \to \mathbb{T}$ is a quotient map.
3. (Homeomorphism) There is exactly one map $\bar e : \mathbb{R}/\mathbb{Z} \to \mathbb{T}$ with $\bar e(a + \mathbb{Z}) = e(a)$ for every real $a$, and $\bar e$ is a homeomorphism. Hence $\mathbb{R}/\mathbb{Z} \simeq \mathbb{T}$.
4. (Topology of the quotient space) The quotient space $\mathbb{R}/\mathbb{Z}$ is compact, path-connected, hence connected, and Hausdorff.
:::

## 직관

$\mathbb{R}/\mathbb{Z}$는 실수에서 정수만큼의 차이를 잊은 것입니다. $\tfrac{1}{3}$, $\tfrac{4}{3}$, $-\tfrac{2}{3}$은 모두 한 점이 됩니다. 실수 직선을 원기둥에 감는 실처럼 길이 $1$마다 한 바퀴씩 감으면, 정수만큼 떨어진 점들이 정확히 겹칩니다. 실의 점이 실수, 감은 실이 놓인 원이 $\mathbb{T}$, 한 자리에 겹친 점들이 동치류 $a + \mathbb{Z}$에 맞습니다. 감는 일이 $e$이고, (2)의 앞부분은 "겹치는 것은 정확히 정수만큼 떨어진 점"이라는 것입니다.

같은 집합이 추상대수에서는 몫군 $\mathbb{R}/\mathbb{Z}$였습니다. (1)은 위상수학의 몫공간과 군의 몫이 집합으로는 같은 것을 만든다는 것을 확인합니다. 위상에서 따로 보여야 하는 것은 $e$가 몫사상이라는 것입니다. $\mathbb{R}$은 콤팩트가 아니어서 닫힌구간에서 쓴 방법을 바로 쓸 수 없지만, 원은 이미 $[0, 1]$만으로 다 덮이므로 그 몫사상 $e_0$을 빌려 옵니다.

## 증명

:::idea
동치관계와 동치류는 잉여류의 관계로 얻는다. $e$가 몫사상이라는 것은 역상이 열린 $V$에 대해 $e_0^{-1}(V) = e^{-1}(V) \cap [0, 1]$이 $[0, 1]$에서 열려 있다는 것과 $e_0$이 몫사상이라는 것에서 나온다.
:::

:::hint
(1): 덧셈 표기에서 $s \sim_{\mathbb{Z}} t$는 $-s + t \in \mathbb{Z}$입니다.
:::

:::hint
(2): $V \subseteq \mathbb{T}$이고 $e^{-1}(V)$가 $\mathbb{R}$에서 열려 있으면, $e_0$의 역상 $e_0^{-1}(V)$는 $[0, 1]$에서 열려 있습니까?
:::

:::proof
**(1).** [[subgroup-examples|부분군의 예와 교집합]]의 (3)에 의해 $\mathbb{Z}$는 $(\mathbb{R}, +)$의 부분군이다. [[left-coset|잉여류]]의 (8)에 의해 이 덧셈 표기의 군에서 $s \sim_{\mathbb{Z}} t$인 것은 정확히 $-s + t \in \mathbb{Z}$일 때이고, [[real-number-arithmetic]]의 (K1)에 의해 $-s + t = t + (-s) = t - s$이므로 이것은 정확히 $s \sim t$일 때이다. 곧 $\sim$과 $\sim_{\mathbb{Z}}$는 같은 관계이다. [[left-coset|잉여류]]의 (1)에 의해 $\sim$은 동치관계이고, 같은 항목의 (2)와 (8)에 의해 $a$의 동치류는 $a + \mathbb{Z}$이며 몫집합 $\mathbb{R}/{\sim_{\mathbb{Z}}}$는 $\mathbb{R}/\mathbb{Z} = \{a + \mathbb{Z} : a \in \mathbb{R}\}$이다. [[quotient-group|몫군]]의 (6)에 의해 $(\mathbb{R}, +)$는 아벨군이라 $\mathbb{Z}$는 정규부분군이고, 이 집합이 몫군 $\mathbb{R}/\mathbb{Z}$의 집합이다.

마지막 문장: 정수 $k$에 대하여 $-k$도 정수이고, (K9)와 (K12)의 (iv)에 의해 $s - t = -(t - s)$이다. 그래서 $t - s \in \mathbb{Z}$이면 $s - t \in \mathbb{Z}$이고, 같은 이유로 거꾸로도 그렇다.

**(2).** 앞부분은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)와 이 항목 (1)의 마지막 문장을 합친 것이다.

같은 항목의 (1)의 (i)과 (iv)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속인 전사이다. $V \subseteq \mathbb{T}$이고 $e^{-1}(V)$가 $\mathbb{R}$에서 열린집합이라 하자. $e_0$은 $e$를 $[0, 1]$로 제한한 것이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)에 의해 $e_0^{-1}(V) = e^{-1}(V) \cap [0, 1]$이고, [[subspace-topology]]의 부분공간 위상의 정의에 의해 이것은 $[0, 1]$에서 열린집합이다. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (3)에 의해 $e_0$은 몫사상이므로, 몫사상의 정의에 의해 $V$는 $\mathbb{T}$에서 열린집합이다. 따라서 [[quotient-map|몫사상]]의 (1)의 (b)가 성립하고, 같은 (1)에 의해 $e$는 몫사상이다.

**(3).** (1)에 의해 $\sim$은 동치관계이고, (2)에 의해 $e$는 연속인 전사이며 $s \sim t$인 것은 정확히 $e(s) = e(t)$일 때이다. [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)에 의해 모든 실수 $a$에서 $\bar e([a]) = e(a)$인 함수 $\bar e : \mathbb{R}/{\sim} \to \mathbb{T}$가 하나뿐이고, $e$가 몫사상이므로 $\bar e$는 위상동형사상이다. (1)에 의해 $[a] = a + \mathbb{Z}$이고 $\mathbb{R}/{\sim} = \mathbb{R}/\mathbb{Z}$이다.

**(4).** [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (4)에 의해 $\mathbb{T}$는 콤팩트이고 경로연결인 하우스도르프 공간이다. $\bar e$가 위상동형사상이므로 [[homeomorphism|위상동형사상]]의 (3)의 (ii)에 의해 그 역함수 $\bar e^{-1} : \mathbb{T} \to \mathbb{R}/\mathbb{Z}$는 위상동형사상, 특히 연속인 전사이다. [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $\mathbb{R}/\mathbb{Z}$는 콤팩트이고, [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (3)에 의해 경로연결이며, [[path-connected-space|경로연결 공간]]의 (3)에 의해 연결이고, [[hausdorff-space]]의 (7)에 의해 하우스도르프 공간이다.
:::

## 예시와 반례

:::example[세 실수의 동치류]
$\tfrac{4}{3} - \tfrac{1}{3} = 1$과 $-\tfrac{2}{3} - \tfrac{1}{3} = -1$은 정수이므로 $\tfrac{1}{3}$, $\tfrac{4}{3}$, $-\tfrac{2}{3}$은 한 동치류 $\tfrac{1}{3} + \mathbb{Z}$에 들고, (2)에 의해 $e(\tfrac{1}{3}) = e(\tfrac{4}{3}) = e(-\tfrac{2}{3})$입니다. $\tfrac{5}{6} - \tfrac{1}{3} = \tfrac{1}{2}$은 정수가 아닙니다. 정수라면 $0 < \tfrac{1}{2}$이므로 [[prime-number|소수]]의 진술에서 받아들인 (Z1)에 의해 $1 \le \tfrac{1}{2}$인데, [[order-properties-of-reals]]의 (8)에 의해 $\tfrac{1}{2} < 1$이기 때문입니다. 그래서 $\tfrac{1}{3}$과 $\tfrac{5}{6}$은 다른 동치류에 들고 $e(\tfrac{1}{3}) \ne e(\tfrac{5}{6})$입니다. 동치류 $0 + \mathbb{Z} = \mathbb{Z}$는 몫군 $\mathbb{R}/\mathbb{Z}$의 항등원이고([[quotient-group|몫군]]의 (6)), $\bar e$는 이것을 $e(0) = 1$로 보냅니다([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)).
:::

:::counterexample[모든 실수를 묶는 관계와 같은 수만 묶는 관계]
몫의 결과는 묶는 관계에 따라 크게 달라집니다. $\mathbb{R} \times \mathbb{R}$ 전체를 관계로 잡아 모든 실수를 한 류로 묶으면 [[quotient-topology|몫위상]]의 (6)의 (ii)에 의해 몫공간은 원소가 하나인 공간이고, 같음 관계로 아무것도 묶지 않으면 같은 항목의 (6)의 (i)에 의해 몫공간은 $\mathbb{R}$과 위상동형입니다. 앞의 것은 $\mathbb{R}/\mathbb{Z}$와 위상동형이 아닙니다. 위 예시처럼 $\tfrac{1}{2} \notin \mathbb{Z}$이므로 [[left-coset|잉여류]]의 (5)에 의해 $\tfrac{1}{2} + \mathbb{Z} \ne \mathbb{Z}$이고, $\mathbb{R}/\mathbb{Z}$에는 서로 다른 두 원소가 있어 원소가 하나인 집합과의 전단사가 없기 때문입니다. 뒤의 것도 $\mathbb{R}/\mathbb{Z}$와 위상동형이 아닙니다. 위상동형이라면 [[homeomorphism|위상동형사상]]의 (3)의 (ii)와 (iii)에 의해 $\mathbb{R}/\mathbb{Z}$에서 $\mathbb{R}$로의 위상동형사상이 있고, (4)와 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $\mathbb{R}$이 콤팩트가 되는데, [[compact-space]]의 (8)의 (vi)에 의해 $\mathbb{R}$은 콤팩트가 아니기 때문입니다. 차가 정수인 것만 묶는 $\sim$이 그 사이에서 원을 만듭니다.
:::

## 확인 질문

:::check[$\mathbb{R}$에서 $\mathbb{Z}$를 한 점으로 모은 몫공간의 바탕 집합은 $\mathbb{R}/\mathbb{Z}$와 같은가?]
같지 않습니다. [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (1)에 의해 $\mathbb{Z}$를 모은 몫집합의 원소는 $\mathbb{Z}$ 자신과, 정수가 아닌 실수 $x$의 한 점 집합 $\{x\}$입니다. 한편 (1)에 의해 $\mathbb{R}/\mathbb{Z}$의 원소 $\tfrac{1}{2} + \mathbb{Z}$는 서로 다른 두 수 $\tfrac{1}{2}$과 $\tfrac{3}{2} = \tfrac{1}{2} + 1$을 원소로 가지므로 한 점 집합이 아니고, 예시에서 본 $\tfrac{1}{2} \notin \mathbb{Z}$에 의해 $\mathbb{Z}$도 아닙니다. 따라서 $\tfrac{1}{2} + \mathbb{Z}$는 앞의 몫집합의 원소가 아닙니다. 이 사이트는 한 집합을 한 점으로 모은 공간에 $X/A$ 꼴의 기호를 쓰지 않으므로, $\mathbb{R}/\mathbb{Z}$는 늘 (1)의 몫공간을 뜻합니다.
:::

:::check[$\bar e$의 역함수는 $\mathbb{T}$의 점 $-1$을 어느 동치류로 보내는가?]
$\tfrac{1}{2} + \mathbb{Z}$입니다. $2\pi \cdot \tfrac{1}{2} = \pi$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(\tfrac{1}{2}) = \exp(i\pi) = -1$입니다. 따라서 $\bar e(\tfrac{1}{2} + \mathbb{Z}) = e(\tfrac{1}{2}) = -1$이고, $\bar e$가 전단사이므로 역함수는 $-1$을 $\tfrac{1}{2} + \mathbb{Z}$로 보냅니다. 이 동치류는 $\tfrac{1}{2}$, $-\tfrac{1}{2}$, $\tfrac{3}{2}$처럼 정수에 $\tfrac{1}{2}$을 더한 수 전체입니다.
:::
