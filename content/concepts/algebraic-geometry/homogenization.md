---
title: 동차화
title_en: Homogenization
aliases: [다항식의 동차화, 동차화한 다항식, 동차다항식의 인수, 다항식에 행렬 대입하기, homogenization, dehomogenization, homogeneous factors]
kind: definition
field: algebraic-geometry
msc: ["14H50", "13A02"]
level: undergrad
summary: 부정원이 둘인 다항식의 각 항에 Z 의 거듭제곱을 곱해 모든 항의 차수를 맞춘 것이 동차화이다. Z 자리에 1 을 넣으면 처음 다항식으로 돌아오고, 이 두 과정은 곱과 인수, 기약을 지킨다. 동차다항식의 인수는 동차이고, 가역행렬을 대입해도 차수와 인수 관계가 그대로임을 함께 보인다.
requires: [ring, field, integral-domain, ring-homomorphism, polynomial-ring, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, properties-of-polynomial-rings-in-several-variables, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain]
sources:
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, Projective plane curves 절, tex/alg-geom/affine-projective.tex:372–388(예), :394–397(연습), :399–405(차수가 홀수인 예)"
    checked: original
    note: "출처는 다항식 하나를 예로 들어, Z 의 거듭제곱을 가장 적게 곱해 동차다항식으로 만들고 z = 1 을 넣으면 처음 것으로 돌아온다고 적는다. 이 항목의 정의와 (1)이 이것을 일반으로 적은 것이다. 이어지는 연습(:394–397)은 z 의 더 큰 거듭제곱을 곱하면 어떻게 되는지 묻고, (2)의 F = Z^j φ^h 꼴이 그 답에 해당한다. 연습에 적힌 식은 첫 항에만 z 를 하나 더 곱한 것이라 동차다항식이 아니다. 출처의 바탕은 복소수이고 이 항목은 아무 체이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., Proposition 10.1 의 증명, p.40"
    checked: original
    note: "출처는 삼차 동차다항식을 한 좌표로 나누어 부정원 둘의 다항식으로 바꾼다. 이 항목의 Z 자리에 1 을 넣는 일과 같은 일을 첫째 좌표로 한 것이다."
  - ref: mathlib4-projective-space
    loc: "RingTheory/MvPolynomial/Homogeneous.lean:226(곱)"
    checked: original
    note: "동차다항식의 곱이 동차라는 정리의 근거로만 쓴다. (4)는 그 거꾸로에 해당하는 말이고, 이 항목은 가장 낮은 차수와 가장 높은 차수를 견주어 증명한다."
  - ref: traves-converse-pascal
    loc: "2절 Projective Geometry, Exercise 5 의 4, p.7"
    checked: original
    note: "출처는 쌍곡선 xy = 1 의 사영화를 묻고, 그것이 무한원직선과 어디에서 만나는지 묻는다. xy − 1 을 동차화한 xy − z² 에 (1)을 쓰면 답이 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $k[X, Y]$와 $S = k[X, Y, Z]$는 부정원이 둘, 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고, $X = X_1$, $Y = X_2$, $Z = X_3$이다. 전체 차수 $\operatorname{tdeg}$, 동차 부분 $f_{(i)}$, 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이고, 다항식에 다항식을 대입하는 것과 계수 사상 $f^\iota$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 기약원과 연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이고, [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)에 의해 $k[X, Y]$와 $S$는 정역이며 그 가역원은 $0$이 아닌 상수이다.

**읽는 약속.** $h \in k[X, Y]$를 $S$의 원소가 와야 할 자리에 쓰면 $h(X, Y) \in S$를 뜻한다. $h$에 $h(X, Y)$를 대응시키는 함수는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (1)의 단사인 환 준동형이고 계수를 그대로 옮긴다. 거꾸로 $F \in S$의 $Z$ 자리에 $1$을 대입한 것을 $F(X, Y, 1) \in k[X, Y]$로 쓴다.

