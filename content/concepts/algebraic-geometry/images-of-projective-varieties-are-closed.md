---
title: 사영 다양체의 상은 닫혀 있다
title_en: Images of Projective Varieties Are Closed
aliases: [사영 다양체, 소거의 기본 정리, 사영 다양체의 완비성, 사영 다양체 위의 정칙함수는 상수, projective variety, main theorem of elimination theory, projective varieties are complete, regular functions on a projective variety are constant]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "14N05"]
level: undergrad
summary: 사영공간과 준사영 다양체의 곱에서 둘째 인자로 가는 사영은 닫힌집합을 닫힌집합으로 보낸다. 따라서 사영 다양체의 정칙사상에 의한 상은 언제나 닫혀 있고 다시 사영 다양체이다. 기약인 사영 다양체 위의 정칙함수는 상수뿐이고, 사영이면서 아핀인 다양체는 유한집합이다. 계수가 매개변수의 다항식인 연립 동차방정식이 영이 아닌 해를 갖는 매개변수 전체도 닫힌집합이다.
requires: [function, finite-set, field, algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, substitution-in-several-variables, algebraic-set, dimension-over-a-field, matrices-and-linear-maps-over-a-field, minors-of-a-matrix, injective-matrices-and-minor-ideals, homeomorphism, subspace-topology, zariski-topology, irreducible-topological-space, coordinate-ring-of-an-algebraic-set, polynomial-map-examples, projective-space-over-a-field, homogeneous-ideal, projective-algebraic-set, projective-nullstellensatz, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products]
proof: full
sources:
  - ref: chen-napkin
    loc: "Projective varieties 장: Only constant regular functions on projective space 정리와 그 뒤의 예 (tex/alg-geom/proj-var.tex:357–370), 사영직선의 정칙함수의 예 (tex/alg-geom/proj-var.tex:383–398). Morphisms of varieties 장: 장 끝의 문제 (tex/alg-geom/quasi-proj.tex:447–461)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 357–364 는 기약인 사영 다양체 위의 정칙함수가 상수뿐이라는 정리이고, 출처는 증명을 생략한다고 적는다. (3)이 이것을 대수적으로 닫힌 체에서 증명한다. 그 뒤의 예는 두 점의 합집합으로 기약이라는 조건이 필요함을 보이고, 이 항목의 두 점의 반례와 같은 생각이다. 447–461 의 문제는 아핀 다양체와 기약인 사영 다양체가 동형이면 둘 다 한 점임을 보이라고 하고, 풀이에서 정칙함수의 환을 비교한다. (4)가 이 결과를 담는다. 383–398 의 예는 ℂℙ¹ 전체의 정칙함수가 상수뿐이라고 적는다. '사영공간의 정칙함수'의 n = 1 인 경우이다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.1절, Remark 1.8 (p.4)"
    checked: original
    note: "출처는 X 가 사영 다양체이면 정칙함수의 환이 ℂ 와 동형이라고 증명 없이 적는다. 출처의 정의(Definition 1.3, Remark 1.4, p.3)에서 사영 다양체는 기약이 아닐 수 있다. 두 점으로 된 집합에는 상수가 아닌 정칙함수가 있다. (3)은 기약인 경우와 아닌 경우를 나누어 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 0$이라 하자. $\mathbb{P}^n(k)$는 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. 준사영 다양체와 $\mathcal{O}(X)$는 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]], 정칙사상과 아핀은 [[regular-map|정칙사상]], 곱 $X \times Y$는 [[segre-embedding-and-products|세그레 매장과 곱]]의 것이다. 닫힌 사상은 [[homeomorphism|닫힌집합을 닫힌집합으로 보내는 함수]]이다.

**사영 다양체.** 준사영 다양체 $X$가 어떤 $m \ge 0$에 대한 $\mathbb{P}^m(k)$의 닫힌집합과 동형일 때 $X$를 **사영 다양체**(projective variety)라 한다. 기약이라고 가정하지 않는다. 사영 다양체의 닫힌집합은 사영 다양체이고, 두 사영 다양체의 곱도 사영 다양체이다(정칙사상의 (1)의 (ii), 세그레 매장과 곱의 (2)의 (iii), (3)의 (ii)).

$X$가 사영 다양체이고 $Y$가 준사영 다양체라 하자.

