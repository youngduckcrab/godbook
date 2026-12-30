---
title: 다항사상의 예
title_en: Examples of Polynomial Maps
aliases: [다항사상의 예, 뾰족점이 있는 삼차곡선의 매개변수, 프로베니우스 다항사상, 다항사상의 그래프, 상이 열려 있지도 닫혀 있지도 않은 사상, bijective morphism that is not an isomorphism, Frobenius morphism, graph of a polynomial map, constructible image]
kind: proposition
field: algebraic-geometry
msc: ["14A10", "14H50"]
level: undergrad
summary: 전단사이고 위상동형인데도 동형이 아닌 다항사상 둘과, 상이 닫혀 있지 않은 다항사상 둘을 든다. 다항사상의 그래프는 언제나 정의역과 동형이고, 비틀린 삼차곡선이 직선과 동형인 것이 그 한 경우이다.
requires: [function, injective-surjective-bijective, finite-set, field, ring-homomorphism, prime-number, characteristic-of-a-ring, frobenius-map, polynomial-ring, polynomial-ring-in-several-variables, factor-theorem-for-polynomials, algebraic-set, finitely-generated-algebra, ring-of-fractions, integral-element-over-a-ring, integrally-closed-domain, integral-extension-examples, algebraically-closed-field, interior-and-closure, homeomorphism, zariski-topology, coordinate-ring-of-an-algebraic-set, affine-algebraic-set-examples, polynomial-map-between-algebraic-sets, principal-open-sets-and-reduced-algebras, dominant-maps-and-closed-embeddings, finite-polynomial-map, product-of-algebraic-sets]
proof: full
sources:
  - ref: chen-napkin
    loc: "Morphisms of varieties 장: The hyperbola effect 절의 쌍곡선의 예 (tex/alg-geom/quasi-proj.tex:357–371), 장 끝의 문제 (tex/alg-geom/quasi-proj.tex:430–436)"
    checked: original
    note: "장 끝의 문제는 복소수체 위에서 t 를 (t², t³) 으로 보내는 𝔸¹ → 𝕍(y² − x³) 이 다양체의 사상이지만 동형사상이 아님을 보이라고 한다. 이 항목의 (1)이 그 답을 담는다. (3)의 쌍곡선은 The hyperbola effect 절의 예와 같은 도형이고, 출처는 원점을 뺀 직선과의 동형을 말하는 데 쓴다. 증명은 이 강의의 앞 항목들로 썼다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "12절 각주 12.1 (p.53), 3절의 예의 목록의 Twisted cubic (p.13)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 각주 12.1 은 t 를 (t², t³) 으로 보내는 사상이 단사이지만 복소다양체의 매장이 아니라고 적는다. (1)의 사상이다. p.13 은 사영공간의 비틀린 삼차곡선이 ℂP¹ 과 동형이라고 증명 없이 적고, (5)는 아핀 부분이 k¹ 과 동형임을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자((5)의 앞 두 문장에서는 아무 [[field|체]]여도 된다). $\mathbf{Z}(S)$는 [[algebraic-set|대수적 집합]]의 것이고, 다항사상과 동형은 [[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]], 닫힌 매장은 [[dominant-maps-and-closed-embeddings|상이 조밀한 다항사상과 닫힌 매장]], 유한한 다항사상은 [[finite-polynomial-map|유한 다항사상]]의 것이다. [[polynomial-ring-in-several-variables|다항식환]]의 부정원은 $X$, $Y$로, 한 부정원의 [[polynomial-ring|다항식환]]은 $k[T]$로 쓴다. [[coordinate-ring-of-an-algebraic-set|좌표환]] $k[k^1]$은 $k[T]$로 본다. 위상은 [[zariski-topology|자리스키 위상]]이다.

