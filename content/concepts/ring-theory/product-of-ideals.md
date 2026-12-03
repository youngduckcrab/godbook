---
title: 아이디얼의 곱
title_en: Product of Ideals
aliases: [두 아이디얼의 곱, 곱 아이디얼, product of ideals, product of two ideals]
kind: definition
field: ring-theory
msc: ["13A15"]
level: undergrad
summary: 단위원을 갖는 가환환의 두 아이디얼 I, J의 곱 IJ는 I의 원소와 J의 원소의 곱을 유한 개 더한 것 전체이다. IJ는 모든 곱 xy를 품는 가장 작은 아이디얼이고 I ∩ J에 포함되며, 원소끼리의 곱의 집합과 다를 수 있다. 주 아이디얼의 곱은 (aR)(bR) = abR이고, 곱은 교환·결합·분배 법칙을 만족하며, 소 아이디얼이 IJ를 포함하면 I나 J를 포함한다.
requires: [set, subset, set-operations, even-and-odd, well-ordering-principle, prime-number, finite-product-in-a-group, finite-sums-in-a-ring, ring, ring-basic-properties, ring-examples, integers-modulo-n, integral-domain, field, ideal, maximal-and-prime-ideals, polynomial-ring, degree-of-a-polynomial, ideal-generated-by-finitely-many-elements]
sources:
  - ref: stacks-project-algebra
    loc: "Basic notions 절(태그 00AR) 의 목록 항목, algebra.tex:136–140. Miscellany 절(태그 00DR), Lemma 07K1, algebra.tex:2550–2561. Lemma 00DT 와 그 증명, algebra.tex:2615–2665"
    checked: original
    note: "Stacks 의 Basic notions 절은 이 장이 알고 있는 것으로 삼는 낱말과 사실의 목록이고, 그 가운데 한 항목(algebra.tex:136–140)이 'p 가 소 아이디얼이고 I, J 가 아이디얼이며 IJ ⊂ p 이면 I ⊂ p 이거나 J ⊂ p'를 적는다. Lemma 07K1(algebra.tex:2550–2561)은 같은 내용을 진술하고, I − p 의 원소 x 와 J − p 의 원소 y 의 곱이 IJ ⊂ p 에 속한다는 귀류로 증명한다. 이 항목의 (5)는 이것과 같은 내용이고, 증명은 귀류 대신 I ⊄ P 인 경우를 나누어 J ⊆ P 를 보인다. 두 아이디얼의 곱 IJ 는 이 부분들에서 정의 없이 쓰이고, Basic notions 의 목록에도 낱말로 올라 있지 않다(검색어 'IJ', 'product of (the |two )?ideals', 'product' 로 algebra.tex 의 1–2700 줄을 찾았다). Lemma 00DT(Chinese remainder, algebra.tex:2615–2665)의 증명 첫 문단은 아이디얼이 임의의 환 원소와의 곱에 닫혀 있으므로 I_1 ∩ ⋯ ∩ I_r ⊃ I_1⋯I_r 이 늘 성립한다고 적는다. 이 항목의 (1)의 IJ ⊆ I ∩ J 는 그 두 아이디얼의 경우이다. 이 장의 환은 1 을 갖는 가환환이고 영환도 환으로 본다(Conventions 절, algebra.tex:36). 이 항목의 R 은 1 ≠ 0 인 단위원을 갖는 가환환이다."
  - ref: judson-abstract-algebra
    loc: 16.4절 소 아이디얼의 정의 p.199. 16.7절 연습문제 16 p.205, 연습문제 25 p.206. 17.3절 Example 17.21 p.218. 18.2절 Example 18.17 p.231
    checked: original
    note: "출처는 두 아이디얼의 곱을 정의하지 않는다(검색어 'product of (two |the )?ideals' 0건, 'IJ' 1건은 2장의 행렬 I, J, K 의 관계 IJ = K(p.36), 'ideals? product' 0건이고, 16장 연습문제 1–39 와 18.4절 연습문제 1–20 를 처음부터 읽었다). 소 아이디얼의 정의(p.199)는 이 사이트의 maximal-and-prime-ideals 의 정의와 같다. 연습문제 25(p.206)는 아이디얼의 교집합이 아이디얼이라는 것을 묻는다. 이 항목의 (1)의 IJ ⊆ I ∩ J 는 그 교집합 안에 IJ 가 놓인다는 것이다. 반례 'ℤ[X]에서 X² + 4는 2와 X로 생성한 아이디얼의 두 원소의 곱이 아니다'의 아이디얼은 출처 17.3절 Example 17.21(p.218)의 'x 와 y 로 생성한 아이디얼'과 같은 발상(부정원과 다른 원소로 생성한 아이디얼)이다. 이 반례의 증명이 I 의 원소의 상수항이 짝수라는 것을 쓰는 것은 출처 18.2절 Example 18.17(p.231)이 ℤ[x] 의 아이디얼 {5f(x) + xg(x)} 에 대하여 상수항을 비교하는 것과 같은 발상이다. 확인 질문 '체 F의 두 아이디얼 I, J에서 IJ는 무엇일 수 있는가?'의 답이 쓰는 '체의 아이디얼은 {0} 과 F 뿐'은 출처 16.7절 연습문제 16(p.205)과 같은 내용이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson 18.4 연습 18 의 유한생성 정의를 원문과 대조하고 X² + 4 예를 다시 따졌다."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이라 하자. $0$, $1$, $-a$, 곱 $ab$는 [[ring|환]]의 표기이고, 아이디얼, 주 아이디얼 $aR$, 두 아이디얼의 교집합 $I \cap J$와 합 $I + J$는 [[ideal|아이디얼]]의 것이며, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다. 원소의 열, 이어 붙인 열, 열의 합과 합의 기호는 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 머리말과 같다.

