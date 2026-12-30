---
title: 사영 영점정리
title_en: Projective Nullstellensatz
aliases: [동차 영점정리, 동차 아이디얼의 영점정리, projective Nullstellensatz, homogeneous Nullstellensatz]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "13A02"]
level: undergrad
summary: 대수적으로 닫힌 체 위에서 동차 아이디얼의 사영공간 안의 공통 영점이 없는 것은 어떤 양의 차수의 동차다항식이 모두 그 아이디얼에 속할 때이다. 그 밖의 경우에 공통 영점의 소멸 아이디얼은 근기이다. 사영공간의 닫힌집합은 하나만 뺀 동차 근기 아이디얼과, 기약인 것은 동차 소 아이디얼과 짝지어진다.
requires: [field, ideal, characteristic-of-a-ring, maximal-and-prime-ideals, radical-of-an-ideal, minimal-prime-ideals, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, algebraically-closed-field, algebraic-set, vanishing-ideal, strong-nullstellensatz-over-an-arbitrary-field, irreducible-topological-space, irreducible-components-of-a-space, projective-space-over-a-field, homogeneous-ideal, projective-algebraic-set]
proof: full
sources:
  - ref: chen-napkin
    loc: "Projective varieties 장, Homogeneous ideals 절, Irrelevant ideal 예와 Homogeneous Nullstellensatz 의 진술과 증명 (tex/alg-geom/proj-var.tex:206–252)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 증명의 줄거리는 출처와 같다: 같은 아이디얼의 아핀공간 안의 영점으로 옮겨 아핀 영점정리를 쓴다. (1)의 셋째 조건은 동차 아이디얼 항목의 (5)로 더한 것이고, (4)의 기약 성분은 아핀일 때의 정리와 같은 방법으로 보인다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "§4.2, Theorem 4.6 과 Theorem 4.7 (p.29)"
    checked: original
    note: "출처의 두 정리는 대수적으로 닫힌 체 위의 standard graded algebra 의 말로 적혀 있다. Theorem 4.6 은 차수가 양수인 동차 원소의 개수가 projective dimension 이하이면 공통 영점이 있다는 것이고, Theorem 4.7 은 정역일 때 모든 점에서 0 인 동차 원소는 0 이라는 것이다. 여기서는 공통 영점이 없을 조건과 소멸 아이디얼을 다항식환의 동차 아이디얼로 적고, 증명은 Napkin 의 줄거리를 따른다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절, irrelevant ideal 에 관한 문장 (p.13)"
    checked: original
    note: "출처는 복소수체 위에서 상수항이 없는 다항식의 아이디얼의 공통 영점이 공집합이라고 적는다. (1)에서 I 가 S_+ 인 경우이고, (3)에서 S_+ 를 빼는 까닭이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n$이 $0$ 이상인 정수이며 $S = k[X_1, \dots, X_{n+1}]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 동차 아이디얼과 $S_d$, $S_+$는 [[homogeneous-ideal|동차 아이디얼]]의 것이고, $\mathbf{Z}_{\mathbb{P}}$, $\operatorname{Van}_{\mathbb{P}}$와 $\mathbb{P}^n(k)$의 위상은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. $\operatorname{rad} I$와 근기 아이디얼은 [[radical-of-an-ideal|아이디얼의 근기]]의 것이다. $I$가 $S$의 동차 아이디얼이라 하자.

1. (공통 영점이 없을 조건) 다음 세 조건은 서로 같다.
   - (가) $\mathbf{Z}_{\mathbb{P}}(I) = \emptyset$이다.
   - (나) $S_+ \subseteq \operatorname{rad} I$이다.
   - (다) $S_d \subseteq I$인 정수 $d \ge 1$이 있다.
2. (소멸 아이디얼) $F \in S$가 차수가 $1$ 이상인 동차다항식이면, $F$가 $\mathbf{Z}_{\mathbb{P}}(I)$의 모든 점에서 $0$인 것은 정확히 $F \in \operatorname{rad} I$일 때이다. $\mathbf{Z}_{\mathbb{P}}(I) \ne \emptyset$이면
   $$
   \operatorname{Van}_{\mathbb{P}}(\mathbf{Z}_{\mathbb{P}}(I)) = \operatorname{rad} I
   $$
   이다.