1. (사영은 닫힌 사상) 둘째 사영 $X \times Y \to Y$는 닫힌 사상이다. 특히 $\mathbb{P}^n(k) \times Y \to Y$는 닫힌 사상이다. 첫째 사영 $Y \times X \to Y$도 그렇다.
2. (상) $\varphi : X \to Y$가 정칙사상이면 $\varphi$는 닫힌 사상이다. 특히 $\varphi(X)$는 $Y$의 닫힌집합이다. $\varphi(X)$는 사영 다양체이다. 따라서 준사영 다양체 $X' \subseteq \mathbb{P}^m(k)$가 사영 다양체인 것은 정확히 $X'$이 $\mathbb{P}^m(k)$의 닫힌집합일 때이다.
3. (정칙함수) $X \ne \emptyset$이고 $\varphi \in \mathcal{O}(X)$이면 $\varphi(X)$는 유한집합이다. $X$가 [[irreducible-topological-space|기약]]이면 $\varphi$는 상수함수이고, 따라서 $\mathcal{O}(X) = k$이다.
4. (사영이면서 아핀) $X$가 기약이고 $Y$가 아핀이면 정칙사상 $X \to Y$는 모두 상수함수이다. 준사영 다양체가 사영 다양체이면서 아핀인 것은 정확히 유한집합일 때이다. 특히 기약인 사영 다양체가 아핀이면 한 점이고, $n \ge 1$이면 $\mathbb{P}^n(k)$는 아핀이 아니다.
5. (소거) $m \ge 0$, $s \ge 0$이고, $F_1, \dots, F_s \in k[X_1, \dots, X_{n+1}, Y_1, \dots, Y_m]$이 $X_1, \dots, X_{n+1}$에 대하여 [[total-degree-and-homogeneous-polynomials|동차]]라 하자(차수는 서로 달라도 된다). $y \in k^m$에 대하여 $F_i$의 $Y_1, \dots, Y_m$에 $y$를 대입한 것을 $F_i(X, y)$로 쓰면,
   $$
   \begin{aligned}
   E = \{y \in {}&k^m : \\
   &F_1(X, y), \dots, \\
   &F_s(X, y) \text{가} \\
   &\mathbb{P}^n(k) \text{에서 공통} \\
   &\text{영점을 갖는다}\}
   \end{aligned}
   $$
   는 $k^m$의 [[algebraic-set|대수적 집합]]이다.
:::

:::english
Let $k$ be an algebraically closed field and $n \ge 0$. $\mathbb{P}^n(k)$ is that of projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$ that of projective algebraic sets. Quasi-projective varieties and $\mathcal{O}(X)$ are those of regular functions on quasi-projective varieties, regular maps and affine varieties those of regular maps, and the product $X \times Y$ that of the Segre embedding and products. A closed map is a function sending closed sets to closed sets.

**Projective varieties.** A quasi-projective variety $X$ is a **projective variety** if it is isomorphic to a closed subset of $\mathbb{P}^m(k)$ for some $m \ge 0$. It is not assumed irreducible. Closed subsets of projective varieties are projective varieties, and so is the product of two projective varieties (by (1)(ii) of regular maps and (2)(iii), (3)(ii) of the Segre embedding and products).

Let $X$ be a projective variety and $Y$ a quasi-projective variety.

1. (Projections are closed maps) The second projection $X \times Y \to Y$ is a closed map. In particular $\mathbb{P}^n(k) \times Y \to Y$ is a closed map. So is the first projection $Y \times X \to Y$.
2. (Images) If $\varphi : X \to Y$ is a regular map, then $\varphi$ is a closed map. In particular $\varphi(X)$ is a closed subset of $Y$. $\varphi(X)$ is a projective variety. Hence a quasi-projective variety $X' \subseteq \mathbb{P}^m(k)$ is a projective variety if and only if $X'$ is a closed subset of $\mathbb{P}^m(k)$.
3. (Regular functions) If $X \ne \emptyset$ and $\varphi \in \mathcal{O}(X)$, then $\varphi(X)$ is a finite set. If $X$ is irreducible, then $\varphi$ is a constant function, and hence $\mathcal{O}(X) = k$.
4. (Both projective and affine) If $X$ is irreducible and $Y$ is affine, then every regular map $X \to Y$ is a constant function. A quasi-projective variety is both a projective variety and affine if and only if it is a finite set. In particular an irreducible projective variety that is affine is a single point, and $\mathbb{P}^n(k)$ is not affine if $n \ge 1$.
5. (Elimination) Let $m \ge 0$, $s \ge 0$, and let $F_1, \dots, F_s \in k[X_1, \dots, X_{n+1}, Y_1, \dots, Y_m]$ be homogeneous in $X_1, \dots, X_{n+1}$ (the degrees may differ). For $y \in k^m$ write $F_i(X, y)$ for the result of substituting $y$ for $Y_1, \dots, Y_m$ in $F_i$. Then
   $$
   \begin{aligned}
   E = \{y \in {}&k^m : \\
   &F_1(X, y), \dots, \\
   &F_s(X, y) \text{ have a} \\
   &\text{common zero in } \mathbb{P}^n(k)\}
   \end{aligned}
   $$
   is an algebraic set in $k^m$.
