---
title: 곡선의 매끄러운 점과 유리사상의 확장
title_en: Smooth Points on Curves and Extension of Rational Maps
aliases: [매끄러운 곡선의 유리사상, 곡선 위의 점에서의 값매김, 매끄러운 사영곡선, 매끄러운 사영곡선의 쌍유리 동치, smooth projective curve, extension of rational maps from curves, local ring at a smooth point of a curve]
kind: theorem
field: algebraic-geometry
msc: ["14H20", "14E05"]
level: undergrad
summary: 기약인 1차원 준사영 다양체의 점이 매끄러운 것은 그 점의 국소환이 이산 값매김환인 것과 같다. 그런 점에서는 사영 다양체로 가는 모든 유리사상이 값을 갖는다. 그래서 매끄럽고 기약인 1차원 사영 다양체 둘이 쌍유리 동치이면 동형이다. 매끄러운 삼차곡선 가운데 사영직선과 쌍유리 동치가 아닌 것이 있다.
requires: [field, field-of-fractions, algebraically-closed-field, characteristic-of-a-ring, finite-set, total-degree-and-homogeneous-polynomials, formal-partial-derivatives, irreducible-topological-space, local-ring, krull-dimension, discrete-valuation-ring, characterizations-of-discrete-valuation-rings, nonrational-cubic-curve, projective-space-over-a-field, projective-algebraic-set, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, images-of-projective-varieties-are-closed, rational-maps-of-quasi-projective-varieties, regular-map-examples, dimension-of-a-variety, intersections-in-projective-space, tangent-space-of-a-variety, smooth-point-of-a-variety, smooth-projective-hypersurface, homeomorphism, dense-subset]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Proposition 1.21, Remark 1.22 (p.7), Example 1.28 (p.9)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Remark 1.22 의 앞부분은 매끄러운 사영곡선에서 나가는 유리사상이 정칙사상이라는 것이고, Proposition 1.21(정의되지 않는 점의 집합의 여차원이 2 이상)의 결과로 적는다. (2)가 이것을 한 점에서 적고, 국소환의 값매김으로 증명한다. '차원이 2 이면 확장되지 않는다'의 사상은 Example 1.28 (p.9)의 사영이다."
  - ref: stacks-project-algebra
    loc: "절 Around Krull-Akizuki, Lemma 00PD, algebra.tex:29121–29137"
    checked: original
    note: "이산 값매김환인 것과 크룰 차원이 1 인 regular local ring 인 것이 같다는 것을 포함하는 동치이다. (1)의 (i)이 그 동치를 곡선의 점의 국소환에 쓴 것이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "15절의 결과 목록, dim = 1 인 항목 (p.68), 10절의 E 가 매끄럽다는 확인 (p.42)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. p.68 은 1차원인 매끄러운 사영 다양체 둘이 쌍유리 동치인 것과 동형인 것이 같다고 증명 없이 적는다. (3)이 이것이다. p.42 는 서로 다른 세 수 α_1, α_2, α_3 으로 정한 삼차곡선이 매끄럽다는 것을 무한원점과 나머지 점으로 나누어 확인한다. (5)의 (i)의 증명도 같은 순서이고, 세 수가 0, 1, λ 인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 준사영 다양체와 국소환 $\mathcal{O}_{X,p}$, $\mathfrak{m}_{X,p}$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상과 동형은 [[regular-map|정칙사상]], 사영 다양체는 [[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 것이다. 유리함수체 $k(X)$, 유리사상, 정의역 $\operatorname{Dom}$, 쌍유리 동치는 [[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]], $\dim$은 [[dimension-of-a-variety|다양체의 차원]], 매끄러운 점과 매끄러운 다양체는 [[smooth-point-of-a-variety|매끄러운 점]]의 것이다. $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이고, 이산 값매김환과 균등화원과 값매김은 [[discrete-valuation-ring|이산 값매김환]]의 것이다. $\mathcal{O}_{X,p}$의 싹을 그 쌍의 류로 보아 $\mathcal{O}_{X,p} = \{f \in k(X) : p \in \operatorname{Dom} f\}$로 본다.

$X$가 [[irreducible-topological-space|기약]]인 준사영 다양체이고 $\dim X = 1$이라 하자. 다음이 성립한다.

1. (국소환) $p \in X$라 하자.
   - (i) $p$가 $X$의 매끄러운 점인 것은 정확히 $\mathcal{O}_{X,p}$가 이산 값매김환일 때이다. 이때 $\pi \in \mathcal{O}_{X,p}$가 균등화원인 것은 정확히 $\pi \in \mathfrak{m}_{X,p}$이고 $\pi \notin \mathfrak{m}_{X,p}^2$일 때이다.
   - (ii) $k(X)$는 $\mathcal{O}_{X,p}$의 분수체이다. $p$가 매끄러운 점이고 $v$가 $\mathcal{O}_{X,p}$의 값매김이면, $0$이 아닌 $f \in k(X)$에 대하여 $v(f) \ge 0$인 것은 정확히 $p \in \operatorname{Dom} f$일 때이고, $v(f) > 0$인 것은 정확히 $p \in \operatorname{Dom} f$이고 $f(p) = 0$일 때이다.
2. (유리사상의 확장) $p$가 $X$의 매끄러운 점이고 $Y$가 기약인 사영 다양체이며 $\Phi : X \dashrightarrow Y$가 유리사상이면 $p \in \operatorname{Dom} \Phi$이다. 따라서 $X$가 매끄러우면 유리사상 $X \dashrightarrow Y$는 모두 $X$ 전체에서 정의된 정칙사상이다.
3. (쌍유리 동치이면 동형) $X$와 $Y$가 모두 매끄럽고 기약인 사영 다양체이고 $\dim X = \dim Y = 1$이라 하자. $X$와 $Y$가 쌍유리 동치이면 $X \cong Y$이다. 더 자세히, 쌍유리 사상 $X \dashrightarrow Y$는 모두 동형사상 $X \to Y$이다.
4. (상수가 아니면 전사) $X$가 사영 다양체이고 $Y$가 기약인 준사영 다양체이며 $\dim Y = 1$이고 $\varphi : X \to Y$가 상수함수가 아닌 정칙사상이라 하자. $X$와 $Y$가 매끄럽지 않아도 된다. 그러면 $\varphi$는 전사이고, 모든 $q \in Y$에서 $\varphi^{-1}(\{q\})$는 [[finite-set|유한집합]]이며, $Y$는 사영 다양체이다.
5. (사영직선이 아닌 매끄러운 곡선) $\operatorname{char} k \ne 2$이고 $\lambda \in k$가 $\lambda \ne 0$, $\lambda \ne 1$이라 하자. $F = Y^2Z - X(X - Z)(X - \lambda Z) \in k[X, Y, Z]$이고 $C = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^2(k)$라 하자.
   - (i) $F$는 [[smooth-projective-hypersurface|매끄러운 동차다항식]]이다. 따라서 $C$는 매끄럽고 기약인 $1$차원 사영 다양체이다.
   - (ii) $C$는 $\mathbb{P}^1(k)$와 쌍유리 동치가 아니다. 특히 동형이 아니다.
   - (iii) 정칙사상 $\mathbb{P}^1(k) \to C$는 모두 상수함수이다.
6. (매끄러움이 필요하다) $C = \mathbf{Z}_{\mathbb{P}}(Y^2Z - X^3) \subseteq \mathbb{P}^2(k)$라 하자. $C$는 기약인 $1$차원 사영 다양체이고, 유리사상 $[X : Y] : C \dashrightarrow \mathbb{P}^1(k)$의 정의역은 $C - \{[0 : 0 : 1]\}$이다. $C$와 $\mathbb{P}^1(k)$는 쌍유리 동치이지만 동형이 아니고, $[0 : 0 : 1]$은 $C$의 특이점이다.
:::

:::english
Let $k$ be an algebraically closed field. Quasi-projective varieties and the local ring $\mathcal{O}_{X,p}$ with $\mathfrak{m}_{X,p}$ are those of regular functions on quasi-projective varieties, regular maps and isomorphisms are those of regular maps, and projective varieties are those of images of projective varieties. The function field $k(X)$, rational maps, the domain $\operatorname{Dom}$ and birational equivalence are those of rational maps of quasi-projective varieties, $\dim$ is the dimension of a variety, and smooth points and smooth varieties are those of smooth points. $\mathbf{Z}_{\mathbb{P}}$ is that of projective algebraic sets, and discrete valuation rings, uniformizers and valuations are those of discrete valuation rings. Viewing a germ as the class of its pair, we regard $\mathcal{O}_{X,p} = \{f \in k(X) : p \in \operatorname{Dom} f\}$.

Let $X$ be an irreducible quasi-projective variety with $\dim X = 1$. The following hold.

1. (The local ring) Let $p \in X$.
   - (i) The point $p$ is a smooth point of $X$ if and only if $\mathcal{O}_{X,p}$ is a discrete valuation ring. In that case $\pi \in \mathcal{O}_{X,p}$ is a uniformizer if and only if $\pi \in \mathfrak{m}_{X,p}$ and $\pi \notin \mathfrak{m}_{X,p}^2$.
   - (ii) $k(X)$ is the field of fractions of $\mathcal{O}_{X,p}$. If $p$ is a smooth point and $v$ is the valuation of $\mathcal{O}_{X,p}$, then for nonzero $f \in k(X)$ we have $v(f) \ge 0$ if and only if $p \in \operatorname{Dom} f$, and $v(f) > 0$ if and only if $p \in \operatorname{Dom} f$ and $f(p) = 0$.
2. (Extension of rational maps) If $p$ is a smooth point of $X$, $Y$ is an irreducible projective variety and $\Phi : X \dashrightarrow Y$ is a rational map, then $p \in \operatorname{Dom} \Phi$. Hence, if $X$ is smooth, every rational map $X \dashrightarrow Y$ is a regular map defined on all of $X$.
3. (Birationally equivalent implies isomorphic) Let $X$ and $Y$ both be smooth irreducible projective varieties with $\dim X = \dim Y = 1$. If $X$ and $Y$ are birationally equivalent, then $X \cong Y$. More precisely, every birational map $X \dashrightarrow Y$ is an isomorphism $X \to Y$.
4. (Nonconstant implies surjective) Let $X$ be a projective variety, let $Y$ be an irreducible quasi-projective variety with $\dim Y = 1$, and let $\varphi : X \to Y$ be a regular map that is not a constant function. $X$ and $Y$ need not be smooth. Then $\varphi$ is surjective, $\varphi^{-1}(\{q\})$ is a finite set for every $q \in Y$, and $Y$ is a projective variety.
5. (A smooth curve that is not the projective line) Let $\operatorname{char} k \ne 2$ and let $\lambda \in k$ with $\lambda \ne 0$, $\lambda \ne 1$. Let $F = Y^2Z - X(X - Z)(X - \lambda Z) \in k[X, Y, Z]$ and $C = \mathbf{Z}_{\mathbb{P}}(F) \subseteq \mathbb{P}^2(k)$.
   - (i) $F$ is a smooth homogeneous polynomial. Hence $C$ is a smooth irreducible projective variety of dimension $1$.
   - (ii) $C$ is not birationally equivalent to $\mathbb{P}^1(k)$. In particular it is not isomorphic to it.
   - (iii) Every regular map $\mathbb{P}^1(k) \to C$ is a constant function.
6. (Smoothness is needed) Let $C = \mathbf{Z}_{\mathbb{P}}(Y^2Z - X^3) \subseteq \mathbb{P}^2(k)$. Then $C$ is an irreducible projective variety of dimension $1$, and the domain of the rational map $[X : Y] : C \dashrightarrow \mathbb{P}^1(k)$ is $C - \{[0 : 0 : 1]\}$. $C$ and $\mathbb{P}^1(k)$ are birationally equivalent but not isomorphic, and $[0 : 0 : 1]$ is a singular point of $C$.
:::

## 직관

직선 위에서 유리함수 두 개의 비 $[f_1 : f_2]$를 생각해 봅시다. 어떤 점에서 두 함수가 모두 $0$이거나 분모가 $0$이면 그대로는 값이 없습니다. 그런데 직선에서는 그 점을 정하는 일차식으로 두 함수를 나누거나 곱해 공통으로 들어 있는 만큼을 없앨 수 있습니다. 그러면 적어도 하나는 $0$이 아닌 값을 갖습니다. 사영공간의 좌표는 공통인 배수를 무시하므로 이렇게 고쳐도 같은 사상입니다.

휘어 있는 곡선에서도 이 방법이 통하려면, 한 점에서 함수가 "몇 번 $0$이 되는지"를 재는 자가 있어야 합니다. 매끄러운 점이 바로 그런 점입니다. 접공간이 $1$차원이므로 국소환의 극대 아이디얼이 원소 하나 $\pi$로 생성되고, $0$이 아닌 모든 유리함수가 $\pi$의 거듭제곱과 그 점에서 $0$이 아닌 함수의 곱으로 적힙니다. $\pi$가 직선의 일차식이 하던 일을 합니다.

이 결과는 곡선에서 유난히 강합니다. 구멍을 언제나 메울 수 있으므로, 거의 모든 곳에서 같은 두 매끄러운 사영곡선은 완전히 같습니다. 차원이 $2$가 되면 그렇지 않습니다. 사영평면과 매끄러운 이차곡면 $\mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3)$은 쌍유리 동치이지만 동형이 아닙니다([[intersections-in-projective-space|사영공간에서의 교집합]]의 (4)).

(6)의 뾰족한 점에서는 자가 하나로 모자랍니다. 그 점에서 $x$와 $y$는 어느 쪽도 다른 쪽의 배수가 아니어서, 비 $[x : y]$에서 공통인 부분을 덜어 낼 수 없습니다.

## 증명

:::idea
매끄러운 점에서는 국소환이 이산 값매김환이다. 사영공간으로 가는 유리사상의 좌표들의 값매김 가운데 가장 작은 것만큼 균등화원으로 나누면 좌표가 모두 그 점에서 값을 갖고 하나는 $0$이 아니게 된다. 나머지는 조밀한 집합에서 같은 두 정칙사상이 같다는 것과, 사영 다양체의 상이 닫혀 있다는 것에서 나온다.
:::

:::hint
(1)에서 $\mathcal{O}_{X,p}$의 크룰 차원은 얼마이고, $\mathfrak{m}/\mathfrak{m}^2$의 차원은 무엇과 같은가요?
:::

:::hint
(3)에서 서로 역인 두 유리사상을 (2)로 넓힌 뒤 합성해 보세요. 어떤 열린집합에서 항등함수인가요?
:::

:::hint
(6)에서 정의역이 $C$ 전체라면 [[regular-map-examples|정칙사상의 예]]의 (6)의 $\beta$는 동형사상이 됩니다.
:::

:::proof
아래에서 "유리사상 항목"은 [[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]], "차원 항목"은 [[dimension-of-a-variety|다양체의 차원]]을 가리킨다. $\mathcal{O}_{X,p}$를 $k(X)$의 부분환으로 보는 것은 유리사상 항목의 (2)의 (iii)이다.

**1의 증명.** (i) $D = \mathcal{O}_{X,p}$는 극대 조건을 갖는 국소환이고([[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 (7)) 체 $k(X)$의 부분환이므로 정역이다. $\operatorname{kdim} D = \dim X = 1$이므로(차원 항목의 (6)의 (ii)) $D$는 체가 아니다([[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 (2)의 (i)). $\dim_pX = 1$이고 $\dim_k T_pX = \dim_k \mathfrak{m}_{X,p}/\mathfrak{m}_{X,p}^2$이므로([[tangent-space-of-a-variety|다양체의 접공간]]의 (3)의 (i)), $p$가 매끄러운 점인 것은 정확히 이 차원이 $1$일 때이다. 잉여체의 원소는 상수의 류이므로 이것은 잉여체 위의 차원이기도 하다. [[characterizations-of-discrete-valuation-rings|이산 값매김환의 특징짓기]]의 (가)와 (바), 그리고 그 마지막 문장에서 주장이 나온다.

(ii) $X \subseteq \mathbb{P}^n(k)$이고 $p$의 $i$번째 좌표가 $0$이 아니라 하자. $f \in k(X)$는 차수가 같은 동차다항식의 비 $F/G$이다(유리사상 항목의 (3)). 그 차수를 $e$라 하면 $F/X_i^e$와 $G/X_i^e$는 $\mathcal{O}_{X,p}$의 원소이고 $G/X_i^e \ne 0$이며 $f$는 둘의 비이다. 따라서 $k(X)$는 $\mathcal{O}_{X,p}$의 분수체이다. $v(f) \ge 0$인 것은 $f \in \mathcal{O}_{X,p}$인 것과 같고, $v(f) = 0$인 것은 $f$가 $\mathcal{O}_{X,p}$의 가역원인 것과 같다(이산 값매김환의 (2)). $\mathcal{O}_{X,p}$의 원소가 가역원이 아닌 것은 정확히 $\mathfrak{m}_{X,p}$에 속할 때, 곧 $p$에서의 값이 $0$일 때이다.

**2의 증명.** 동형사상으로 옮겨 $Y$가 $\mathbb{P}^m(k)$의 닫힌집합이라 해도 된다. $\Phi$에 포함함수 $Y \to \mathbb{P}^m(k)$를 이은 유리사상을 $\Psi : X \dashrightarrow \mathbb{P}^m(k)$라 하면 $\operatorname{Dom} \Psi$의 모든 점에서 값이 $Y$에 속하고 $\Psi$와 $\Phi$의 정의역은 같다(유리사상 항목의 (4)의 (i)). $\Psi = [f_1 : \cdots : f_{m+1}]$이고 $f_1, \dots, f_{m+1} \in k(X)$는 모두 $0$은 아니다(같은 항목의 (4)의 (iii)). (1)에 의해 $\mathcal{O}_{X,p}$는 이산 값매김환이다. $v$를 그 값매김, $\pi$를 균등화원이라 하고, $f_j \ne 0$인 $j$에서의 $v(f_j)$ 가운데 가장 작은 것을 $e$라 하자. $g = \pi^{-e}$이면 $f_j \ne 0$일 때 $v(gf_j) = v(f_j) - e \ge 0$이므로 모든 $gf_j$는 $p$에서 값을 갖고, $v(f_j) = e$인 $j$에서는 $v(gf_j) = 0$이므로 그 값이 $0$이 아니다. 유리사상 항목의 (4)의 (iii)에 의해 $p \in \operatorname{Dom} \Psi = \operatorname{Dom} \Phi$이다. $X$의 모든 점이 매끄러우면 $\operatorname{Dom} \Phi = X$이고, $\Phi$는 정칙사상 $X \to Y$로 정해진다(유리사상 항목의 (4)의 (i)).

**3의 증명.** $\Phi : X \dashrightarrow Y$가 쌍유리 사상이고 $\Psi : Y \dashrightarrow X$가 그 역이라 하자. (2)에 의해 둘은 정칙사상 $\varphi : X \to Y$, $\psi : Y \to X$이다. $\psi \circ \varphi$는 $X$의 공집합이 아닌 열린집합에서 항등함수와 같고, $X$가 기약이므로 그 열린집합은 [[dense-subset|조밀]]하다. 따라서 $\psi \circ \varphi$는 항등함수이다([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (1)). $\varphi \circ \psi$도 같다.

**4의 증명.** $\varphi(X)$는 $Y$의 닫힌집합이고 사영 다양체이다([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (2)). $X$가 기약이므로 $\varphi(X)$도 기약이다([[irreducible-topological-space|기약인 위상공간]]의 (5)). $Y$의 닫힌집합은 유한집합이거나 $Y$이다(차원 항목의 (4)). $\varphi(X)$가 유한집합이면, 한 점 집합들이 닫혀 있으므로 기약인 $\varphi(X)$는 한 점이고 $\varphi$는 상수함수이다. 따라서 $\varphi(X) = Y$이다. $q \in Y$이면 $\varphi^{-1}(\{q\})$는 $X$의 닫힌집합이고 $X$와 다르므로 유한집합이다(차원 항목의 (4)).

**5의 증명.** (i) $(x, y, z) \ne 0$에서 $F$와 그 편도함수가 모두 $0$이라 하자. $z = 0$이면 $F(x, y, 0) = -x^3 = 0$이므로 $x = 0$이고 $y \ne 0$이다. $F = Y^2Z - X^3 + (1 + \lambda)X^2Z - \lambda XZ^2$이므로 $\partial_ZF(0, y, 0) = y^2 \ne 0$이 되어 모순이다. $z \ne 0$이면 $z = 1$이라 해도 된다. $\partial_YF(x, y, 1) = 2y = 0$이고 $\operatorname{char} k \ne 2$이므로 $y = 0$이고, $F(x, 0, 1) = 0$에서 $x$는 $0$, $1$, $\lambda$ 가운데 하나이다. $\partial_XF(x, y, 1) = -3x^2 + 2(1 + \lambda)x - \lambda$의 값은 $x = 0$에서 $-\lambda$, $x = 1$에서 $\lambda - 1$, $x = \lambda$에서 $-\lambda(\lambda - 1)$이고 모두 $0$이 아니다. 이것은 모순이다. 따라서 $F$는 매끄럽고, [[smooth-projective-hypersurface|매끄러운 사영 초곡면]]의 (1)과 (2)의 (i)에 의해 $C$는 매끄럽고 기약이며 $\dim C = 1$이다.

(ii) $E = \mathbf{Z}(Y^2 - X(X - 1)(X - \lambda)) \subseteq k^2$이라 하면 $C$의 $z \ne 0$인 부분은 $E$와 동형인 공집합이 아닌 열린집합이다([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (4), [[regular-map|정칙사상]]의 (4)의 (i)). 따라서 $C$는 $E$와, $\mathbb{P}^1(k)$는 $k^1$과 쌍유리 동치이다(유리사상 항목의 (6)의 (i)). $C$와 $\mathbb{P}^1(k)$가 쌍유리 동치이면 $E$는 유리 다양체가 되는데, 이것은 [[nonrational-cubic-curve|유리곡선이 아닌 삼차곡선]]의 (5)에 어긋난다. 동형이면 쌍유리 동치이다.

(iii) $\varphi : \mathbb{P}^1(k) \to C$가 상수함수가 아닌 정칙사상이라 하자. $\varphi([s : 1])$의 셋째 좌표가 $0$이 아닌 $s \in k$ 전체는 $k^1$의 열린집합이다. $C$에서 $z = 0$인 점은 $[0 : 1 : 0]$뿐이고 (4)에 의해 $\varphi^{-1}(\{[0 : 1 : 0]\})$은 유한집합이므로, 이 열린집합은 공집합이 아니다. 이 열린집합에서 $\varphi$는 유리사상 $k^1 \dashrightarrow E$를 정한다. 유리곡선이 아닌 삼차곡선의 (4)에 의해 그 값은 한 점이다. 따라서 $\varphi$는 $\mathbb{P}^1(k)$의 조밀한 부분집합에서 상수함수와 같고, 상수함수이다. 이것은 모순이다.

**6의 증명.** 정칙사상의 예의 (6)에 의해 $\beta([s : t]) = [st^2 : t^3 : s^3]$은 위상동형사상이고 쌍유리 사상인 정칙사상 $\mathbb{P}^1(k) \to C$이며, $C$는 $\mathbb{P}^1(k)$와 동형이 아니다. 따라서 $C$는 기약이고 $\dim C = \dim \mathbb{P}^1(k) = 1$이다(차원 항목의 (1), (2)). $C$의 점에서 $x = y = 0$인 것은 $[0 : 0 : 1]$뿐이므로 $[X : Y]$의 정의역은 $C - \{[0 : 0 : 1]\}$을 품는다. 정의역이 $C$ 전체라고 하고 $\gamma : C \to \mathbb{P}^1(k)$를 이 유리사상이 정하는 정칙사상이라 하자. $t \ne 0$이면 $\gamma(\beta([s : t])) = [st^2 : t^3] = [s : t]$이므로 $\gamma \circ \beta$는 조밀한 집합에서 항등함수와 같고, 항등함수이다. $\beta$는 전단사이므로 $\beta^{-1} = \gamma$는 정칙사상이고 $\beta$는 동형사상이다. 이것은 $C$가 $\mathbb{P}^1(k)$와 동형이 아니라는 것에 어긋난다. 따라서 정의역은 $C - \{[0 : 0 : 1]\}$이다. $[0 : 0 : 1]$이 매끄러운 점이면 (2)에 의해 정의역에 속해야 하므로 $[0 : 0 : 1]$은 특이점이다.
:::

## 예시와 반례

:::example[원뿔곡선에서 식을 바꾸어 적기]
$E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$에서 $\mathbb{P}^1(k)$로 가는 유리사상 $[X : Y]$를 봅시다. $[0 : 0 : 1]$에서 $x$와 $y$는 모두 $0$입니다. $z = 1$로 놓으면 $E$의 이 조각은 $x = y^2$이고, $y$는 $p = [0 : 0 : 1]$에서의 균등화원입니다. $v(x) = 2$, $v(y) = 1$이므로 가장 작은 값은 $1$이고, $y$로 나누면 $[y : 1]$이 됩니다. $p$에서의 값은 $[0 : 1]$입니다.
:::

:::example[사영직선의 유리함수]
$f \in k(\mathbb{P}^1(k))$에 대하여 $[f : 1]$은 유리사상 $\mathbb{P}^1(k) \dashrightarrow \mathbb{P}^1(k)$를 정하고, $\mathbb{P}^1(k)$가 매끄러우므로 (2)에 의해 모든 점에서 값을 갖습니다. $f$가 상수가 아니면 (4)에 의해 이 정칙사상은 전사입니다. 곧 상수가 아닌 $f$는 $\mathbb{P}^1(k)$ 위에서 $k$의 모든 값을 갖고, $[f : 1]$의 값이 $[1 : 0]$이 되는 점도 있습니다.
:::

:::counterexample[차원이 2 이면 확장되지 않는다]
(2)에서 $\dim X = 1$이라는 조건은 뺄 수 없습니다. $\mathbb{P}^2(k)$는 매끄럽지만, $[x : y : z]$를 $[x : y]$로 보내는 유리사상 $\mathbb{P}^2(k) \dashrightarrow \mathbb{P}^1(k)$의 정의역은 $\mathbb{P}^2(k) - \{[0 : 0 : 1]\}$입니다([[regular-map-examples|정칙사상의 예]]의 (2)).
:::

:::counterexample[도착하는 곳이 사영 다양체가 아니면]
(2)에서 $Y$가 사영 다양체라는 조건은 뺄 수 없습니다. $\mathbb{P}^1(k)$에서 $k^1$로 가는 유리사상 $X_1/X_2$는 $[1 : 0]$에서 값을 갖지 않습니다. 값을 갖는다면 정칙사상 $\mathbb{P}^1(k) \to k^1$이 되는데, 그런 것은 상수함수뿐입니다([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (3)).
:::

## 확인 질문

:::check[매끄럽고 기약인 1차원 사영 다양체가 유리 다양체이면 무엇과 동형인가?]
$\mathbb{P}^1(k)$입니다. 유리 다양체이면 어떤 $d$에서 $k^d$와 쌍유리 동치이고, 쌍유리 동치이면 차원이 같으므로 $d = 1$입니다. $k^1$은 $\mathbb{P}^1(k)$와 쌍유리 동치이고 $\mathbb{P}^1(k)$는 매끄러우므로 (3)을 쓸 수 있습니다.
:::

:::check[(4)에서 X 가 사영 다양체라는 가정을 빼면 어떻게 되는가?]
전사가 아닐 수 있습니다. $k^1 - \{0\}$에서 $k^1$로 가는 포함함수는 상수함수가 아니지만 $0$이 상에 들지 않습니다. 올이 유한하다는 주장은 그대로 성립합니다. 그 증명은 $X$의 닫힌집합이 유한집합이거나 $X$라는 것만 쓰기 때문입니다.
:::