3. (닫힌집합과 동차 아이디얼) $J$에 $\mathbf{Z}_{\mathbb{P}}(J)$를, $X$에 $\operatorname{Van}_{\mathbb{P}}(X)$를 대응시키는 함수는, $S_+$가 아닌 $S$의 동차 근기 아이디얼 전체와 $\mathbb{P}^n(k)$의 닫힌집합 전체 사이의 서로 역인 전단사이고 포함을 뒤집는다. $S$는 $\emptyset$에 대응한다. 이 전단사는 $S_+$가 아닌 동차 [[maximal-and-prime-ideals|소 아이디얼]] 전체와 [[irreducible-topological-space|기약]]인 닫힌집합 전체를 하나씩 짝짓는다.
4. (기약 성분) $\mathbf{Z}_{\mathbb{P}}(I) \ne \emptyset$이면 $I$ 위의 [[minimal-prime-ideals|극소 소 아이디얼]] $Q$는 모두 $S_+$가 아닌 동차 아이디얼이고, $\mathbf{Z}_{\mathbb{P}}(I)$의 [[irreducible-components-of-a-space|기약 성분]]은 정확히 이런 $Q$에 대한 $\mathbf{Z}_{\mathbb{P}}(Q)$이다. 서로 다른 $Q$는 서로 다른 성분을 준다.
:::

:::english
Let $k$ be an algebraically closed field, let $n$ be an integer with $n \ge 0$, and let $S = k[X_1, \dots, X_{n+1}]$ be the polynomial ring in several variables. Homogeneous ideals, $S_d$ and $S_+$ are those of the item on homogeneous ideals, and $\mathbf{Z}_{\mathbb{P}}$, $\operatorname{Van}_{\mathbb{P}}$ and the topology of $\mathbb{P}^n(k)$ are those of the item on projective algebraic sets. The radical $\operatorname{rad} I$ and radical ideals are those of the item on the radical of an ideal. Let $I$ be a homogeneous ideal of $S$.

1. (When there are no common zeros) The following three conditions are equivalent.
   - (가) $\mathbf{Z}_{\mathbb{P}}(I) = \emptyset$.
   - (나) $S_+ \subseteq \operatorname{rad} I$.
   - (다) $S_d \subseteq I$ for some integer $d \ge 1$.
2. (The vanishing ideal) If $F \in S$ is a homogeneous polynomial of degree at least $1$, then $F$ is $0$ at every point of $\mathbf{Z}_{\mathbb{P}}(I)$ if and only if $F \in \operatorname{rad} I$. If $\mathbf{Z}_{\mathbb{P}}(I) \ne \emptyset$, then
   $$
   \operatorname{Van}_{\mathbb{P}}(\mathbf{Z}_{\mathbb{P}}(I)) = \operatorname{rad} I.
   $$
3. (Closed sets and homogeneous ideals) The maps sending $J$ to $\mathbf{Z}_{\mathbb{P}}(J)$ and $X$ to $\operatorname{Van}_{\mathbb{P}}(X)$ are mutually inverse, inclusion-reversing bijections between the homogeneous radical ideals of $S$ other than $S_+$ and the closed subsets of $\mathbb{P}^n(k)$. The ideal $S$ corresponds to $\emptyset$. Under this bijection the homogeneous prime ideals other than $S_+$ correspond one to one to the irreducible closed subsets.
4. (Irreducible components) If $\mathbf{Z}_{\mathbb{P}}(I) \ne \emptyset$, then every minimal prime ideal $Q$ over $I$ is a homogeneous ideal different from $S_+$, and the irreducible components of $\mathbf{Z}_{\mathbb{P}}(I)$ are exactly the sets $\mathbf{Z}_{\mathbb{P}}(Q)$ for these $Q$. Distinct $Q$ give distinct components.
:::

## 직관

