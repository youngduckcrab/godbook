---
title: 닫힌구간의 두 끝을 붙인 원
title_en: Gluing the Ends of a Closed Interval into a Circle
aliases: [두 끝을 붙인 닫힌구간, 원 𝕋 의 몫공간, 함수 e, exp(2πit), circle from an interval, gluing the endpoints of an interval]
kind: theorem
field: topology
msc: ["54B15"]
level: undergrad
summary: 실수 t 를 exp(2πit) 로 보내는 함수 e 는 실수에서 원 𝕋 로 가는 연속 전사이고, 두 실수에서 값이 같은 것은 정확히 차가 정수일 때이며, 길이 1 인 반열린구간 위에서는 전단사이다. 닫힌구간 [0, 1] 의 두 끝 0 과 1 을 한 점으로 모은 몫공간은 e 를 [0, 1] 로 제한한 몫사상에 의해 𝕋 와 위상동형이다. 𝕋 는 콤팩트이고 경로연결인 하우스도르프 공간이다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, recursion-theorem, equivalence-relation, equivalence-class, operation-on-equivalence-classes, real-number-arithmetic, real-order-axioms, order-properties-of-reals, interval, complex-number, complex-field, complex-exponential-function, continuity-of-complex-exponential, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, unit-circle-parametrization, complex-plane-as-metric-space, metric-space, metric-subspace-topology, topological-space, standard-topology-on-reals, subspace-topology, continuous-map, composition-of-continuous-maps, subspace-and-continuity, homeomorphism, homeomorphism-examples, compact-space, closed-interval-is-compact, continuous-image-of-compact, hausdorff-space, metric-space-is-hausdorff, hausdorff-subspace-and-product, connected-space, path-connected-space, continuous-image-of-path-connected, path-connected-subsets-of-reals, quotient-topology, quotient-map, open-or-closed-surjection-is-a-quotient-map, quotient-map-and-quotient-space, collapsing-a-subset]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "The quotient topology 절의 예 circle-from-interval, content/homeomorphisms.tex:225–228; 예 bag-closing-example, content/homeomorphisms.tex:174–183"
    checked: original
    note: "출처는 f(x) = (cos(2πx), sin(2πx)) 로 정한 f : [0, 1] → S¹ 에 대하여 f(x) = f(y) 인 것이 정확히 x = y 이거나 x = 1, y = 0 이거나 x = 0, y = 1 일 때라고 적고, f 가 연속이고 전사라는 것은 앞의 예와 같다거나 분명하다고만 적는다(227). 출처는 f 가 몫사상이라는 것을 열린집합을 살펴보면 알 수 있다고 직관으로 설명하고, 지금 가진 도구로 증명하기는 번거롭다며 더 정확한 증명을 Proposition closing-the-bag 으로 미룬다. 이 항목의 (2)는 출처의 섬유에 관한 문장을 (1)의 (ii)와 (iii)으로 증명한 것이고, (3)은 출처가 미룬 몫사상의 증명을 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전사의 판정(open-or-closed-surjection-is-a-quotient-map 의 (3))으로 한 것이다. 출처의 원 S¹ 은 ℝ² 의 부분공간이고, 이 항목은 강의 '복소수'의 원 𝕋 를 쓴다. 두 공간이 같다는 것은 참고 블록 '출처의 원과 같은 공간'에 있다. 출처는 이 몫공간을 [0, 1]/{0, 1} 로 쓰고, 이 항목은 그 기호를 쓰지 않는다(collapsing-a-subset 의 약속). 출처의 예 bag-closing-example(176)은 [−1, 1] 에서 두 끝점 {−1, 1} 을 모은 공간이 S¹ 과 위상동형이라고 증명 없이 적고 예 circle-from-interval 에서 다시 본다고 적는다. (3)과 같은 결론을 [−1, 1] 에서 적은 것이고, 반례 '길이 2 인 닫힌구간의 두 끝만 모으기'의 공간도 길이 2 인 닫힌구간의 두 끝을 모은 같은 꼴이다."
  - ref: fuglede-basic-topology
    loc: "Compactness in ℝⁿ 절의 Proposition closing-the-bag 의 증명, content/compactness.tex:247–274"
    checked: original
    note: "출처의 증명은 콤팩트 공간의 몫공간에서 하우스도르프 공간 Sⁿ 으로 가는 연속 전단사를 만들어 위상동형사상임을 얻는 길을 잡는다. (3)의 증명은 같은 발상을 quotient-map-and-quotient-space 의 (5)로 쓴 것이다."
  - ref: fuglede-basic-topology
    loc: "Compactness 절의 Example s1-compact, content/compactness.tex:78–81"
    checked: original
    note: "출처는 [0, 1] 이 콤팩트이고 같은 f 가 [0, 1] 에서 S¹ 로 가는 연속 전사이므로 S¹ 이 콤팩트라고 적는다. (4)의 콤팩트성의 증명과 같은 길이다."
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Proposition(Sⁿ 과 Tⁿ 은 연결)과 증명, content/connectedness.tex:123–130; 연습문제 2.8, content/exercises.tex:86"
    checked: original
    note: "출처는 Sⁿ 에서 북극을 뺀 것이 ℝⁿ 과 위상동형이고 그 폐포가 Sⁿ 이라는 것으로 Sⁿ 이 연결임을 보인다. 연습문제 2.8 은 n > 0 에서 Sⁿ 이 경로연결임을 보이라고 한다. (4)의 경로연결은 그 연습문제의 n = 1 경우이고, 이 항목은 [0, 1] 의 연속 상으로 보인다."
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres 절의 Example covering-of-circle, content/homotopy.tex:330–333; 정리 fundamental-group-of-spheres 의 n = 1 의 증명(372–384)의 첫 문단, content/homotopy.tex:373"
    checked: original
    note: "출처는 같은 식 p(x) = (cos(2πx), sin(2πx)) 로 정한 p : ℝ → S¹ 을 피복 사상의 예로 들고, 뒤의 증명에서 b = (1, 0) 에 대하여 p⁻¹({b}) = ℤ 라고 적는다. (1)의 (ii)에 t = 0 을 넣은 것과 같은 사실이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(Fuglede 원환면 관계가 적힌 그대로 대칭·추이가 아님을 원문 대조, e 가 몫사상이라는 빈틈을 메운 길, 꼭짓점의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
