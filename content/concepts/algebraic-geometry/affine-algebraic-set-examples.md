---
title: 대수적 집합의 예
title_en: Examples of Algebraic Sets
aliases: [비틀린 삼차곡선, 뾰족점이 있는 삼차곡선의 좌표환, 두 좌표축의 합집합, 기약 성분으로 나누기, twisted cubic, cuspidal cubic, union of two axes, examples of irreducible components]
kind: proposition
field: algebraic-geometry
msc: ["14A10", "14H50"]
level: undergrad
summary: 비틀린 삼차곡선, 두 좌표축, 기약 성분이 셋인 집합, 뾰족점이 있는 삼차곡선에서 소멸 아이디얼과 좌표환과 기약 성분을 구한다. 닫혀 있지 않은 집합의 폐포와, 실수 위에서는 아이디얼과 점집합의 대응이 깨지는 모습도 본다.
requires: [finite-set, field, integral-domain, subring, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, first-isomorphism-theorem-for-rings, quotient-ring, divisibility-in-integral-domains, polynomial-ring, factor-theorem-for-polynomials, irreducible-polynomial, polynomial-ring-in-several-variables, substitution-in-several-variables, algebraic-set, vanishing-ideal, minimal-prime-ideals, principal-ideal-domain, separating-one-indeterminate, finitely-generated-algebra, integrally-closed-domain, algebraically-closed-field, interior-and-closure, connected-space, zariski-topology, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets, coordinate-ring-of-an-algebraic-set]
proof: full
sources:
  - ref: chen-napkin
    loc: "Affine varieties 장: Affine varieties 절의 예 (tex/alg-geom/affine-var.tex:42–55), 𝔸¹ 의 다양체 (250–265), Prime ideals correspond to irreducible affine varieties 절의 두 축의 예 (355–360), Maximal ideals 절 (457–501); Affine varieties as ringed spaces 장, The Zariski topology on 𝔸ⁿ 절의 𝔸¹ 의 예 (tex/alg-geom/zariski.tex:70–94); Morphisms of varieties 장 끝의 문제 (tex/alg-geom/quasi-proj.tex:430–436)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. (2)의 두 직선이 기약이 아니라는 것과 (5)의 근거가 되는 𝔸¹ 의 닫힌집합은 출처의 예에 있다. (6)의 (i)은 Maximal ideals 절의 끝에서 드는 ℝ[x] 의 극대 아이디얼 (x²+1) 이다. (4)의 곡선과 t 를 (t², t³) 으로 보내는 사상은 Morphisms of varieties 장 끝의 문제에 있다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "2절 첫머리의 예의 목록 (p.4), Exercise 3 (p.7), 3절 Definition 3.1 뒤의 예 (p.7), 사영 대수적 집합의 예의 목록의 Twisted cubic (p.13), 각주 12.1 (p.53)"
    checked: original
    note: "(4)의 x² = y³ 이 목록에 있다(이 항목은 두 부정원의 자리를 바꾸어 Y² = X³ 으로 쓴다). (1)의 곡선은 출처가 사영공간에서 식 셋으로 적는 Twisted cubic 의 아핀 부분이다. Definition 3.1 뒤에서 (2)의 분해를 든다. Exercise 3 은 영점정리의 여러 꼴이 실수체에서 깨지는 예를 찾으라는 문제이고, (6)이 그런 예이다. 각주 12.1 은 t 를 (t², t³) 으로 보내는 사상이 단사이지만 복소다양체의 매장이 아니라고 적는다. (4)의 매개화와 같은 사상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbf{Z}(S)$와 대수적 집합은 [[algebraic-set|대수적 집합]], $\operatorname{Van}(W)$는 [[vanishing-ideal|점집합의 소멸 아이디얼]], 좌표환 $k[V]$와 좌표함수는 [[coordinate-ring-of-an-algebraic-set|좌표환]], 기약은 [[irreducible-topological-space|기약인 위상공간]], 기약 성분은 [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 것이고, 위상은 [[zariski-topology|자리스키 위상]]이다. $P$는 $k$ 위의 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고 부정원이 둘이면 $X, Y$, 셋이면 $X, Y, Z$로 쓴다. 좌표함수는 차례로 $x, y, z$로 쓴다. $k[T]$는 한 부정원의 [[polynomial-ring|다항식환]]이다. (1)–(5)에서 $k$는 [[algebraically-closed-field|대수적으로 닫힌 체]]이다.

