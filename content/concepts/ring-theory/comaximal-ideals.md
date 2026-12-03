---
title: 서로소인 아이디얼
title_en: Coprime Ideals
aliases: [서로소, 쌍마다 서로소, 합이 환 전체인 두 아이디얼, coprime ideals, comaximal ideals, pairwise coprime ideals]
kind: theorem
field: ring-theory
msc: ["13A15"]
level: undergrad
summary: 단위원을 갖는 가환환 R의 두 아이디얼 I, J가 I + J = R을 만족할 때 서로소라 한다. 이것은 a + b = 1인 a ∈ I, b ∈ J가 있다는 것과 같다. 서로소인 두 아이디얼의 곱은 교집합과 같고, I가 J와도 K와도 서로소이면 JK와 J ∩ K와도 서로소이며, 이것이 유한 개의 교집합으로 넓어진다. 정수와 체 위의 다항식에서는 원소의 서로소와 맞고, 서로 다른 두 극대 아이디얼은 서로소이다.
requires: [set, subset, set-operations, mathematical-induction, greatest-common-divisor, ring, ring-examples, integers-modulo-n, field, ideal, maximal-and-prime-ideals, polynomial-ring, coprime-polynomials-and-bezout, ideal-generated-by-finitely-many-elements, product-of-ideals]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: 2.2절 Corollary 2.11 p.21. 16.4절 Theorem 16.35 의 증명 p.198–199. 16.5절 Lemma 16.41 p.200, Theorem 16.43 과 그 증명 p.201, Example 16.44 p.202. 16.7절 연습문제 5 p.204–205, 연습문제 39 p.207. 17.2절 서로소인 다항식의 정의와 Proposition 17.10 p.214
    checked: original
    note: "출처 16.7절 연습문제 39(p.207, 환의 중국인의 나머지 정리)는 환 R 의 아이디얼 I, J 가 I + J = R 을 만족한다는 가정으로 연립 합동식의 해와 R/(I ∩ J) ≅ R/I × R/J 를 묻고, 이 조건에 이름을 붙이지 않는다(검색어 'comaximal' 0건, 'coprime' 0건, 'relatively prime' 25건(줄바꿈에 걸린 것을 포함하고 'relatively easy' 같은 다른 쓰임은 빼고)은 모두 정수(2·3·4·6·7·13장, 16.5절, 17.3절의 계수)와 다항식(17.2절, 17장 연습문제, 22장)에 대한 것이다). 이 항목은 이 조건을 '서로소'라 부르고, (5)와 (6)에서 정수와 다항식의 서로소와 맞는다는 것을 보인다. 출처는 정수 a, b 가 서로소인 것을 gcd(a, b) = 1 로 정의하고(2.2절, p.20), Corollary 2.11(p.21)에서 그러면 ar + bs = 1 인 정수 r, s 가 있다고 한다. (5)의 '서로소이면 mℤ + nℤ = ℤ'는 이것을 아이디얼로 읽은 것과 같은 내용이다. 출처는 F[x] 의 두 다항식이 gcd 가 1 일 때 서로소라 하고 Proposition 17.10(p.214)에서 최대공약수를 r(x)p(x) + s(x)q(x) 꼴로 쓴다. (6)이 인용하는 coprime-polynomials-and-bezout 의 (1)이 이것과 같은 내용이다. Lemma 16.41(p.200)은 서로소인 양의 정수 m, n 에 대한 두 합동식의 해와 법 mn 에서의 유일성이고, Theorem 16.43(p.201)은 쌍마다 서로소인 k 개의 양의 정수에 대한 판을 귀납으로 증명하면서 'n1⋯nk 와 nk+1 이 서로소이므로' 둘째 합동식의 짝으로 줄인다. (4)의 (ii)는 이 단계를 아이디얼의 교집합에 대해 진술한 것과 같은 발상이다. (5)의 'mℤ ∩ nℤ = mnℤ'는 Lemma 16.41 의 둘째 문장(두 해는 법 mn 으로 합동이다)과 같은 내용이다. 예시 'ℤ에서 4ℤ, 9ℤ, 25ℤ'가 앞의 두 아이디얼의 교집합으로 줄이는 것은 Example 16.44(p.202)가 법 4, 5 의 두 합동식을 법 20 의 하나로 줄이는 것과 같은 발상이다. (7)의 증명과 확인 질문 '극대 아이디얼 M과 서로소가 아닌 아이디얼 J는 M과 어떤 관계에 있는가?'의 답이 M 을 품는 아이디얼은 M 이거나 R 이라는 것으로 따지는 것은, 출처 16.4절 Theorem 16.35 의 증명(p.198–199)이 a ∉ M 일 때 {ra + m : r ∈ R, m ∈ M} 이 M 을 진부분집합으로 품는 아이디얼이므로 R 이라고 하는 것과 같은 발상이다. 확인 질문 'ℤ_12에서 [4]ℤ_12와 [3]ℤ_12는 서로소인가? 그 교집합은 무엇인가?'의 [3]ℤ_12 는 출처 16.7절 연습문제 5(b)(p.205)의 ℤ_12 의 아이디얼 I = {0, 3, 6, 9} 와 같은 대상이다. (1), (2), (3), (7)과 그 증명은 출처 Judson 에 진술로 없다(검색어 'I \\+ J' 7건은 Theorem 16.32, 연습문제 16.20, 16.39, 19.5절 연습문제 14 와 그 힌트이고, 16.7절 연습문제 1–39 와 18.4절 연습문제 1–20 를 처음부터 읽었다)."
  - ref: stacks-project-algebra
    loc: "Miscellany 절(태그 00DR), Lemma 00DT 와 그 증명, algebra.tex:2615–2665"
    checked: original
    note: "Stacks 의 Lemma 00DT(Chinese remainder, algebra.tex:2615–2665)의 (1)은 a ≠ b 일 때 I_a + I_b = R 인 아이디얼 I_1, …, I_r 에 대하여 I_1 ∩ ⋯ ∩ I_r = I_1I_2⋯I_r 이라고 하고, (2)는 서로 다른 극대 아이디얼 m_a, m_b 에 대하여 m_a + m_b = R 이라고 한다. 이 항목의 (2)는 (1)의 r = 2 인 경우이고, (7)은 (2)와 같은 내용이다. Stacks 는 (2)를 '서로 다른 극대 아이디얼이라는 정의 그 자체에 의해'라고만 적는다. (7)의 증명은 극대 아이디얼의 정의로 M + N = M 인 경우를 배제한다. Stacks 의 (1)의 증명은 I_i 를 하나씩 뺀 곱들이 R 을 생성한다는 것을 r 에 대한 귀납으로 보이고, 1 이 그런 원소들의 합이라는 것에 I_1 ∩ ⋯ ∩ I_r 의 원소를 곱해 교집합이 곱에 들어간다는 것을 보인다. (2)의 증명에서 x = xa + xb 로 쓰는 것은 그 r = 2 인 경우와 같은 계산이다. 이 항목은 여러 아이디얼의 곱을 다루지 않고, (3)과 (4)에서 하나의 아이디얼과 여럿의 교집합이 서로소라는 것을 귀납으로 보인다. Stacks 는 I + J = R 인 조건에 이름을 붙이지 않는다(검색어 'comaximal' 0건, 'coprime' 의 아이디얼 쪽 쓰임은 algebra.tex 의 1–2700 줄에서 0건)."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson 18.4 연습 18 의 유한생성 정의를 원문과 대조하고 X² + 4 예를 다시 따졌다."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이라 하자. $0$, $1$, 곱 $ab$는 [[ring|환]]의 표기이고, 아이디얼, 진아이디얼, 주 아이디얼 $aR$, 두 아이디얼의 교집합 $I \cap J$와 합 $I + J$는 [[ideal|아이디얼]]의 것이다. 아이디얼의 열과 그 교집합 $I_1 \cap \cdots \cap I_n$은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 것이고, 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이며, 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다.