:::

## 직관

쌍곡선 $xy = 1$을 $x$축에 비추면 원점이 빠집니다. $x$가 $0$에 다가갈 때 곡선 위의 점은 무한히 멀리 달아나고, 도착할 점이 없기 때문입니다. 사영공간에는 달아난 점을 받아 줄 무한원점이 있습니다. 그래서 사영공간의 방향으로 비추면 그림자에 구멍이 나지 않습니다. 위상수학에서 콤팩트 공간이 하던 일을 여기서는 사영 다양체가 합니다. 자리스키 위상에서는 준사영 다양체가 모두 콤팩트이므로 콤팩트라는 말로는 이 차이를 나타낼 수 없습니다.

핵심은 (5)입니다. 연립 동차방정식의 계수에 매개변수 $y$가 들어 있을 때, $0$이 아닌 해가 있는 $y$의 조건을 $y$의 다항식으로 적을 수 있다는 말입니다. 익숙한 경우가 하나 있습니다. 미지수와 식의 개수가 같은 연립 일차방정식이 $0$이 아닌 해를 가질 조건은 계수의 행렬식이 $0$이라는 것입니다. 차수가 높아도 사영 영점정리가 문제를 선형대수로 바꾸어 줍니다. 해가 없다는 것은 어떤 $d$차의 단항식이 모두 이 식들의 배수의 합으로 적힌다는 것이고, 이것은 큰 행렬 하나가 전사라는 말입니다.

(3)은 (2)에서 바로 나옵니다. 정칙함수를 사영직선으로 가는 사상으로 보면 상은 닫혀 있고, 무한원점에는 닿지 않습니다. 사영직선의 닫힌집합 가운데 그런 것은 유한집합뿐입니다. 그래서 기약인 사영 다양체를 연구할 때에는 전체에서 정해진 정칙함수로는 모자라고, 일부에서만 정해진 함수를 함께 써야 합니다.

## 증명

:::idea
(5)를 먼저 보인다. 사영 영점정리에 의해 공통 영점이 없다는 것은 어떤 $d \ge 1$에서 $S_d$가 $F_i(X, y)$들이 생성하는 아이디얼에 들어간다는 것이다. $d$마다 이 조건을 $y$의 다항식을 성분으로 갖는 행렬의 소행렬식으로 바꾼다. (1)은 $Y$를 아핀 조각으로 나누어 (5)로 돌리고, (2)는 그래프에 (1)을 쓴다.
:::

:::hint
(5) $d$를 고정하고 $X^\beta F_i(X, y)$($|\beta|$는 $d$에서 $F_i$의 차수를 뺀 것)의 계수를 열로 늘어놓은 행렬을 $A_d(y)$라 합시다. $S_d$의 모든 원소가 $F_i(X, y)$들의 아이디얼에 든다는 것은 $A_d(y)$의 어떤 성질인가요? 그 성질이 깨지는 조건을 소행렬식으로 적어 보세요.
:::

:::hint
(2) $\varphi(X)$를 그래프 $\Gamma_\varphi \subseteq X \times Y$의 사영으로 적어 보세요.
:::

:::hint
(3) $k$를 $\mathbb{P}^1(k)$의 표준 좌표조각으로 보고 (2)를 쓰세요. 상에 들지 않는 점이 하나 있습니다.
:::

