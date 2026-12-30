---
title: 상이 조밀한 다항사상과 닫힌 매장
title_en: Polynomial Maps with Dense Image and Closed Embeddings
aliases: [상이 조밀한 다항사상, 닫힌 매장, 상의 폐포, 당김의 핵, dominant map, dominant morphism, closed embedding, closed immersion, closure of the image]
kind: theorem
field: algebraic-geometry
msc: ["14A10"]
level: undergrad
summary: 다항사상의 상의 폐포는 당김의 핵이 정하는 닫힌집합이다. 상이 조밀한 것은 당김이 단사인 것과 같고, 상이 닫혀 있고 그 상과 동형인 것은 당김이 전사인 것과 같다.
requires: [function, injective-surjective-bijective, field, ring-homomorphism, ideal, algebraic-set, finitely-generated-algebra, interior-and-closure, dense-subset, continuous-map, zariski-topology, irreducible-topological-space, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절 Remark 1.8 뒤의 문단 (p.4)"
    checked: original
    note: "출처는 복소수체 위에서 사상 φ : X → Y 의 상이 Y 에서 조밀할 때 φ 를 dominant 라 부른다. 이 항목의 '상이 조밀한 다항사상'은 이 말을 아핀인 경우에 쓴 것이다. 진술 (1)–(5)의 증명은 좌표환과 당김의 정의에서 직접 썼다."
  - ref: chen-napkin
    loc: "Morphisms of varieties 장 끝의 문제 (tex/alg-geom/quasi-proj.tex:430–436)"
    checked: original
    note: "출처는 복소수체 위에서 t 를 (t², t³) 으로 보내는 𝔸¹ → 𝕍(y² − x³) 이 동형사상이 아님을 보이라고 한다. 반례 '단사이고 상이 닫혀 있지만 닫힌 매장이 아닌 사상'이 같은 사상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $V \subseteq k^n$과 $W \subseteq k^m$이 공집합이 아닌 [[algebraic-set|대수적 집합]]이며 $\varphi : V \to W$가 다항사상이라 하자. 다항사상, 당김 $\varphi^* : k[W] \to k[V]$, 동형사상은 [[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 것이고, $\mathbf{Z}_W$, $\operatorname{Van}_W$는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것이다. 폐포 $\overline{\varphi(V)}$는 $W$에서 잡고, 핵은 [[ring-homomorphism|환 준동형]]의 것이다.

**상이 조밀하다.** $\overline{\varphi(V)} = W$일 때 $\varphi$를 **상이 조밀한**(dominant) 다항사상이라 한다.

**닫힌 매장.** $\varphi(V)$가 $W$에서 닫혀 있고 $\varphi$를 $V$에서 $\varphi(V)$로의 함수로 본 것이 동형사상일 때 $\varphi$를 **닫힌 매장**(closed embedding)이라 한다.

다음이 성립한다.

1. (상의 폐포) $\operatorname{Van}_W(\varphi(V)) = \operatorname{Ker} \varphi^*$이고 $\overline{\varphi(V)} = \mathbf{Z}_W(\operatorname{Ker} \varphi^*)$이다. $\varphi$를 $V$에서 $\overline{\varphi(V)}$로의 함수로 본 것은 상이 조밀한 다항사상이다.
2. (조밀한 상) $\varphi$의 상이 조밀한 것은 정확히 $\varphi^*$가 단사일 때이다.
3. (기약) $V$가 [[irreducible-topological-space|기약]]이면 $\varphi(V)$와 $\overline{\varphi(V)}$는 기약이다. 특히 $V$가 기약이고 $\varphi$의 상이 조밀하면 $W$는 기약이다.
4. (닫힌 매장) $\varphi$가 닫힌 매장인 것은 정확히 $\varphi^*$가 전사일 때이다.
5. (합성) $\psi : W \to U$가 다항사상이라 하자.
   - (i) $\varphi$와 $\psi$의 상이 모두 조밀하면 $\psi \circ \varphi$의 상도 조밀하다. $\psi \circ \varphi$의 상이 조밀하면 $\psi$의 상도 조밀하다.
   - (ii) $\varphi$와 $\psi$가 모두 닫힌 매장이면 $\psi \circ \varphi$도 닫힌 매장이다. $\psi \circ \varphi$가 닫힌 매장이면 $\varphi$도 닫힌 매장이다.
:::

:::english
Let $k$ be a field, let $V \subseteq k^n$ and $W \subseteq k^m$ be nonempty algebraic sets, and let $\varphi : V \to W$ be a polynomial map. Polynomial maps, the pullback $\varphi^* : k[W] \to k[V]$ and isomorphisms are those of the item on polynomial maps, and $\mathbf{Z}_W$, $\operatorname{Van}_W$ are those of the item on the coordinate ring. The closure $\overline{\varphi(V)}$ is taken in $W$, and the kernel is that of the item on ring homomorphisms.

**Dense image.** If $\overline{\varphi(V)} = W$, the polynomial map $\varphi$ is said to have **dense image** (to be dominant).

**Closed embeddings.** If $\varphi(V)$ is closed in $W$ and $\varphi$ regarded as a function from $V$ to $\varphi(V)$ is an isomorphism, then $\varphi$ is called a **closed embedding**.

The following hold.

1. (Closure of the image) $\operatorname{Van}_W(\varphi(V)) = \operatorname{Ker} \varphi^*$ and $\overline{\varphi(V)} = \mathbf{Z}_W(\operatorname{Ker} \varphi^*)$. Regarded as a function from $V$ to $\overline{\varphi(V)}$, $\varphi$ is a polynomial map with dense image.
2. (Dense image) $\varphi$ has dense image if and only if $\varphi^*$ is injective.
3. (Irreducibility) If $V$ is irreducible, then $\varphi(V)$ and $\overline{\varphi(V)}$ are irreducible. In particular, if $V$ is irreducible and $\varphi$ has dense image, then $W$ is irreducible.
4. (Closed embeddings) $\varphi$ is a closed embedding if and only if $\varphi^*$ is surjective.
5. (Composition) Let $\psi : W \to U$ be a polynomial map.
   - (i) If $\varphi$ and $\psi$ both have dense image, then so does $\psi \circ \varphi$. If $\psi \circ \varphi$ has dense image, then so does $\psi$.
   - (ii) If $\varphi$ and $\psi$ are both closed embeddings, then so is $\psi \circ \varphi$. If $\psi \circ \varphi$ is a closed embedding, then so is $\varphi$.
:::

## 직관

그림자를 보고 물체의 자리를 짐작하는 일과 비슷합니다. $W$ 위의 함수 $g$를 $V$로 당겼더니 $0$이 되었다면, $g$는 $V$의 점이 도착한 모든 자리에서 $0$입니다. 이런 $g$를 모두 모으면 도착한 자리들이 만족하는 방정식을 다 모은 셈입니다. 그 방정식의 공통 영점은 도착한 자리를 품는 가장 작은 닫힌집합입니다.

그러므로 당김이 아무것도 $0$으로 만들지 않으면, 도착한 자리들은 $W$의 방정식 말고는 어떤 방정식도 함께 만족하지 않습니다. 다항식의 눈으로는 $W$를 다 채운 것과 구별할 수 없습니다. 이것이 상이 조밀하다는 말입니다.

당김이 전사인 것은 다른 이야기입니다. $V$에서 잴 수 있는 양이 모두 $W$의 양을 당긴 것이면, $V$를 $W$ 안에 놓으면서 잃은 정보가 없습니다. 그래서 $V$는 $W$의 닫힌 부분집합과 같은 도형입니다.

## 증명

:::idea
$g \in k[W]$가 $\varphi(V)$에서 $0$이라는 말과 $\varphi^*(g) = 0$이라는 말은 같다. 나머지는 이것을 좌표환의 사전에 넣어 읽는다. (4)는 $\varphi$를 상의 폐포로 가는 사상과 포함함수로 나누어 본다.
:::

:::hint
(4) $Z = \overline{\varphi(V)}$라 하면 $\varphi^*$는 제한 $k[W] \to k[Z]$를 거칩니다. 뒤쪽 준동형 $k[Z] \to k[V]$는 언제 단사이고 언제 전사인가요?
:::

:::proof
**1의 증명.** $g \in k[W]$에 대하여 $g \in \operatorname{Van}_W(\varphi(V))$인 것은 모든 $p \in V$에서 $g(\varphi(p)) = 0$이라는 말이고, 이것은 $\varphi^*(g) = 0$이라는 말이다. 폐포의 식은 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 (3)의 (i)이다. $Z = \overline{\varphi(V)}$라 하면 $Z$는 $W$의 공집합이 아닌 닫힌집합이고 $\varphi(V) \subseteq Z$이므로, $\varphi$를 $V$에서 $Z$로의 함수로 본 $\varphi_0$은 다항사상이다([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (6)). $Z$의 닫힌집합은 $W$에서도 닫혀 있으므로 $Z$에서 잡은 $\varphi(V)$의 폐포도 $Z$이다.

**2의 증명.** $\varphi^*$가 단사이면 (1)에 의해 $\overline{\varphi(V)} = \mathbf{Z}_W(\{0\}) = W$이다. 거꾸로 $\overline{\varphi(V)} = W$라 하고 $g \in \operatorname{Ker} \varphi^*$라 하자. (1)에 의해 $W = \mathbf{Z}_W(\operatorname{Ker} \varphi^*)$이므로 $g$는 $W$의 모든 점에서 $0$이고, $k[W]$의 원소는 함수이므로 $g = 0$이다.

**3의 증명.** $\varphi$는 연속이므로 상 $\varphi(V)$는 기약이고, 기약인 부분집합의 폐포는 기약이다([[irreducible-topological-space|기약인 위상공간]]의 (5), (3)).

**4의 증명.** (1)의 증명의 $Z$와 $\varphi_0$을 쓰고 $\rho : k[W] \to k[Z]$를 제한이라 하자. $\varphi$는 $\varphi_0$ 뒤에 포함함수 $Z \to W$를 합성한 것이므로 $\varphi^* = \varphi_0^* \circ \rho$이고(다항사상과 좌표환의 당김의 (3), (6)), $\rho$는 전사이다(좌표환의 (4)).

$\varphi$가 닫힌 매장이면 $Z = \varphi(V)$이고 $\varphi_0$은 동형사상이므로 $\varphi_0^*$는 전단사이다(다항사상과 좌표환의 당김의 (4)). 따라서 $\varphi^*$는 전사이다. 거꾸로 $\varphi^*$가 전사이면 $\varphi_0^*$도 전사이다. $\varphi_0$의 상은 $Z$에서 조밀하므로 (2)에 의해 $\varphi_0^*$는 단사이다. 그러므로 $\varphi_0^*$는 전단사이고 $\varphi_0$은 동형사상이다. 특히 $\varphi_0$은 전사이므로 $\varphi(V) = Z$이고, $\varphi$는 닫힌 매장이다.

**5의 증명.** $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$이다. 단사인 두 함수의 합성은 단사이고, 전사인 두 함수의 합성은 전사이다. $\varphi^* \circ \psi^*$가 단사이면 먼저 작용하는 $\psi^*$가 단사이고, 전사이면 나중에 작용하는 $\varphi^*$가 전사이다. (2)와 (4)에서 결론이 나온다.
:::

## 예시와 반례

:::example[평면에 놓인 직선]
$k$가 무한집합이고 $\varphi : k^1 \to k^2$이 $t$를 $(t, 3t + 1)$로 보낸다고 합시다. $\varphi^*$는 $f(X, Y)$를 $f(T, 3T + 1)$로 보내고 $X$의 상이 $T$이므로 전사입니다. (4)에 의해 $\varphi$는 닫힌 매장이고, 상은 직선 $\mathbf{Z}(Y - 3X - 1)$입니다.
:::

:::example[상의 폐포를 핵으로 구하기]
$k$가 무한집합이고 $\varphi : k^1 \to k^2$이 $t$를 $(t^2, t^4)$으로 보낸다고 합시다. $\varphi^*$는 $f(X, Y)$를 $f(T^2, T^4)$으로 보내므로 $Y - X^2$은 핵에 속합니다. 거꾸로 $f$를 $Y - X^2$으로 나눈 나머지 $r(X)$에서 $r(T^2) = 0$이면 $r = 0$이므로 핵은 $Y - X^2$이 생성합니다. 상의 폐포는 포물선 $\mathbf{Z}(Y - X^2)$입니다. $k = \mathbb{R}$이면 상은 포물선에서 $X$좌표가 $0$ 이상인 부분이고 포물선 전체가 아닙니다.
:::

:::counterexample[단사이고 상이 닫혀 있지만 닫힌 매장이 아닌 사상]
$k$가 무한집합일 때 $t$를 $(t^2, t^3)$으로 보내는 $\varphi : k^1 \to k^2$은 단사이고 상 $\mathbf{Z}(Y^2 - X^3)$은 닫혀 있습니다. 그러나 $\varphi^*$의 상에는 $T$가 없으므로 (4)에 의해 닫힌 매장이 아닙니다.
:::

:::counterexample[뒤의 사상의 상은 조밀한데 앞의 사상의 상은 그렇지 않은 경우]
$k$가 무한집합이고 $\varphi : k^1 \to k^2$이 $t$를 $(t, 0)$으로, $\psi : k^2 \to k^1$이 $(a, b)$를 $a$로 보낸다고 합시다. $\psi \circ \varphi$는 항등함수이므로 상이 조밀하지만, $\varphi$의 상은 직선 $\mathbf{Z}(Y)$이므로 $k^2$에서 조밀하지 않습니다. (5)의 (i)의 둘째 문장이 말하는 것은 $\psi$뿐입니다.
:::

## 확인 질문

:::check[상이 조밀한 다항사상이 닫힌 매장이면 어떤 사상인가?]
동형사상입니다. (2)와 (4)에 의해 $\varphi^*$가 단사이고 전사이기 때문입니다.
:::

:::check[V 가 한 점 집합이면 φ 의 상이 조밀한 것은 언제인가?]
$W$도 한 점 집합일 때입니다. 한 점 집합은 닫혀 있으므로 상의 폐포는 그 한 점입니다. 환으로 보면 $\varphi^* : k[W] \to k$가 단사인 것은 $k[W] = k$일 때뿐입니다.
:::
