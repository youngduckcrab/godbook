---
title: 동차 아이디얼
title_en: Homogeneous Ideal
aliases: [등급 아이디얼, homogeneous ideal, graded ideal, irrelevant ideal]
kind: definition
field: ring-theory
msc: ["13A02", "14A05"]
level: undergrad
summary: 다항식을 원소로 가지면 그 동차 부분도 모두 원소로 갖는 다항식환의 아이디얼이 동차 아이디얼이다. 유한 개의 동차다항식이 생성하는 것과 같고, 합, 곱, 교집합, 근기도 동차이다. 소 아이디얼인지는 동차다항식만으로 알 수 있고, 동차 아이디얼 위의 극소 소 아이디얼은 동차이다. 동차 아이디얼로 나눈 환은 차수마다 유한차원인 조각으로 나뉜다.
requires: [set, finite-set, function, strong-induction, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, quotient-ring, maximal-and-prime-ideals, product-of-ideals, radical-of-an-ideal, exponent-vectors, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, polynomials-vanishing-everywhere-in-several-variables, maximal-condition-on-submodules, finitely-generated-algebra, minimal-prime-ideals, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, binomial-coefficient, number-of-multisets, quotient-by-two-coprime-forms]
sources:
  - ref: chen-napkin
    loc: "Projective varieties 장, Graded rings 절, tex/alg-geom/proj-var.tex:24–27, 48–84"
    checked: original
    note: "출처는 ℂ 위의 다항식환에서, 유한 개의 동차다항식이 생성하는 아이디얼을 동차 아이디얼이라 정하고, 아이디얼이 차수마다의 조각의 합이라는 정의도 쓰인다고 적는다. 이 항목은 아무 체 위에서 동차 부분에 닫혀 있다는 것으로 정하고 (2)에서 두 뜻이 같음을 보인다. (3)은 출처의 remark 이고, (6)은 등급환의 몫에 관한 보조정리를 다항식환에서 적은 것이다. 출처는 'we omit their proofs here' 라고 적고 증명을 싣지 않는다. 예 '차수마다 세어 보기'의 아이디얼은 출처의 예이다. 24–27줄은 차수가 양수인 동차 원소가 생성하는 아이디얼을 irrelevant ideal 이라 부르고, 다항식환에서는 (5)의 S_+ 이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절의 끝부분, 동차 아이디얼의 정의와 상수항이 없는 다항식의 아이디얼 (p.12–13)"
    checked: original
    note: "출처는 이 항목처럼 동차 부분에 닫혀 있다는 것으로 정하고, 동차인 생성원이 있다는 것과 같다고 적는다. p.13 의 'irrelevant ideal' 이 (5)의 아이디얼이다."
  - ref: stacks-project-algebra
    loc: "절 Proj of a graded ring(태그 00JM), algebra.tex:13376–13387; Lemma 00JT, algebra.tex:13657–13674; Lemma 00JU, algebra.tex:13676–13690"
    checked: original
    note: "출처는 일반의 등급환에서 다룬다. 13384–13387 은 동차 아이디얼이 소 아이디얼인지 동차 원소만으로 알아볼 수 있다는 것을 증명 없이 적은 것이고 (4)의 (i)이 그것이다. (4)의 (ii)와 (iii)은 두 보조정리를 다항식환에서 적은 것이다. (iii)에서 출처는 S/I 로 옮겨 첫째 주장을 쓰고, 이 항목은 옮기지 않고 바로 보인다. 13376–13384 는 동차 아이디얼의 뜻을 서로 같은 조건으로 적고, (2)가 다항식환에서 그것에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $S = k[X_1, \dots, X_{n+1}]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 전체 차수 $\operatorname{tdeg} f$, $d$차 동차 부분 $f_{(d)}$, 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다. 영다항식은 모든 $d$에서 $d$차 동차다항식이다. $d \ge 0$일 때 $d$차 동차다항식 전체의 집합을 $S_d$로 쓴다. $n = 2$이면 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 환]]의 $S_d$와 같다. 대칭군을 나타내는 글자가 아니다.

