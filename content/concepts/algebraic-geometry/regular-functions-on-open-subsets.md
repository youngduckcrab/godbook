---
title: 열린집합에서 정칙인 유리함수
title_en: Rational Functions Regular on an Open Subset
aliases: [정칙인 유리함수, 열린집합에서 정칙, 점에서의 국소환, 정칙함수의 환, regular function, ring of regular functions, local ring at a point, regular functions on a distinguished open set]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "13B30"]
level: undergrad
summary: 기약인 대수적 집합의 열린집합 U 의 모든 점에서 값을 갖는 유리함수 전체의 환을 구한다. U 가 전체이면 좌표환이고, 함수 f 가 0 이 아닌 열린집합이면 분모로 f 의 거듭제곱만 쓰는 분수환이며, 한 점에서 값을 갖는 유리함수는 국소환을 이룬다. 평면에서 원점을 빼도 정칙인 함수는 늘어나지 않는다.
requires: [function, field, integral-domain, subring, ideal, maximal-and-prime-ideals, maximal-condition-on-submodules, radical-of-an-ideal, algebraically-closed-field, divisibility-in-integral-domains, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, separating-one-indeterminate, algebraic-set, field-of-fractions, ring-of-fractions, ideals-of-a-ring-of-fractions, local-ring, zariski-topology, irreducible-topological-space, irreducible-algebraic-sets, coordinate-ring-of-an-algebraic-set, principal-open-sets-and-reduced-algebras, function-field-of-an-affine-variety]
proof: full
sources:
  - ref: chen-napkin
    loc: "Affine varieties as ringed spaces 장: regular function 의 정의 (tex/alg-geom/zariski.tex:349–357), 예 Requiring local representations (tex/alg-geom/zariski.tex:385–405), Regular functions on distinguished open sets 절의 정리와 증명과 예 (tex/alg-geom/zariski.tex:421–498), 장 끝의 문제 Punctured Plane (tex/alg-geom/zariski.tex:564–570)"
    checked: original
    note: "출처는 복소수체 위에서 정칙함수를, 점마다 그 둘레에서 몫 f_p/g_p 로 적히는 함수로 정하고, D(g) 위의 정칙함수가 f/gᵏ 꼴임을 증명한다. 이 항목의 (6)이 두 정의가 기약인 경우에 같다는 것이고, (2)가 그 정리이다. 출처의 증명은 점마다 분수를 잡아 영점정리를 쓴다. 이 항목은 분모 아이디얼에 영점정리를 한 번 쓴다. (5)의 유리함수는 출처의 예 Requiring local representations 의 것이다(출처는 ab = cd 로 쓴다). (4)의 n = 2 인 경우는 문제 Punctured Plane 이 계산하라는 것이다. 반례 '실수 위에서는 (1)이 성립하지 않는다'의 함수 1/(x²+1) 은 정리 뒤의 문장 (431–434)에 있다. 예 '직선에서 두 점을 뺀 열린집합'과 반례 '직선에서 한 점을 빼면 정칙인 함수가 늘어난다'는 출처의 𝔸¹ 의 예 (373–383)와 같은 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V \subseteq k^n$이 [[irreducible-topological-space|기약]]인 [[algebraic-set|대수적 집합]]이라 하자. 좌표환 $k[V]$, $\mathbf{Z}_V$, $D_V(f)$, $\mathfrak{m}_p$는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것, 유리함수체 $k(V)$와 정의역 $\operatorname{Dom} \varphi$는 [[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 것이다.

**정칙.** $U \subseteq V$가 공집합이 아닌 열린집합이고 $\varphi \in k(V)$라 하자. $U \subseteq \operatorname{Dom} \varphi$일 때 $\varphi$가 $U$에서 **정칙**(regular)이라 한다. $U$에서 정칙인 유리함수 전체를 $\mathcal{O}_V(U)$로 쓰고, $p \in V$에 대하여 $p \in \operatorname{Dom} \varphi$인 $\varphi \in k(V)$ 전체를 $\mathcal{O}_{V,p}$로 쓴다. 둘은 $k[V]$를 품는 $k(V)$의 [[subring|부분환]]이고, $\mathcal{O}_V(U)$는 $p \in U$에 대한 $\mathcal{O}_{V,p}$ 모두의 교집합이다.

다음이 성립한다. $U$는 $V$의 공집합이 아닌 열린집합이다.