**동차화.** $f \in k[X, Y]$, $f \ne 0$이고 $d = \operatorname{tdeg} f$일 때
$$
f^{\mathrm{h}} = \sum_{i=0}^{d} f_{(i)}\, Z^{d-i} \in S
$$
를 $f$의 **동차화**(homogenization)라 한다. 영다항식의 동차화는 정하지 않는다.

**행렬을 대입한 다항식.** $n$이 $2$나 $3$이고 $P_n = k[X_1, \dots, X_n]$이라 하자. $F \in P_n$과 $M \in M_{n \times n}(k)$에 대하여, $g_i = \sum_{j=1}^{n} m_{i,j}X_j$($1 \le i \le n$)를 대입한 다항식 $F(g_1, \dots, g_n) \in P_n$을 $F \circ M$으로 쓴다. 이것은 다항식이고, 함수의 합성 기호를 빌린 까닭은 (7)의 (i)이다.

다음이 성립한다. (1)–(3)에서 $f, g \in k[X, Y]$는 $0$이 아니고 $d = \operatorname{tdeg} f$이다.

1. (동차화의 성질) $f^{\mathrm{h}}$는 $0$이 아닌 $d$차 동차다항식이고 $f^{\mathrm{h}}(X, Y, 1) = f$이다. $Z \nmid f^{\mathrm{h}}$이다. $f^{\mathrm{h}}(X, Y, 0) = f_{(d)}$이다. $x, y, z \in k$이고 $z \ne 0$이면 $f^{\mathrm{h}}(x, y, z) = z^d f(xz^{-1}, yz^{-1})$이고, $f^{\mathrm{h}}(x, y, 0) = f_{(d)}(x, y)$이다. $c \in k$, $c \ne 0$이면 $(cf)^{\mathrm{h}} = cf^{\mathrm{h}}$이다.
2. (되돌리기) $F \in S$가 $0$이 아닌 $e$차 동차다항식이고 $\varphi = F(X, Y, 1)$이라 하자.
   - (i) $F = \sum_{i=0}^{e} G_iZ^{e-i}$이고 각 $G_i \in k[X, Y]$가 $i$차 동차다항식인 $G_0, \dots, G_e$가 정확히 한 벌 있다. $G_i = \varphi_{(i)}$이다.
   - (ii) $\varphi \ne 0$이고 $\operatorname{tdeg} \varphi \le e$이며 $F = Z^{j}\varphi^{\mathrm{h}}$이다. 여기서 $j = e - \operatorname{tdeg} \varphi$이다. 거꾸로 $F = Z^{j'}g^{\mathrm{h}}$이고 $j' \ge 0$이면 $g = \varphi$, $j' = j$이다.
   - (iii) $F = \varphi^{\mathrm{h}}$인 것은 정확히 $Z \nmid F$일 때이다.
3. (곱) $(fg)^{\mathrm{h}} = f^{\mathrm{h}}g^{\mathrm{h}}$이다.
4. (동차다항식의 인수) $n$이 $0$ 이상인 정수이고 $F, G \in k[X_1, \dots, X_n]$이 $0$이 아니라 하자. $FG$가 동차다항식이면 $F$와 $G$는 모두 동차다항식이다. 따라서 $0$이 아닌 $e$차 동차다항식의 인수는 차수가 $e$ 이하인 동차다항식이다.
5. (공통인수) $F, G \in S$가 $0$이 아닌 동차다항식이라 하자. $F(X, Y, 1)$과 $G(X, Y, 1)$을 모두 나누는 $u \in k[X, Y]$가 있고 $\operatorname{tdeg} u \ge 1$이면, $u^{\mathrm{h}}$는 $F$와 $G$를 모두 나누고 $\operatorname{tdeg} u^{\mathrm{h}} \ge 1$이다. 따라서 $F$와 $G$를 모두 나누는 전체 차수 $1$ 이상의 다항식이 없으면 $F(X, Y, 1)$과 $G(X, Y, 1)$에서도 그렇다. 또 $f$와 $g$를 모두 나누는 전체 차수 $1$ 이상의 다항식이 없으면 $f^{\mathrm{h}}$와 $g^{\mathrm{h}}$에서도 그렇다.
6. (기약) $f$가 $k[X, Y]$의 기약원인 것은 정확히 $f^{\mathrm{h}}$가 $S$의 기약원일 때이다. $S$의 기약원인 동차다항식은 $cZ$($c \in k$, $c \ne 0$)이거나, 기약원 $f \in k[X, Y]$로 만든 $f^{\mathrm{h}}$이다.
7. (행렬을 대입하기) $n$이 $2$나 $3$이고 $F, G \in P_n$, $M, N \in M_{n \times n}(k)$라 하자.
   - (i) $v \in k^n$이면 $(F \circ M)(v) = F(Mv)$이다. $F \circ I_n = F$이고 $(F \circ M) \circ N = F \circ (MN)$이다.
   - (ii) $F$에 $F \circ M$을 대응시키는 함수 $P_n \to P_n$은 상수를 그대로 두는 환 준동형이다. $M$이 가역이면 이것은 환 동형사상이고 그 역함수는 $F$에 $F \circ M^{-1}$을 대응시킨다.
   - (iii) $F$가 $d$차 동차다항식이면 $F \circ M$도 $d$차 동차다항식이다. $c \in k$이고 $F$가 $d$차 동차다항식이면 $F \circ (cM) = c^d(F \circ M)$이다.
   - (iv) $M$이 가역이면, $G \mid F$인 것은 정확히 $G \circ M \mid F \circ M$일 때이고, $F$가 기약원인 것은 정확히 $F \circ M$이 기약원일 때이며, $F = 0$인 것은 정확히 $F \circ M = 0$일 때이다.
   - (v) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $(F \circ M)^\iota = F^\iota \circ \iota(M)$이다.
:::

:::english
Let $k$ be a field. The rings $k[X, Y]$ and $S = k[X, Y, Z]$ are the polynomial rings in two and three indeterminates of the entry on polynomial rings in several variables, with $X = X_1$, $Y = X_2$, $Z = X_3$. The total degree $\operatorname{tdeg}$, the homogeneous components $f_{(i)}$ and homogeneous polynomials are those of the entry on total degree and homogeneous polynomials; substituting polynomials into a polynomial and the coefficient map $f^\iota$ are those of the entry on substitution in several variables. Irreducible elements and associates are those of the entry on divisibility in integral domains. By (1) of the entry on properties of polynomial rings in several variables, $k[X, Y]$ and $S$ are integral domains whose units are the nonzero constants.

**Reading convention.** If $h \in k[X, Y]$ is written where an element of $S$ is expected, it means $h(X, Y) \in S$. The function sending $h$ to $h(X, Y)$ is the injective ring homomorphism in (1) of the entry on separating one indeterminate, and it carries the coefficients over unchanged. Conversely, the result of substituting $1$ for $Z$ in $F \in S$ is written $F(X, Y, 1) \in k[X, Y]$.

**Homogenization.** For $f \in k[X, Y]$, $f \ne 0$, with $d = \operatorname{tdeg} f$, the polynomial
$$
f^{\mathrm{h}} = \sum_{i=0}^{d} f_{(i)}\, Z^{d-i} \in S
$$
is called the **homogenization** of $f$. The homogenization of the zero polynomial is not defined.

**Substituting a matrix into a polynomial.** Let $n$ be $2$ or $3$ and $P_n = k[X_1, \dots, X_n]$. For $F \in P_n$ and $M \in M_{n \times n}(k)$, we write $F \circ M$ for the polynomial $F(g_1, \dots, g_n) \in P_n$ obtained by substituting $g_i = \sum_{j=1}^{n} m_{i,j}X_j$ ($1 \le i \le n$). This is a polynomial; the reason for borrowing the sign for composition of functions is (7)(i).

The following hold. In (1)–(3), $f, g \in k[X, Y]$ are nonzero and $d = \operatorname{tdeg} f$.

1. (Properties of the homogenization) $f^{\mathrm{h}}$ is a nonzero homogeneous polynomial of degree $d$, and $f^{\mathrm{h}}(X, Y, 1) = f$. We have $Z \nmid f^{\mathrm{h}}$. We have $f^{\mathrm{h}}(X, Y, 0) = f_{(d)}$. If $x, y, z \in k$ and $z \ne 0$, then $f^{\mathrm{h}}(x, y, z) = z^d f(xz^{-1}, yz^{-1})$, and $f^{\mathrm{h}}(x, y, 0) = f_{(d)}(x, y)$. If $c \in k$ and $c \ne 0$, then $(cf)^{\mathrm{h}} = cf^{\mathrm{h}}$.
2. (Going back) Let $F \in S$ be a nonzero homogeneous polynomial of degree $e$ and $\varphi = F(X, Y, 1)$.
   - (i) There is exactly one list $G_0, \dots, G_e$ with $F = \sum_{i=0}^{e} G_iZ^{e-i}$ in which each $G_i \in k[X, Y]$ is homogeneous of degree $i$. We have $G_i = \varphi_{(i)}$.
   - (ii) We have $\varphi \ne 0$, $\operatorname{tdeg} \varphi \le e$ and $F = Z^{j}\varphi^{\mathrm{h}}$, where $j = e - \operatorname{tdeg} \varphi$. Conversely, if $F = Z^{j'}g^{\mathrm{h}}$ with $j' \ge 0$, then $g = \varphi$ and $j' = j$.
   - (iii) $F = \varphi^{\mathrm{h}}$ exactly when $Z \nmid F$.
3. (Products) $(fg)^{\mathrm{h}} = f^{\mathrm{h}}g^{\mathrm{h}}$.
4. (Factors of homogeneous polynomials) Let $n$ be an integer with $n \ge 0$ and let $F, G \in k[X_1, \dots, X_n]$ be nonzero. If $FG$ is homogeneous, then both $F$ and $G$ are homogeneous. Hence a factor of a nonzero homogeneous polynomial of degree $e$ is a homogeneous polynomial of degree at most $e$.
5. (Common factors) Let $F, G \in S$ be nonzero homogeneous polynomials. If some $u \in k[X, Y]$ with $\operatorname{tdeg} u \ge 1$ divides both $F(X, Y, 1)$ and $G(X, Y, 1)$, then $u^{\mathrm{h}}$ divides both $F$ and $G$, and $\operatorname{tdeg} u^{\mathrm{h}} \ge 1$. Hence if no polynomial of total degree at least $1$ divides both $F$ and $G$, the same is true of $F(X, Y, 1)$ and $G(X, Y, 1)$. Also, if no polynomial of total degree at least $1$ divides both $f$ and $g$, the same is true of $f^{\mathrm{h}}$ and $g^{\mathrm{h}}$.
6. (Irreducibility) $f$ is an irreducible element of $k[X, Y]$ exactly when $f^{\mathrm{h}}$ is an irreducible element of $S$. A homogeneous polynomial that is an irreducible element of $S$ is either $cZ$ ($c \in k$, $c \ne 0$) or $f^{\mathrm{h}}$ for an irreducible element $f \in k[X, Y]$.
7. (Substituting a matrix) Let $n$ be $2$ or $3$, let $F, G \in P_n$ and $M, N \in M_{n \times n}(k)$.
   - (i) If $v \in k^n$, then $(F \circ M)(v) = F(Mv)$. We have $F \circ I_n = F$ and $(F \circ M) \circ N = F \circ (MN)$.
   - (ii) The function $P_n \to P_n$ sending $F$ to $F \circ M$ is a ring homomorphism that fixes the constants. If $M$ is invertible, it is a ring isomorphism whose inverse function sends $F$ to $F \circ M^{-1}$.
   - (iii) If $F$ is homogeneous of degree $d$, so is $F \circ M$. If $c \in k$ and $F$ is homogeneous of degree $d$, then $F \circ (cM) = c^d(F \circ M)$.
   - (iv) If $M$ is invertible, then $G \mid F$ exactly when $G \circ M \mid F \circ M$; $F$ is irreducible exactly when $F \circ M$ is irreducible; and $F = 0$ exactly when $F \circ M = 0$.
   - (v) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $(F \circ M)^\iota = F^\iota \circ \iota(M)$.
:::

## 직관

좌표평면의 방정식 $y = x^2$에는 차수가 $1$인 항과 $2$인 항이 섞여 있습니다. 사영평면의 점은 비로만 정해지므로, 점의 대표를 $c$배 했을 때 모든 항이 똑같이 $c$의 거듭제곱 배가 되는 식이라야 "이 점에서 $0$"이라는 말이 뜻을 갖습니다. 모자라는 차수만큼 $Z$를 곱해 항들의 키를 맞추면 $YZ - X^2$이 되고, 이것이 동차화입니다.

$Z$에 $1$을 넣으면 키를 맞추느라 곱한 것이 사라지므로 처음 식이 돌아옵니다. 돌아오지 않는 정보는 하나, 처음부터 $Z$가 모든 항에 곱해져 있었는지입니다. (2)의 $Z^j$가 그것을 적어 둡니다. 이 $Z^j$만 빼면 동차다항식과 보통 다항식을 오가며 인수분해를 옮겨 적어도 됩니다.

(4)는 말을 줄여 줍니다. 동차다항식을 인수분해하면 인수가 저절로 동차이므로, "동차인 인수"와 "인수"를 따로 말하지 않아도 됩니다.

## 증명

:::idea
동차다항식에서는 $X^aY^bZ^c$의 $c$가 $a$, $b$와 차수로 정해지므로 $Z$에 $1$을 넣어도 계수를 잃지 않는다. 나머지는 이 대응이 곱을 지킨다는 것과, 정역에서 가장 낮은 동차 부분끼리의 곱과 가장 높은 동차 부분끼리의 곱이 $0$이 아니라는 것에서 나온다.
:::

:::hint
$F$와 $G$의 가장 낮은 동차 부분의 차수를 $a$, $b$라 하면 $FG$의 $a + b$차 동차 부분은 무엇입니까?
:::

:::proof
$S$에서 $Z$에 $1$이나 $0$을 대입하는 것, 행렬을 대입하는 것은 모두 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)에 의해 상수를 그대로 두는 환 준동형이다.

**(1)** $f_{(i)}$는 $S$에서도 $i$차 동차다항식이므로 $f_{(i)}Z^{d-i}$은 $d$차 동차다항식이고([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)), 그 합 $f^{\mathrm{h}}$도 그렇다. $Z$에 $1$을 대입하면 $\sum_{i=0}^{d} f_{(i)} = f$이고(같은 항목의 (1)), $f \ne 0$이므로 $f^{\mathrm{h}} \ne 0$이다. $Z$에 $0$을 대입하면 $i = d$인 항만 남아 $f_{(d)}$이다. $Z \mid f^{\mathrm{h}}$이면 $f^{\mathrm{h}}(X, Y, 0) = 0$이 되는데 $f_{(d)} \ne 0$이므로 $Z \nmid f^{\mathrm{h}}$이다. $z \ne 0$이면 같은 항목의 (5)의 (i)에 의해
$$
\begin{aligned}
&f^{\mathrm{h}}(x, y, z) \\
&\quad = z^d f^{\mathrm{h}}(xz^{-1}, yz^{-1}, 1) \\
&\quad = z^d f(xz^{-1}, yz^{-1})
\end{aligned}
$$
이고, $f^{\mathrm{h}}(x, y, 0) = f_{(d)}(x, y)$는 $f^{\mathrm{h}}(X, Y, 0) = f_{(d)}$의 값이다. $(cf)_{(i)} = cf_{(i)}$이므로 마지막 문장이 성립한다.

**(2)** (i) 전체 차수와 동차다항식의 (5)의 (ii)에 의해, 길이 $2$인 지수 벡터 $\rho$에 대하여 $|\rho| \le e$이면 $\varphi$의 $\rho$에서의 계수는 $F$의 $\rho \frown (e - |\rho|)$에서의 계수이고, $|\rho| > e$이면 $0$이다($\rho \frown j$는 [[exponent-vectors|지수 벡터]]의 (7)의 것이다). $F$는 $e$차 동차이므로 $F$의 받침의 원소는 모두 $\rho \frown (e - |\rho|)$ 꼴이다. $\sum_{i=0}^{e} \varphi_{(i)}Z^{e-i}$도 $e$차 동차이고 $\rho \frown (e - |\rho|)$에서의 계수가 $\varphi$의 $\rho$에서의 계수이므로 $F$와 같다. 또 $F = \sum_{i=0}^{e} G_iZ^{e-i}$이면 $Z$에 $1$을 대입해 $\varphi = \sum_{i=0}^{e} G_i$를 얻고, 같은 항목의 (1)에 의해 $G_i = \varphi_{(i)}$이다.

(ii) $F \ne 0$이므로 (i)에 의해 $\varphi \ne 0$이고 $\operatorname{tdeg} \varphi \le e$이다. $\delta = \operatorname{tdeg} \varphi$라 하면 $i > \delta$일 때 $\varphi_{(i)} = 0$이므로 $F = \sum_{i=0}^{\delta} \varphi_{(i)}Z^{e-i} = Z^{e-\delta}\varphi^{\mathrm{h}}$이다. $F = Z^{j'}g^{\mathrm{h}}$이면 $Z$에 $1$을 대입해 $\varphi = g$이고, 차수를 견주면 $e = j' + \operatorname{tdeg} g$이다. (iii) $j \ge 1$이면 $Z \mid F$이고, $j = 0$이면 $F = \varphi^{\mathrm{h}}$이므로 (1)에 의해 $Z \nmid F$이다.

**(3)** $H = f^{\mathrm{h}}g^{\mathrm{h}}$는 차수가 $\operatorname{tdeg} f + \operatorname{tdeg} g$인 $0$이 아닌 동차다항식이고 $H(X, Y, 1) = fg$이다. $k$가 정역이므로 $\operatorname{tdeg}(fg) = \operatorname{tdeg} f + \operatorname{tdeg} g$이다(전체 차수와 동차다항식의 (3)의 (iii)). 따라서 (2)의 (ii)에서 $j = 0$이고 $H = (fg)^{\mathrm{h}}$이다.

**(4)** $F_{(i)} \ne 0$인 가장 작은 $i$와 가장 큰 $i$를 $a$, $a'$이라 하고 $G$에서 $b$, $b'$을 그렇게 정한다. $i + j = a + b$이고 $i \ne a$이면 $i < a$이거나 $j < b$이므로 전체 차수와 동차다항식의 (2)에 의해 $(FG)_{(a+b)} = F_{(a)}G_{(b)}$이다. 같은 까닭으로 $(FG)_{(a'+b')} = F_{(a')}G_{(b')}$이다. $k[X_1, \dots, X_n]$은 정역이므로 두 곱은 $0$이 아니다. $FG$가 동차이면 $a + b = a' + b'$이고, $a \le a'$, $b \le b'$이므로 $a = a'$, $b = b'$이다. 뒷부분은 $0$이 아닌 동차다항식을 $FG$로 쓴 것이고, 차수는 $\operatorname{tdeg}(FG) = \operatorname{tdeg} F + \operatorname{tdeg} G$에서 나온다.

**(5)** $F(X, Y, 1) = uw$라 하면 $w \ne 0$이고, (2)의 (ii)와 (3)에 의해 $F = Z^j u^{\mathrm{h}}w^{\mathrm{h}}$이다. $G$도 같으므로 $u^{\mathrm{h}}$는 둘을 모두 나누고, 그 차수는 $\operatorname{tdeg} u \ge 1$이다. 둘째 문장은 그 대우이다. 이제 $D \in S$가 $f^{\mathrm{h}}$와 $g^{\mathrm{h}}$를 모두 나누고 $\operatorname{tdeg} D \ge 1$이라 하자. (4)에 의해 $D$는 동차이고, $Z$에 $1$을 대입하면 $D(X, Y, 1)$은 $f$와 $g$를 모두 나눈다. $D(X, Y, 1)$이 상수라면 (2)의 (ii)에 의해 $D = cZ^j$, $j \ge 1$이 되어 $Z \mid f^{\mathrm{h}}$인데 (1)에 어긋난다. 따라서 $\operatorname{tdeg} D(X, Y, 1) \ge 1$이다.

**(6)** $f$가 상수이면 $f^{\mathrm{h}}$도 상수이고 둘 다 기약원이 아니다. $\operatorname{tdeg} f \ge 1$이라 하자. $f = uw$이고 $u$, $w$가 상수가 아니면 $f^{\mathrm{h}} = u^{\mathrm{h}}w^{\mathrm{h}}$이고 두 인수의 차수는 $1$ 이상이다. 거꾸로 $f^{\mathrm{h}} = AB$이고 $A$, $B$가 상수가 아니면, (4)에 의해 $A$, $B$는 차수가 $1$ 이상인 동차다항식이고 (1)에 의해 $Z$는 $A$도 $B$도 나누지 않는다. (2)의 (ii), (iii)에 의해 $A(X, Y, 1)$과 $B(X, Y, 1)$의 전체 차수는 $A$, $B$의 차수와 같으므로 $f = A(X, Y, 1)B(X, Y, 1)$은 상수가 아닌 두 다항식의 곱이다. 이로써 첫 문장이 성립한다. $F$가 기약원인 동차다항식이고 $Z \mid F$이면 $F = Z \cdot B$에서 $Z$는 가역원이 아니므로 $B$가 상수이다. $Z \nmid F$이면 (2)의 (iii)과 앞 문장을 쓴다.

**(7)** (i) 대입 준동형의 (8)의 (ii)에 의해 $F \circ M$의 $v$에서의 값은 $F(g_1(v), \dots, g_n(v))$이고 $g_i(v) = (Mv)_i$이다. $I_n$에서는 $g_i = X_i$이다. $N$의 성분으로 만든 $h_j = \sum_{l} n_{j,l}X_l$을 $g_i$에 대입하면 $\sum_{j} m_{i,j}h_j = \sum_{l} (MN)_{i,l}X_l$이므로([[matrix-product-over-a-ring|행렬의 곱]]의 정의) 대입 준동형의 (8)의 (iii)에 의해 셋째 등식이 성립한다. (ii) 앞부분은 이미 말했다. $M$이 가역이면 (i)에 의해 $(F \circ M) \circ M^{-1} = F = (F \circ M^{-1}) \circ M$이다. (iii) $|\alpha| = d$이면 $X^\alpha \circ M$은 $0$이거나 $1$차 동차다항식인 $g_i$들을 $d$개 곱한 것이므로 $d$차 동차다항식이고, $F \circ M$은 그런 것의 일차결합이다. $cM$에서는 $g_i$가 $cg_i$로 바뀌므로 $X^\alpha$에서 $c^d$이 나온다. (iv) 환 동형사상은 나누어떨어짐과 가역원, $0$을 그대로 옮기므로 (ii)에서 나온다. (v) $F$를 $(F \circ M)^\iota$로 보내는 함수와 $F^\iota \circ \iota(M)$으로 보내는 함수는 모두 $1$을 $1$로 보내는 환 준동형 $P_n \to K[X_1, \dots, X_n]$이고, 상수 $c$를 $\iota(c)$로, $X_i$를 $\sum_j \iota(m_{i,j})X_j$로 보낸다. 대입 준동형의 (6)에 의해 둘은 같다.
:::

## 예시와 반례

:::example[포물선의 식]
$f = Y - X^2$이면 $f_{(1)} = Y$, $f_{(2)} = -X^2$이고 $f^{\mathrm{h}} = YZ - X^2$입니다. $Z = 1$을 넣으면 $f$로 돌아오고, $Z = 0$을 넣으면 가장 높은 부분 $-X^2$이 남습니다. $-x^2 = 0$인 $(x, y)$는 $x = 0$인 것뿐이므로, $f^{\mathrm{h}}(x, y, 0) = 0$인 사영평면의 점은 $[0 : 1 : 0]$ 하나입니다.
:::

:::example[Z 의 거듭제곱이 빠져나오는 경우]
$F = X^2Z - 4Z^3$은 $3$차 동차다항식이고 $F(X, Y, 1) = X^2 - 4$의 전체 차수는 $2$입니다. (2)의 $j$는 $1$이고 $F = Z(X^2 - 4Z^2)$입니다. $X^2 - 4 = (X - 2)(X + 2)$를 동차화하면 $X^2 - 4Z^2 = (X - 2Z)(X + 2Z)$이고, 이것이 (3)입니다.
:::

:::counterexample[합의 동차화가 동차화의 합이 아닌 경우]
$f = X^2 + X$, $g = -X^2$이면 $f + g = X$이고 $(f + g)^{\mathrm{h}} = X$입니다. 그런데 $f^{\mathrm{h}} + g^{\mathrm{h}} = (X^2 + XZ) - X^2 = XZ$입니다. 가장 높은 부분이 지워지면 차수가 줄어 곱할 $Z$의 개수가 달라집니다. 이 예에서 두 다항식의 차이는 $Z$를 한 번 곱한 것입니다.
:::

:::counterexample[동차가 아닌 다항식을 곱했을 때]
$F = X + 1$, $G = X - 1$의 곱은 $X^2 - 1$이고, $0$차 부분 $-1$과 $2$차 부분 $X^2$이 모두 남아 동차가 아닙니다. (4)의 증명대로 가장 낮은 부분끼리의 곱 $1 \cdot (-1)$과 가장 높은 부분끼리의 곱 $X \cdot X$는 다른 항이 지울 수 없습니다.
:::

## 확인 질문

:::check[$f = X^3 - 2XY + 5$의 동차화는 무엇이고, $5$를 $0$으로 바꾸면 동차화의 차수가 달라집니까?]
$f^{\mathrm{h}} = X^3 - 2XYZ + 5Z^3$입니다($k = \mathbb{Q}$라 합시다). $5$를 $0$으로 바꾼 $X^3 - 2XY$의 전체 차수도 $3$이므로 동차화 $X^3 - 2XYZ$의 차수는 그대로 $3$입니다. 차수를 정하는 것은 가장 높은 부분 $X^3$이고 가장 낮은 부분이 아닙니다.
:::

:::check[$3$차 동차다항식 $F \in S$에서 $F(X, Y, 1)$이 $0$이 아닌 상수이면 $F$는 무엇입니까?]
$F = cZ^3$이고 $c \ne 0$입니다. (2)의 (ii)에서 $\operatorname{tdeg} F(X, Y, 1) = 0$이므로 $j = 3$이고, 상수 $c$의 동차화는 $c$입니다.
:::