**동차 아이디얼.** $S$의 [[ideal|아이디얼]] $I$가 **동차 아이디얼**(homogeneous ideal)인 것은 정확히, 모든 $f \in I$와 모든 정수 $d \ge 0$에서 $f_{(d)} \in I$일 때이다. $\{0\}$과 $S$는 동차 아이디얼이다.

다음이 성립한다. $I$와 $J$는 $S$의 아이디얼이다.

1. (차수마다의 조각) $S_d$는 $S$의 부분공간이고, 전체 차수가 $d$인 단항식을 한 번씩 늘어놓은 열이 그 기저이다. $\dim_k S_d = C(n + d, n)$이고, 여기서 $C$는 [[binomial-coefficient|이항계수]]이다.
2. (생성원) 다음 세 조건은 서로 같다.
   - (가) $I$는 동차 아이디얼이다.
   - (나) $I$의 모든 원소는 $a_1h_1 + \cdots + a_sh_s$ 꼴이다. 여기서 $s \ge 0$이고, $a_j \in S$이며, $h_j$는 $I$에 속하는 동차다항식이다.
   - (다) $I$는 유한 개의 동차다항식으로 [[ideal-generated-by-finitely-many-elements|생성된다]].
3. (연산) $I$와 $J$가 동차 아이디얼이면 $I + J$, $IJ$, $I \cap J$, $\operatorname{rad} I$도 동차 아이디얼이다.
4. (소 아이디얼)
   - (i) $I$가 동차인 진아이디얼이라 하자. $I$가 [[maximal-and-prime-ideals|소 아이디얼]]인 것은 정확히, $fg \in I$인 모든 동차다항식 $f$, $g$에서 $f \in I$이거나 $g \in I$일 때이다.
   - (ii) $P$가 $S$의 소 아이디얼이면, 모든 $d \ge 0$에서 $f_{(d)} \in P$인 $f \in S$ 전체의 집합은 동차 아이디얼이고 소 아이디얼이다. 이것은 $P$에 포함되고, $P$에 포함되는 모든 동차 아이디얼을 포함한다.
   - (iii) $I$가 동차인 진아이디얼이면 $I$ 위의 [[minimal-prime-ideals|극소 소 아이디얼]]은 모두 동차 아이디얼이다.
5. (상수항이 없는 다항식의 아이디얼) $S_+ = X_1S + \cdots + X_{n+1}S$라 하자.
   - (i) $S_+ = \{f \in S : f_{(0)} = 0\}$이고, $S_+$는 동차 아이디얼이면서 극대 아이디얼이다. 동차인 진아이디얼은 모두 $S_+$에 포함된다.
   - (ii) $I$가 동차 아이디얼이면, $S_+ \subseteq \operatorname{rad} I$인 것은 정확히 $S_d \subseteq I$인 $d \ge 1$이 있을 때이다. $S_d \subseteq I$이면 $e \ge d$인 모든 $e$에서 $S_e \subseteq I$이다.
6. (몫환의 조각) $I$가 동차인 진아이디얼이고 $A = S/I$라 하자. $d \ge 0$마다 $A_d = \{f + I : f \in S_d\}$라 하자.
   - (i) $A_d$는 $A$의 유한차원 부분공간이고 $\dim_k A_d = \dim_k S_d - \dim_k(I \cap S_d)$이다. $\dim_k A_0 = 1$이다. $a \in A_d$, $b \in A_e$이면 $ab \in A_{d+e}$이다.
   - (ii) 모든 $a \in A$는 $N \ge 0$과 $a_d \in A_d$로 $a = a_0 + a_1 + \cdots + a_N$으로 쓸 수 있다. $a_d \in A_d$이고 $a_0 + a_1 + \cdots + a_N = 0$이면 모든 $a_d = 0$이다.
7. (좌표를 상수배하기) $c \in k$이고 $f \in S$일 때 모든 $X_i$에 $cX_i$를 [[substitution-in-several-variables|대입]]한 다항식을 $f(cX)$로 쓰자. $f(cX)$의 $d$차 동차 부분은 $c^df_{(d)}$이다. $I$가 동차 아이디얼이면 모든 $f \in I$와 $c \in k$에서 $f(cX) \in I$이다. $k$가 [[finite-set|무한집합]]이고 모든 $f \in I$와 $0$이 아닌 모든 $c \in k$에서 $f(cX) \in I$이면 $I$는 동차 아이디얼이다.
:::