1. (비틀린 삼차곡선) $C = \{(t, t^2, t^3) : t \in k\} \subseteq k^3$은 기약인 대수적 집합이고
   $$
   \begin{aligned}
   &C = \mathbf{Z}(Y - X^2, Z - X^3), \\
   &\operatorname{Van}(C) \\
   &\quad = (Y - X^2)P + (Z - X^3)P
   \end{aligned}
   $$
   이다. $q \in k[T]$에 $q(x)$를 대응시키는 함수 $k[T] \to k[C]$는 $k$-대수 동형사상이다.
2. (두 직선) $V = \mathbf{Z}(XY) \subseteq k^2$은 연결이지만 기약이 아니다. 기약 성분은 $\mathbf{Z}(X)$와 $\mathbf{Z}(Y)$이고 $\operatorname{Van}(V) = XYP$이다. $k[V]$에서 $x \ne 0$, $y \ne 0$이고 $xy = 0$이다.
3. (성분이 셋인 집합) $\mathbf{Z}(X^2 - YZ, XZ - X) \subseteq k^3$의 기약 성분은 정확히 다음 셋이다.
   $$
   \begin{aligned}
   &\{(0, 0, t) : t \in k\}, \\
   &\{(0, t, 0) : t \in k\}, \\
   &\{(t, t^2, 1) : t \in k\}
   \end{aligned}
   $$
4. (뾰족점이 있는 삼차곡선) $V = \mathbf{Z}(Y^2 - X^3) \subseteq k^2$은 기약이고 $V = \{(t^2, t^3) : t \in k\}$이며 $\operatorname{Van}(V) = (Y^2 - X^3)P$이다. $t$에 $(t^2, t^3)$을 대응시키는 함수 $k \to V$는 전단사이다. $f \in P$일 때 $f|_V$에 $f(T^2, T^3)$을 대응시키는 함수는 $k[V]$에서
   $$
   R = \{q \in k[T] : \operatorname{coef}_1(q) = 0\}
   $$
   으로의 $k$-대수 동형사상이다. $R$은 [[integrally-closed-domain|정수적으로 닫힌 정역]]이 아니다.