상수가 아닌 동차다항식은 원점에서 늘 $0$입니다. 그래서 $k^{n+1}$에서 그런 다항식들의 공통 영점은 원점과, 원점을 지나는 직선들로 이루어집니다. 그 직선 하나하나가 사영공간의 점입니다. 그래서 사영공간의 물음을 $k^{n+1}$로 옮기면 이미 아는 영점정리를 쓸 수 있습니다.

다른 것은 원점뿐입니다. $k^{n+1}$에서 영점이 원점 하나이면 사영공간에는 점이 없습니다. 원점의 소멸 아이디얼이 $S_+$이므로, 사영공간에서는 $S$와 $S_+$가 똑같이 공집합을 줍니다. 대응에서 $S_+$ 하나를 빼는 까닭입니다.

(1)은 연립방정식의 말로 읽으면 쓸모가 분명합니다. 동차다항식 $F_1, \dots, F_s$가 $0$이 아닌 공통 영점을 갖지 않는다는 것과, 차수가 충분히 큰 단항식이 모두 $F_1a_1 + \cdots + F_sa_s$ 꼴로 쓰인다는 것이 같은 말입니다.

## 증명

:::idea
$I$의 $k^{n+1}$ 안의 공통 영점 $\mathbf{Z}(I)$를 본다. $0$이 아닌 $v$에서는 $v \in \mathbf{Z}(I)$와 $[v] \in \mathbf{Z}_{\mathbb{P}}(I)$가 같은 말이다. 차수가 $1$ 이상인 동차다항식은 원점에서 $0$이므로 원점은 방해가 되지 않는다. 강한 영점정리를 $\mathbf{Z}(I)$에 쓰고, 남는 경우인 $\mathbf{Z}(I) \subseteq \{0\}$을 (1)로 따로 다룬다.
:::

:::hint
$\mathbf{Z}_{\mathbb{P}}(I) = \emptyset$이면 $k^{n+1}$의 부분집합 $\mathbf{Z}(I)$로 가능한 것은 무엇입니까? 부정원 $X_i$는 그 위에서 어떤 값을 갖습니까?
:::

:::hint
(4)에서 $S_+$가 $I$ 위의 극소 소 아이디얼이라면, 다른 극소 소 아이디얼은 어디에 포함됩니까? 동차인 진아이디얼은 모두 $S_+$에 포함됩니다.
:::

:::proof
$\mathbf{Z}(I) \subseteq k^{n+1}$과 $\operatorname{Van}$은 [[algebraic-set|대수적 집합]]과 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다. $v \in k^{n+1} - \{0\}$이면, 사영 대수적 집합과 자리스키 위상의 (1)의 (i)에 의해 $v \in \mathbf{Z}(I)$인 것은 정확히 $[v] \in \mathbf{Z}_{\mathbb{P}}(I)$일 때이다. $k$는 대수적으로 닫혀 있으므로 [[strong-nullstellensatz-over-an-arbitrary-field|아무 체 위의 강한 영점정리]]의 (4)에 의해 $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$이다.

**1의 증명.** (가)를 가정하자. $\mathbf{Z}(I) \subseteq \{0\}$이므로 $X_1, \dots, X_{n+1}$은 $\mathbf{Z}(I)$의 모든 점에서 $0$이다. 따라서 $X_i \in \operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$이고 $S_+ \subseteq \operatorname{rad} I$이다. 거꾸로 (나)이면 사영 대수적 집합과 자리스키 위상의 (1)의 (iii)에 의해
$$
\mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(\operatorname{rad} I) \subseteq \mathbf{Z}_{\mathbb{P}}(S_+) = \emptyset
$$
이다. (나)와 (다)가 같다는 것은 동차 아이디얼의 (5)의 (ii)이다.

**2의 증명.** $F$가 차수가 $1$ 이상인 동차다항식이면 $F(0) = 0$이다. 따라서 $F$가 $\mathbf{Z}_{\mathbb{P}}(I)$의 모든 점에서 $0$이면 $\mathbf{Z}(I)$의 모든 점에서 $0$이고 $F \in \operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$이다. 거꾸로 $F \in \operatorname{rad} I$이면 $\mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(\operatorname{rad} I)$의 모든 점에서 $F$는 $0$이다.