:::english
Let $k$ be a field, $n \ge 0$ an integer, and let $S = k[X_1, \dots, X_{n+1}]$ be the polynomial ring in several variables. The total degree $\operatorname{tdeg} f$, the homogeneous component $f_{(d)}$ of degree $d$, and homogeneous polynomials are as in total degree and homogeneous polynomials. The zero polynomial is homogeneous of degree $d$ for every $d$. For $d \ge 0$ the set of all homogeneous polynomials of degree $d$ is written $S_d$. If $n = 2$, this is the $S_d$ of the quotient by two coprime forms. It does not denote a symmetric group.

**Homogeneous ideals.** An ideal $I$ of $S$ is a **homogeneous ideal** exactly when $f_{(d)} \in I$ for all $f \in I$ and all integers $d \ge 0$. $\{0\}$ and $S$ are homogeneous ideals.

The following hold. Here $I$ and $J$ are ideals of $S$.

1. (The pieces in each degree) $S_d$ is a subspace of $S$, and the sequence listing each monomial of total degree $d$ once is a basis of it. We have $\dim_k S_d = C(n + d, n)$, where $C$ is the binomial coefficient.
2. (Generators) The following three conditions are equivalent.
   - (a) $I$ is a homogeneous ideal.
   - (b) Every element of $I$ has the form $a_1h_1 + \cdots + a_sh_s$, where $s \ge 0$, $a_j \in S$, and the $h_j$ are homogeneous polynomials belonging to $I$.
   - (c) $I$ is generated by finitely many homogeneous polynomials.
3. (Operations) If $I$ and $J$ are homogeneous ideals, so are $I + J$, $IJ$, $I \cap J$ and $\operatorname{rad} I$.
4. (Prime ideals)
   - (i) Let $I$ be a homogeneous proper ideal. Then $I$ is a prime ideal exactly when, for all homogeneous polynomials $f$, $g$ with $fg \in I$, we have $f \in I$ or $g \in I$.
   - (ii) If $P$ is a prime ideal of $S$, the set of all $f \in S$ with $f_{(d)} \in P$ for every $d \ge 0$ is a homogeneous ideal and a prime ideal. It is contained in $P$ and contains every homogeneous ideal contained in $P$.
   - (iii) If $I$ is a homogeneous proper ideal, all minimal prime ideals over $I$ are homogeneous ideals.
5. (The ideal of polynomials without constant term) Let $S_+ = X_1S + \cdots + X_{n+1}S$.
   - (i) $S_+ = \{f \in S : f_{(0)} = 0\}$, and $S_+$ is both a homogeneous ideal and a maximal ideal. Every homogeneous proper ideal is contained in $S_+$.
   - (ii) If $I$ is a homogeneous ideal, then $S_+ \subseteq \operatorname{rad} I$ exactly when there is $d \ge 1$ with $S_d \subseteq I$. If $S_d \subseteq I$, then $S_e \subseteq I$ for every $e \ge d$.
6. (The pieces of the quotient ring) Let $I$ be a homogeneous proper ideal and $A = S/I$. For each $d \ge 0$ let $A_d = \{f + I : f \in S_d\}$.
   - (i) $A_d$ is a finite-dimensional subspace of $A$ and $\dim_k A_d = \dim_k S_d - \dim_k(I \cap S_d)$. We have $\dim_k A_0 = 1$. If $a \in A_d$ and $b \in A_e$, then $ab \in A_{d+e}$.
   - (ii) Every $a \in A$ can be written as $a = a_0 + a_1 + \cdots + a_N$ with $N \ge 0$ and $a_d \in A_d$. If $a_d \in A_d$ and $a_0 + a_1 + \cdots + a_N = 0$, then all $a_d = 0$.
7. (Scaling the coordinates) For $c \in k$ and $f \in S$ write $f(cX)$ for the polynomial obtained by substituting $cX_i$ for every $X_i$. The homogeneous component of degree $d$ of $f(cX)$ is $c^df_{(d)}$. If $I$ is a homogeneous ideal, then $f(cX) \in I$ for all $f \in I$ and $c \in k$. If $k$ is infinite and $f(cX) \in I$ for all $f \in I$ and all nonzero $c \in k$, then $I$ is a homogeneous ideal.
:::

