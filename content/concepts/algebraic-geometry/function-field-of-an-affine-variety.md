---
title: 기약인 대수적 집합의 유리함수체
title_en: The Function Field of an Irreducible Algebraic Set
aliases: [유리함수체, 대수적 집합 위의 유리함수, 유리함수의 정의역, 분모 아이디얼, function field, field of rational functions, rational function on a variety, domain of a rational function, ideal of denominators]
kind: definition
field: algebraic-geometry
msc: ["14A10", "14E05"]
level: undergrad
summary: 기약인 대수적 집합의 좌표환은 정역이므로 분수체가 있고, 그 원소를 유리함수라 한다. 유리함수마다 분모로 쓸 수 있는 함수 전체가 아이디얼을 이루고, 그 공통 영점을 뺀 열린집합에서 유리함수는 값을 갖는다. 유리함수는 작은 열린집합에서의 값으로 정해진다.
requires: [function, field, integral-domain, ideal, field-of-fractions, polynomial-ring-in-several-variables, hilbert-seventeenth-problem, algebraic-set, dense-subset, subspace-topology, continuous-map, zariski-topology, irreducible-topological-space, coordinate-ring-of-an-algebraic-set]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절 Definition 3.4, Definition 3.5 (p.9)"
    checked: original
    note: "Definition 3.5 는 기약인 Z(I) 의 몫환 ℂ[x₁, …, x_n]/I 의 분수체를 field of rational functions 라 부른다. 이 항목은 몫환 대신 좌표환으로 쓰고 아무 체에서 말한다. 정의역과 값에 관한 (1)–(6)의 증명은 분수체와 좌표환의 성질에서 직접 썼다."
  - ref: chen-napkin
    loc: "Affine varieties as ringed spaces 장: rational function 의 정의와 regular function 의 정의, 그 앞의 물음 (tex/alg-geom/zariski.tex:341–357)"
    checked: original
    note: "출처는 복소수체 위에서 열린집합 U 위의 유리함수를 U 에서 분모가 0 이 아닌 몫 f/g 로 정한다. 이 항목의 유리함수는 분수체의 원소이고, 값을 갖는 점은 정의역으로 따로 정한다. 341줄 앞의 물음 (325–329)은 f/g 가 정해지는 점의 집합에 관한 것이고 (1)의 정의역이 열린집합이라는 것과 관련된다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절 Definition 1.13 (p.5), Remark 1.17 (p.6)"
    checked: original
    note: "출처는 복소수체 위의 기약인 준사영 다양체 X 에서 𝔸¹ 로 가는 유리사상을 유리함수라 하고, 그 전체 ℂ(X) 가 환이며 X 가 기약이므로 체라고 적는다. 이 항목은 좌표환의 분수체로 정하고 값을 갖는 점을 나중에 정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $V \subseteq k^n$이 [[irreducible-topological-space|기약]]인 [[algebraic-set|대수적 집합]]이라 하자. 좌표환 $k[V]$, $\mathbf{Z}_V$, $D_V$는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것이고, 위상은 [[zariski-topology|자리스키 위상]]의 부분공간 위상이다. $k[V]$는 정역이다.

**유리함수체.** $k[V]$의 [[field-of-fractions|분수체]]를 $k(V)$로 쓰고 $V$의 **유리함수체**(function field)라 한다. $k(V)$의 원소를 $V$ 위의 **유리함수**(rational function)라 한다. $k[V]$를 $k(V)$의 부분환으로 보고, $a, b \in k[V]$, $b \ne 0$일 때 $ab^{-1}$을 $a/b$로 쓴다.

**분모 아이디얼과 정의역.** $\varphi \in k(V)$에 대하여
$$
J_\varphi = \{h \in k[V] : h\varphi \in k[V]\}
$$
를 $\varphi$의 **분모 아이디얼**이라 하고, 열린집합
$$
\operatorname{Dom} \varphi = V - \mathbf{Z}_V(J_\varphi)
$$
를 $\varphi$의 **정의역**(domain)이라 한다. $p \in \operatorname{Dom} \varphi$이면 $h(p) \ne 0$인 $h \in J_\varphi$가 있고, 이때
$$
\varphi(p) = (h\varphi)(p)\, h(p)^{-1}
$$
을 $\varphi$의 $p$에서의 **값**이라 한다. (1)에 의해 이것은 $h$를 고르는 데 따라 달라지지 않는다.