$X = \mathbf{Z}_{\mathbb{P}}(I) \ne \emptyset$이라 하자. 사영 대수적 집합과 자리스키 위상의 (3)의 (i)에 의해 $\operatorname{Van}_{\mathbb{P}}(X)$는 $S_+$에 포함되는 동차 아이디얼이다. $1 \in \operatorname{rad} I$이면 $1 \in I$이고 $X = \emptyset$이므로, $\operatorname{rad} I$는 진아이디얼이다. $\operatorname{rad} I$는 동차 아이디얼이므로(동차 아이디얼의 (3)) 이것도 $S_+$에 포함된다(동차 아이디얼의 (5)의 (i)). 그러므로 두 아이디얼에 속하는 $0$이 아닌 동차다항식은 차수가 $1$ 이상이고, 앞 문단에 의해 두 아이디얼은 같은 동차다항식을 원소로 갖는다. 동차 아이디얼의 원소는 그 아이디얼에 속하는 동차다항식의 합이므로 둘은 같다.

**3의 증명.** $J$가 $S_+$가 아닌 동차 근기 아이디얼이라 하자. $\mathbf{Z}_{\mathbb{P}}(J) \ne \emptyset$이면 (2)에 의해 $\operatorname{Van}_{\mathbb{P}}(\mathbf{Z}_{\mathbb{P}}(J)) = \operatorname{rad} J = J$이다. $\mathbf{Z}_{\mathbb{P}}(J) = \emptyset$이면 (1)에 의해 $S_+ \subseteq \operatorname{rad} J = J$이고, $S_+$는 극대 아이디얼이며 $J \ne S_+$이므로 $J = S = \operatorname{Van}_{\mathbb{P}}(\emptyset)$이다. 거꾸로 $X$가 닫힌집합이면 $\operatorname{Van}_{\mathbb{P}}(X)$는 동차 근기 아이디얼이고 $\mathbf{Z}_{\mathbb{P}}(\operatorname{Van}_{\mathbb{P}}(X)) = X$이다(사영 대수적 집합과 자리스키 위상의 (3)의 (i), (iii)). $\operatorname{Van}_{\mathbb{P}}(X) = S_+$이면 $X = \mathbf{Z}_{\mathbb{P}}(S_+) = \emptyset$인데 $\operatorname{Van}_{\mathbb{P}}(\emptyset) = S$이므로 모순이다. 따라서 $\operatorname{Van}_{\mathbb{P}}(X) \ne S_+$이고, 두 함수는 서로 역이다. 포함을 뒤집는 것은 같은 항목의 (1)의 (iii)과 (3)의 (i)이다. 소 아이디얼은 근기 아이디얼이고(아이디얼의 근기의 (4)), $X$가 기약인 것은 정확히 $\operatorname{Van}_{\mathbb{P}}(X)$가 소 아이디얼일 때이므로(사영 대수적 집합과 자리스키 위상의 (3)의 (iv)) 마지막 문장이 성립한다.

**4의 증명.** $\mathbf{Z}_{\mathbb{P}}(S) = \emptyset$이므로 $I$는 진아이디얼이다. $I$ 위의 극소 소 아이디얼은 하나 이상 있고 유한 개이며([[minimal-prime-ideals|극소 소 아이디얼]]의 (2)), 모두 동차이다(동차 아이디얼의 (4)의 (iii)). 이들을 $Q_1, \dots, Q_r$이라 하자. 모두 $S_+$에 포함되므로, $S_+$가 그 가운데 하나이면 극소라는 것에서 $r = 1$이고 $\operatorname{rad} I = Q_1 = S_+$이다(극소 소 아이디얼의 (3)). 이것은 (1)에 어긋난다. 따라서 $S_+$는 그 가운데 없고, (3)에 의해 $\mathbf{Z}_{\mathbb{P}}(Q_1), \dots, \mathbf{Z}_{\mathbb{P}}(Q_r)$은 기약인 닫힌집합이다. $\operatorname{rad} I = Q_1 \cap \cdots \cap Q_r$이므로 사영 대수적 집합과 자리스키 위상의 (1)의 (iii)에 의해
$$
\mathbf{Z}_{\mathbb{P}}(I) = \mathbf{Z}_{\mathbb{P}}(Q_1) \cup \cdots \cup \mathbf{Z}_{\mathbb{P}}(Q_r)
$$
이다. $\mathbf{Z}_{\mathbb{P}}(Q_i) \subseteq \mathbf{Z}_{\mathbb{P}}(Q_j)$이면 (3)에 의해 $Q_j \subseteq Q_i$이고, $Q_i$가 극소이므로 $i = j$이다. [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)에 의해 이들은 $\mathbf{Z}_{\mathbb{P}}(I)$의 기약 성분이고 서로 다르다.
:::