## 직관

사영공간의 점에서는 다항식의 값이 대표에 따라 달라질 수 있지만, 동차다항식이라면 값이 $0$인지는 정해집니다. 그래서 사영공간의 도형은 동차다항식의 공통 영점으로 적습니다. 그런 도형의 식을 모두 모은 아이디얼에는 한 가지 성질이 있습니다. 여러 차수가 섞인 다항식이 들어 있으면 차수마다 떼어 낸 조각도 하나하나 들어 있습니다. 동차 아이디얼은 이 성질을 정의로 삼은 것입니다.

$X^2 + Y^3$이 원소인 동차 아이디얼에는 $X^2$과 $Y^3$이 따로 들어 있습니다. 식 하나가 사실은 식 두 개인 셈입니다. 그래서 동차 아이디얼은 차수마다 따로 살필 수 있습니다. 원소인지 묻는 일도, 나머지를 세는 일도 $S_d$라는 유한차원 공간 안의 선형대수가 됩니다. (6)은 몫환까지 그렇게 층층이 나뉜다는 말입니다.

증명에서 되풀이해 쓰는 생각은 하나입니다. 섞인 다항식에서 가장 높은 차수의 조각을 봅니다. 곱의 가장 높은 조각은 가장 높은 조각끼리의 곱이므로, 소 아이디얼이나 근기처럼 곱으로 정한 것을 묻는 일이 동차다항식에 대한 물음으로 바뀝니다.

:::remark[(1)–(7)의 증명]
전체 차수와 동차다항식의 (2)에 의해 $(f + g)_{(d)} = f_{(d)} + g_{(d)}$이고 $(fg)_{(d)} = \sum_{i=0}^{d} f_{(i)}g_{(d-i)}$이다. 특히 $h$가 $e$차 동차다항식이면 $(ah)_{(d)}$는 $d \ge e$일 때 $a_{(d-e)}h$이고 $d < e$일 때 $0$이다. 또 $f \ne 0$이면 $f$는 $0 \le d \le \operatorname{tdeg} f$인 $f_{(d)}$의 합이다(같은 항목의 (1)). 영다항식의 동차 부분은 모두 $0$이고 $S$는 모든 다항식을 원소로 가지므로 $\{0\}$과 $S$는 동차 아이디얼이다.

**1.** $d$차 동차다항식의 합과 상수배는 $d$차 동차다항식이므로 $S_d$는 부분공간이다. 서로 다른 단항식의 열은 일차독립이고, $f \in S_d$는 $|\alpha| = d$인 $X^\alpha$의 일차결합이다(여러 변수의 다항식환의 (8)과 (5)의 (ii)). 이런 $\alpha$는 합이 $d$인 $0$ 이상인 정수의 길이 $n + 1$인 열이고, [[number-of-multisets|중복집합의 개수]]의 (1)에 의해 $C(d + n, n)$개이다.