다음이 성립한다. 아래에서 $\varphi, \psi \in k(V)$이다.

1. (정의역과 값) $J_\varphi$는 $\{0\}$이 아닌 $k[V]$의 [[ideal|아이디얼]]이다. $\operatorname{Dom} \varphi$는 $V$의 공집합이 아닌 열린집합이고 $V$에서 [[dense-subset|조밀하다]]. $\varphi(p)$의 값은 $h$와 무관하게 정해진다. $\varphi \in k[V]$이면 $\operatorname{Dom} \varphi = V$이고 $\varphi(p)$는 원래의 값이다.
2. (분수로 보기) $p \in V$에 대하여, $p \in \operatorname{Dom} \varphi$인 것은 정확히 $\varphi = a/b$이고 $b(p) \ne 0$인 $a, b \in k[V]$가 있을 때이다. 이때 $\varphi(p) = a(p)\,b(p)^{-1}$이다.
3. (열린집합에서의 값으로 정해진다) $U \subseteq \operatorname{Dom} \varphi \cap \operatorname{Dom} \psi$가 $V$의 공집합이 아닌 열린집합이고 모든 $p \in U$에서 $\varphi(p) = \psi(p)$이면 $\varphi = \psi$이다.
4. (연산) $p \in \operatorname{Dom} \varphi \cap \operatorname{Dom} \psi$이면 $p$는 $\varphi + \psi$와 $\varphi\psi$의 정의역에 속하고 $(\varphi + \psi)(p) = \varphi(p) + \psi(p)$, $(\varphi\psi)(p) = \varphi(p)\psi(p)$이다. 따라서 $m \ge 0$이고 $\varphi_1, \dots, \varphi_m \in k(V)$이며 $F$가 $k$ 위의 $m$변수 다항식이면, $\varphi_1, \dots, \varphi_m$의 정의역에 모두 속하는 점 $p$에서 $F(\varphi_1, \dots, \varphi_m)(p) = F(\varphi_1(p), \dots, \varphi_m(p))$이다. $p \in \operatorname{Dom} \varphi$이고 $\varphi(p) \ne 0$이면 $\varphi \ne 0$이고 $p \in \operatorname{Dom} \varphi^{-1}$이며 $\varphi^{-1}(p) = \varphi(p)^{-1}$이다. 여기서 $\varphi^{-1}$은 체 $k(V)$에서의 역원이다.
5. (연속) $p$에 $\varphi(p)$를 대응시키는 함수 $\operatorname{Dom} \varphi \to k^1$은 [[continuous-map|연속]]이다. 특히 $\{p \in \operatorname{Dom} \varphi : \varphi(p) \ne 0\}$은 $V$의 열린집합이고, $\varphi \ne 0$이면 공집합이 아니다.
6. ($k^n$과 한 점) $k$가 무한집합이거나 $n = 0$이면 $k(k^n)$은 [[polynomial-ring-in-several-variables|다항식환]] $k[X_1, \dots, X_n]$의 분수체 $k(X_1, \dots, X_n)$이다. 이것은 [[hilbert-seventeenth-problem|힐베르트의 17번째 문제]]에서 쓰는 유리함수체와 같다. $V$가 한 점 집합이면 $k(V) = k$이다.
:::

:::english
Let $k$ be a field and let $V \subseteq k^n$ be an irreducible algebraic set. The coordinate ring $k[V]$, $\mathbf{Z}_V$ and $D_V$ are those of the item on the coordinate ring, and the topology is the subspace topology of the Zariski topology. The ring $k[V]$ is an integral domain.

**The function field.** The field of fractions of $k[V]$ is written $k(V)$ and called the **function field** of $V$. The elements of $k(V)$ are called **rational functions** on $V$. We regard $k[V]$ as a subring of $k(V)$, and for $a, b \in k[V]$ with $b \ne 0$ we write $a/b$ for $ab^{-1}$.