**아이디얼의 곱.** $I$와 $J$가 $R$의 아이디얼일 때
$$
\begin{aligned}
IJ = \Bigl\{ \sum_{k=1}^{n} x_k y_k :{} & n \ge 0, \\
& x_1, \dots, x_n \in I, \\
& y_1, \dots, y_n \in J \Bigr\}
\end{aligned}
$$
로 정하고 $I$와 $J$의 **곱**(product)이라 한다. 곧 $IJ$는 $0$ 이상인 정수 $n$과, 모든 항이 $I$에 속하는 길이 $n$인 열 $x_1, \dots, x_n$과 모든 항이 $J$에 속하는 길이 $n$인 열 $y_1, \dots, y_n$마다 정해지는 원소 $\sum_{k=1}^{n} x_k y_k$ 전체의 집합이다. $n = 0$인 빈 합 $0$도 $IJ$에 속한다. $IJ$는 원소끼리의 곱의 집합 $\{xy : x \in I,\ y \in J\}$와 다를 수 있고((2)), 군론 2 강의의 군의 부분집합의 곱 $AB$와도 글자만 같고 다른 것이다. 다음이 성립한다. 아래에서 $I$, $J$, $K$는 $R$의 아이디얼이다.

1. (가장 작은 아이디얼) $IJ$는 $R$의 아이디얼이고, 모든 $x \in I$와 $y \in J$에서 $xy \in IJ$이다. $R$의 아이디얼 $L$에 대하여, $IJ \subseteq L$인 것은 정확히 모든 $x \in I$와 $y \in J$에서 $xy \in L$일 때이다. 또 $IJ \subseteq I \cap J$이다.
2. (원소끼리의 곱의 집합과 다르다) 원소끼리의 곱의 집합 $\{xy : x \in I,\ y \in J\}$는 $IJ$에 포함되지만, 덧셈에 닫혀 있지 않아 $IJ$와 다를 수 있다. 환 $\mathbb{Z}[X]$([[polynomial-ring|다항식환]]의 (1)을 $\mathbb{Z}$에 쓴 것)에서 $I = 2\mathbb{Z}[X] + X\mathbb{Z}[X]$를 열 $2, X$로 생성한 아이디얼이라 하자($2$는 상수 다항식 $\kappa(2)$). 그러면 $X \cdot X$와 $2 \cdot 2$는 $I$의 두 원소의 곱이지만, 그 합 $X^2 + 4$는 $I$의 두 원소의 곱이 아니다. 한편 $X^2 + 4 \in II$이다.
3. (주 아이디얼의 곱) $a, b \in R$이면 $(aR)(bR) = abR$이다. 특히 환 $\mathbb{Z}$에서 정수 $m$, $n$에 대하여 $(m\mathbb{Z})(n\mathbb{Z}) = mn\mathbb{Z}$이다.
4. (계산 법칙)
   - (i) $IJ = JI$이다.
   - (ii) $I(J + K) = IJ + IK$이다.
   - (iii) $(IJ)K = I(JK)$이다.
   - (iv) $IR = I$이고 $I\{0\} = \{0\}$이다.
   - (v) $I \subseteq J$이면 $IK \subseteq JK$이다.