**2.** (가) ⇒ (다): $S$는 [[maximal-condition-on-submodules|극대 조건]]을 가지므로([[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (4)) 극대 조건의 (1)에 의해 $I$는 유한 개의 $f_1, \dots, f_m$으로 생성된다. $0$이 아닌 $f_j$의 동차 부분을 모두 늘어놓은 유한 열은 (가)에 의해 $I$의 원소로 이루어지고, $f_j$는 그 합이므로 이 열은 $I$를 생성한다. (다) ⇒ (나): 생성원으로 $h_j$를 잡는다. (나) ⇒ (가): $f = a_1h_1 + \cdots + a_sh_s$이고 $h_j$가 $e_j$차 동차다항식이면, $f_{(d)}$는 $d \ge e_j$인 $j$에 대한 $(a_j)_{(d-e_j)}h_j$의 합이므로 $I$에 속한다.

**3.** 합은 $(f + g)_{(d)} = f_{(d)} + g_{(d)}$에서, 교집합은 정의에서 나온다. $f \in I$, $g \in J$이면 $(fg)_{(d)} = \sum_{i=0}^{d} f_{(i)}g_{(d-i)} \in IJ$이다. $IJ$의 원소는 이런 $fg$의 유한 합이므로 $IJ$도 동차이다.

$f \in \operatorname{rad} I$의 동차 부분이 모두 $\operatorname{rad} I$에 속함을 $\operatorname{tdeg} f$에 관한 [[strong-induction|강한 귀납법]]으로 보이자. $f = 0$이면 분명하다. $f \ne 0$이고 $N = \operatorname{tdeg} f$, $f^m \in I$, $m \ge 1$이라 하자. $S$는 [[integral-domain|정역]]이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) 전체 차수와 동차다항식의 (3)의 (iii)을 되풀이해 쓰면 $f^m$의 $mN$차 동차 부분은 $(f_{(N)})^m$이다. $I$가 동차이므로 $(f_{(N)})^m \in I$이고 $f_{(N)} \in \operatorname{rad} I$이다. $\operatorname{rad} I$는 아이디얼이므로([[radical-of-an-ideal|아이디얼의 근기]]의 (1)) $g = f - f_{(N)} \in \operatorname{rad} I$이고, $g$는 $0$이거나 전체 차수가 $N$보다 작다. 귀납 가정에 의해 $g$의 동차 부분은 모두 $\operatorname{rad} I$에 속한다. $d \ne N$이면 $f_{(d)} = g_{(d)}$이므로 $f$에서도 그렇다.

**4.** (i) 소 아이디얼이면 조건이 성립한다. 거꾸로 조건이 성립한다고 하고 $f, g \notin I$라 하자. $f$는 그 동차 부분의 합이므로 $f_{(d)} \notin I$인 $d$가 있고, 그런 $d$는 $\operatorname{tdeg} f$ 이하이다. 그 가운데 가장 큰 것을 $a$라 하자. $g$에서 같은 방법으로 $b$를 정한다. $(fg)_{(a+b)}$는 $i + j = a + b$인 $f_{(i)}g_{(j)}$의 합이다. $i > a$이면 $f_{(i)} \in I$이고, $i < a$이면 $j > b$이므로 $g_{(j)} \in I$이다. 따라서 $fg \in I$라면 $(fg)_{(a+b)} \in I$이므로 $f_{(a)}g_{(b)} \in I$이고, 조건에 의해 $f_{(a)} \in I$이거나 $g_{(b)} \in I$가 되어 모순이다. 그러므로 $fg \notin I$이다.

(ii) 그 집합을 $Q$라 하자. $0 \in Q$이고, $f, g \in Q$, $a \in S$이면 $(f - g)_{(d)} = f_{(d)} - g_{(d)}$와 $(af)_{(d)} = \sum_{i=0}^{d} a_{(i)}f_{(d-i)}$는 $P$에 속하므로 $Q$는 아이디얼이다. $f$는 그 동차 부분의 합이므로 $Q \subseteq P$이고, 특히 $Q$는 진아이디얼이다. 동차다항식 $h$에 대하여 $h \in Q$인 것은 정확히 $h \in P$일 때이다. $h$의 동차 부분은 $h$와 $0$뿐이기 때문이다. 그래서 $f \in Q$이면 $f_{(d)} \in Q$이고 $Q$는 동차이다. 동차다항식 $f$, $g$에서 $fg \in Q$이면 $fg \in P$이므로 $f \in P$이거나 $g \in P$이고, 따라서 $f \in Q$이거나 $g \in Q$이다. (i)에 의해 $Q$는 소 아이디얼이다. $I \subseteq P$가 동차 아이디얼이면 $f \in I$의 동차 부분은 모두 $I \subseteq P$에 속하므로 $I \subseteq Q$이다.

(iii) $P$가 $I$ 위의 극소 소 아이디얼이고 $Q$가 (ii)에서 $P$로 만든 아이디얼이면 $I \subseteq Q \subseteq P$이고 $Q$는 소 아이디얼이다. $P$가 극소이므로 $Q = P$이다.

**5.** (i) $X_ig$의 상수항은 $0$이고, 상수항이 $0$인 다항식의 항은 모두 어떤 $X_i$로 나누어떨어지므로 두 집합은 같다. (2)에 의해 $S_+$는 동차이다. $f$를 $f_{(0)}$으로 보내는 함수는 $S$에서 $k$로 가는 전사인 환 준동형이고 핵이 $S_+$이므로 $S/S_+$는 체 $k$와 동형이고, $S_+$는 극대 아이디얼이다(극대 아이디얼과 소 아이디얼의 (2)). $I$가 동차인 진아이디얼이고 $f \in I$이면 상수 $f_{(0)}$이 $I$에 속하므로 $f_{(0)} = 0$이다. $0$이 아닌 상수는 가역원이기 때문이다.

(ii) $S_+ \subseteq \operatorname{rad} I$이면 $i$마다 $X_i^{m_i} \in I$인 $m_i \ge 1$이 있다. $m$을 $m_1, \dots, m_{n+1}$의 최댓값이라 하고 $d = (n + 1)m$이라 하자. $|\alpha| = d$이면 $\alpha_i \ge m$인 $i$가 있으므로 $X^\alpha \in I$이고, (1)에 의해 $S_d \subseteq I$이다. 거꾸로 $S_d \subseteq I$, $d \ge 1$이면 $X_i^d \in I$이므로 모든 $X_i$가 $\operatorname{rad} I$에 속한다. $e \ge d$이고 $|\alpha| = e$이면 $\beta \le \alpha$, $|\beta| = d$인 지수 벡터 $\beta$가 있고([[exponent-vectors|지수 벡터]]의 (4)의 (iv)를 $e - d$번 쓴다) $X^\alpha = X^{\alpha-\beta}X^\beta \in I$이다.

**6.** (i) $f$를 $f + I$로 보내는 함수 $S_d \to A$는 선형사상이고 그 상은 $A_d$, 핵은 $I \cap S_d$이다. $S_d$가 유한차원이므로 [[rank-nullity-over-a-field|차원 정리]]의 (1)과 (2)의 (i)에서 첫 문장이 나온다. $S_0 = k$이고 $I$가 진아이디얼이므로 $I \cap S_0 = \{0\}$이다. $f \in S_d$, $g \in S_e$이면 $fg \in S_{d+e}$이다. (ii) $a = f + I$이면 $a$는 $f_{(d)} + I$의 합이다. $a_d = h_d + I$, $h_d \in S_d$이고 합이 $0$이면 $h = h_0 + \cdots + h_N \in I$이다. 전체 차수와 동차다항식의 (1)에 의해 $h_{(d)} = h_d$이고 $I$가 동차이므로 $h_d \in I$이다.

**7.** $X^\alpha$에 $cX_i$를 대입하면 $c^{|\alpha|}X^\alpha$이므로 $f(cX)$의 $d$차 동차 부분은 $c^df_{(d)}$이다. $I$가 동차이고 $f \in I$이면 $f(cX)$는 $c^df_{(d)} \in I$의 합이다.

$k$가 무한집합이고 뒤의 조건이 성립한다고 하자. $f \in I$이면 모든 $f_{(d)} \in I$임을 $\operatorname{tdeg} f$에 관한 강한 귀납법으로 보이자. $f = 0$이거나 $\operatorname{tdeg} f = 0$이면 분명하다. $N = \operatorname{tdeg} f \ge 1$이라 하자. $N$개의 다항식 $T^N - T^d$($0 \le d < N$)와 $T$의 곱은 $0$이 아닌 $k[T]$의 원소이므로, [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)을 부정원이 하나일 때 쓰면 $c \ne 0$이고 $0 \le d < N$인 모든 $d$에서 $c^N \ne c^d$인 $c \in k$가 있다. $g = f(cX) - c^Nf \in I$라 하면 $g_{(d)} = (c^d - c^N)f_{(d)}$이다. $g_{(N)} = 0$이므로 $g$는 $0$이거나 전체 차수가 $N$보다 작다. 귀납 가정에 의해 모든 $g_{(d)} \in I$이고, $d < N$이면 $c^d - c^N \ne 0$이므로 $f_{(d)} \in I$이다. 남은 $f_{(N)}$은 $f$에서 이들을 뺀 것이므로 $I$에 속한다.
:::

## 예시와 반례

:::example[생성원이 동차가 아니어도 동차일 수 있다]
$I$가 $X + Y^2$과 $Y^2$으로 생성된 $k[X, Y]$의 아이디얼이라 합시다. 첫 생성원은 동차다항식이 아니지만 $X = (X + Y^2) - Y^2$이므로 $I = XS + Y^2S$이고, (2)에 의해 동차 아이디얼입니다. 생성원 하나하나가 아니라 동차인 생성원을 고를 수 있는지가 중요합니다.
:::

:::example[차수마다 세어 보기]
$S = k[X, Y]$이고 $I = X^3S + Y^2S$라 합시다. $S/I$의 $0$차, $1$차, $2$차, $3$차 조각의 차원은 차례로 $1, 2, 2, 1$입니다. $X^3$으로도 $Y^2$으로도 나누어떨어지지 않는 단항식 $1$; $X, Y$; $X^2, XY$; $X^2Y$의 잉여류가 기저입니다. $4$차부터는 $S_d \subseteq I$이므로 조각이 $\{0\}$입니다. (5)의 (ii)대로 $\operatorname{rad} I = S_+$이고, $S/I$ 전체는 $6$차원입니다.
:::

:::example[동차가 아닌 소 아이디얼에서 동차인 것 만들기]
$S = k[X, Y]$에서 $P$가 점 $(1, 1)$에서 값이 $0$인 다항식 전체의 아이디얼 $(X - 1)S + (Y - 1)S$라 합시다. (4)의 (ii)가 $P$에서 만드는 아이디얼은 $(X - Y)S$입니다. $h$가 $d$차 동차다항식이고 $h(1, 1) = 0$이면 $h(T, T) = h(1, 1)T^d = 0$이고, $X$에 $Y$를 대입해 $0$이 되므로 $X - Y$가 $h$를 나눕니다. 거꾸로 $X - Y$의 배수의 동차 부분은 모두 $(1, 1)$에서 $0$입니다. 점 하나의 식을 원점을 지나는 직선의 식으로 바꾼 것입니다.
:::

:::counterexample[동차 부분이 빠진 아이디얼]
$I = (X - 1)S \subseteq k[X, Y]$는 동차 아이디얼이 아닙니다. $X - 1$의 $0$차 부분 $-1$이 $I$에 들면 $I = S$이어야 하지만, $I$의 원소는 $(1, 0)$에서 모두 $0$입니다. $(Y - X^2)S$도 동차가 아닙니다. $0$이 아닌 원소의 전체 차수가 모두 $2$ 이상이므로 $1$차 부분 $Y$가 들지 않습니다.
:::

:::counterexample[원소가 유한 개인 체에서 상수배로 판정하기]
$k = \mathbb{Z}_2$이면 $0$이 아닌 $c$는 $1$뿐이고 $f(1X) = f$이므로, (7)의 뒤쪽 조건은 모든 아이디얼에서 성립합니다. 그러나 $(X_1 + 1)S$는 동차 아이디얼이 아닙니다. $X_1 + 1$의 $0$차 부분 $1$이 들지 않습니다. $k$가 무한집합이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$n = 0$일 때 $S = k[X_1]$의 동차 아이디얼은 무엇입니까?]
$\{0\}$과, $m \ge 0$인 $X_1^mS$입니다. $S_d$는 $X_1^d$의 상수배 전체이므로, $\{0\}$이 아닌 동차 아이디얼은 $X_1^m \in I$인 가장 작은 $m$에 대하여 $X_1^mS$입니다. 이 가운데 소 아이디얼은 $\{0\}$과 $X_1S = S_+$입니다.
:::

:::check[동차 아이디얼 $I$가 동차다항식 $h_1, h_2$로 생성되고 $f \in I$가 $d$차 동차다항식이면, $f = a_1h_1 + a_2h_2$에서 $a_1, a_2$도 동차다항식으로 잡을 수 있습니까?]
잡을 수 있습니다. $h_j$가 $e_j$차이면 양쪽의 $d$차 부분을 견주어 $a_j$를 $(a_j)_{(d-e_j)}$로 바꿉니다. $d < e_j$이면 $a_j$를 $0$으로 바꿉니다. (2)의 (나)에서 (가)를 얻는 계산이 바로 이것입니다.
:::