1. (뾰족점이 있는 삼차곡선) $W = \mathbf{Z}(Y^2 - X^3) \subseteq k^2$이라 하자. $t$를 $(t^2, t^3)$으로 보내는 $\varphi : k^1 \to W$는 유한한 다항사상이고 [[homeomorphism|위상동형사상]]이지만 동형사상이 아니다. $k^1$과 $W$는 동형이 아니다.
2. (프로베니우스) $k$의 [[characteristic-of-a-ring|표수]]가 [[prime-number|소수]] $p$이면, $t$를 $t^p$으로 보내는 $k^1 \to k^1$은 유한한 다항사상이고 위상동형사상이지만 동형사상이 아니다.
3. (닫혀 있지 않은 상) $H = \mathbf{Z}(XY - 1) \subseteq k^2$이고 $\pi : H \to k^1$이 $(a, b)$를 $a$로 보낸다고 하자. $\pi$는 단사인 다항사상이고 상은 $k^1 - \{0\}$이다. 상은 $k^1$에서 열려 있고 조밀하지만 닫혀 있지 않으며, $\pi$는 유한하지 않다. $H$와 $k^1$은 동형이 아니다.
4. (열려 있지도 닫혀 있지도 않은 상) $\psi : k^2 \to k^2$이 $(a, b)$를 $(a, ab)$로 보낸다고 하자. 상은
   $$
   \{(0, 0)\} \cup \{(a, c) \in k^2 : a \ne 0\}
   $$
   이다. 이것은 $k^2$에서 조밀하고, 열린집합도 닫힌집합도 아니다.
5. (그래프) $V$와 $W$가 공집합이 아닌 대수적 집합이고 $\varphi : V \to W$가 다항사상이라 하자. $\Gamma_\varphi = \{(v, \varphi(v)) : v \in V\}$는 [[product-of-algebraic-sets|곱]] $V \times W$의 닫힌집합이고, $v$를 $(v, \varphi(v))$로 보내는 함수는 $V$에서 $\Gamma_\varphi$로의 동형사상이다. 특히 비틀린 삼차곡선 $\{(t, t^2, t^3) : t \in k\}$는 $k^1$과 동형이다.
:::

:::english
Let $k$ be an algebraically closed field (in the first two sentences of (5), any field will do). The set $\mathbf{Z}(S)$ is that of the item on algebraic sets; polynomial maps and isomorphisms, closed embeddings, and finite polynomial maps are those of the respective items. We write $X$, $Y$ for the indeterminates of the polynomial ring and $k[T]$ for the polynomial ring in one indeterminate. We regard the coordinate ring $k[k^1]$ as $k[T]$. The topology is the Zariski topology.

1. (The cuspidal cubic) Let $W = \mathbf{Z}(Y^2 - X^3) \subseteq k^2$. The function $\varphi : k^1 \to W$ sending $t$ to $(t^2, t^3)$ is a finite polynomial map and a homeomorphism, but it is not an isomorphism. The sets $k^1$ and $W$ are not isomorphic.
2. (Frobenius) If the characteristic of $k$ is a prime $p$, then the function $k^1 \to k^1$ sending $t$ to $t^p$ is a finite polynomial map and a homeomorphism, but it is not an isomorphism.
3. (An image that is not closed) Let $H = \mathbf{Z}(XY - 1) \subseteq k^2$ and let $\pi : H \to k^1$ send $(a, b)$ to $a$. Then $\pi$ is an injective polynomial map with image $k^1 - \{0\}$. The image is open and dense in $k^1$ but not closed, and $\pi$ is not finite. The sets $H$ and $k^1$ are not isomorphic.
4. (An image that is neither open nor closed) Let $\psi : k^2 \to k^2$ send $(a, b)$ to $(a, ab)$. Its image is
   $$
   \{(0, 0)\} \cup \{(a, c) \in k^2 : a \ne 0\}.
   $$
   It is dense in $k^2$ and is neither an open set nor a closed set.
5. (Graphs) Let $V$ and $W$ be nonempty algebraic sets and let $\varphi : V \to W$ be a polynomial map. Then $\Gamma_\varphi = \{(v, \varphi(v)) : v \in V\}$ is a closed subset of the product $V \times W$, and the function sending $v$ to $(v, \varphi(v))$ is an isomorphism from $V$ to $\Gamma_\varphi$. In particular, the twisted cubic $\{(t, t^2, t^3) : t \in k\}$ is isomorphic to $k^1$.
:::

## 직관

길 하나를 따라 걷는 사람을 떠올려 봅시다. 곡선 $W$의 모든 자리를 한 번씩 지나가도, 뾰족점에서는 잠시 멈추었다가 방향을 바꾸어 다시 갑니다. 지나간 자국만 보면 직선과 다를 것이 없습니다. 하지만 자국 위에서 잴 수 있는 양 $x = t^2$과 $y = t^3$만으로는 걸은 시간 $t$를 다항식으로 적을 수 없습니다. (1)은 점의 집합과 위상이 같아도 함수가 다르면 다른 도형이라는 사실을 보여 줍니다.