원 $\mathbb{T}$와 그 성질은 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]] $d(z, w) = |z - w|$와 그 거리위상을 주고, $\mathbb{T}$에는 그 부분공간 위상(곧 [[metric-subspace-topology]]의 (1)에 의해 부분공간 거리의 거리위상)을 준다. $\mathbb{R}$에는 보통 위상을, $\mathbb{R}$의 부분집합에는 그 부분공간 위상을 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 위상동형사상과 $\simeq$는 [[homeomorphism|위상동형사상]], 콤팩트는 [[compact-space]], 하우스도르프 공간은 [[hausdorff-space]], 연결은 [[connected-space|연결공간]], 경로연결은 [[path-connected-space|경로연결 공간]]의 것이다. 몫사상은 [[quotient-map|몫사상]], 동치류 $[t]$와 몫공간은 [[quotient-topology|몫위상]], 한 집합을 한 점으로 모으는 관계는 [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 것이고, 구간의 기호는 [[interval]], 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이다.

**함수 $e$.** 실수 $t$에서의 값이
$$
e(t) = \exp(2\pi i t)
$$
인 함수 $e : \mathbb{R} \to \mathbb{C}$를 [[recursion-theorem|재귀 정리]]의 (1)에 의해 식으로 정한다. 여기서 $\exp(2\pi i t)$는 실수 $2\pi t$에 대한 $\exp(i\,\iota(2\pi t))$이다. 아래 (1)의 (i)에 의해 $e$의 값은 모두 $\mathbb{T}$에 들므로 공역을 $\mathbb{T}$로 둔 $e : \mathbb{R} \to \mathbb{T}$를 쓰고, $e$를 $[0, 1]$로 제한하고 공역을 $\mathbb{T}$로 둔 함수를 $e_0 : [0, 1] \to \mathbb{T}$로 쓴다. 함수의 이름 $e$는 군의 항등원 $e$나 수 $\exp(1)$과 다른 것이다.

다음이 성립한다.

1. ($e$의 성질)
   - (i) (연속) 모든 실수 $t$에서 $e(t) \in \mathbb{T}$이고, $e : \mathbb{R} \to \mathbb{T}$는 연속이다. 따라서 $e_0 : [0, 1] \to \mathbb{T}$도 연속이다.
   - (ii) (같은 값) 실수 $s$, $t$에 대하여 $e(s) = e(t)$인 것은 정확히 $s - t \in \mathbb{Z}$일 때이다. 특히 $e(0) = e(1) = 1$이고, 모든 실수 $t$와 정수 $k$에서 $e(t + k) = e(t)$이다.
   - (iii) (길이 $1$인 반열린구간 위의 전단사) 모든 실수 $a$에 대하여, $e$를 $[a, a + 1)$로 제한하고 공역을 $\mathbb{T}$로 둔 함수는 전단사이다. 곧 $\mathbb{T}$의 모든 원소 $z$에 대하여 $a \le t < a + 1$이고 $e(t) = z$인 실수 $t$가 정확히 하나 있다.
   - (iv) (전사) $e : \mathbb{R} \to \mathbb{T}$와 $e_0 : [0, 1] \to \mathbb{T}$는 전사이다.
2. (두 끝을 모으는 관계) $[0, 1]$ 위의 관계 $\sim$을 $[0, 1]$에서 $\{0, 1\}$을 한 점으로 모으는 관계로 정한다. 곧 $s, t \in [0, 1]$에 대하여 $s \sim t$인 것은 정확히 "$s = t$이거나, $s \in \{0, 1\}$이고 $t \in \{0, 1\}$"일 때이다. 그러면 $\sim$은 $[0, 1]$ 위의 동치관계이고, $[0] = [1] = \{0, 1\}$이며, $0 < t < 1$이면 $[t] = \{t\}$이다. 또 $s, t \in [0, 1]$에 대하여 $e_0(s) = e_0(t)$인 것은 정확히 $s \sim t$일 때이다.
3. (몫사상과 위상동형) $e_0 : [0, 1] \to \mathbb{T}$는 몫사상이다. 모든 $t \in [0, 1]$에서 $\bar e_0([t]) = e_0(t)$인 함수 $\bar e_0 : [0, 1]/{\sim} \to \mathbb{T}$가 정확히 하나 있고, $\bar e_0$은 위상동형사상이다. 따라서 $[0, 1]/{\sim} \simeq \mathbb{T}$이다.
4. (원 $\mathbb{T}$의 위상) $\mathbb{T}$는 콤팩트이고, 경로연결이며, 따라서 연결이고, 하우스도르프 공간이다.
:::

:::english
The circle $\mathbb{T}$ and its properties are those of the parametrization of the circle $\mathbb{T}$; $\exp$ is the complex exponential function, $\pi$ is pi, and the field operations of $\mathbb{C}$, the map $\iota$ and the convention of writing real numbers in place of complex numbers are those of the complex field. Give $\mathbb{C}$ the metric $d(z, w) = |z - w|$ and its metric topology, and give $\mathbb{T}$ the subspace topology (which equals the metric topology of the subspace metric). Give $\mathbb{R}$ the standard topology and its subsets the subspace topology.

**The map $e$.** Define $e : \mathbb{R} \to \mathbb{C}$ by the formula
$$
e(t) = \exp(2\pi i t),
$$
where $\exp(2\pi i t)$ means $\exp(i\,\iota(2\pi t))$ for the real number $2\pi t$. By (1)(i) below all values of $e$ lie in $\mathbb{T}$, so we write $e : \mathbb{R} \to \mathbb{T}$ with codomain $\mathbb{T}$, and we write $e_0 : [0, 1] \to \mathbb{T}$ for the restriction of $e$ to $[0, 1]$ with codomain $\mathbb{T}$. The name $e$ of this map is not the identity element of a group nor the number $\exp(1)$.

The following hold.

1. (Properties of $e$)
   - (i) (Continuity) $e(t) \in \mathbb{T}$ for every real $t$, and $e : \mathbb{R} \to \mathbb{T}$ is continuous. Hence $e_0 : [0, 1] \to \mathbb{T}$ is continuous.
   - (ii) (Equal values) For real $s$, $t$, we have $e(s) = e(t)$ exactly when $s - t \in \mathbb{Z}$. In particular $e(0) = e(1) = 1$, and $e(t + k) = e(t)$ for every real $t$ and every integer $k$.
   - (iii) (Bijective on half-open intervals of length $1$) For every real $a$, the restriction of $e$ to $[a, a + 1)$ with codomain $\mathbb{T}$ is a bijection. That is, for every $z \in \mathbb{T}$ there is exactly one real $t$ with $a \le t < a + 1$ and $e(t) = z$.
   - (iv) (Surjectivity) $e : \mathbb{R} \to \mathbb{T}$ and $e_0 : [0, 1] \to \mathbb{T}$ are surjective.
2. (The relation identifying the endpoints) Let $\sim$ be the relation on $[0, 1]$ that collapses $\{0, 1\}$ to a point; that is, for $s, t \in [0, 1]$, $s \sim t$ exactly when "$s = t$, or $s \in \{0, 1\}$ and $t \in \{0, 1\}$". Then $\sim$ is an equivalence relation on $[0, 1]$, $[0] = [1] = \{0, 1\}$, and $[t] = \{t\}$ if $0 < t < 1$. Moreover, for $s, t \in [0, 1]$, $e_0(s) = e_0(t)$ exactly when $s \sim t$.
3. (Quotient map and homeomorphism) $e_0 : [0, 1] \to \mathbb{T}$ is a quotient map. There is exactly one map $\bar e_0 : [0, 1]/{\sim} \to \mathbb{T}$ with $\bar e_0([t]) = e_0(t)$ for all $t \in [0, 1]$, and $\bar e_0$ is a homeomorphism. Hence $[0, 1]/{\sim} \simeq \mathbb{T}$.
4. (Topology of the circle $\mathbb{T}$) $\mathbb{T}$ is compact, path-connected, hence connected, and Hausdorff.
:::

## 직관

$t$가 $0$에서 $1$까지 움직이면 $e(t) = \exp(2\pi i t)$는 원 $\mathbb{T}$를 $1$에서 출발해 한 바퀴 돌아 다시 $1$로 옵니다. $\exp(i\theta)$가 각 $\theta$만큼 돈 점이므로, $e$는 각을 $2\pi$배로 늘려 "한 바퀴를 길이 $1$로" 잰 것입니다. 그래서 두 실수가 같은 점으로 가는 것은 정확히 차가 정수, 곧 정수 바퀴만큼 차이 날 때이고((1)의 (ii)), 길이가 $1$인 반열린구간은 원을 겹치지 않고 꼭 한 번 덮습니다((1)의 (iii)).

닫힌구간 $[0, 1]$을 원으로 구부리면 두 끝 $0$과 $1$만 같은 점 $1 \in \mathbb{T}$에 닿고, 나머지 점은 모두 서로 다른 점에 닿습니다((2)). 철사 한 토막의 두 끝을 용접해 고리를 만드는 것과 같습니다. 철사의 점이 $[0, 1]$의 점, 용접한 자리가 동치류 $\{0, 1\}$에 맞습니다. (3)은 그렇게 붙여 만든 몫공간이 위상까지 원과 같다는 것입니다. 집합으로 짝지어진다는 것만으로는 모자라고 $e_0$이 몫사상이어야 하는데, $[0, 1]$이 콤팩트이고 $\mathbb{T}$가 하우스도르프 공간이라는 것이 그것을 줍니다.

## 증명

:::idea
$e$는 각에 $2\pi$를 곱하는 함수와 $\theta$를 $\exp(i\theta)$로 보내는 함수의 합성이므로, 원 $\mathbb{T}$의 매개화가 주는 사실을 각의 눈금만 바꾸어 옮긴다. 몫사상이라는 것은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속 전사라는 것에서 나온다.
:::

:::hint
(1)의 (iii): $a \le t < a + 1$인 것과 $2\pi a \le 2\pi t < 2\pi a + 2\pi$인 것은 같은 말입니다. 원 $\mathbb{T}$의 매개화의 (4)를 $2\pi a$에서 쓰십시오.
:::

:::hint
(2): $s$와 $t$가 둘 다 $1$보다 작으면 (1)의 (iii)을 $a = 0$에서 씁니다. 한쪽이 $1$이면 $e(1) = e(0)$을 씁니다.
:::

:::proof
아래에서 실수의 계산은 [[real-number-arithmetic]]의 (K) 법칙으로, 부등식은 [[order-properties-of-reals]]의 번호("순서 (4)")로 한다. "매개화 (4)"는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 번호이다.

**준비.** $c = 2\pi$로 둔다. [[definition-of-pi|원주율]]의 정의와 (1)에 의해 $\pi = 2 \cdot \tfrac{\pi}{2}$이고 $0 < \tfrac{\pi}{2}$이다. 순서 (10)에 의해 $0 < 2$이고, 순서 (4)의 (i)과 (K9)에 의해 $0 = 0 \cdot 2 < \tfrac{\pi}{2} \cdot 2 = \pi$이며, 같은 이유로 $0 < 2\pi = c$이다. 따라서 순서 (1)의 (i)에 의해 $c \ne 0$이다. 실수 $t$에서 $e(t) = \exp(i\,\iota(ct))$이다.

**(1)의 (i).** [[homeomorphism-examples|위상동형의 예]]의 (1)을 $a = c \ne 0$, $b = 0$에 쓰면 $g(t) = ct$로 정한 $g : \mathbb{R} \to \mathbb{R}$는 위상동형사상이므로 연속이다. [[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (4)에 의해 실수 $\theta$에서의 값이 $\exp(i\theta)$인 함수 $E_1 : \mathbb{R} \to \mathbb{C}$는 연속이다. 모든 실수 $t$에서 $(E_1 \circ g)(t) = \exp(i\,(ct)) = e(t)$이므로 $e = E_1 \circ g$이고, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $e : \mathbb{R} \to \mathbb{C}$는 연속이다. 매개화 (2)를 $\theta = ct$에 쓰면 $e(t) \in \mathbb{T}$이다. [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 공역을 $\mathbb{T}$로 둔 $e : \mathbb{R} \to \mathbb{T}$도 연속이고, 같은 항목의 (2)에 의해 그 제한 $e_0$도 연속이다.

**(1)의 (ii).** 실수 $s$, $t$에 대하여 매개화 (5)를 $\theta = cs$, $\theta' = ct$에 쓰면, $e(s) = e(t)$인 것은 정확히 $cs - ct \in 2\pi\mathbb{Z}$, 곧 $cs - ct = ck$인 정수 $k$가 있을 때이다. (K3)과 (K12)의 (ii)에 의해 $cs - ct = c(s - t)$이다. $c(s - t) = ck$이면 $c \ne 0$이므로 (K11)에 의해 $s - t = k$이고, 거꾸로 $s - t = k$이면 $c(s - t) = ck$이다. 따라서 $e(s) = e(t)$인 것은 정확히 $s - t = k$인 정수 $k$가 있을 때, 곧 $s - t \in \mathbb{Z}$일 때이다.

$c \cdot 0 = 0$이므로 $e(0) = \exp(i\,\iota(0))$이다. [[cosine-and-sine|코사인과 사인]]의 (1)과 (2)에 의해 이것은 $\iota(\cos 0) + \iota(\sin 0)\,i = 1 + 0i$이고, [[complex-field]]의 (4)에 의해 $1 + 0i = 1$이다. $1 - 0 = 1 \in \mathbb{Z}$이므로 앞 문단에 의해 $e(1) = e(0) = 1$이다. 정수 $k$에 대하여 $(t + k) - t = k \in \mathbb{Z}$이므로 $e(t + k) = e(t)$이다.

**(1)의 (iii).** $a$를 실수라 하자. 순서 (6)의 (iv)를 $0 < c$에 쓰면, 실수 $t$에 대하여 $a \le t$인 것은 정확히 $ca \le ct$일 때이고, $t < a + 1$인 것은 정확히 $ct < c(a + 1) = ca + c$일 때이다((K3), (K4)). 곧 $a \le t < a + 1$인 것은 정확히 $ca \le ct < ca + 2\pi$일 때이다. $z \in \mathbb{T}$라 하자. 매개화 (4)를 실수 $ca$에 쓰면 $ca \le \theta < ca + 2\pi$이고 $\exp(i\theta) = z$인 실수 $\theta$가 정확히 하나 있다.

있다: $t = c^{-1}\theta$로 두면 (K2), (K6), (K4)에 의해 $ct = \theta$이므로 $ca \le ct < ca + 2\pi$, 곧 $a \le t < a + 1$이고, $e(t) = \exp(i\theta) = z$이다.

하나뿐이다: $t$, $t'$이 둘 다 $a \le t < a + 1$, $a \le t' < a + 1$, $e(t) = e(t') = z$를 만족하면, $ct$와 $ct'$은 둘 다 $ca \le \theta < ca + 2\pi$이고 $\exp(i\theta) = z$인 실수이므로 $ct = ct'$이고, (K11)에 의해 $t = t'$이다.

따라서 $e$를 $[a, a + 1)$로 제한하고 공역을 $\mathbb{T}$로 둔 함수는 전사이고 단사이다([[injective-surjective-bijective|단사, 전사, 전단사]]). ($0 < 1$이므로 순서 (2)의 (ii)에 의해 $a < a + 1$이고, 기호 $[a, a + 1)$을 쓸 수 있다.)

**(1)의 (iv).** $z \in \mathbb{T}$이면 (iii)을 $a = 0$에 써서 $0 \le t < 1$이고 $e(t) = z$인 $t$를 얻는다. 이 $t$는 $[0, 1]$에 들므로 $e_0(t) = z$이다. 따라서 $e$와 $e_0$은 전사이다.

**(2).** [[interval]]의 (3)에 의해 $0, 1 \in [0, 1]$이므로 $\{0, 1\} \subseteq [0, 1]$이다. [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (1)을 $X = [0, 1]$, $A = \{0, 1\}$에 쓰면 $\sim$은 동치관계이고, $t \in A$이면 $[t] = A$, $t \in [0, 1] - A$이면 $[t] = \{t\}$이다. $0 < t < 1$이면 $t \ne 0$, $t \ne 1$(순서 (1)의 (i))이므로 $t \notin A$이다.

$s, t \in [0, 1]$이라 하자. $s \sim t$이면 $s = t$이거나 $s, t \in \{0, 1\}$이고, 뒤의 경우 (1)의 (ii)의 $e(0) = e(1)$에 의해 $e_0(s) = e_0(t)$이다. 거꾸로 $e_0(s) = e_0(t)$라 하자. 순서 (1)의 (iii)과 (ii)에 의해 $[0, 1]$의 각 점은 $1$이거나 $1$보다 작다.
- $s < 1$이고 $t < 1$이면 $s$와 $t$는 $[0, 1)$에 들고, (1)의 (iii)을 $a = 0$에 쓰면 $e$를 $[0, 1)$로 제한한 것이 단사이므로 $s = t$이다.
- $s = 1$이라 하자. $t = 1$이면 $s = t$이다. $t < 1$이면 $e(t) = e(1) = e(0)$이고 $t$와 $0$은 $[0, 1)$에 들므로, 앞과 같이 $t = 0$이다. 따라서 $s, t \in \{0, 1\}$이다.
- $t = 1$이고 $s < 1$이라 하자. $e(s) = e(1) = e(0)$이고 $s$와 $0$은 $[0, 1)$에 들므로, 첫째 경우와 같이 $e$를 $[0, 1)$로 제한한 것이 단사라는 것에 의해 $s = 0$이다. 따라서 $s, t \in \{0, 1\}$이다.

모든 경우에 $s \sim t$이다.

**(3).** $0 < 1$이므로 [[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)에 의해 $[0, 1]$은 콤팩트이다. [[complex-plane-as-metric-space|복소평면의 거리]]의 (1)에 의해 $(\mathbb{C}, d)$는 거리공간이고, [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)에 의해 그 거리위상은 하우스도르프 공간이며, [[hausdorff-subspace-and-product|하우스도르프 공간의 부분공간과 곱, 대각선]]의 (1)에 의해 부분공간 $\mathbb{T}$는 하우스도르프 공간이다. (1)의 (i)과 (iv)에 의해 $e_0$은 연속인 전사이므로, [[open-or-closed-surjection-is-a-quotient-map|열린 사상이나 닫힌 사상인 연속 전사는 몫사상이다]]의 (3)에 의해 몫사상이다. (2)에 의해 $\sim$은 동치관계이고 $s \sim t$인 것은 정확히 $e_0(s) = e_0(t)$일 때이므로, [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)에 의해 모든 $t$에서 $\bar e_0([t]) = e_0(t)$인 하나뿐인 함수 $\bar e_0 : [0, 1]/{\sim} \to \mathbb{T}$는 위상동형사상이고 $[0, 1]/{\sim} \simeq \mathbb{T}$이다.

**(4).** $e_0$은 콤팩트 공간 $[0, 1]$에서 가는 연속인 전사이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $\mathbb{T}$는 콤팩트이다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (2)에 의해 $[0, 1]$은 $\mathbb{R}$의 경로연결 부분집합, 곧 경로연결 공간이고, [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 연속인 전사 $e_0$의 공역 $\mathbb{T}$는 경로연결 공간이다. [[path-connected-space|경로연결 공간]]의 (3)에 의해 $\mathbb{T}$는 연결공간이다. 하우스도르프 공간이라는 것은 (3)의 증명에 있다.
:::

## 예시와 반례

:::example[원 위의 네 점과 그 실수]
$2\pi \cdot \tfrac{1}{4} = \tfrac{\pi}{2}$, $2\pi \cdot \tfrac{1}{2} = \pi$, $2\pi \cdot \tfrac{3}{4} = \tfrac{3\pi}{2}$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(\tfrac{1}{4}) = \exp(i\pi/2) = i$, $e(\tfrac{1}{2}) = \exp(i\pi) = -1$, $e(\tfrac{3}{4}) = \exp(3\pi i/2) = -i$입니다. 그래서 $e_0$은 $0, \tfrac{1}{4}, \tfrac{1}{2}, \tfrac{3}{4}, 1$을 차례로 $1, i, -1, -i, 1$로 보냅니다.

(1)의 (iii)은 구간을 옮겨도 성립합니다. $a = \tfrac{3}{4}$이면 $\tfrac{3}{4} \le t < \tfrac{7}{4}$이고 $e(t) = -1$인 $t$는 하나뿐이고, (1)의 (ii)에 의해 그것은 $\tfrac{1}{2} + 1 = \tfrac{3}{2}$입니다. 이 구간에는 $\tfrac{1}{2}$이 들지 않습니다.
:::

:::counterexample[길이 2 인 닫힌구간의 두 끝만 모으기]
$[0, 2]$에서 $\{0, 2\}$를 한 점으로 모으는 관계 $\sim'$을 생각합니다. $e$를 $[0, 2]$로 제한한 것은 $e(0) = e(1)$이지만 $0 \sim' 1$은 아닙니다($0 \ne 1$이고 $1 \notin \{0, 2\}$). 그래서 이 제한의 섬유의 관계는 $\sim'$이 아니고, [[quotient-map-and-quotient-space|몫사상과 몫공간]]의 (5)로 $[0, 2]$의 두 끝을 붙인 몫공간을 $e$로 알아볼 수 없습니다. $[0, 2]$에서는 두 끝 말고도 $e$의 값이 같은 두 점이 있습니다. (2)가 $[0, 1]$에서 두 끝만 묶는다는 것은 (1)의 (iii)의 단사에서 나왔습니다.
:::

:::remark[출처의 원과 같은 공간]
출처 Fuglede 의 원 $S^1$은 $\mathbb{R} \times \mathbb{R}$에서 유클리드 거리로 원점까지의 거리가 $1$인 점 전체에 부분공간 위상을 준 공간이고, 출처의 함수는 $t$를 $(\cos(2\pi t), \sin(2\pi t))$로 보냅니다. 이것은 $\mathbb{T}$와 $e$ 자신입니다. [[complex-plane-as-metric-space|복소평면의 거리]]의 (1)에 의해 $\mathbb{C}$는 곱집합 $\mathbb{R} \times \mathbb{R}$ 그 자체이고 $d$는 유클리드 거리 $d_E$와 같으므로, $|z| = d(z, 0) = d_E(z, 0)$에서 두 집합은 같습니다. 같은 항목의 (2)에 의해 $d$의 거리위상은 $\mathbb{R} \times \mathbb{R}$의 보통 위상이므로 두 부분공간 위상도 같습니다. 또 [[cosine-and-sine|코사인과 사인]]의 (1)과 [[complex-field]]의 (4)에 의해 $e(t) = \cos(2\pi t) + i\sin(2\pi t)$는 순서쌍 $(\cos(2\pi t), \sin(2\pi t))$입니다.
:::

## 확인 질문

:::check[$e$를 $[0, \tfrac{1}{2}]$로 제한한 것은 $\mathbb{T}$로의 전사인가?]
아닙니다. 위 예시에서 $e(\tfrac{3}{4}) = -i$입니다. $0 \le t \le \tfrac{1}{2}$이고 $e(t) = -i$라면 $t$와 $\tfrac{3}{4}$은 둘 다 $[0, 1)$에 들고 $e(t) = e(\tfrac{3}{4})$이므로, (1)의 (iii)을 $a = 0$에 쓴 단사에 의해 $t = \tfrac{3}{4}$입니다. 그런데 $\tfrac{1}{2} < \tfrac{3}{4}$이므로 $t \le \tfrac{1}{2}$과 어긋납니다. 따라서 $-i$는 이 제한의 값이 아닙니다.
:::

:::check[몫공간 $[0, 1]/{\sim}$에서 한 점 집합 $\{\{0, 1\}\}$은 닫힌집합인가?]
닫힌집합입니다. (3)의 $\bar e_0$은 위상동형사상이고 $\bar e_0(\{0, 1\}) = \bar e_0([0]) = e_0(0) = 1$이므로 $\bar e_0(\{\{0, 1\}\}) = \{1\}$입니다. (4)에 의해 $\mathbb{T}$는 하우스도르프 공간이므로 [[hausdorff-space]]의 (1)과 (2)에 의해 $\{1\}$은 $\mathbb{T}$에서 닫힌집합이고, [[homeomorphism|위상동형사상]]의 (2)의 (i)에 의해 $\{\{0, 1\}\}$은 몫공간에서 닫힌집합입니다. [[collapsing-a-subset|한 집합을 한 점으로 모은 몫공간]]의 (3)의 (i)로 보아도 모은 집합 $\{0, 1\}$이 $[0, 1]$에서 닫혀 있으므로 같은 답이 나옵니다.
:::