5. (소 아이디얼) $P$가 $R$의 소 아이디얼이고 $IJ \subseteq P$이면 $I \subseteq P$이거나 $J \subseteq P$이다. 특히 $I \cap J \subseteq P$이면 $I \subseteq P$이거나 $J \subseteq P$이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. The notation $0$, $1$, $-a$ and the product $ab$ are those of the entry on rings; ideals, the principal ideal $aR$, the intersection $I \cap J$ and the sum $I + J$ of two ideals are those of the entry on ideals; and prime ideals are those of the entry on maximal and prime ideals. Sequences of elements, concatenations, sums of sequences and the summation sign are as in the preamble of the entry on ideals generated by finitely many elements.

**Product of ideals.** For ideals $I$ and $J$ of $R$ define
$$
\begin{aligned}
IJ = \Bigl\{ \sum_{k=1}^{n} x_k y_k :{} & n \ge 0, \\
& x_1, \dots, x_n \in I, \\
& y_1, \dots, y_n \in J \Bigr\},
\end{aligned}
$$
called the **product** of $I$ and $J$. That is, $IJ$ is the set of all elements $\sum_{k=1}^{n} x_k y_k$, one for each integer $n \ge 0$, each sequence $x_1, \dots, x_n$ of length $n$ all of whose terms lie in $I$, and each sequence $y_1, \dots, y_n$ of length $n$ all of whose terms lie in $J$. The empty sum $0$, for $n = 0$, also lies in $IJ$. $IJ$ may differ from the set $\{xy : x \in I,\ y \in J\}$ of products of elements (item (2)), and it is different from the product $AB$ of subsets of a group in the Group Theory II course, although the letters look alike. The following hold, where $I$, $J$, $K$ are ideals of $R$.

1. (Smallest ideal) $IJ$ is an ideal of $R$, and $xy \in IJ$ for all $x \in I$ and $y \in J$. For an ideal $L$ of $R$, $IJ \subseteq L$ exactly when $xy \in L$ for all $x \in I$ and $y \in J$. Moreover $IJ \subseteq I \cap J$.
2. (Different from the set of products of elements) The set $\{xy : x \in I,\ y \in J\}$ of products of elements is contained in $IJ$, but it need not be closed under addition and may differ from $IJ$. In the ring $\mathbb{Z}[X]$ (item (1) of the entry on polynomial rings applied to $\mathbb{Z}$), let $I = 2\mathbb{Z}[X] + X\mathbb{Z}[X]$ be the ideal generated by the sequence $2, X$ (where $2$ is the constant polynomial $\kappa(2)$). Then $X \cdot X$ and $2 \cdot 2$ are products of two elements of $I$, but their sum $X^2 + 4$ is not a product of two elements of $I$. On the other hand, $X^2 + 4 \in II$.
3. (Product of principal ideals) If $a, b \in R$, then $(aR)(bR) = abR$. In particular, in the ring $\mathbb{Z}$, $(m\mathbb{Z})(n\mathbb{Z}) = mn\mathbb{Z}$ for integers $m$, $n$.
4. (Rules of computation)
   - (i) $IJ = JI$.
   - (ii) $I(J + K) = IJ + IK$.
   - (iii) $(IJ)K = I(JK)$.
   - (iv) $IR = I$ and $I\{0\} = \{0\}$.
   - (v) If $I \subseteq J$, then $IK \subseteq JK$.
5. (Prime ideals) If $P$ is a prime ideal of $R$ and $IJ \subseteq P$, then $I \subseteq P$ or $J \subseteq P$. In particular, if $I \cap J \subseteq P$, then $I \subseteq P$ or $J \subseteq P$.
:::

## 직관

두 아이디얼의 곱은 "한쪽 원소와 다른 쪽 원소를 곱한 것들로 만들 수 있는 것 전체"입니다. 곱한 것을 모아 두기만 하면 덧셈에 닫히지 않을 수 있으므로((2)), 유한 개를 더한 것까지 모두 넣어 아이디얼로 만듭니다. 이것은 곱 $xy$를 모두 품는 아이디얼 가운데 가장 작은 것입니다((1)). 그래서 생성한 아이디얼과 마찬가지로, "곱 $xy$가 모두 $L$에 든다"를 확인하면 $IJ \subseteq L$을 얻습니다.