(3)과 (4)는 상의 모양에 관한 경고입니다. 연속함수라고 해서 닫힌집합을 닫힌집합으로 보내지는 않습니다. (4)의 사상은 세로줄 $a = 0$을 원점 하나로 찌그러뜨리고 다른 세로줄은 그대로 늘이거나 줄입니다. 그래서 상에서는 세로줄 하나가 빠지고 그 자리에 원점만 남습니다.

(5)는 반대로 좋은 소식입니다. 어떤 다항사상이든 그래프를 그리면 정의역과 똑같은 도형이 닫힌집합으로 나타납니다.

## 증명

:::idea
동형이 아닌 것은 당김이 전사가 아닌 것으로, 두 집합이 동형이 아닌 것은 좌표환의 성질로 가린다. 위상동형은 유한 다항사상이 닫힌 사상이라는 데서 나온다. 상이 닫혀 있는지는 폐포와 비교한다.
:::

:::hint
(4) 상의 여집합은 $a = 0$이고 $c \ne 0$인 점의 집합입니다. 이 집합의 폐포에 원점이 드나요?
:::

:::proof
$k$는 무한집합이다([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)). $k[k^1] = k[T]$에서 $\varphi^*$는 부정원에 $\varphi$의 좌표를 넣는 준동형이다([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (1)). 유한한 다항사상이 전단사이면 연속인 전단사이고 닫힌 사상이므로([[finite-polynomial-map|유한 다항사상]]의 (3)) 위상동형사상이다([[homeomorphism|위상동형사상]]의 (1)). $(\dagger)$

**1의 증명.** $\varphi$는 전단사이고, $k[W]$는 $\varphi^*$에 의해 $R = \{q \in k[T] : \operatorname{coef}_1(q) = 0\}$과 동형이다([[affine-algebraic-set-examples|대수적 집합의 예]]의 (4)). $k[T]$는 $R$의 유한 확대이므로([[integral-extension-examples|정수적 확대의 예]]의 (2)) $\varphi$는 유한하고, $(\dagger)$에 의해 위상동형사상이다. $T \notin R$이므로 $\varphi^*$는 전사가 아니고 $\varphi$는 동형사상이 아니다(다항사상과 좌표환의 당김의 (4)). $R$은 정수적으로 닫힌 정역이 아니고(대수적 집합의 예의 (4)) $k[T]$는 정수적으로 닫힌 정역이므로([[integrally-closed-domain|정수적으로 닫힌 정역]]의 (3)) 두 환은 동형이 아니다. 따라서 $k^1$과 $W$는 동형이 아니다.

**2의 증명.** 당김은 $q(T)$를 $q(T^p)$으로 보내고 그 상은 $k[T^p]$이다. $T$는 $k[T^p]$에 계수를 갖는 모닉 다항식 $U^p - T^p \in k[T^p][U]$의 근이므로 $k[T]$는 $k[T^p]$의 정수적 확대이고([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)), 사상은 유한하다. $c \in k$이면 $U^p - c$는 $k$ 안에 근을 가지므로 사상은 전사이고, 체의 프로베니우스 사상은 단사이다([[frobenius-map|프로베니우스 사상]]의 (3)). $(\dagger)$에 의해 위상동형사상이다. $T \notin k[T^p]$이므로 동형사상이 아니다.

**3의 증명.** $ab = 1$이면 $a \ne 0$이고 $b = a^{-1}$이며, $a \ne 0$이면 $(a, a^{-1}) \in H$이므로 $\pi$는 단사이고 상은 $k^1 - \{0\}$이다. $k^1$의 닫힌집합은 유한집합과 $k^1$뿐이므로([[zariski-topology|자리스키 위상]]의 (5)) 무한집합인 상은 열려 있고 조밀하며 닫혀 있지 않다. 유한 다항사상의 (3)에 의해 $\pi$는 유한하지 않다. $H$는 $V = k^1$과 $f = T$에 대한 $V_f$이므로 $k[H] \cong k[T]_T$이고([[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 (2)), $k[H]$에서 $x$는 가역원이고 상수가 아니다. $k[T]$의 가역원은 $0$이 아닌 상수뿐이므로 $k[H]$와 $k[T]$는 $k$-대수로 동형이 아니다.

**4의 증명.** $a = 0$이면 $\psi(a, b) = (0, 0)$이고, $a \ne 0$이면 $c$가 무엇이든 $\psi(a, ca^{-1}) = (a, c)$이다. 따라서 상 $E$는 진술의 것이다. $E$는 $k^2$의 공집합이 아닌 열린집합 $\{(a, c) : a \ne 0\}$을 품는다. $k$가 무한집합이므로 $k^2$의 공집합이 아닌 두 열린집합은 만나고(자리스키 위상의 (6)), $E$는 조밀하다. $(0, 1) \notin E$이므로 $E \ne k^2$이고 $E$는 닫힌집합이 아니다. $E$가 열린집합이라면 여집합 $\{(0, c) : c \ne 0\}$은 닫힌집합이다. $c$를 $(0, c)$로 보내는 연속함수 $k^1 \to k^2$에 의한 이 여집합의 역상은 $k^1 - \{0\}$이고 이것은 닫힌집합이 아니므로 모순이다.

**5의 증명.** $v$를 $(v, \varphi(v))$로 보내는 함수 $\gamma : V \to V \times W$는 다항사상이고, $\Gamma_\varphi$는 두 다항사상 $(v, w)$에 $w$를, $(v, w)$에 $\varphi(v)$를 대응시키는 $V \times W \to W$가 같은 값을 갖는 점의 집합이므로 닫혀 있다([[product-of-algebraic-sets|대수적 집합의 곱]]의 (4), (6)의 (ii)). $\gamma$를 $V$에서 $\Gamma_\varphi$로의 함수로 보면, 첫째 사영 $V \times W \to V$를 $\Gamma_\varphi$로 제한한 다항사상이 그 역함수이다(다항사상과 좌표환의 당김의 (6)). 비틀린 삼차곡선은 $t$를 $(t^2, t^3)$으로 보내는 $k^1 \to k^2$의 그래프이다.
:::

## 예시와 반례

:::example[그래프로 좌표를 바꾸기]
$(a, b)$를 $(a, b + a^2)$으로 보내는 $\alpha : k^2 \to k^2$은 다항사상이고, $(a, b)$를 $(a, b - a^2)$으로 보내는 다항사상이 그 역함수이므로 동형사상입니다. $\alpha$는 직선 $\mathbf{Z}(Y)$를 포물선 $\mathbf{Z}(Y - X^2)$으로 옮깁니다. 평면 안에서 곧은 선과 굽은 선이 평면의 동형사상으로 서로 옮겨집니다.
:::

:::example[(4)의 사상에서 점마다의 역상]
$(a, c)$의 역상은 $a \ne 0$이면 $(a, ca^{-1})$ 하나이고, $(0, 0)$의 역상은 직선 $\mathbf{Z}(X)$ 전체이며, $c \ne 0$인 $(0, c)$의 역상은 공집합입니다. 무한집합인 역상이 있으므로 $\psi$는 유한하지 않습니다.
:::

:::counterexample[역함수가 다항식이 아닌 까닭]
(1)에서 $W$의 점 $(a, b)$가 원점이 아니면 $t = ba^{-1}$입니다. 이것을 $W$ 전체에서 다항식 $q(x, y)$로 적을 수 있다면 $T = q(T^2, T^3)$이어야 합니다. 오른쪽에서 $T$의 계수는 $0$이므로 그런 다항식은 없습니다.
:::

:::counterexample[복소수체에서 p제곱은 단사가 아니다]
$k = \mathbb{C}$이고 $p$가 소수이면 $t$를 $t^p$으로 보내는 함수는 유한한 다항사상이고 전사이지만, $1$의 역상은 $1$의 $p$제곱근 $p$개입니다. (2)에서 단사인 까닭은 표수가 $p$라는 데 있습니다.
:::

## 확인 질문

:::check[t 를 (t² − 1, t³ − t) 로 보내는 사상은 단사인가?]
$k$의 표수가 $2$가 아니면 단사가 아닙니다. $t = 1$과 $t = -1$이 모두 $(0, 0)$으로 갑니다. 표수가 $2$이면 $1 = -1$이고, $t \ne 1$일 때 둘째 좌표를 첫째 좌표로 나누면 $t$가 나오므로 단사입니다.
:::

:::check[H 에서 (a, b) 를 a + b 로 보내는 사상의 상은 k¹ 전체인가?]
그렇습니다. $c \in k$이면 $a^2 - ca + 1 = 0$인 $a \in k$가 있고, $a \ne 0$이며 $b = a^{-1}$이면 $a + b = c$입니다.
:::