1. (전체에서 정칙) $\mathcal{O}_V(V) = k[V]$이다.
2. (주열린집합) $f \in k[V]$, $f \ne 0$이면 $\mathcal{O}_V(D_V(f)) = \{a/f^m : a \in k[V],\ m \ge 0\}$이다. 이것은 [[ring-of-fractions|분수환]] $k[V]_f$를 $k(V)$의 부분환으로 본 것이고, [[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 $V_f$에 대하여 $k[V_f] \cong \mathcal{O}_V(D_V(f))$이다.
3. (점에서의 국소환) $\mathcal{O}_{V,p} = \{a/b : a, b \in k[V],\ b(p) \ne 0\}$이다. 이것은 분수환 $k[V]_{\mathfrak{m}_p}$를 $k(V)$의 부분환으로 본 것이다. $\mathcal{O}_{V,p}$는 [[maximal-condition-on-submodules|극대 조건]]을 갖는 [[local-ring|국소환]]이고, 그 극대 아이디얼은 $\{\varphi \in \mathcal{O}_{V,p} : \varphi(p) = 0\}$이다. $\varphi$에 $\varphi(p)$를 대응시키는 함수 $\mathcal{O}_{V,p} \to k$는 이 극대 아이디얼을 핵으로 갖는 전사 $k$-대수 준동형이고, 따라서 잉여체는 $k$와 동형이다.
4. (작은 집합을 빼도 늘지 않는 경우) $k[V]$가 [[unique-factorization-domain|유일 인수분해 정역]]이고, $a, b \in k[V]$가 $0$이 아니며 $a$와 $b$를 모두 나누는 [[divisibility-in-integral-domains|기약원]]이 없다고 하자. $V - U \subseteq \mathbf{Z}_V(\{a, b\})$이면 $\mathcal{O}_V(U) = k[V]$이다. 특히 $n \ge 2$이면 $\mathcal{O}_{k^n}(k^n - \{0\}) = k[X_1, \dots, X_n]$이다. 여기서 $0$은 $k^n$의 원점이다.
5. (두 분수로 덮이는 유리함수) $Q = \mathbf{Z}(X_1X_2 - X_3X_4) \subseteq k^4$는 기약이다. $k(Q)$에서 $x_1/x_4 = x_3/x_2$이고, 이 유리함수는 $D_Q(x_4) \cup D_Q(x_2)$에서 정칙이다. $p \in Q$에서의 값은 $x_4(p) \ne 0$이면 $x_1(p)x_4(p)^{-1}$이고 $x_2(p) \ne 0$이면 $x_3(p)x_2(p)^{-1}$이다.
6. (점마다 분수로 적히는 함수) $F : U \to k$가 함수라 하자. $\varphi \in \mathcal{O}_V(U)$가 있어 모든 $p \in U$에서 $F(p) = \varphi(p)$인 것은 정확히, $U$의 점 $p$마다 $p$를 원소로 갖는 열린집합 $U' \subseteq U$와 $a, b \in k[V]$가 있어 모든 $q \in U'$에서 $b(q) \ne 0$이고 $F(q) = a(q)\,b(q)^{-1}$일 때이다. 이때 $\varphi$는 하나뿐이다.
:::

:::english
Let $k$ be an algebraically closed field and let $V \subseteq k^n$ be an irreducible algebraic set. The coordinate ring $k[V]$, $\mathbf{Z}_V$, $D_V(f)$ and $\mathfrak{m}_p$ are those of the item on the coordinate ring; the function field $k(V)$ and the domain $\operatorname{Dom} \varphi$ are those of the item on the function field.

**Regular.** Let $U \subseteq V$ be a nonempty open subset and let $\varphi \in k(V)$. If $U \subseteq \operatorname{Dom} \varphi$, we say that $\varphi$ is **regular** on $U$. We write $\mathcal{O}_V(U)$ for the set of all rational functions regular on $U$, and for $p \in V$ we write $\mathcal{O}_{V,p}$ for the set of all $\varphi \in k(V)$ with $p \in \operatorname{Dom} \varphi$. Both are subrings of $k(V)$ containing $k[V]$, and $\mathcal{O}_V(U)$ is the intersection of all $\mathcal{O}_{V,p}$ with $p \in U$.

The following hold. Here $U$ is a nonempty open subset of $V$.

1. (Regular everywhere) $\mathcal{O}_V(V) = k[V]$.
2. (Principal open sets) If $f \in k[V]$ and $f \ne 0$, then $\mathcal{O}_V(D_V(f)) = \{a/f^m : a \in k[V],\ m \ge 0\}$. This is the ring of fractions $k[V]_f$ regarded as a subring of $k(V)$, and $k[V_f] \cong \mathcal{O}_V(D_V(f))$ for the set $V_f$ of the item on principal open sets.
3. (The local ring at a point) $\mathcal{O}_{V,p} = \{a/b : a, b \in k[V],\ b(p) \ne 0\}$. This is the ring of fractions $k[V]_{\mathfrak{m}_p}$ regarded as a subring of $k(V)$. The ring $\mathcal{O}_{V,p}$ is a local ring satisfying the maximal condition, and its maximal ideal is $\{\varphi \in \mathcal{O}_{V,p} : \varphi(p) = 0\}$. The function $\mathcal{O}_{V,p} \to k$ sending $\varphi$ to $\varphi(p)$ is a surjective $k$-algebra homomorphism whose kernel is this maximal ideal, and hence the residue field is isomorphic to $k$.
4. (Removing a small set adds nothing) Suppose that $k[V]$ is a unique factorization domain, and that $a, b \in k[V]$ are nonzero and no irreducible element divides both $a$ and $b$. If $V - U \subseteq \mathbf{Z}_V(\{a, b\})$, then $\mathcal{O}_V(U) = k[V]$. In particular, if $n \ge 2$, then $\mathcal{O}_{k^n}(k^n - \{0\}) = k[X_1, \dots, X_n]$, where $0$ is the origin of $k^n$.
5. (A rational function covered by two fractions) $Q = \mathbf{Z}(X_1X_2 - X_3X_4) \subseteq k^4$ is irreducible. In $k(Q)$ we have $x_1/x_4 = x_3/x_2$, and this rational function is regular on $D_Q(x_4) \cup D_Q(x_2)$. Its value at $p \in Q$ is $x_1(p)x_4(p)^{-1}$ if $x_4(p) \ne 0$ and $x_3(p)x_2(p)^{-1}$ if $x_2(p) \ne 0$.
6. (Functions that are fractions near each point) Let $F : U \to k$ be a function. There is $\varphi \in \mathcal{O}_V(U)$ with $F(p) = \varphi(p)$ for all $p \in U$ if and only if for each point $p$ of $U$ there are an open set $U' \subseteq U$ having $p$ as an element and $a, b \in k[V]$ such that $b(q) \ne 0$ and $F(q) = a(q)\,b(q)^{-1}$ for all $q \in U'$. In that case $\varphi$ is unique.
:::

## 직관

여러 사람이 도시의 지도를 조각조각 나누어 그렸다고 합시다. 겹치는 곳에서 그림이 맞으면 조각을 이어 도시 전체의 지도를 만들 수 있습니다. (6)은 분수로 적은 조각들이 이렇게 이어진다는 말이고, 기약인 $V$에서는 조각 하나만 보아도 전체가 정해집니다.

(1)은 이어 붙여도 새것이 나오지 않는다고 말합니다. $V$의 점마다 다른 분수로 값을 줄 수 있는 유리함수라면, 처음부터 분모가 필요 없는 다항함수였습니다. 분모로 쓸 수 있는 함수들이 공통 영점을 갖지 않으면 그것들을 섞어 $1$을 만들 수 있다는 영점정리가 그 까닭입니다. 실수 위에서 $\frac{1}{x^2 + 1}$이 모든 점에서 값을 갖는 것은 영점정리가 성립하지 않기 때문입니다.

(4)는 빼낸 자리가 너무 작으면 분모가 될 함수가 없다는 뜻입니다. 평면에서 함수 하나의 영점은 곡선이므로, 원점에서만 $0$이 되는 분모는 없습니다.

## 증명

:::idea
$\varphi$가 $U$에서 정칙이라는 것은 분모 아이디얼 $J_\varphi$의 영점이 $U$ 밖에 있다는 말이다. (1)과 (2)는 여기에 영점정리를 쓰면 나온다. (4)는 두 분모 $a^m$과 $b^l$로 쓴 같은 분수를 견주어 분모를 지운다. (6)은 열린집합 하나에서 같은 유리함수는 같다는 사실로 조각을 잇는다.
:::

:::hint
(2) $\varphi$가 $D_V(f)$에서 정칙이면 $J_\varphi$의 공통 영점에서 $f$의 값은 무엇인가요? 그러면 $f$의 어떤 거듭제곱이 $J_\varphi$에 드나요?
:::

:::proof
$\mathcal{O}_{V,p}$가 $k[V]$를 품는 부분환인 것은 [[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 (1), (4)에서 나온다. 부분환들의 교집합은 부분환이다.

**2의 증명.** $a/f^m$은 $D_V(f)$에서 정칙이다(그 항목의 (2)). 거꾸로 $D_V(f) \subseteq \operatorname{Dom} \varphi$라 하면 $\mathbf{Z}_V(J_\varphi) \subseteq \mathbf{Z}_V(\{f\})$이므로
$$
f \in \operatorname{Van}_V(\mathbf{Z}_V(J_\varphi)) = \operatorname{rad} J_\varphi
$$
이다([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (6)). 따라서 $f^m \in J_\varphi$인 $m \ge 1$이 있고 $f^m\varphi \in k[V]$이다. $k[V]$는 정역이므로 $k[V]_f$는 이 꼴의 분수 전체인 $k(V)$의 부분환과 동형이다([[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (6)). 마지막은 [[principal-open-sets-and-reduced-algebras|주열린집합과 좌표환이 되는 대수]]의 (2)이다.

**1의 증명.** (2)에서 $f = 1$로 둔다.

**3의 증명.** 첫 등식은 기약인 대수적 집합의 유리함수체의 (2)이다. $b(p) \ne 0$인 것은 $b \notin \mathfrak{m}_p$라는 말이므로, 둘째 문장은 곱셈에 닫힌 집합과 분수환의 (6)이다. $k[V]$가 극대 조건을 가지므로(좌표환의 (2)의 (i)) $k[V]_{\mathfrak{m}_p}$도 극대 조건을 갖고([[ideals-of-a-ring-of-fractions|분수환의 아이디얼]]의 (7)의 (i)), 이것은 국소환이다([[local-ring|국소환]]의 (4)). $\varphi$에 $\varphi(p)$를 대응시키는 함수는 합과 곱을 지키고 상수를 그대로 두므로(기약인 대수적 집합의 유리함수체의 (4)) 전사 $k$-대수 준동형이고, 그 핵은 극대 아이디얼이다. 국소환의 극대 아이디얼은 하나뿐이다(국소환의 (2)).

**4의 증명.** $\varphi \in \mathcal{O}_V(U)$라 하자. $D_V(a)$와 $D_V(b)$는 $U$에 포함되므로 (2)에 의해 $\varphi = g/a^m = h/b^l$인 $g, h \in k[V]$와 $m, l \ge 0$이 있고 $gb^l = ha^m$이다. $a^m$이 $g$를 나눔을 $a^m$의 길이($a^m$을 기약원의 곱으로 쓸 때의 인수의 개수, 유일 인수분해 정역의 (2))에 대한 귀납으로 보이자. 더 일반적으로, $c \in k[V]$가 $0$이 아니고 $c$의 기약 인수가 모두 $a$를 나누며 $c \mid gb^l$이면 $c \mid g$임을 보인다. $c$가 가역원이면 분명하다. $c$가 가역원이 아니면 $c = \pi c'$인 기약원 $\pi$가 있다(유일 인수분해 정역의 (3)). $\pi$는 소원이고([[uniqueness-when-irreducibles-are-prime|기약원이 소원이면 분해는 유일하다]]의 (2)) $\pi \mid a$이므로 $\pi \nmid b$이고, $\pi \mid gb^l$에서 $\pi \mid g$이다. $g = \pi g'$이라 하면 $c' \mid g'b^l$이고 $c'$의 길이는 $c$의 길이보다 $1$ 작으므로 귀납 가정에 의해 $c' \mid g'$, 곧 $c \mid g$이다. $c = a^m$으로 두면, $a^m$의 기약 인수는 소원이므로 $a$를 나누고, $a^m \mid g$이므로 $\varphi = g/a^m \in k[V]$이다.

$n \ge 2$이고 $V = k^n$이면 $k[V] = k[X_1, \dots, X_n]$은 유일 인수분해 정역이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)). $a = X_1$, $b = X_2$는 서로 상수배가 아닌 기약원이므로 둘을 모두 나누는 기약원이 없고, 원점은 $X_1$과 $X_2$의 공통 영점이다.

**5의 증명.** $g = X_1X_2 - X_3X_4 = uv$라 하자. $g$의 $X_1$에 대한 차수가 $1$이므로 $u$와 $v$ 가운데 하나, 이를테면 $v$에는 $X_1$이 나타나지 않는다([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)). $u = u_1X_1 + u_0$으로 쓰면($u_1$, $u_0$에는 $X_1$이 나타나지 않는다) $u_1v = X_2$이고 $u_0v = -X_3X_4$이다. $v$가 상수가 아니면 $X_2$의 약수이므로 $X_2$의 상수배이고, $X_2$가 $X_3X_4$를 나누게 되어 모순이다. 따라서 $g$는 기약원이고, $Q$는 기약이며 $\operatorname{Van}(Q) = gP$이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)). $X_2$와 $X_4$는 $g$의 배수가 아니므로 $x_2 \ne 0$, $x_4 \ne 0$이고, $x_1x_2 = x_3x_4$에서 $x_1/x_4 = x_3/x_2$이다. 나머지는 기약인 대수적 집합의 유리함수체의 (2)이다.

**6의 증명.** $\varphi$가 있으면 $p \in U$에서 $\varphi = a/b$, $b(p) \ne 0$인 $a, b$를 잡고 $U' = U \cap D_V(b)$로 둔다. 거꾸로 조건이 성립한다고 하자. $U$의 점 $p_0$을 하나 잡고, $p_0$에 대한 조건의 열린집합과 두 함수를 $U_0$, $a_0$, $b_0$이라 하고 $\varphi = a_0/b_0$으로 둔다. $p \in U$이고 $U'$, $a$, $b$가 $p$에 대한 조건의 것이면 $U_0 \cap U'$은 공집합이 아닌 열린집합이고([[irreducible-topological-space|기약인 위상공간]]의 (1)), 그 위에서 $a_0/b_0$과 $a/b$의 값은 모두 $F$의 값이다. 따라서 $\varphi = a/b$이고(기약인 대수적 집합의 유리함수체의 (3)), $b(p) \ne 0$이므로 $p \in \operatorname{Dom} \varphi$이고 $\varphi(p) = F(p)$이다. $\varphi$가 하나뿐인 것도 그 항목의 (3)이다.
:::

## 예시와 반례

:::example[직선에서 두 점을 뺀 열린집합]
$V = k^1$이고 $f = X(X - 1)$이면 $D_V(f) = k^1 - \{0, 1\}$입니다. (2)에 의해 여기서 정칙인 유리함수는 분모가 $X^m(X - 1)^m$ 꼴인 분수입니다. $\frac{1}{X}$은 $\frac{X - 1}{X(X - 1)}$로 쓸 수 있으므로 이 꼴에 듭니다.
:::

:::example[원점에서의 국소환]
$V = k^2$이고 $p = (0, 0)$이면 $\mathcal{O}_{V,p}$는 분모의 상수항이 $0$이 아닌 분수 전체입니다. $\frac{X}{1 + Y}$는 여기에 속하고 값이 $0$이므로 극대 아이디얼에 듭니다. $\frac{1 + X}{1 + Y}$는 값이 $1$이고 가역원입니다.
:::

:::counterexample[직선에서 한 점을 빼면 정칙인 함수가 늘어난다]
$V = k^1$이고 $U = k^1 - \{0\}$이면 $\frac{1}{X} \in \mathcal{O}_V(U)$이지만 $\frac{1}{X} \notin k[X]$입니다. (4)의 뒷문장에서 $n \ge 2$를 $n = 1$로 바꿀 수 없습니다. 원점은 $X$ 하나의 영점이고, 이것과 공통 인수가 없으면서 원점에서 $0$이 되는 다항식이 없습니다.
:::

:::counterexample[실수 위에서는 (1)이 성립하지 않는다]
$k = \mathbb{R}$, $V = \mathbb{R}^1$로 바꾸어 유리함수 $\frac{1}{X^2 + 1}$을 봅시다. 분모는 어느 실수에서도 $0$이 아니므로 정의역은 $\mathbb{R}^1$ 전체입니다. 그러나 $X^2 + 1$은 $\mathbb{R}[X]$의 가역원이 아니므로 이 유리함수는 $\mathbb{R}[X]$에 속하지 않습니다.
:::

## 확인 질문

:::check[k² 에서 X 축을 뺀 열린집합에서 정칙인 유리함수는?]
$X$축은 $\mathbf{Z}(Y)$이므로 이 열린집합은 $D(Y)$이고, (2)에 의해 $\frac{a}{Y^m}$($a \in k[X, Y]$, $m \ge 0$) 꼴입니다.
:::

:::check[φ 가 점 p 에서 정칙이고 φ(p) = 0 이면 φ 는 p 에서의 국소환의 가역원인가?]
아닙니다. $\varphi\psi = 1$이고 $\psi \in \mathcal{O}_{V,p}$라면 $p$에서 값을 읽어 $\varphi(p)\psi(p) = 1$이어야 하는데 $\varphi(p) = 0$입니다.
:::