**서로소인 아이디얼.** $R$의 두 아이디얼 $I$와 $J$가 **서로소**(coprime, comaximal)인 것은 정확히 $I + J = R$일 때이다. 두 아이디얼은 늘 $0$을 함께 품으므로, 이 뜻의 서로소는 [[set-operations|집합의 연산]]에서 교집합이 공집합인 두 집합을 서로소라 부르는 것과 다른 것이다. $n$이 $0$ 이상인 정수일 때 $R$의 아이디얼의 열 $I_1, \dots, I_n$이 **쌍마다 서로소**(pairwise coprime)인 것은 정확히 $j \ne k$인 모든 $j, k \in \{1, \dots, n\}$에서 $I_j$와 $I_k$가 서로소일 때이다. $n \le 1$이면 그런 $j$, $k$가 없으므로 열은 쌍마다 서로소이다.

다음이 성립한다. 아래에서 $I$, $J$, $K$는 $R$의 아이디얼이다.

1. (판정과 대칭) 다음 세 조건은 서로 동치이다.
   - (i) $I$와 $J$가 서로소이다.
   - (ii) $1 \in I + J$이다.
   - (iii) $a + b = 1$인 $a \in I$와 $b \in J$가 있다.

   또 $I + J = J + I$이므로 $I$와 $J$가 서로소인 것은 정확히 $J$와 $I$가 서로소일 때이다. $I = R$이면 $I$는 모든 아이디얼과 서로소이다. $I$와 $\{0\}$이 서로소인 것은 정확히 $I = R$일 때이다. $I + I = I$이므로 진아이디얼 $I$는 자기 자신과 서로소가 아니다.