## 예시와 반례

:::example[공통 영점이 없는 세 이차식]
$k$의 [[characteristic-of-a-ring|표수]]가 $2$가 아니라 하고 $S = k[X_1, X_2, X_3]$에서 $F_1 = X_1^2 - X_2X_3$, $F_2 = X_2^2 - X_1X_3$, $F_3 = X_1X_2 + X_3^2$을 봅시다. 공통 영점 $(x, y, z)$에서 $xyz$를 셋으로 계산하면 $x^3 = xyz$, $y^3 = xyz$, $z^3 = -xyz$입니다. $xyz = c$라 하면 $c^3 = (xyz)^3 = x^3y^3z^3 = -c^3$이므로 $2c^3 = 0$, 곧 $c = 0$이고 $x = y = z = 0$입니다. 사영평면에 공통 영점이 없으므로 (1)에 의해, 차수가 충분히 큰 단항식은 모두 $F_1a_1 + F_2a_2 + F_3a_3$ 꼴입니다.
:::

:::example[근기를 거쳐 성분 찾기]
$k[X_1, X_2, X_3]$에서 $I = X_1^2S + X_1X_2S$라 합시다. $\operatorname{rad} I = X_1S$이고 $I$ 위의 극소 소 아이디얼은 $X_1S$ 하나이므로 $\mathbf{Z}_{\mathbb{P}}(I)$는 직선 $\mathbf{Z}_{\mathbb{P}}(X_1)$ 하나입니다. $X_1 \notin I$이므로 소멸 아이디얼은 $I$보다 큽니다.
:::

:::counterexample[실수 위의 두 제곱의 합]
$k = \mathbb{R}$, $n = 1$이고 $I = (X_1^2 + X_2^2)S$라 합시다. $\mathbf{Z}_{\mathbb{P}}(I) = \emptyset$이지만, $X_1^2 + X_2^2$은 실수 위에서 일차식의 곱이 아니므로 기약원이고 $I$는 소 아이디얼입니다. $\operatorname{rad} I = I$이고 $X_1 \notin I$이므로 (1)의 (가)는 참이고 (나)는 거짓입니다. $k$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$n = 0$이면 (3)의 대응은 무엇입니까?]
$S = k[X_1]$의 동차 근기 아이디얼은 $\{0\}$, $S_+ = X_1S$, $S$입니다. $\mathbb{P}^0(k)$는 한 점이고 닫힌집합은 $\emptyset$과 전체입니다. $\{0\}$이 전체에, $S$가 $\emptyset$에 대응하고 $S_+$는 빠집니다.
:::

:::check[$I$가 동차 아이디얼이고 $\mathbf{Z}_{\mathbb{P}}(I) = \emptyset$이면 $\operatorname{rad} I$로 가능한 것은 무엇입니까? 이때 (2)의 뒤 문장은 왜 성립하지 않을 수 있습니까?]
$S_+ \subseteq \operatorname{rad} I$이고 $S_+$는 극대 아이디얼이므로 $S_+$이거나 $S$입니다. $\operatorname{Van}_{\mathbb{P}}(\emptyset) = S$이므로 $\operatorname{rad} I = S_+$이면 등식이 깨집니다. 예를 들어 $I = S_+$가 그렇습니다.
:::