5. (닫혀 있지 않은 집합) $k^1$의 무한 부분집합의 폐포는 $k^1$이다. 따라서 $k^1$의 무한한 진부분집합은 대수적 집합이 아니다. $\{(t, 0) : t \in k,\ t \ne 0\} \subseteq k^2$의 폐포는 직선 $\mathbf{Z}(Y)$이다.
6. (실수 위에서) $k = \mathbb{R}$이라 하자.
   - (i) $\mathbb{R}[X_1]$에서 $X_1^2 + 1$이 생성하는 아이디얼은 극대 아이디얼이지만 $\mathbf{Z}(X_1^2 + 1) = \emptyset$이다.
   - (ii) $X^2 + Y^2$은 $P = \mathbb{R}[X, Y]$의 기약원이지만 $\mathbf{Z}(X^2 + Y^2) = \{(0, 0)\}$이고 $\operatorname{Van}(\mathbf{Z}(X^2 + Y^2)) = XP + YP \ne (X^2 + Y^2)P$이다.
   
   따라서 [[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (2), (4), (6)에서 $k$가 대수적으로 닫혀 있다는 가정을 뺄 수 없다.
:::

:::english
The notations $\mathbf{Z}(S)$, $\operatorname{Van}(W)$, the coordinate ring $k[V]$ and its coordinate functions, irreducibility and irreducible components are those of the respective items, and the topology is the Zariski topology. $P$ is the polynomial ring over $k$ in several variables, with indeterminates written $X, Y$ if there are two and $X, Y, Z$ if there are three. The coordinate functions are written $x, y, z$ in order. $k[T]$ is the polynomial ring in one indeterminate. In (1)–(5), $k$ is an algebraically closed field.

1. (The twisted cubic) $C = \{(t, t^2, t^3) : t \in k\} \subseteq k^3$ is an irreducible algebraic set, and
   $$
   \begin{aligned}
   &C = \mathbf{Z}(Y - X^2, Z - X^3), \\
   &\operatorname{Van}(C) \\
   &\quad = (Y - X^2)P + (Z - X^3)P.
   \end{aligned}
   $$
   The function $k[T] \to k[C]$ sending $q$ to $q(x)$ is an isomorphism of $k$-algebras.
2. (Two lines) $V = \mathbf{Z}(XY) \subseteq k^2$ is connected but not irreducible. Its irreducible components are $\mathbf{Z}(X)$ and $\mathbf{Z}(Y)$, and $\operatorname{Van}(V) = XYP$. In $k[V]$ we have $x \ne 0$, $y \ne 0$ and $xy = 0$.
3. (A set with three components) The irreducible components of $\mathbf{Z}(X^2 - YZ, XZ - X) \subseteq k^3$ are exactly the following three.
   $$
   \begin{aligned}
   &\{(0, 0, t) : t \in k\}, \\
   &\{(0, t, 0) : t \in k\}, \\
   &\{(t, t^2, 1) : t \in k\}
   \end{aligned}
   $$
4. (The cuspidal cubic) $V = \mathbf{Z}(Y^2 - X^3) \subseteq k^2$ is irreducible, $V = \{(t^2, t^3) : t \in k\}$, and $\operatorname{Van}(V) = (Y^2 - X^3)P$. The function $k \to V$ sending $t$ to $(t^2, t^3)$ is a bijection. The function sending $f|_V$ to $f(T^2, T^3)$ for $f \in P$ is an isomorphism of $k$-algebras from $k[V]$ to
   $$
   R = \{q \in k[T] : \operatorname{coef}_1(q) = 0\}.
   $$
   The ring $R$ is not an integrally closed domain.
5. (Sets that are not closed) The closure of an infinite subset of $k^1$ is $k^1$. Hence an infinite proper subset of $k^1$ is not an algebraic set. The closure of $\{(t, 0) : t \in k,\ t \ne 0\} \subseteq k^2$ is the line $\mathbf{Z}(Y)$.
6. (Over the real numbers) Let $k = \mathbb{R}$.
   - (i) The ideal of $\mathbb{R}[X_1]$ generated by $X_1^2 + 1$ is a maximal ideal, but $\mathbf{Z}(X_1^2 + 1) = \emptyset$.
   - (ii) $X^2 + Y^2$ is an irreducible element of $P = \mathbb{R}[X, Y]$, but $\mathbf{Z}(X^2 + Y^2) = \{(0, 0)\}$ and $\operatorname{Van}(\mathbf{Z}(X^2 + Y^2)) = XP + YP \ne (X^2 + Y^2)P$.
   
   Hence the assumption that $k$ is algebraically closed cannot be dropped in (2), (4) and (6) of the item on irreducible algebraic sets and prime ideals.
:::

## 직관

(1)과 (4)의 두 곡선은 모두 수 하나 $t$로 점을 적습니다. 실에 구슬을 꿰듯이 $t$를 따라가면 곡선의 점을 하나씩 모두 지납니다. 그런데 좌표환은 다릅니다. 비틀린 삼차곡선에서는 $X$좌표가 $t$ 자신이므로 $t$를 다항식으로 읽어 낼 수 있습니다. 뾰족점이 있는 삼차곡선에서는 $t^2$과 $t^3$만 읽을 수 있고, $t$는 두 좌표를 나누어야 나옵니다. 좌표환 $R$에 $T$가 빠져 있는 것이 그 차이입니다.

(3)은 식을 갈라서 푸는 연습입니다. 둘째 식 $X(Z - 1) = 0$에서 경우가 둘로 나뉘고, 각 경우에 첫째 식을 풉니다. 이렇게 얻은 조각이 기약인지는 매개변수로 적을 수 있는지를 보고 판단합니다. 직선 $k^1$의 연속인 상은 기약이기 때문입니다.

## 증명

:::idea
(1)과 (4)에서는 매개변수를 부정원에 넣는 준동형 $P \to k[T]$를 만들어, 그 핵이 소멸 아이디얼이고 상이 좌표환이 됨을 본다. $k$가 무한집합이므로 $k[T]$의 다항식은 모든 값이 $0$이면 $0$이다.
:::

:::hint
(4) $Y^2$을 $X^3$으로 바꾸면 모든 다항식은 $a(X) + b(X)Y$ 꼴로 줄어듭니다. 여기에 $T^2$과 $T^3$을 넣으면 짝수 차 항과 홀수 차 항이 어떻게 갈리나요?
:::

:::proof
$k$가 대수적으로 닫힌 체이면 무한집합이므로([[algebraically-closed-field|대수적으로 닫힌 체]]의 (4)), 모든 $t \in k$에서 $q(t) = 0$인 $q \in k[T]$는 $0$뿐이다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (6)). $(\dagger)$

**1의 증명.** $(a, b, c) \in \mathbf{Z}(Y - X^2, Z - X^3)$인 것은 $b = a^2$, $c = a^3$이라는 말이므로 첫 등식이 성립한다. $I = (Y - X^2)P + (Z - X^3)P$라 하고, $f$를 $f(T, T^2, T^3)$으로 보내는 $k$-대수 준동형을 $\theta : P \to k[T]$라 하자([[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (1)). $\theta(X) = T$이므로 $\theta$는 전사이고, 두 생성원의 상이 $0$이므로 $I \subseteq \operatorname{Ker} \theta$이다. 따라서 $I$는 진아이디얼이다. 몫환 $P/I$에서 $Y + I = X^2 + I$, $Z + I = X^3 + I$이다. $f$를 $f + I$로 보내는 함수와 $f$를 $\theta(f)$에 $X$를 대입한 것의 잉여류로 보내는 함수는 모두 $k$-대수 준동형 $P \to P/I$이고, $X$, $Y$, $Z$를 같은 원소로 보내므로 같다(가환환 위의 유한생성 대수의 (1)). $\theta(f) = 0$이면 $f + I = 0 + I$, 곧 $f \in I$이므로 $\operatorname{Ker} \theta = I$이다.

$t \in k$이면 $\theta(f)$에 $t$를 대입한 값은 $f(t, t^2, t^3)$이다. $f \in \operatorname{Van}(C)$인 것은 정확히 이 값이 모든 $t$에서 $0$일 때이고, $(\dagger)$에 의해 정확히 $\theta(f) = 0$일 때이다. 그러므로 $\operatorname{Van}(C) = I$이다. 좌표환의 (1)과 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에서 $f|_C$를 $\theta(f)$로 보내는 $k$-대수 동형사상 $k[C] \to k[T]$를 얻고, 그 역은 $q$를 $q(X)|_C = q(x)$로 보낸다. $k[T]$는 정역이므로 좌표환의 (2)의 (ii)에 의해 $C$는 기약이다.

**2의 증명.** $XP$와 $YP$는 서로 다른 소 아이디얼이므로([[minimal-prime-ideals|극소 소 아이디얼]]의 (4)의 (iii)) $X$와 $Y$는 소원, 따라서 기약원이고 서로 연관원이 아니다([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2), (6), (7)). 그러므로 기약 성분과 $\operatorname{Van}(V)$는 기약인 대수적 집합과 소 아이디얼의 (6)이다. 성분이 둘이므로 $V$는 기약이 아니다. $V$의 분리 $(U, U')$이 있고 $(0, 0) \in U$라 하자. $U' \ne \emptyset$이므로 두 직선 가운데 $U'$과 만나는 것 $L$이 있다. $(0, 0) \in L$이므로 $L$은 $U$와도 만난다. $L$은 기약이므로 $U \cap U' \cap L \ne \emptyset$이어야 하는데(기약인 위상공간의 (2)) $U \cap U' = \emptyset$이므로 모순이다. 따라서 $V$는 [[connected-space|연결공간]]이다. $x(1, 0) = 1$, $y(0, 1) = 1$이고 $V$의 모든 점에서 $xy$의 값은 $0$이다.

**3의 증명.** 주어진 집합을 $V$라 하고 진술의 세 집합을 차례로 $L_1$, $L_2$, $L_3$이라 하자. $(a, b, c) \in V$인 것은 $a^2 = bc$이고 $a(c - 1) = 0$일 때이다. $a = 0$이면 $bc = 0$이므로 점은 $L_1 \cup L_2$에 속한다. $a \ne 0$이면 $c = 1$, $b = a^2$이므로 $L_3$에 속한다. 거꾸로 세 집합의 점은 두 식을 만족한다. 곧 $V = L_1 \cup L_2 \cup L_3$이다.

$L_1 = \mathbf{Z}(X, Y)$, $L_2 = \mathbf{Z}(X, Z)$, $L_3 = \mathbf{Z}(Y - X^2, Z - 1)$은 닫힌집합이다. 셋은 저마다 기약인 $k^1$의 연속함수에 의한 상이므로 기약이다(기약인 대수적 집합과 소 아이디얼의 (7), 자리스키 위상의 (7), 기약인 위상공간의 (5)). $k$는 무한집합이므로 $0$과도 $1$과도 다른 $c \in k$가 있고, $(0, 0, c)$는 $L_1$에만, $(0, 1, 0)$은 $L_2$에만, $(1, 1, 1)$은 $L_3$에만 속한다. 따라서 어느 둘도 포함관계에 있지 않고, 위상공간의 기약 성분의 (3)에 의해 이 셋이 기약 성분 전체이다.

**4의 증명.** $(t^2, t^3) \in V$이다. $(a, b) \in V$라 하자. $a = 0$이면 $b^2 = 0$이므로 $(a, b) = (0, 0)$이고 $t = 0$이다. $a \ne 0$이면 $t = ba^{-1}$에 대하여 $t^2 = b^2a^{-2} = a$, $t^3 = t^2 t = b$이고, $(t^2, t^3) = (a, b)$인 $t$는 $t = t^3(t^2)^{-1} = ba^{-1}$뿐이다. 따라서 $t$에 $(t^2, t^3)$을 대응시키는 함수 $k \to V$는 전단사이다.

$f$를 $f(T^2, T^3)$으로 보내는 $k$-대수 준동형을 $\theta : P \to k[T]$라 하자. $R$은 상수와 $T^2$, $T^3$을 품는 부분환이므로(정수적으로 닫힌 정역의 (8)의 (ii)) $\theta(P) \subseteq R$이다. 정수 $m \ge 2$는 $2i + 3j$($i, j \ge 0$) 꼴이므로 $T^m \in \theta(P)$이고, $\theta(P) = R$이다. 몫환 $P/(Y^2 - X^3)P$에서 $Y^2$과 $X^3$의 잉여류가 같으므로, $Y$의 $2$ 이상의 거듭제곱은 $X^3$과 $Y$의 곱으로 바꿀 수 있다([[quotient-ring|몫환]]의 (3), (5)). 따라서 $f \in P$마다
$$
f - a(X) - b(X)Y \in (Y^2 - X^3)P
$$
인 $a, b \in k[T]$가 있다. $\theta(Y^2 - X^3) = 0$이므로 $\theta(f) = a(T^2) + b(T^2)T^3$이다. $a(T^2)$에는 짝수 차 항만, $b(T^2)T^3$에는 홀수 차 항만 있으므로, $\theta(f) = 0$이면 $a = b = 0$이다. 따라서 $\operatorname{Ker} \theta = (Y^2 - X^3)P$이다. (1)에서와 같이 $f \in \operatorname{Van}(V)$인 것은 모든 $t$에서 $f(t^2, t^3) = 0$이라는 말이고 $\theta(f) = 0$이라는 말이므로, $\operatorname{Van}(V) = (Y^2 - X^3)P$이고 $k[V] \cong R$이다. $R$은 $k[T]$의 부분환이고 $1$을 품으므로 정역이고, $V$는 기약이다. 마지막 문장은 정수적으로 닫힌 정역의 (8)의 (ii)이다.

**5의 증명.** $k^1$의 닫힌집합은 유한집합과 $k^1$뿐이므로(자리스키 위상의 (5)) 무한 부분집합을 품는 닫힌집합은 $k^1$이다. $f \in P$가 $t \ne 0$인 모든 $(t, 0)$에서 $0$이라 하자. $f(T, 0) \in k[T]$는 무한히 많은 $t$에서 $0$이므로 영다항식이고(다항식의 인수 정리와 근의 개수의 (4)), $f(0, 0) = 0$이다. 곧 주어진 집합과 직선 $\mathbf{Z}(Y) = \{(t, 0) : t \in k\}$는 소멸 아이디얼이 같다. 자리스키 위상의 (2)에 의해 두 집합의 폐포가 같고, 직선은 닫힌집합이다.

**6의 증명.** (i) 부정원이 하나인 두 다항식환 $\mathbb{R}[X]$와 $\mathbb{R}[X_1]$은 $X$를 $X_1$로 보내는 동형으로 같게 볼 수 있다([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)). $X^2 + 1$은 $\mathbb{R}$에 근이 없는 이차식이므로 기약원이고([[irreducible-polynomial|기약 다항식]]의 (1), (5)), 다항식환 $\mathbb{R}[X]$는 주 아이디얼 정역이므로 그것이 생성하는 아이디얼은 극대 아이디얼이다([[principal-ideal-domain|주 아이디얼 정역]]의 (2), (5)). 실수의 제곱은 $0$ 이상이므로 영점이 없다.

(ii) $X^2 + Y^2 = gh$라 하자. $Y$의 다항식으로 보면 모닉인 이차식이다. $g$와 $h$ 가운데 하나에 $Y$가 나타나지 않으면 그것은 최고차항의 계수 $1$의 약수이므로 가역원이다. 둘 다 $Y$에 대하여 $1$차이면, 상수를 곱해 $g = Y - p$, $h = Y - q$, $p, q \in \mathbb{R}[X]$로 할 수 있고 $p + q = 0$, $pq = X^2$이다. 그러면 $-p^2 = X^2$인데 왼쪽의 최고차항의 계수는 음수이므로 모순이다. 따라서 $X^2 + Y^2$은 기약원이다. 실수에서 $a^2 + b^2 = 0$인 것은 $a = b = 0$일 때뿐이고, $\operatorname{Van}(\{(0, 0)\}) = XP + YP$이다(점집합의 소멸 아이디얼의 (4)). $X$는 $X^2 + Y^2$의 배수가 아니므로 $(X^2 + Y^2)P$와 다르다.

(i)은 (4)와 (2)의 마지막 문장이, (ii)는 (6)의 (ii)가 $\mathbb{R}$에서 성립하지 않음을 보여 준다.
:::

## 예시와 반례

:::example[비틀린 삼차곡선의 함수 계산하기]
$C$ 위의 함수 $yz - x^2$은 $t$로 쓰면 $t^2 \cdot t^3 - t^2 = t^5 - t^2$입니다. 그러므로 $k[C]$에서 $yz - x^2 = x^5 - x^2$이고, 이 함수가 $0$인 점은 $t = 0$이거나 $t^3 = 1$인 점입니다.
:::

:::example[세 성분이 만나는 점]
(3)의 세 성분 가운데 두 직선은 원점에서 만나고, 포물선은 직선 $\{(0, 0, t)\}$와 $(0, 0, 1)$에서 만납니다. 포물선의 점은 $Z$좌표가 모두 $1$이므로 직선 $\{(0, t, 0)\}$과는 만나지 않습니다.
:::

:::example[비틀린 삼차곡선을 품는 곡면]
비틀린 삼차곡선 위에서는 $xz = y^2$이지만, $\mathbf{Z}(XZ - Y^2)$은 $C$보다 큽니다. 예컨대 $(0, 0, 1)$은 $XZ = Y^2$을 만족하지만 $X$좌표의 세제곱이 $Z$좌표가 아니므로 $C$에 속하지 않습니다.
:::

## 확인 질문

:::check[뾰족점이 있는 삼차곡선에서 점 (4, 8) 에 해당하는 매개변수는?]
표수가 $2$가 아니면 $t = 8 \cdot 4^{-1} = 2$입니다. $2^2 = 4$, $2^3 = 8$입니다. 표수가 $2$이면 이 점은 원점이고 $t = 0$입니다.
:::

:::check[두 좌표축의 합집합에서 원점을 빼면 기약 성분은 어떻게 되는가?]
원점을 뺀 것은 $\mathbf{Z}(XY)$의 열린집합이므로 위상공간의 기약 성분의 (5)에 의해 기약 성분은 두 직선에서 원점을 뺀 것 둘입니다. 둘은 이제 만나지 않습니다.
:::