**The ideal of denominators and the domain.** For $\varphi \in k(V)$, the set
$$
J_\varphi = \{h \in k[V] : h\varphi \in k[V]\}
$$
is called the **ideal of denominators** of $\varphi$, and the open set
$$
\operatorname{Dom} \varphi = V - \mathbf{Z}_V(J_\varphi)
$$
is called the **domain** of $\varphi$. If $p \in \operatorname{Dom} \varphi$, there is $h \in J_\varphi$ with $h(p) \ne 0$, and then
$$
\varphi(p) = (h\varphi)(p)\, h(p)^{-1}
$$
is called the **value** of $\varphi$ at $p$. By (1) it does not depend on the choice of $h$.

The following hold. Below, $\varphi, \psi \in k(V)$.

1. (Domain and value) $J_\varphi$ is an ideal of $k[V]$ different from $\{0\}$. The set $\operatorname{Dom} \varphi$ is a nonempty open subset of $V$ and is dense in $V$. The value $\varphi(p)$ is determined independently of $h$. If $\varphi \in k[V]$, then $\operatorname{Dom} \varphi = V$ and $\varphi(p)$ is the original value.
2. (Fractions) For $p \in V$, we have $p \in \operatorname{Dom} \varphi$ if and only if there are $a, b \in k[V]$ with $\varphi = a/b$ and $b(p) \ne 0$. In that case $\varphi(p) = a(p)\,b(p)^{-1}$.
3. (Determined by values on an open set) If $U \subseteq \operatorname{Dom} \varphi \cap \operatorname{Dom} \psi$ is a nonempty open subset of $V$ and $\varphi(p) = \psi(p)$ for all $p \in U$, then $\varphi = \psi$.
4. (Operations) If $p \in \operatorname{Dom} \varphi \cap \operatorname{Dom} \psi$, then $p$ belongs to the domains of $\varphi + \psi$ and $\varphi\psi$, and $(\varphi + \psi)(p) = \varphi(p) + \psi(p)$, $(\varphi\psi)(p) = \varphi(p)\psi(p)$. Hence if $m \ge 0$, $\varphi_1, \dots, \varphi_m \in k(V)$ and $F$ is a polynomial over $k$ in $m$ variables, then $F(\varphi_1, \dots, \varphi_m)(p) = F(\varphi_1(p), \dots, \varphi_m(p))$ at every point $p$ belonging to the domains of all of $\varphi_1, \dots, \varphi_m$. If $p \in \operatorname{Dom} \varphi$ and $\varphi(p) \ne 0$, then $\varphi \ne 0$, $p \in \operatorname{Dom} \varphi^{-1}$ and $\varphi^{-1}(p) = \varphi(p)^{-1}$. Here $\varphi^{-1}$ is the inverse in the field $k(V)$.
5. (Continuity) The function $\operatorname{Dom} \varphi \to k^1$ sending $p$ to $\varphi(p)$ is continuous. In particular, $\{p \in \operatorname{Dom} \varphi : \varphi(p) \ne 0\}$ is an open subset of $V$, and it is nonempty if $\varphi \ne 0$.
6. ($k^n$ and a point) If $k$ is infinite or $n = 0$, then $k(k^n)$ is the field of fractions $k(X_1, \dots, X_n)$ of the polynomial ring $k[X_1, \dots, X_n]$. This is the same as the field of rational functions used in the item on Hilbert's seventeenth problem. If $V$ is a one-point set, then $k(V) = k$.
:::

## 직관

지도에 두 지점 사이의 경사를 적는다고 합시다. 경사는 높이의 차를 거리로 나눈 값이므로 거리가 $0$인 곳에는 적을 수 없습니다. 하지만 같은 경사를 다른 두 양의 비로도 적을 수 있다면, 처음에 비워 둔 칸을 채울 수도 있습니다. 유리함수의 정의역은 이렇게 할 수 있는 만큼 채운 칸 전체입니다.

그래서 유리함수는 분수 하나가 아니라 같은 값을 주는 분수 모두를 한꺼번에 가리킵니다. $b(p) = 0$인 분수 $a/b$를 보고 $p$에서 값이 없다고 말하기는 이릅니다. 분모를 바꾸어 쓸 길이 있는지를 다 살펴야 하고, 그 분모들을 모은 것이 $J_\varphi$입니다.