:::proof
**5의 증명.** $S = k[X_1, \dots, X_{n+1}]$이고 $S_d$가 [[homogeneous-ideal|동차 아이디얼]]의 것이라 하자. $F_i$의 $X_1, \dots, X_{n+1}$에 대한 차수를 $d_i$라 하자($F_i = 0$이면 $d_i = 0$으로 둔다). $y \in k^m$이면 $F_i(X, y)$는 $d_i$차 동차다항식이다($0$일 수 있다). $I_y = F_1(X, y)S + \cdots + F_s(X, y)S$라 하면 $I_y$는 동차 아이디얼이고(동차 아이디얼의 (2)), $y \in E$인 것은 정확히 $\mathbf{Z}_{\mathbb{P}}(I_y) \ne \emptyset$일 때이다(사영 대수적 집합과 자리스키 위상의 (1)의 (i)). [[projective-nullstellensatz|사영 영점정리]]의 (1)에 의해 이것은 모든 $d \ge 1$에서 $S_d \not\subseteq I_y$라는 말이다. 따라서
$$
E_d = \{y \in k^m : S_d \not\subseteq I_y\}
$$
라 하면 $E$는 모든 $d \ge 1$에 대한 $E_d$의 교집합이고, 각 $E_d$가 대수적 집합임을 보이면 된다(자리스키 위상의 (1)).

$d \ge 1$을 고정하고 $M = \dim_k S_d \ge 1$이라 하자. $I_y$에 속하는 $d$차 동차다항식을 $\sum_{i} G_iF_i(X, y)$로 쓰고 양쪽의 $d$차 동차 부분을 보면, $d_i > d$인 $i$의 항은 $0$이 되고 $d_i \le d$인 $i$에서는 $G_i$를 그 $d - d_i$차 동차 부분으로 바꾸어도 된다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)). 따라서 $I_y \cap S_d$는 $d_i \le d$이고 $|\beta| = d - d_i$인 모든 $(i, \beta)$에 대한 $X^\beta F_i(X, y)$가 생성하는 $S_d$의 부분공간이다. 이런 $(i, \beta)$의 개수를 $L$이라 하자. $L = 0$이면 $I_y \cap S_d = \{0\} \ne S_d$이므로 $E_d = k^m$이다.