2. (곱과 교집합) $I$와 $J$가 서로소이면 $IJ = I \cap J$이다.
3. (곱과 교집합과의 서로소) $I$와 $J$가 서로소이고 $I$와 $K$가 서로소이면, $I$와 $JK$는 서로소이고 $I$와 $J \cap K$도 서로소이다.
4. (유한 개의 교집합)
   - (i) $n \ge 1$이고 $I_1, \dots, I_n$이 아이디얼의 열이며 $1 \le k \le n$인 모든 $k$에서 $J$와 $I_k$가 서로소이면, $J$와 $I_1 \cap \cdots \cap I_n$은 서로소이다.
   - (ii) $n \ge 1$이고 아이디얼의 열 $I_1, \dots, I_{n+1}$이 쌍마다 서로소이면, 처음 $n$개의 교집합 $I_1 \cap \cdots \cap I_n$과 $I_{n+1}$은 서로소이다.
5. (정수) 환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))에서 $m$, $n$이 둘 다 $0$은 아닌 정수라 하자. 주 아이디얼 $m\mathbb{Z}$와 $n\mathbb{Z}$가 서로소인 것은 정확히 $\gcd(m, n) = 1$, 곧 $m$과 $n$이 [[greatest-common-divisor|최대공약수]]의 뜻으로 서로소일 때이다. 이때 $m\mathbb{Z} \cap n\mathbb{Z} = mn\mathbb{Z}$이다. $m = n = 0$이면 $0\mathbb{Z} = \{0\}$이고 $0\mathbb{Z}$와 $0\mathbb{Z}$는 서로소가 아니다.
6. (체 위의 다항식) $F$가 [[field|체]]이고 $f, g \in F[X]$라 하자([[polynomial-ring|다항식환]]). 주 아이디얼 $fF[X]$와 $gF[X]$가 서로소인 것은 정확히 $f$와 $g$가 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 뜻으로 서로소일 때이다. 이때 $fF[X] \cap gF[X] = fgF[X]$이다.
7. (극대 아이디얼) $M$과 $N$이 $R$의 서로 다른 극대 아이디얼이면 $M$과 $N$은 서로소이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. The notation $0$, $1$ and the product $ab$ are those of the entry on rings; ideals, proper ideals, the principal ideal $aR$, the intersection $I \cap J$ and the sum $I + J$ of two ideals are those of the entry on ideals. Sequences of ideals and their intersection $I_1 \cap \cdots \cap I_n$ are those of item (4) of the entry on ideals generated by finitely many elements, the product $IJ$ of ideals is that of the entry on products of ideals, and maximal ideals are those of the entry on maximal and prime ideals.