정수에서 $2\mathbb{Z}$는 짝수 전체이고 $3\mathbb{Z}$는 $3$의 배수 전체입니다. 짝수와 $3$의 배수의 곱은 $6$의 배수이고, 거꾸로 $6 = 2 \cdot 3$이므로 $(2\mathbb{Z})(3\mathbb{Z}) = 6\mathbb{Z}$입니다((3)). 이때 $2\mathbb{Z} \cap 3\mathbb{Z}$도 $6\mathbb{Z}$이지만, $(2\mathbb{Z})(2\mathbb{Z}) = 4\mathbb{Z}$는 $2\mathbb{Z} \cap 2\mathbb{Z} = 2\mathbb{Z}$보다 작습니다.

소 아이디얼은 "곱이 들어오면 인수 하나가 들어온다"는 성질을 원소에 대해 요구합니다. (5)는 같은 성질이 아이디얼의 곱에도 성립한다는 것입니다. $I$에 $P$ 밖의 원소 $x$가 하나라도 있으면, $J$의 모든 $y$에서 $xy \in P$이므로 $y \in P$이어야 합니다.

:::remark[(1)과 (2)의 증명]
(1) [[ideal|아이디얼]]의 (1)의 판정법을 쓴다. $n = 0$이면 합은 빈 합 $0$이므로 $0 \in IJ$이다. $u = \sum_{k=1}^{m} x_k y_k$와 $v = \sum_{k=1}^{n} x'_k y'_k$가 $IJ$의 원소라 하자. [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (ii)와 [[ring-basic-properties|환의 기본 성질]]의 (2), 환의 유한 합의 (3)에 의해 $-v = \sum_{k=1}^{n} (-x'_k) y'_k$이고, $I$가 $(R, +)$의 부분군이므로 $-x'_k \in I$이다. 열 $x_1, \dots, x_m$과 $-x'_1, \dots, -x'_n$을 이어 붙인 열을 $x''$, 열 $y_1, \dots, y_m$과 $y'_1, \dots, y'_n$을 이어 붙인 열을 $y''$이라 하면, 길이 $m + n$인 열 $x''_l y''_l$은 열 $x_k y_k$와 열 $(-x'_k) y'_k$를 이어 붙인 열이다. 환의 유한 합은 덧셈군에서의 [[finite-product-in-a-group|군의 유한 곱]]이므로 그 (3)에 의해
$$
u - v = u + (-v) = \sum_{l=1}^{m+n} x''_l y''_l
$$
이고, $x''$의 항은 모두 $I$에, $y''$의 항은 모두 $J$에 속하므로 $u - v \in IJ$이다. $t \in R$이면 환의 유한 합의 (9)와 곱셈의 결합법칙에 의해 $tu = \sum_{k=1}^{m} (t x_k) y_k$이고 왼쪽 흡수에 의해 $t x_k \in I$이므로 $tu \in IJ$이다. $R$이 가환환이므로 $ut = tu \in IJ$이다. 따라서 $IJ$는 아이디얼이다.

$x \in I$, $y \in J$이면 $n = 1$인 열 $x$와 $y$에 대하여 환의 유한 합의 (1)에 의해 $\sum_{k=1}^{1} x_k y_k = xy$이므로 $xy \in IJ$이다. $L$이 아이디얼이고 모든 곱 $xy$가 $L$에 속하면, $IJ$의 원소 $\sum_{k=1}^{n} x_k y_k$의 모든 항이 $L$에 속하므로 환의 유한 합의 (8)에 의해 이 원소는 $L$에 속한다. 거꾸로 $IJ \subseteq L$이면 모든 곱 $xy$는 $IJ$를 거쳐 $L$에 속한다. 마지막으로 $x \in I$, $y \in J$이면 오른쪽 흡수에 의해 $xy \in I$이고 왼쪽 흡수에 의해 $xy \in J$이다. [[ideal|아이디얼]]의 (8)의 (i)에 의해 $I \cap J$는 아이디얼이므로 앞 문장에 의해 $IJ \subseteq I \cap J$이다.

(2) 원소끼리의 곱의 집합이 $IJ$에 포함된다는 것은 (1)이다. $\mathbb{Z}$는 단위원을 갖는 가환환이고([[ring-examples|환의 예]]의 (1)) [[integral-domain|영인자와 정역]]의 (2)에 의해 정역이므로, [[degree-of-a-polynomial|다항식의 차수]]의 (6)을 $\mathbb{Z}[X]$에 쓸 수 있다. 다항식환의 읽는 약속에 따라 정수 $c$를 상수 다항식 $\kappa(c)$로 읽는다.

$X \in I$이고 $2 \in I$이다([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)). 길이 $2$인 열 $X, 2$를 두 번 써서 (1)의 정의에 넣으면 $X \cdot X + 2 \cdot 2 = X^2 + 4 \in II$이다.

$I$의 원소의 상수항은 짝수이다. 유한 개의 원소로 생성한 아이디얼의 (2)에 의해 $I$의 원소는 $2g + Xh$ ($g, h \in \mathbb{Z}[X]$) 꼴이고, [[polynomial-ring|다항식환]]의 (2), (3)의 (iii), (4)의 (i)에 의해 그 상수항은 $2\operatorname{coef}_0(g) + 0 = 2\operatorname{coef}_0(g)$이기 때문이다.

$a, b \in I$이고 $ab = X^2 + 4$라 하자. $f = X^2 + 4$는 다항식환의 (4)의 (iii)과 (2)에 의해 $\operatorname{coef}_2(f) = 1$, $\operatorname{coef}_1(f) = 0$, $\operatorname{coef}_0(f) = 4$이고 $k \ge 3$이면 $\operatorname{coef}_k(f) = 0$이므로, 다항식의 차수의 (1)에 의해 $f \ne 0$이고 $\deg f = 2$이며 최고차계수는 $1$이다. [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $a \ne 0$, $b \ne 0$이므로 다항식의 차수의 (6)에 의해 $\deg a + \deg b = 2$이고 $a$와 $b$의 최고차계수의 곱은 $1$이다. 차수는 $0$ 이상인 정수이므로 $(\deg a, \deg b)$는 $(0, 2)$, $(1, 1)$, $(2, 0)$ 가운데 하나이다.

- $\deg a = 0$인 경우. 다항식의 차수의 (2)에 의해 $a$는 $0$이 아닌 정수 $c$의 상수 다항식이고 $c = \operatorname{coef}_0(a)$는 짝수이므로 $c = 2t$인 정수 $t$가 있다. $a$의 최고차계수는 $c$이므로, $b$의 최고차계수를 $d$라 하면 $1 = cd = 2(td)$이고 $1$은 짝수이다. 한편 $1 = 2 \cdot 0 + 1$은 홀수이므로 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 어긋난다. $\deg b = 0$인 경우도 $a$와 $b$를 바꾸어 같은 논법으로 어긋난다.
- $\deg a = \deg b = 1$인 경우. 다항식의 차수의 (1)에 의해 $k \ge 2$이면 $\operatorname{coef}_k(a) = \operatorname{coef}_k(b) = 0$이다. $c_0 = \operatorname{coef}_0(a)$, $c_1 = \operatorname{coef}_1(a)$, $d_0 = \operatorname{coef}_0(b)$, $d_1 = \operatorname{coef}_1(b)$라 하자. 다항식환의 곱의 정의와 환의 유한 합의 (1), (2)에 의해
  $$
  \begin{aligned}
  \operatorname{coef}_0(ab) &= c_0 d_0, \\
  \operatorname{coef}_1(ab) &= c_0 d_1 + c_1 d_0, \\
  \operatorname{coef}_2(ab) &= c_0 \cdot 0 + c_1 d_1 \\
  &\quad + 0 \cdot d_0 \\
  &= c_1 d_1
  \end{aligned}
  $$
  이므로 $c_0 d_0 = 4$, $c_0 d_1 + c_1 d_0 = 0$, $c_1 d_1 = 1$이다. $u = c_1 d_0$이라 하고 둘째 등식의 양변에 $u$를 곱하면 정수의 곱의 교환·결합법칙에 의해 $(c_0 d_0)(c_1 d_1) + u^2 = 0$, 곧 $u^2 + 4 = 0$이다. 한편 $u^2 \ge 0$이다. $u > 0$이면 [[prime-number|소수]]의 (Z3)을 $0 \le u$와 $u > 0$에 써서 $0 = 0 \cdot u \le u \cdot u$이고, $u < 0$이면 [[well-ordering-principle|정렬 원리]]의 (Z7)에 의해 $-u > 0$이므로 같은 이유로 $0 \le (-u)(-u) = u^2$이며([[ring-basic-properties|환의 기본 성질]]의 (3)), $u = 0$이면 $u^2 = 0$이다(세 경우는 (Z5)에 의해 모든 경우이다). 정렬 원리의 (L3)과 (Z6)에 의해 $0 < 1 < 2 < 3 < 4$이므로 $0 < 4$이고, (Z7)에 의해 $u^2 + 4 \ge 0 + 4 = 4 > 0$이다. 이것은 $u^2 + 4 = 0$과 (Z5)에 의해 양립하지 않는다.

어느 경우나 어긋나므로 $X^2 + 4$는 $I$의 두 원소의 곱이 아니다. 따라서 $I$의 두 원소의 곱의 집합은 $X^2$과 $4$를 품지만 그 합을 품지 않아 덧셈에 닫혀 있지 않고, 아이디얼 $II$와 다르다.
:::

:::remark[(3)–(5)의 증명]
(3) $x \in aR$, $y \in bR$이면 $x = ar$, $y = bs$인 $r, s \in R$가 있고, 곱셈의 결합·교환법칙에 의해 $xy = ab(rs) \in abR$이다. [[ideal|아이디얼]]의 (6)의 (i)에 의해 $abR$는 아이디얼이므로 (1)에 의해 $(aR)(bR) \subseteq abR$이다. 거꾸로 $a \in aR$, $b \in bR$이므로([[ideal|아이디얼]]의 (6)의 (ii)) (1)에 의해 $ab \in (aR)(bR)$이고, $(aR)(bR)$는 아이디얼이므로 아이디얼의 (6)의 (ii)에 의해 $abR \subseteq (aR)(bR)$이다. 환 $\mathbb{Z}$에서 주 아이디얼 $m\mathbb{Z}$는 아이디얼의 (7)의 $m\mathbb{Z}$와 같은 집합이므로 둘째 문장은 첫째 문장의 경우이다.

(4)의 (i) $x \in I$, $y \in J$이면 $xy = yx \in JI$이므로 (1)에 의해 $IJ \subseteq JI$이다. $I$와 $J$를 바꾸어 같은 논법을 쓰면 $JI \subseteq IJ$이다.

(4)의 (ii) [[ideal|아이디얼]]의 (8)의 (ii)에 의해 $J + K$의 원소는 $y + z$ ($y \in J$, $z \in K$) 꼴이다. $x \in I$이면 $x(y + z) = xy + xz$이고 (1)에 의해 $xy \in IJ$, $xz \in IK$이므로 $x(y + z) \in IJ + IK$이다. $IJ + IK$는 아이디얼이므로 (1)에 의해 $I(J + K) \subseteq IJ + IK$이다. 거꾸로 $J \subseteq J + K$이므로 $x \in I$, $y \in J$이면 $xy \in I(J + K)$이고, (1)에 의해 $IJ \subseteq I(J + K)$이다. 같은 이유로 $IK \subseteq I(J + K)$이고, 아이디얼의 (8)의 (ii)에 의해 $IJ + IK \subseteq I(J + K)$이다.

(4)의 (iii) $w \in IJ$이고 $z \in K$라 하자. $w = \sum_{k=1}^{n} x_k y_k$ ($x_k \in I$, $y_k \in J$)이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (9)와 곱셈의 결합법칙에 의해 $wz = \sum_{k=1}^{n} x_k (y_k z)$이다. (1)에 의해 $y_k z \in JK$이고 $x_k (y_k z) \in I(JK)$이므로, 환의 유한 합의 (8)에 의해 $wz \in I(JK)$이다. (1)에 의해 $(IJ)K \subseteq I(JK)$이다. 거꾸로 $x \in I$이고 $v = \sum_{k=1}^{n} y_k z_k \in JK$ ($y_k \in J$, $z_k \in K$)이면, 같은 이유로 $xv = \sum_{k=1}^{n} (x y_k) z_k$이고 $x y_k \in IJ$이므로 $xv \in (IJ)K$이다. 따라서 $I(JK) \subseteq (IJ)K$이다.

(4)의 (iv) (1)에 의해 $IR \subseteq I \cap R = I$이다. $x \in I$이면 $x = x1$이고 $1 \in R$이므로 (1)에 의해 $x \in IR$이다. 또 (1)에 의해 $I\{0\} \subseteq I \cap \{0\} \subseteq \{0\}$이고, 아이디얼 $I\{0\}$는 $0$을 품는다.

(4)의 (v) $x \in I$, $z \in K$이면 $x \in J$이므로 (1)에 의해 $xz \in JK$이다. 다시 (1)에 의해 $IK \subseteq JK$이다.

(5) $I \subseteq P$가 아니라 하자. 그러면 $x \in I$이고 $x \notin P$인 $x$가 있다. $y \in J$이면 (1)에 의해 $xy \in IJ \subseteq P$이고, $P$가 소 아이디얼이므로 $x \in P$이거나 $y \in P$이다. $x \notin P$이므로 $y \in P$이다. 따라서 $J \subseteq P$이다. 둘째 문장은 (1)의 $IJ \subseteq I \cap J$에 의해 첫째 문장의 경우이다.
:::

## 예시와 반례

:::example[ℤ에서 4ℤ와 6ℤ의 곱]
(3)에 의해 $(4\mathbb{Z})(6\mathbb{Z}) = 24\mathbb{Z}$입니다. 한편 $12 = 4 \cdot 3 = 6 \cdot 2$이므로 $12 \in 4\mathbb{Z} \cap 6\mathbb{Z}$이지만, $24k = 12$인 정수 $k$는 없으므로($k \le 0$이면 $24k \le 0$이고 $k \ge 1$이면 $24k \ge 24$) $12 \notin 24\mathbb{Z}$입니다. 따라서 $(4\mathbb{Z})(6\mathbb{Z}) \ne 4\mathbb{Z} \cap 6\mathbb{Z}$이고, (1)의 포함 $IJ \subseteq I \cap J$는 같음이 아닐 수 있습니다.
:::

:::counterexample[ℤ[X]에서 X² + 4는 2와 X로 생성한 아이디얼의 두 원소의 곱이 아니다]
(2)의 $I = 2\mathbb{Z}[X] + X\mathbb{Z}[X]$에서 $X^2 = X \cdot X$와 $4 = 2 \cdot 2$는 각각 $I$의 두 원소의 곱이지만, 그 합 $X^2 + 4$는 그렇지 않습니다. 그래서 "$I$의 원소끼리의 곱 전체"는 아이디얼이 아니고, 곱 $II$를 정의할 때 유한 합을 모두 넣어야 합니다.

증명의 요점은 두 가지입니다. $I$의 원소의 상수항은 짝수이므로 상수 다항식인 인수는 최고차계수의 곱 $1$을 만들 수 없고, 일차식 둘의 곱이라면 계수를 비교해 정수 $u$에 대하여 $u^2 + 4 = 0$을 얻습니다. 정수의 제곱은 음수가 아니므로 이것은 불가능합니다.
:::

## 확인 질문

:::check[ℤ_6에서 I = [3]ℤ_6이면 II는 무엇인가?]
$I$ 자신입니다. [[ring-examples|환의 예]]의 (3)에 의해 $\mathbb{Z}_6$은 단위원 $[1]$을 갖는 가환환이고, (3)에 의해 $II = ([3][3])\mathbb{Z}_6 = [9]\mathbb{Z}_6 = [3]\mathbb{Z}_6$입니다. 그래서 $\{0\}$도 환 전체도 아닌 아이디얼이 $II = I$를 만족할 수 있습니다. 환 $\mathbb{Z}$에서는 다릅니다. $0$ 이상인 정수 $n$에 대하여 $(n\mathbb{Z})(n\mathbb{Z}) = n^2\mathbb{Z}$가 $n\mathbb{Z}$와 같으면 [[ideal|아이디얼]]의 (7)의 유일성에 의해 $n^2 = n$, 곧 $n(n - 1) = 0$이고, $\mathbb{Z}$는 정역이므로([[integral-domain|영인자와 정역]]의 (2)) $n = 0$이거나 $n = 1$입니다.
:::

:::check[체 F의 두 아이디얼 I, J에서 IJ는 무엇일 수 있는가?]
[[field|체]]의 아이디얼은 $\{0\}$과 $F$뿐입니다([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (5)). (4)의 (iv)와 (i)에 의해 둘 가운데 하나라도 $\{0\}$이면 $IJ = \{0\}$이고, 둘 다 $F$이면 $FF = F$입니다. 따라서 $IJ = I \cap J$가 늘 성립합니다.
:::