(3)은 유리함수가 매우 뻣뻣하다는 말입니다. 연속함수라면 작은 구역에서 같아도 밖에서 달라질 수 있습니다. 유리함수는 공집합이 아닌 열린집합 하나에서 같으면 어디에서나 같습니다. 기약인 공간에서는 공집합이 아닌 열린집합이 모두 조밀하기 때문입니다.

## 성질의 증명

:::proof
$k[V]$는 정역이고([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (2)의 (ii)), $V$의 공집합이 아닌 두 열린집합은 만나며 공집합이 아닌 열린집합은 조밀하다([[irreducible-topological-space|기약인 위상공간]]의 (1)). $(\dagger)$

**1의 증명.** $h, h' \in J_\varphi$이고 $g \in k[V]$이면 $(h - h')\varphi$와 $gh\varphi$도 $k[V]$에 속하므로 $J_\varphi$는 아이디얼이다. $\varphi = a/b$이면 $0 \ne b \in J_\varphi$이다. $b$의 값이 $0$이 아닌 점은 $\operatorname{Dom} \varphi$에 속하고 그런 점이 있으므로 $\operatorname{Dom} \varphi \ne \emptyset$이다. $\mathbf{Z}_V(J_\varphi)$는 닫혀 있으므로 $\operatorname{Dom} \varphi$는 열려 있고 $(\dagger)$에 의해 조밀하다. $h, h' \in J_\varphi$이고 $h(p) \ne 0$, $h'(p) \ne 0$이면 $k[V]$에서 $h'(h\varphi) = h(h'\varphi)$이므로
$$
h'(p)\,(h\varphi)(p) = h(p)\,(h'\varphi)(p)
$$
이고, 두 값 $(h\varphi)(p)h(p)^{-1}$과 $(h'\varphi)(p)h'(p)^{-1}$은 같다. $\varphi \in k[V]$이면 $1 \in J_\varphi$이고, $h = 1$로 계산한 값은 원래의 값이다.

**2의 증명.** $h \in J_\varphi$이고 $h(p) \ne 0$이면 $a = h\varphi$, $b = h$로 둔다. 거꾸로 $\varphi = a/b$이고 $b(p) \ne 0$이면 $b \in J_\varphi$이고 $b\varphi = a$이다.

**4의 증명.** $\varphi = a/b$, $\psi = c/d$이고 $b(p) \ne 0$, $d(p) \ne 0$이라 하자((2)). $\varphi + \psi = (ad + bc)/(bd)$, $\varphi\psi = ac/(bd)$이고 $(bd)(p) \ne 0$이므로 (2)에서 결론이 나온다. 상수의 값은 그 상수이므로, 합과 곱을 되풀이하여 다항식의 값에 관한 문장을 얻는다. $\varphi(p) \ne 0$이면 $a(p) \ne 0$이므로 $a \ne 0$이고 $\varphi^{-1} = b/a$이다.

**5의 증명.** $k^1$의 닫힌집합은 유한집합과 $k^1$뿐이므로([[zariski-topology|자리스키 위상]]의 (5)), 모든 $c \in k$에서 $\{p \in \operatorname{Dom} \varphi : \varphi(p) = c\}$가 $\operatorname{Dom} \varphi$에서 닫혀 있음을 보이면 된다. $\varphi$를 $\varphi - c$로 바꾸면 (4)에 의해 정의역은 그대로이고 $c = 0$인 경우가 된다. $q \in \operatorname{Dom} \varphi$이고 $\varphi(q) \ne 0$이라 하자. $\varphi = a/b$, $b(q) \ne 0$이면 $a(q) \ne 0$이다. $D_V(a) \cap D_V(b)$는 $q$를 원소로 갖는 열린집합이고, (2)에 의해 $\operatorname{Dom} \varphi$에 포함되며 그 점에서 $\varphi$의 값은 $0$이 아니다. 따라서 $\varphi$의 값이 $0$이 아닌 점의 집합은 열려 있다. $\varphi = a/b \ne 0$이면 $ab \ne 0$이므로 $D_V(a) \cap D_V(b) = D_V(ab) \ne \emptyset$이다(좌표환의 (3)의 (ii)).

**3의 증명.** (4)에 의해 $U$의 점은 모두 $\varphi - \psi$의 정의역에 속하고 그 값은 $0$이다. $\varphi \ne \psi$이면 (5)에 의해 $\varphi - \psi$의 값이 $0$이 아닌 점의 집합은 공집합이 아닌 열린집합이고, $(\dagger)$에 의해 $U$와 만난다. 모순이다.

**6의 증명.** 이때 $k[k^n]$은 다항식환 $k[X_1, \dots, X_n]$이다(좌표환의 (2)의 (iv). $n = 0$이면 둘 다 $k$이다). 한 점 집합의 좌표환은 $k$이고(좌표환의 (2)의 (iii)) 체의 분수체는 그 체이다([[field-of-fractions|분수체]]의 (8)).
:::

## 예시와 반례

:::example[뾰족점이 있는 삼차곡선의 유리함수]
$k$가 대수적으로 닫힌 체이고 $V = \mathbf{Z}(Y^2 - X^3) \subseteq k^2$이라 합시다. $\varphi = y/x$이면 $x \in J_\varphi$이고, $y\varphi = y^2/x = x^2$이므로 $y \in J_\varphi$입니다. $x$와 $y$의 공통 영점은 원점뿐입니다. 거꾸로 원점은 정의역에 속하지 않습니다. $h \in J_\varphi$이고 $g = h\varphi \in k[V]$라 하면, $t \ne 0$에서 $y/x$의 값은 $(t^2, t^3)$에서 $t$이므로 $g(t^2, t^3) = h(t^2, t^3)\,t$입니다. 왼쪽은 $t$의 다항식으로서 $1$차항이 없으므로 $h$의 상수항은 $0$이고, $h$의 원점에서의 값은 $0$입니다. 그러므로 $\operatorname{Dom} \varphi$는 $V$에서 원점을 뺀 것입니다.
:::

:::example[분모를 바꾸면 값이 생기는 점]
$k = \mathbb{C}$이고 $V = \mathbf{Z}(X^2 + Y^2 - 1) \subseteq \mathbb{C}^2$이라 합시다. $1 - X^2$은 다항식의 제곱이 아니므로 $Y^2 - (1 - X^2)$은 기약원이고 $V$는 기약입니다. $\varphi = (1 - y)/x$는 점 $(0, 1)$에서 분모가 $0$입니다. 그런데 $x^2 = (1 - y)(1 + y)$이므로 $\varphi = x/(1 + y)$이기도 하고, $(0, 1)$에서 분모는 $2$입니다. 따라서 $(0, 1) \in \operatorname{Dom} \varphi$이고 $\varphi(0, 1) = 0$입니다.
:::

:::counterexample[기약이 아니면 열린집합의 값으로 정해지지 않는다]
$k$가 무한집합이고 $V = \mathbf{Z}(XY) \subseteq k^2$이라 합시다. $x$와 $x + y$는 $k[V]$의 서로 다른 원소이지만, 열린집합 $D_V(x)$에서는 $y = 0$이므로 값이 같습니다. (3)에서 $V$가 기약이라는 가정을 뺄 수 없습니다. $k[V]$는 정역이 아니므로 이 $V$에는 유리함수체를 정하지 않습니다.
:::

:::counterexample[합의 정의역이 더 클 수 있다]
$k$가 무한집합이고 $V = k^1$, $\varphi = 1/X$, $\psi = -1/X$이면 두 정의역은 모두 $k^1 - \{0\}$입니다. $\varphi + \psi = 0$의 정의역은 $k^1$ 전체입니다. (4)가 말하는 것은 두 정의역의 교집합이 합의 정의역에 포함된다는 것뿐입니다.
:::

## 확인 질문

:::check[k¹ 위의 유리함수 (X² − 1)/(X − 1) 의 정의역은?]
$k$가 무한집합이면 $k^1$ 전체입니다. 이 유리함수는 $X + 1$과 같고 $k[X]$의 원소입니다. $X = 1$에서의 값은 $2$입니다.
:::

:::check[유리함수 φ 의 정의역이 V 가 아니면 φ 는 k[V] 의 원소일 수 있는가?]
없습니다. (1)에 의해 $\varphi \in k[V]$이면 정의역은 $V$입니다.
:::