$L \ge 1$이라 하자. $S_d$의 기저인 단항식 $M$개를 행의 번호로, $(i, \beta)$를 열의 번호로 하고 $(i, \beta)$ 열에 $X^\beta F_i(X, y)$의 계수를 적은 $M \times L$ 행렬을 $A_d(y)$라 하자. 그 성분은 $F_i$의 $X_1, \dots, X_{n+1}$에 대한 계수이거나 $0$이므로 $y$의 다항식이고, 어느 다항식인지는 $y$와 무관하다. $S_d \subseteq I_y$인 것은 정확히 $A_d(y)$가 정하는 선형사상 $k^L \to k^M$이 전사일 때이다. [[injective-matrices-and-minor-ideals|단사인 행렬과 소행렬식 아이디얼]]의 (2)에 의해 이것은 $\mathfrak{d}_M(A_d(y)) = k$라는 말이다. $L < M$이면 $\mathfrak{d}_M(A_d(y)) = \{0\}$이므로 $E_d = k^m$이다. $L \ge M$이면 이것은 $A_d(y)$의 $M$차 소행렬식 가운데 $0$이 아닌 것이 있다는 말이다([[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 (2)). $M$차 소행렬식은 $y$의 다항식이고 개수가 유한하므로, $E_d$는 이 다항식들의 공통 영점이고 대수적 집합이다.

**1의 증명.** 먼저 $X = \mathbb{P}^n(k)$라 하고 $C$가 $\mathbb{P}^n(k) \times Y$의 닫힌집합, $C'$이 그 둘째 사영에 의한 상이라 하자. $Y$는 아핀 열린집합들의 합집합이므로([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (i)), 공집합이 아닌 아핀 열린집합 $U \subseteq Y$마다 $C' \cap U$가 $U$에서 닫혀 있음을 보이면 된다(사영 대수적 집합과 자리스키 위상의 (5)). $C' \cap U$는 닫힌집합 $C \cap (\mathbb{P}^n(k) \times U)$의 상이다. 대수적 집합 $V \subseteq k^m$으로의 동형사상 $\alpha : U \to V$를 잡으면 항등함수와 $\alpha$의 곱 $\mathbb{P}^n(k) \times U \to \mathbb{P}^n(k) \times V$는 동형사상이다(세그레 매장과 곱의 (3)의 (ii)). 따라서 $Y$가 $k^m$의 대수적 집합 $V$라고 해도 된다. $\mathbb{P}^n(k) \times V$는 $\mathbb{P}^n(k) \times k^m$에서 닫혀 있으므로 $C$도 $\mathbb{P}^n(k) \times k^m$의 닫힌집합이고, 세그레 매장과 곱의 (2)의 (ii)에 의해 $X_1, \dots, X_{n+1}$에 대하여 동차인 유한 개의 다항식 $F_1, \dots, F_s$의 공통 영점이다. $C'$은 이 다항식들에 대한 (5)의 $E$이므로 $k^m$에서 닫혀 있고, $V$에서도 닫혀 있다.

일반의 $X$에서는 $X$를 $\mathbb{P}^n(k)$의 닫힌집합이라 해도 된다. $X \times Y$는 $\mathbb{P}^n(k) \times Y$에서 닫혀 있으므로 $X \times Y$의 닫힌집합은 $\mathbb{P}^n(k) \times Y$의 닫힌집합이고, 앞의 경우에서 그 상은 닫혀 있다. $Y \times X \cong X \times Y$이므로(세그레 매장과 곱의 (3)의 (ii)) 마지막 문장도 성립한다.

**2의 증명.** $C$가 $X$의 닫힌집합이면 $C$도 사영 다양체이다. $\varphi|_C : C \to Y$의 그래프는 $C \times Y$의 닫힌집합이고(세그레 매장과 곱의 (6)의 (ii)) $\varphi(C)$는 그것의 둘째 사영에 의한 상이므로 (1)에 의해 닫혀 있다. $Y \subseteq \mathbb{P}^m(k)$라 하자. $\varphi$를 $X \to \mathbb{P}^m(k)$로 보면 정칙사상이므로(정칙사상의 (1)의 (ii)) 방금 보인 것에 의해 $\varphi(X)$는 $\mathbb{P}^m(k)$의 닫힌집합이고, 따라서 사영 다양체이다. $X'$이 사영 다양체이면 포함사상 $X' \to \mathbb{P}^m(k)$의 상 $X'$은 닫혀 있다. 역은 정의이다.

**3의 증명.** $\varphi$는 정칙사상 $X \to k^1$이고(정칙사상의 (2)), $u_2 : k^1 \to U_2 \subseteq \mathbb{P}^1(k)$와 합성하면 정칙사상 $X \to \mathbb{P}^1(k)$이다. 그 상은 (2)에 의해 닫혀 있고 $[1 : 0]$을 원소로 갖지 않으므로 $\mathbb{P}^1(k)$가 아니다. $\mathbb{P}^1(k)$의 닫힌집합은 유한집합이거나 전체이므로(사영 대수적 집합과 자리스키 위상의 (9)) 상은 유한집합이고, $\varphi(X)$도 유한집합이다. $X$가 기약이면 $\varphi(X)$는 기약이고(기약인 위상공간의 (5)), 유한집합인 기약 부분집합은 한 점 집합이다. 한 점 집합은 $k^1$에서 닫혀 있어서, 점이 둘 이상이면 한 점과 나머지로 나뉘기 때문이다.

**4의 증명.** $Y$가 대수적 집합 $V \subseteq k^m$이라 해도 된다. $X$가 기약이면 정칙사상 $X \to V$의 좌표는 정칙함수이므로 (3)에 의해 상수이다.

$X$가 사영 다양체이면서 아핀이라 하자. $X = \emptyset$이면 유한집합이다. $X \ne \emptyset$이면 $X$는 대수적 집합 $V \subseteq k^m$과 동형이고, $V$의 좌표함수 $m$개는 (3)에 의해 저마다 유한 개의 값만 가지므로 $V$는 유한집합이다. 거꾸로 $X \subseteq \mathbb{P}^m(k)$가 유한집합이면 $X$는 닫혀 있으므로 사영 다양체이다. $X = \{p_1, \dots, p_r\}$의 원소가 $r$개이면 $k$는 무한집합이므로 서로 다른 $c_1, \dots, c_r \in k$가 있다. $X$의 부분집합은 모두 열려 있으므로 $p_i$를 $c_i$로 보내는 함수 $X \to \{c_1, \dots, c_r\} \subseteq k^1$과 그 역함수는 한 점마다 상수이고, 정칙사상의 (1)의 (i), (iii)에 의해 정칙사상이다. 따라서 $X$는 아핀이다. 유한집합이고 기약이면 (3)의 증명의 끝과 같은 까닭으로 한 점이다. $n \ge 1$이면 $\mathbb{P}^n(k)$는 $k^n$의 사본을 품으므로 무한집합이다.
:::

## 예시와 반례

:::example[두 이차방정식이 공통근을 갖는 조건]
$F_1 = X_1^2 + Y_1X_1X_2 + Y_2X_2^2$, $F_2 = X_1^2 + Y_3X_1X_2 + Y_4X_2^2$이라 합시다. $E$는 두 이차식이 $\mathbb{P}^1(k)$에서 공통 영점을 갖는 $y \in k^4$ 전체입니다. $d = 3$이면 $X_1F_1, X_2F_1, X_1F_2, X_2F_2$의 계수를 열로 하는 $4 \times 4$ 행렬
$$
A_3(y) = \begin{pmatrix}
1 & 0 & 1 & 0 \\
y_1 & 1 & y_3 & 1 \\
y_2 & y_1 & y_4 & y_3 \\
0 & y_2 & 0 & y_4
\end{pmatrix}
$$
을 얻습니다. $E$의 점에서는 행렬식이 $0$이어야 합니다. 행렬식을 전개하면
$$
\begin{aligned}
&(y_4 - y_2)^2 \\
&\quad - (y_3 - y_1)(y_1y_4 - y_2y_3)
\end{aligned}
$$
입니다. 예컨대 $y = (-3, 2, -4, 3)$이면 두 이차식은 $(X_1 - X_2)(X_1 - 2X_2)$와 $(X_1 - X_2)(X_1 - 3X_2)$이고, 값은 $1 - (-1)(-9 + 8) = 0$입니다.
:::

:::example[사영공간의 정칙함수]
$\mathcal{O}(\mathbb{P}^n(k)) = k$입니다. $n \ge 1$일 때 $\frac{x_1}{x_2}$은 $x_2 \ne 0$인 열린집합에서 상수가 아닌 정칙함수이므로, $\mathbb{P}^n(k)$ 전체의 정칙함수로 넓혀지지 않습니다. $\mathbb{P}^n(k)$에서 $k^m$으로 가는 정칙사상도 상수함수뿐입니다.
:::

:::counterexample[아핀 다양체의 상]
$H = \mathbf{Z}(XY - 1) \subseteq k^2$에서 $(a, b)$를 $a$로 보내는 정칙사상 $H \to k^1$의 상은 $k^1 - \{0\}$이고 닫혀 있지 않습니다. 상이 열려 있지도 닫혀 있지도 않은 정칙사상 $k^2 \to k^2$도 있습니다([[polynomial-map-examples|다항사상의 예]]의 (3), (4)). (2)에서 $X$가 사영 다양체라는 가정을 뺄 수 없습니다. 같은 까닭으로 둘째 사영 $k^1 \times k^1 \to k^1$은 닫힌 사상이 아닙니다.
:::

:::counterexample[기약이 아닌 사영 다양체]
$X = \{[1 : 0], [0 : 1]\} \subseteq \mathbb{P}^1(k)$ 위에는 값이 $0$과 $1$인 정칙함수가 있습니다. $\mathcal{O}(X)$는 두 점에서의 값으로 정해지는 $2$차원 $k$-대수입니다. (3)에서 $\mathcal{O}(X) = k$라고 하려면 기약 같은 조건이 필요합니다.
:::

:::counterexample[실수 위에서는 상이 닫혀 있지 않을 수 있다]
$\mathbb{P}^1(\mathbb{R})$에서 $[s : t]$를 $[s^2 : t^2]$으로 보내는 함수의 상은 $\{[a : b] : a, b \ge 0\}$입니다. 무한집합이고 $\mathbb{P}^1(\mathbb{R})$ 전체도 아니므로 자리스키 위상에서 닫혀 있지 않습니다. $k$가 대수적으로 닫혀 있다는 가정이 (2)에서 쓰입니다.
:::

## 확인 질문

:::check[(5)에서 s = 0 이면 E 는 무엇인가? F₁ 이 X 를 포함하지 않는 Y₁ 이면?]
$s = 0$이면 조건이 없으므로 $\mathbb{P}^n(k)$의 모든 점이 공통 영점이고 $E = k^m$입니다. $s = 1$이고 $F_1 = Y_1$이면 $X$에 대하여 $0$차 동차이고, $y_1 = 0$이면 모든 점이 영점, $y_1 \ne 0$이면 영점이 없으므로 $E = \{y : y_1 = 0\}$입니다.
:::

:::check[X 가 기약인 사영 다양체이고 φ : X → ℙ¹ 이 정칙사상이면 상은 무엇이 될 수 있는가?]
한 점이거나 $\mathbb{P}^1(k)$ 전체입니다. 상은 닫혀 있고 기약이며, $\mathbb{P}^1(k)$의 닫힌집합은 유한집합과 전체뿐이기 때문입니다.
:::