**Coprime ideals.** Two ideals $I$ and $J$ of $R$ are **coprime** (comaximal) exactly when $I + J = R$. Since two ideals always both contain $0$, coprimality in this sense is different from calling two sets disjoint when their intersection is empty. For an integer $n \ge 0$, a sequence $I_1, \dots, I_n$ of ideals of $R$ is **pairwise coprime** exactly when $I_j$ and $I_k$ are coprime for all $j, k \in \{1, \dots, n\}$ with $j \ne k$. If $n \le 1$ there are no such $j$, $k$, so the sequence is pairwise coprime.

The following hold, where $I$, $J$, $K$ are ideals of $R$.

1. (Criterion and symmetry) The following three conditions are equivalent.
   - (i) $I$ and $J$ are coprime.
   - (ii) $1 \in I + J$.
   - (iii) There are $a \in I$ and $b \in J$ with $a + b = 1$.

   Moreover $I + J = J + I$, so $I$ and $J$ are coprime exactly when $J$ and $I$ are coprime. If $I = R$, then $I$ is coprime to every ideal. $I$ and $\{0\}$ are coprime exactly when $I = R$. Since $I + I = I$, a proper ideal $I$ is not coprime to itself.
2. (Product and intersection) If $I$ and $J$ are coprime, then $IJ = I \cap J$.
3. (Coprime to a product and an intersection) If $I$ and $J$ are coprime and $I$ and $K$ are coprime, then $I$ and $JK$ are coprime, and $I$ and $J \cap K$ are coprime.
4. (Intersections of finitely many)
   - (i) If $n \ge 1$, $I_1, \dots, I_n$ is a sequence of ideals, and $J$ and $I_k$ are coprime for every $k$ with $1 \le k \le n$, then $J$ and $I_1 \cap \cdots \cap I_n$ are coprime.
   - (ii) If $n \ge 1$ and the sequence of ideals $I_1, \dots, I_{n+1}$ is pairwise coprime, then the intersection $I_1 \cap \cdots \cap I_n$ of the first $n$ terms and $I_{n+1}$ are coprime.
5. (Integers) In the ring $\mathbb{Z}$ (item (1) of the entry on examples of rings), let $m$, $n$ be integers that are not both $0$. The principal ideals $m\mathbb{Z}$ and $n\mathbb{Z}$ are coprime exactly when $\gcd(m, n) = 1$, that is, when $m$ and $n$ are coprime in the sense of the entry on the greatest common divisor. In that case $m\mathbb{Z} \cap n\mathbb{Z} = mn\mathbb{Z}$. If $m = n = 0$, then $0\mathbb{Z} = \{0\}$, and $0\mathbb{Z}$ and $0\mathbb{Z}$ are not coprime.
6. (Polynomials over a field) Let $F$ be a field and $f, g \in F[X]$. The principal ideals $fF[X]$ and $gF[X]$ are coprime exactly when $f$ and $g$ are coprime in the sense of the entry on coprime polynomials and Bézout's identity. In that case $fF[X] \cap gF[X] = fgF[X]$.
7. (Maximal ideals) If $M$ and $N$ are distinct maximal ideals of $R$, then $M$ and $N$ are coprime.
:::

## 직관

정수 $2$와 $3$은 $2 \cdot (-1) + 3 \cdot 1 = 1$이므로 서로소입니다. 아이디얼로 말하면 $2\mathbb{Z} + 3\mathbb{Z}$가 $1$을 품어 $\mathbb{Z}$ 전체가 된다는 것입니다. 서로소인 아이디얼은 이 성질을 그대로 옮긴 것입니다. 최대공약수 대신 "합으로 $1$을 만들 수 있다"를 기준으로 삼으므로, 최대공약수를 정하지 않은 환에서도 뜻이 있습니다. 두 아이디얼이 겹치지 않는다는 뜻이 아니라는 점에 주의합니다. $2\mathbb{Z}$와 $3\mathbb{Z}$는 서로소이지만 $6$을 함께 품습니다.

$a + b = 1$을 한 번 얻으면 많은 것이 따라옵니다. 두 아이디얼에 함께 속한 $x$는 $x = xa + xb$로 쪼개지는데, $xa$와 $xb$는 각각 $I$의 원소와 $J$의 원소의 곱이므로 $x$는 곱 $IJ$에 들어갑니다((2)). 또 $1 = a + b$와 $1 = a' + c$를 곱해 펼치면 $1$이 $I$의 원소와 $JK$의 원소의 합이 됩니다((3)). (2)와 (3)의 증명에서 서로소라는 가정이 쓰이는 곳은 이 "$1$을 쪼개는" 한 걸음이고, (4)는 (3)을 되풀이해 씁니다.

서로소가 아니면 (2)는 깨질 수 있습니다. $4\mathbb{Z}$와 $6\mathbb{Z}$는 $4\mathbb{Z} + 6\mathbb{Z} = 2\mathbb{Z}$이어서 서로소가 아니고, 곱은 $24\mathbb{Z}$이지만 교집합은 $24\mathbb{Z}$에 없는 $12$를 품습니다.

## 증명

:::idea
$a + b = 1$인 $a \in I$, $b \in J$를 잡고, 원소에 $1$을 곱하거나 두 등식을 곱해 펼쳐 원하는 원소를 $I$와 $J$의 원소로 쪼갠다. 여러 개는 (3)과 교집합의 귀납식으로 하나씩 늘린다.
:::

:::hint
(2)에서 $x \in I \cap J$이면 $x = x1 = xa + xb$이다. $xa$와 $xb$가 각각 어떤 두 원소의 곱인지 본다.
:::

:::hint
(7)에서 $M + N$은 $M$을 포함하는 아이디얼이다. 극대 아이디얼의 정의로 $M + N = M$인 경우를 배제한다.
:::

:::proof
(1) (i)이면 $1 \in R = I + J$이므로 (ii)이다. (ii)이면 [[ideal|아이디얼]]의 (8)의 (ii)의 정의에 의해 $1 = a + b$인 $a \in I$, $b \in J$가 있으므로 (iii)이다. (iii)이면 $1 = a + b \in I + J$이고, 아이디얼의 (8)의 (ii)에 의해 $I + J$는 아이디얼이므로 아이디얼의 (4)에 의해 $I + J = R$이다.

덧셈의 교환법칙에 의해 $a + b = b + a$이므로 $I + J = \{a + b\} = \{b + a\} = J + I$이다. $I = R$이면 $1 \in I$이고 $1 = 1 + 0$, $0 \in J$이므로 (iii)에 의해 $I$와 $J$는 서로소이다. $I + \{0\}$의 원소는 $a + 0 = a$ ($a \in I$) 꼴이므로 $I + \{0\} = I$이고, $I$와 $\{0\}$이 서로소인 것은 정확히 $I = R$일 때이다. $I + I$의 원소 $a + a'$ ($a, a' \in I$)은 $I$에 속하고 $a \in I$는 $a + 0 \in I + I$이므로 $I + I = I$이다. 따라서 $I \ne R$이면 $I + I \ne R$이다.

(2) [[product-of-ideals|아이디얼의 곱]]의 (1)에 의해 $IJ \subseteq I \cap J$이다. (1)에 의해 $a + b = 1$인 $a \in I$, $b \in J$가 있다. $x \in I \cap J$이면 분배법칙에 의해 $x = x1 = xa + xb$이다. $a \in I$이고 $x \in J$이므로 아이디얼의 곱의 (1)에 의해 $ax \in IJ$이고, $R$이 가환환이므로 $xa = ax \in IJ$이다. $x \in I$이고 $b \in J$이므로 $xb \in IJ$이다. $IJ$는 아이디얼이므로 $x = xa + xb \in IJ$이다. 따라서 $I \cap J \subseteq IJ$이다.

(3) (1)에 의해 $a + b = 1$인 $a \in I$, $b \in J$와 $a' + c = 1$인 $a' \in I$, $c \in K$가 있다. 분배법칙과 덧셈의 결합·교환법칙에 의해
$$
\begin{aligned}
1 &= (a + b)(a' + c) \\
&= (aa' + ac + ba') + bc
\end{aligned}
$$
이다. $a, a' \in I$이므로 흡수에 의해 $aa'$, $ac$, $ba'$는 $I$에 속하고 그 합도 $I$에 속한다. 아이디얼의 곱의 (1)에 의해 $bc \in JK$이다. 따라서 (1)의 (iii)에 의해 $I$와 $JK$는 서로소이다. 아이디얼의 곱의 (1)에 의해 $JK \subseteq J \cap K$이고 [[ideal|아이디얼]]의 (8)의 (i)에 의해 $J \cap K$는 아이디얼이므로 $1 \in I + JK \subseteq I + (J \cap K)$이다. 여기서 포함은 $I + JK$의 원소 $u + v$ ($u \in I$, $v \in JK$)가 $v \in J \cap K$이므로 $I + (J \cap K)$에 속한다는 것이다. (1)에 의해 $I$와 $J \cap K$는 서로소이다.

(4)의 (i) $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 곧 $n \ge 1$인 정수 $n$에 대하여 "길이 $n$인 아이디얼의 열 $I_1, \dots, I_n$에서 모든 $k$에 대해 $J$와 $I_k$가 서로소이면 $J$와 $I_1 \cap \cdots \cap I_n$이 서로소이다"를 보인다. $n = 1$이면 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (4)의 (ii)에 의해 교집합은 $I_1$이고 $J$와 $I_1$은 서로소이다. $n$에서 성립한다고 하고 길이 $n + 1$인 열이 가정을 만족한다고 하자. 처음 $n$개도 가정을 만족하므로 $J$와 $T = I_1 \cap \cdots \cap I_n$은 서로소이고, $J$와 $I_{n+1}$도 서로소이다. (3)에 의해 $J$와 $T \cap I_{n+1}$은 서로소이고, 유한 개의 원소로 생성한 아이디얼의 (4)의 (ii)의 마지막 등식에 의해 $T \cap I_{n+1} = I_1 \cap \cdots \cap I_{n+1}$이다.

(4)의 (ii) $1 \le k \le n$이면 $k \ne n + 1$이므로 $I_{n+1}$과 $I_k$는 서로소이다. 길이 $n$인 열 $I_1, \dots, I_n$과 $J = I_{n+1}$에 (i)을 쓰면 $I_{n+1}$과 $I_1 \cap \cdots \cap I_n$은 서로소이고, (1)의 대칭에 의해 $I_1 \cap \cdots \cap I_n$과 $I_{n+1}$은 서로소이다.

(5) [[ideal|아이디얼]]의 (8)의 (iii)에 의해 $m\mathbb{Z} + n\mathbb{Z} = g\mathbb{Z}$이고 $g = \gcd(m, n)$이며, [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $g \ge 1$이다. $\mathbb{Z} = 1\mathbb{Z}$이므로, 아이디얼의 (7)의 $0$ 이상인 $n$이 하나뿐이라는 것에 의해 $g\mathbb{Z} = \mathbb{Z}$인 것은 정확히 $g = 1$일 때이다. 따라서 $m\mathbb{Z}$와 $n\mathbb{Z}$가 서로소인 것은 정확히 $g = 1$일 때이다. 이때 (2)와 [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $m\mathbb{Z} \cap n\mathbb{Z} = (m\mathbb{Z})(n\mathbb{Z}) = mn\mathbb{Z}$이다. $m = n = 0$이면 $0\mathbb{Z} = \{0k : k \in \mathbb{Z}\} = \{0\}$이고 $\{0\} + \{0\} = \{0\}$은 $1$을 품지 않으므로 서로소가 아니다.

(6) [[polynomial-ring|다항식환]]의 (1)에 의해 $F[X]$는 단위원을 갖는 가환환이다. [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (1)의 (i)과 (ii)의 동치가 첫째 문장이다. 이때 (2)와 아이디얼의 곱의 (3)에 의해 $fF[X] \cap gF[X] = (fF[X])(gF[X]) = fgF[X]$이다.

(7) [[ideal|아이디얼]]의 (8)의 (ii)에 의해 $M + N$은 $M$과 $N$을 포함하는 아이디얼이다. $M$이 극대 아이디얼이고 $M \subseteq M + N$이므로 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 정의에 의해 $M + N = M$이거나 $M + N = R$이다. $M + N = M$이라 하자. 그러면 $N \subseteq M$이고, $N$이 극대 아이디얼이므로 같은 정의에 의해 $M = N$이거나 $M = R$이다. $M$은 진아이디얼이므로 $M \ne R$이고, 가정에 의해 $M \ne N$이므로 어느 쪽도 아니다. 따라서 $M + N = R$이다.
:::

## 예시와 반례

:::example[ℤ에서 4ℤ, 9ℤ, 25ℤ]
$\gcd(4, 9) = \gcd(4, 25) = \gcd(9, 25) = 1$이므로 (5)에 의해 $4\mathbb{Z}$, $9\mathbb{Z}$, $25\mathbb{Z}$는 쌍마다 서로소입니다. (4)의 (ii)에 의해 $4\mathbb{Z} \cap 9\mathbb{Z}$와 $25\mathbb{Z}$는 서로소이고, (5)에 의해 $4\mathbb{Z} \cap 9\mathbb{Z} = 36\mathbb{Z}$입니다. 다시 (5)를 $36\mathbb{Z}$와 $25\mathbb{Z}$에 쓰면 $36\mathbb{Z} \cap 25\mathbb{Z} = 900\mathbb{Z}$이므로, 세 아이디얼의 교집합은 $900\mathbb{Z}$입니다.

서로소라는 것은 $1$을 직접 쪼개서도 볼 수 있습니다. $36 \cdot (-9) + 25 \cdot 13 = -324 + 325 = 1$이고 $-324 \in 36\mathbb{Z}$, $325 \in 25\mathbb{Z}$이므로 (1)의 (iii)이 성립합니다.
:::

:::example[F[X]에서 X와 X − 1]
$F$가 체이면 $X \cdot 1 + (X - 1) \cdot (-1) = 1$이고 $X \in XF[X]$, $(X - 1)(-1) \in (X - 1)F[X]$이므로, (1)의 (iii)에 의해 $XF[X]$와 $(X - 1)F[X]$는 서로소입니다. (2)와 [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해
$$
\begin{aligned}
&XF[X] \cap (X - 1)F[X] \\
&\quad = X(X - 1)F[X]
\end{aligned}
$$
입니다. 곧 $X$로도 $X - 1$로도 나누어떨어지는 다항식은 $X(X - 1)$로 나누어떨어집니다.
:::

:::counterexample[서로소인 아이디얼도 0이 아닌 공통 원소를 가질 수 있다]
"서로소"라는 이름 때문에 두 아이디얼이 겹치지 않는다고 생각하기 쉽지만, 아이디얼의 서로소는 교집합에 대한 조건이 아닙니다. 환 $\mathbb{Z}$에서 $2\mathbb{Z}$와 $3\mathbb{Z}$는 $\gcd(2, 3) = 1$이므로 (5)에 의해 서로소이고, (5)에 의해 $2\mathbb{Z} \cap 3\mathbb{Z} = 6\mathbb{Z}$는 $6$을 품습니다. 두 아이디얼은 언제나 $0$을 함께 품으므로, 교집합이 공집합인 두 아이디얼은 처음부터 없습니다.
:::

## 확인 질문

:::check[ℤ_12에서 [4]ℤ_12와 [3]ℤ_12는 서로소인가? 그 교집합은 무엇인가?]
서로소입니다. [[ring-examples|환의 예]]의 (3)에 의해 $\mathbb{Z}_{12}$는 단위원 $[1]$을 갖는 가환환이고, $[4] \cdot [1] + [3] \cdot [-1] = [4 - 3] = [1]$이므로 (1)의 (iii)이 성립합니다. (2)와 [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 교집합은 $([4][3])\mathbb{Z}_{12} = [12]\mathbb{Z}_{12} = [0]\mathbb{Z}_{12} = \{[0]\}$입니다.
:::

:::check[극대 아이디얼 M과 서로소가 아닌 아이디얼 J는 M과 어떤 관계에 있는가?]
$J \subseteq M$입니다. $M + J$는 $M$을 포함하는 아이디얼이므로 극대 아이디얼의 정의에 의해 $M + J = M$이거나 $M + J = R$이고, 서로소가 아니므로 $M + J = M$입니다. 그러면 $J \subseteq M + J = M$입니다. 거꾸로 $J \subseteq M$이면 $M + J = M \ne R$이므로 서로소가 아닙니다.
:::
