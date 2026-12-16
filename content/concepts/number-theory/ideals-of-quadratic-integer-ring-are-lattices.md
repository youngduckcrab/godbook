---
title: 아이디얼의 ℤ-기저
title_en: Z-Bases of Ideals of a Quadratic Integer Ring
aliases: [아이디얼의 표준 기저, 아이디얼은 격자, 표준 기저의 세 정수, ideal as a lattice, standard basis of an ideal, Hermite normal form of an ideal]
kind: theorem
field: number-theory
msc: ["11R11", "11R04", "13C10"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 영이 아닌 아이디얼 I 는 덧셈군으로 자유 계수 2 인 자유 ℤ-가군이고, a > 0, c > 0, 0 ≤ b < a 인 세 정수 (a, b, c) 로서 ι(a) 와 좌표가 (b, c) 인 원소가 I 의 ℤ-기저가 되는 것이 정확히 하나 있다. 이 표준 기저에서 c 는 a 와 b 를 나누고, I 에 드는 정수는 정확히 a 의 배수이다. 거꾸로 세 정수로 만든 ℤ-부분군이 아이디얼인 것은 c 가 a 와 b 를 나누고 ac 가 둘째 원소의 노름을 나눌 때이다.
requires: [divisibility, integer-cancellation, division-theorem, well-ordering-principle, prime-number, ideal, integral-domain, splitting-fields-in-complex-numbers, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, quadratic-integer-ring-as-lattice, module, modules-vector-spaces-and-abelian-groups, submodule, generated-submodule, independence-and-basis-of-modules, rank-of-free-module-over-a-domain, euclidean-domain, submodules-of-free-module-over-euclidean-domain]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.4절, Proposition 2.4.5, p.35; 5.2절 첫 문단, p.63; 5.2절, Proposition 5.2.3, p.64; 5.3절, p.66"
    checked: original
    note: "Proposition 2.4.5 는 O_K 가 계수가 [K : ℚ] 인 아벨군이라고 진술한다. 5.2절 첫 문단(p.63)은 O_K 의 영이 아닌 아이디얼 I 가 O_K 에서 지표가 유한하므로 아벨군으로서 [K : ℚ] 개의 원소로 생성된다고 적는다. 이 항목의 (1)은 그것을 이차 수체에서 진술한 것이고, 증명은 출처처럼 지표의 유한성을 먼저 쓰지 않고 (3)의 표준 기저를 직접 만든다. 5.3절(p.66)은 R ≈ ℤⁿ 이면 아이디얼 I, J 를 R 의 기저에 관한 좌표로 기저를 주어 나타낼 수 있고, x + y = 1 인 x ∈ I, y ∈ J 를 찾는 문제가 행렬 방정식 Az = v 가 되어 Hermite normal form 으로 풀린다고 적는다. (3)의 표준 기저는 이차 수체의 아이디얼의 기저 행렬을 그런 삼각 꼴로 정한 것이고, 세 정수 (a, b, c) 의 조건과 그 유일성, (4)의 판정은 출처에 명제로 적혀 있지 않아 이 사이트가 증명했다. 이 항목의 이름 '표준 기저'는 출처에 나오지 않는다. Proposition 5.2.3(p.64)은 데데킨트 정역의 분수 아이디얼이 두 원소로 생성된다고 진술하고, 중국인의 나머지 정리로 얻은 Lemma 5.2.2 와 아이디얼의 유일 인수분해로 증명한다."
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, Theorem [O_K is a free ℤ-module of rank n] alg-NT/norm-trace.tex:399–408; Minkowski bound and class groups 장, Optional: Proof that O_K is a free ℤ-module 절의 First proof, alg-NT/classgrp.tex:886–895; Unique factorization (finally!) 장, Example [Ideal norm of (2+i) in the Gaussian integers] alg-NT/dedekind.tex:646–651"
    checked: original
    note: "norm-trace.tex 의 399–408행은 차수 n 인 수체의 O_K 가 자유 계수 n 인 자유 ℤ-가군이라고 진술한다. classgrp.tex 의 886–888행은 O_K 의 원소 n 개가 생성하는 ℤ-부분가군 A 를 자유 계수 n 인 격자로 두고, 890–895행의 연습문제는 O_K 가 자유 계수 n 이라는 것을 알면 |O_K/A| 가 유한함을 보이라고 한다. 이 항목의 (1)과 (3)은 이차 수체의 아이디얼이 자유 계수 2 라는 것을 표준 기저로 보인다. 확인 질문 '$d = -1$에서 세 정수 $(5, 3, 1)$은 어떤 아이디얼의 표준 기저인가?' 의 아이디얼은 3 + i = (2 − i)(1 + i) 이고 두 노름이 5 로 같으므로 주 아이디얼 (2 − i) 이며, dedekind.tex 646–651행은 같은 아이디얼 (2 − i) 의 노름이 5 라고 적는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 표준 기저 판정을 다시 계산하고 출처 주장을 검색했다"
updated: 2026-12-16
---

:::statement
$\iota$, $\iota(\mathbb{Z})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $k$, 표준 정수 기저 $\mathcal{E}_d$, 좌표벡터 $[\alpha]_{\mathcal{E}_d}$, $\mathbb{Z}$-가군 $\mathcal{O}_d$와 그 스칼라배 $n\alpha = \iota(n)\alpha$, $\mathcal{O}_d$의 $\mathbb{Z}$-기저는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 아이디얼은 [[ideal|아이디얼]]의 뜻에서 환 $\mathcal{O}_d$의 아이디얼이고, 주 아이디얼 $\alpha\mathcal{O}_d$와 정수 $n$에 대한 $n\mathbb{Z}$는 그 항목의 (6), (7)의 것이다. 부분가군은 [[submodule|부분가군]], $\operatorname{span}_{\mathbb{Z}}$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]], 일차독립과 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]], 자유 계수는 [[rank-of-free-module-over-a-domain|정역 위의 자유 가군의 자유 계수]]의 것이다. 나누어떨어짐 $n \mid m$은 [[divisibility|나누어떨어짐]]의 것이다. 정수의 집합 $T$에 대하여 $\iota(T) = \{\iota(m) : m \in T\}$로 쓰고, $\gamma \in \mathcal{O}_d$와 $X \subseteq \mathcal{O}_d$에 대하여 $\gamma X = \{\gamma x : x \in X\}$로 쓴다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다. $\alpha \in \mathcal{O}_d$의 좌표벡터 $[\alpha]_{\mathcal{E}_d} = (x, y)$의 $x$를 첫째 좌표, $y$를 둘째 좌표라 한다.

**표준 기저.** $I$가 $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼이라 하자. 정수 $a$, $b$, $c$와 $[\beta]_{\mathcal{E}_d} = (b, c)$인 $\beta \in \mathcal{O}_d$에 대하여, $a > 0$, $c > 0$, $0 \le b < a$이고 길이 $2$인 열 $\iota(a), \beta$가 아래 (1)의 $\mathbb{Z}$-가군 $I$의 기저일 때, 이 열을 $I$의 **표준 기저**(standard basis)라 하고 "$I$의 표준 기저는 $(a, b, c)$이다"라고 쓴다. $\beta$는 좌표 $(b, c)$로 하나로 정해진다. 아이디얼의 표준 기저는 가군 강의의 $R^n$의 표준기저 $e_1, \dots, e_n$과 다른 것이고, 늘 "아이디얼 $I$의 표준 기저"라고 쓴다.

1. ($\mathbb{Z}$-부분가군) $\mathcal{O}_d$의 모든 아이디얼 $I$는 $\mathbb{Z}$-가군 $\mathcal{O}_d$의 부분가군이고, (부분가군의 (2)로 본) $\mathbb{Z}$-가군 $I$는 길이가 $2$ 이하인 기저를 갖는 자유 가군이다. 이 기저를 **$I$의 $\mathbb{Z}$-기저**라 한다. $I = \{0\}$이면 길이 $0$인 열이 $I$의 $\mathbb{Z}$-기저이다. $I \ne \{0\}$이면 $I$의 $\mathbb{Z}$-기저는 모두 길이가 $2$이고, $I$의 자유 계수는 $2$이다.
2. (아이디얼에 드는 정수) $I$가 $\{0\}$이 아닌 아이디얼이라 하자.
   - (i) $\alpha \in I$이면 $\iota(\operatorname{Nm}_d(\alpha)) \in I$이고, $\alpha \ne 0$이면 $\operatorname{Nm}_d(\alpha) \ne 0$이다.
   - (ii) $\iota(n) \in I$인 자연수 $n$이 있다. 그런 자연수 가운데 가장 작은 것을 $a$라 하면 $I \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$이다. 곧 정수 $m$에 대하여 $\iota(m) \in I$인 것은 정확히 $a \mid m$일 때이다.
   - (iii) 모든 $\alpha \in I$에서 $a \mid \operatorname{Nm}_d(\alpha)$이다.
3. (표준 기저의 존재와 유일성) $I$가 $\{0\}$이 아닌 아이디얼이면 $I$의 표준 기저 $(a, b, c)$가 정확히 하나 있다. 그 $a$는 (2)의 $a$이고, $I$의 원소의 둘째 좌표 전체의 집합은 $c\mathbb{Z}$이다. 곧 $c$는 $I$의 원소의 둘째 좌표 가운데 가장 작은 양의 정수이다. 또 다음이 성립한다.
   - (i) $c \mid a$이고 $c \mid b$이다.
   - (ii) (좌표로 판정하기) $\alpha \in \mathcal{O}_d$이고 $[\alpha]_{\mathcal{E}_d} = (x, y)$라 하자. $\alpha \in I$인 것은 정확히 $c \mid y$이고, $y = cq$인 정수 $q$에 대하여 $a \mid x - qb$일 때이다. 그때 $x - qb = ap$인 정수 $p$로 $\alpha = \iota(p)\iota(a) + \iota(q)\beta$이다.
4. (아이디얼이 되는 판정) $a$, $b$, $c$가 정수이고 $a > 0$, $c > 0$, $0 \le b < a$이며, $\beta \in \mathcal{O}_d$이고 $[\beta]_{\mathcal{E}_d} = (b, c)$라 하자. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)의 노름 식에 의해
   $$
   \begin{aligned}
   &\operatorname{Nm}_d(\beta) = b^2 - dc^2 \\
   &(d \equiv 2, 3 \pmod 4)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\operatorname{Nm}_d(\beta) = b^2 + bc - kc^2 \\
   &(d \equiv 1 \pmod 4)
   \end{aligned}
   $$
   이다. 그러면 $\operatorname{span}_{\mathbb{Z}}(\iota(a), \beta)$가 $\mathcal{O}_d$의 아이디얼인 것은 정확히
   $$
   c \mid a, \quad c \mid b, \quad ac \mid \operatorname{Nm}_d(\beta)
   $$
   가 모두 성립할 때이고, 그때 그 아이디얼의 표준 기저는 $(a, b, c)$이다. 따라서 $\{0\}$이 아닌 아이디얼 $I$마다 그 표준 기저 $(a, b, c)$를 대응시키면, $\{0\}$이 아닌 아이디얼 전체와, $a > 0$, $c > 0$, $0 \le b < a$이고 위의 세 조건을 만족하는 정수의 세 쌍 전체가 하나씩 짝지어진다.
5. (원시 부분) $\{0\}$이 아닌 아이디얼 $I$의 표준 기저가 $(a, b, c)$이고 $a = ca'$, $b = cb'$인 정수 $a'$, $b'$을 두자((3)의 (i)). 그러면 표준 기저가 $(a', b', 1)$인 아이디얼 $J$가 있고 $I = \iota(c)J$이다.
6. (작은 경우)
   - (i) $\mathcal{O}_d$의 표준 기저는 $(1, 0, 1)$이다. $\{0\}$이 아닌 아이디얼 $I$에 대하여, $I = \mathcal{O}_d$인 것은 정확히 그 표준 기저의 $a$가 $1$일 때이다.
   - (ii) $n$이 자연수이면 주 아이디얼 $\iota(n)\mathcal{O}_d$의 표준 기저는 $(n, 0, n)$이다.
:::

:::english
$\iota$, $\iota(\mathbb{Z})$, the convention for rational numbers, $\sigma_d$, $\operatorname{Nm}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field; $k$, the standard integral basis $\mathcal{E}_d$, coordinate vectors $[\alpha]_{\mathcal{E}_d}$, the $\mathbb{Z}$-module $\mathcal{O}_d$ with scalar multiplication $n\alpha = \iota(n)\alpha$ and $\mathbb{Z}$-bases of $\mathcal{O}_d$ are as in the entry on the integral basis of a quadratic field. Ideals are ideals of the ring $\mathcal{O}_d$; principal ideals $\alpha\mathcal{O}_d$ and $n\mathbb{Z}$ are as in (6), (7) of the entry on ideals. Submodules, $\operatorname{span}_{\mathbb{Z}}$, linear independence, bases, rank and divisibility $n \mid m$ are as in the respective entries. For a set $T$ of integers write $\iota(T) = \{\iota(m) : m \in T\}$, and for $\gamma \in \mathcal{O}_d$ and $X \subseteq \mathcal{O}_d$ write $\gamma X = \{\gamma x : x \in X\}$.

**Setting.** $d$ is a squarefree integer other than $1$. For $[\alpha]_{\mathcal{E}_d} = (x, y)$ we call $x$ the first and $y$ the second coordinate of $\alpha \in \mathcal{O}_d$.

**Standard basis.** Let $I$ be a nonzero ideal of $\mathcal{O}_d$. For integers $a$, $b$, $c$ and $\beta \in \mathcal{O}_d$ with $[\beta]_{\mathcal{E}_d} = (b, c)$, if $a > 0$, $c > 0$, $0 \le b < a$ and the sequence $\iota(a), \beta$ of length $2$ is a basis of the $\mathbb{Z}$-module $I$ of (1) below, this sequence is called the **standard basis** of $I$, and we write "the standard basis of $I$ is $(a, b, c)$". The element $\beta$ is determined by its coordinates $(b, c)$. The standard basis of an ideal is different from the standard basis $e_1, \dots, e_n$ of $R^n$ in the course on modules, and we always say "the standard basis of the ideal $I$".

1. ($\mathbb{Z}$-submodule) Every ideal $I$ of $\mathcal{O}_d$ is a submodule of the $\mathbb{Z}$-module $\mathcal{O}_d$, and the $\mathbb{Z}$-module $I$ (by (2) of the entry on submodules) is free with a basis of length at most $2$. Such a basis is called a **$\mathbb{Z}$-basis of $I$**. If $I = \{0\}$, the sequence of length $0$ is a $\mathbb{Z}$-basis of $I$. If $I \ne \{0\}$, every $\mathbb{Z}$-basis of $I$ has length $2$ and the rank of $I$ is $2$.
2. (Integers in an ideal) Let $I$ be a nonzero ideal.
   - (i) If $\alpha \in I$, then $\iota(\operatorname{Nm}_d(\alpha)) \in I$, and if $\alpha \ne 0$, then $\operatorname{Nm}_d(\alpha) \ne 0$.
   - (ii) There is a natural number $n$ with $\iota(n) \in I$. If $a$ is the least such natural number, then $I \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$; that is, for an integer $m$ we have $\iota(m) \in I$ if and only if $a \mid m$.
   - (iii) $a \mid \operatorname{Nm}_d(\alpha)$ for every $\alpha \in I$.
3. (Existence and uniqueness of the standard basis) If $I$ is a nonzero ideal, then $I$ has exactly one standard basis $(a, b, c)$. Its $a$ is the $a$ of (2), and the set of second coordinates of elements of $I$ is $c\mathbb{Z}$; that is, $c$ is the least positive integer among the second coordinates of elements of $I$. Moreover:
   - (i) $c \mid a$ and $c \mid b$.
   - (ii) (Test by coordinates) Let $\alpha \in \mathcal{O}_d$ with $[\alpha]_{\mathcal{E}_d} = (x, y)$. Then $\alpha \in I$ if and only if $c \mid y$ and, for the integer $q$ with $y = cq$, $a \mid x - qb$. In that case $\alpha = \iota(p)\iota(a) + \iota(q)\beta$ for the integer $p$ with $x - qb = ap$.
4. (Criterion for an ideal) Let $a$, $b$, $c$ be integers with $a > 0$, $c > 0$, $0 \le b < a$, and let $\beta \in \mathcal{O}_d$ with $[\beta]_{\mathcal{E}_d} = (b, c)$. By the norm formulas of (3) of the entry on the integral basis,
   $$
   \begin{aligned}
   &\operatorname{Nm}_d(\beta) = b^2 - dc^2 \\
   &(d \equiv 2, 3 \pmod 4)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\operatorname{Nm}_d(\beta) = b^2 + bc - kc^2 \\
   &(d \equiv 1 \pmod 4).
   \end{aligned}
   $$
   Then $\operatorname{span}_{\mathbb{Z}}(\iota(a), \beta)$ is an ideal of $\mathcal{O}_d$ if and only if
   $$
   c \mid a, \quad c \mid b, \quad ac \mid \operatorname{Nm}_d(\beta)
   $$
   all hold, and then the standard basis of that ideal is $(a, b, c)$. Consequently, assigning to each nonzero ideal $I$ its standard basis $(a, b, c)$ gives a one-to-one correspondence between the nonzero ideals and the triples of integers with $a > 0$, $c > 0$, $0 \le b < a$ satisfying the three conditions above.
5. (Primitive part) Let the standard basis of a nonzero ideal $I$ be $(a, b, c)$ and let $a'$, $b'$ be the integers with $a = ca'$, $b = cb'$ (by (3)(i)). Then there is an ideal $J$ whose standard basis is $(a', b', 1)$, and $I = \iota(c)J$.
6. (Small cases)
   - (i) The standard basis of $\mathcal{O}_d$ is $(1, 0, 1)$. For a nonzero ideal $I$, $I = \mathcal{O}_d$ if and only if the $a$ of its standard basis is $1$.
   - (ii) If $n$ is a natural number, the standard basis of the principal ideal $\iota(n)\mathcal{O}_d$ is $(n, 0, n)$.
:::

## 직관

정수환 $\mathcal{O}_d$는 좌표로 보면 평면의 정수 격자점 $\mathbb{Z}^2$이고, $\{0\}$이 아닌 아이디얼은 그 가운데 일부 점을 고른 격자입니다($I = \mathcal{O}_d$이면 모든 점을 고릅니다). 바둑판의 모든 교차점 가운데 몇 칸마다 하나씩만 표시한 것과 같습니다. 표시한 점끼리 더하고 빼도 표시한 점이 되는 것이 덧셈군이라는 것이고, 표시한 점에 $\mathcal{O}_d$의 원소를 곱해도 표시한 점이 되는 것이 아이디얼의 흡수 조건입니다.

이런 격자는 가로축 위의 점 $(a, 0)$과 높이가 가장 낮은 점 $(b, c)$ 두 개로 만들어집니다. 가로축 위에 놓인 점은 정확히 아이디얼에 드는 정수이고, 높이 $c$는 둘째 좌표로 나올 수 있는 가장 작은 양수입니다. 높이 $c$인 점은 가로로 $a$씩 옮겨도 다시 표시한 점이므로, 그 가로 위치 $b$를 $0 \le b < a$로 맞추면 세 정수가 하나로 정해집니다. 덧셈군이기만 한 격자는 $a > 0$, $c > 0$, $0 \le b < a$인 아무 세 정수로나 만들 수 있지만, 아이디얼이 되려면 $\mathcal{E}_d$의 둘째 항을 곱해도 격자 안에 머물러야 하고, 그것이 (4)의 세 나누어떨어짐입니다.

## 증명

:::idea
좌표로 옮긴 격자에서 둘째 좌표 전체와 가로축 위의 점 전체가 각각 정수의 부분군이므로 $c\mathbb{Z}$와 $a\mathbb{Z}$ 꼴이다. 높이 $c$인 점 하나의 첫째 좌표를 $a$로 나눈 나머지로 맞추면 표준 기저가 나오고, 아이디얼의 조건은 $\mathcal{E}_d$의 둘째 항을 곱하는 일차사상이 격자를 지키는지로 따진다.
:::

:::hint
$\alpha \in I$이면 $\alpha\,\sigma_d(\alpha) = \iota(\operatorname{Nm}_d(\alpha))$도 $I$에 든다. 그래서 $\{0\}$이 아닌 아이디얼에는 $0$이 아닌 정수가 있다.
:::

:::hint
$\iota(a) \in I$이면 $\mathcal{E}_d$의 둘째 항을 곱한 원소도 $I$에 들고, 그 좌표는 $(0, a)$이다. 이것을 (3)의 (ii)의 판정에 넣으면 $c \mid a$와 $c \mid b$가 나온다.
:::

:::proof
**쓰는 이름과 사실.** 이 증명 안에서 $\mathcal{E}_d$의 둘째 항을 $\theta$로 쓴다. 정수의 계산과 부등식은 [[prime-number]]의 (Z1)–(Z4)와 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)과 그 항목에서 받아들인 계산 법칙으로 쓴다. 다음 사실을 이 증명 안에서 쓴다.

- (가) [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (2)에 의해 각 $\alpha \in \mathcal{O}_d$의 좌표는 $\alpha = \iota(x) + \iota(y)\theta$인 하나뿐인 정수의 쌍 $(x, y)$이고, 좌표는 합과 차와 정수배를 지킨다. $[1]_{\mathcal{E}_d} = (1, 0)$, $[\theta]_{\mathcal{E}_d} = (0, 1)$이므로 정수 $m$에 대하여 $[\iota(m)]_{\mathcal{E}_d} = (m, 0)$이고, 둘째 좌표가 $0$인 원소는 정확히 $\iota(\mathbb{Z})$의 원소이다.
- (나) 같은 항목의 (4)의 (i)을 $\alpha = \theta$에 쓰면, $[\gamma]_{\mathcal{E}_d} = (x, y)$일 때 $[\theta\gamma]_{\mathcal{E}_d}$는 $d \equiv 2, 3 \pmod 4$이면 $(dy, x)$, $d \equiv 1 \pmod 4$이면 $(ky, x + y)$이다. $A_\theta$가 각각 첫째 행이 $(0, d)$, $(0, k)$이고 둘째 행이 $(1, 0)$, $(1, 1)$인 행렬이기 때문이다.
- (다) [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota_{\mathbb{Q}}$는 환 동형사상이므로, 정수 $m$, $m'$에 대하여 $\iota(m - m') = \iota(m) - \iota(m')$, $\iota(mm') = \iota(m)\iota(m')$이고 $\iota(m) = \iota(m')$이면 $m = m'$이다.
- (라) 정수 $n$에 대하여 $n\mathbb{Z}$는 [[ideal|아이디얼]]의 (7)에 의해 환 $\mathbb{Z}$의 아이디얼이다. 따라서 $n \mid u$이고 $n \mid v$이면 $n \mid u + v$, $n \mid u - v$이고, 모든 정수 $t$에서 $n \mid tu$이다.
- (마) (양의 약수) $c$, $a$가 양의 정수이고 $c \mid a$이면 $c \le a$이다. $a = ct$인 정수 $t$는 (Z2)에 의해 $0$ 이하일 수 없으므로 (Z5)에 의해 $t > 0$이고 (Z1)에 의해 $t \ge 1$이며, (Z3)에 의해 $a = ct \ge c$이다.
- (바) (약분) $c \ne 0$이고 $a$, $u$가 정수이면, $a \mid cu$인 것은 정확히 $ac \mid c^2u$일 때이다. $cu = as$이면 $c^2u = (ac)s$이고, 거꾸로 $c^2u = (ac)s$이면 $c(cu) = c(as)$이므로 [[integer-cancellation|정수의 소거]]의 (2)에 의해 $cu = as$이다.

$\mathcal{O}_d$의 아이디얼 $I$에 대하여, [[ideal|아이디얼]]의 정의에 의해 $I$는 덧셈군 $(\mathcal{O}_d, +)$의 부분군이고 모든 $r \in \mathcal{O}_d$와 $x \in I$에서 $rx \in I$이다. 증명은 (2), (3), (1), (4), (5), (6)의 차례로 한다.

**(2)** (i) $\alpha \in I$라 하자. [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (5)에 의해 $\sigma_d(\alpha) \in \mathcal{O}_d$이고 $\alpha\,\sigma_d(\alpha) = \iota(\operatorname{Nm}_d(\alpha))$이므로, 흡수 조건에 의해 이것은 $I$의 원소이다. 같은 항목의 (4)에 의해 $\operatorname{Nm}_d(\alpha)$는 정수이고, [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)의 (ii)에 의해 $\alpha \ne 0$이면 $\operatorname{Nm}_d(\alpha) \ne 0$이다.

(ii) $T = \{m \in \mathbb{Z} : \iota(m) \in I\}$로 두자. $\iota(0) = 0 \in I$이므로 $0 \in T$이고, $m, m' \in T$이면 (다)에 의해 $\iota(m - m') = \iota(m) - \iota(m') \in I$이므로 $m - m' \in T$이다. 따라서 $T$는 $(\mathbb{Z}, +)$의 부분군이고, 아이디얼의 (7)에 의해 $T = n_0\mathbb{Z}$인 $0$ 이상의 정수 $n_0$이 있다. $I \ne \{0\}$이므로 $0$이 아닌 $\alpha \in I$가 있고, (i)에 의해 $0$이 아닌 정수 $\operatorname{Nm}_d(\alpha)$가 $T$에 든다. 따라서 $n_0 \ne 0$이고 $n_0 > 0$이다. 그러면 $n_0 \in T$이므로 $\iota(n) \in I$인 자연수 $n$이 있고, 정렬 원리 항목의 2에 의해 그런 자연수 가운데 가장 작은 것 $a$가 있다. $n_0$은 그런 자연수이므로 $a \le n_0$이고, $a \in T = n_0\mathbb{Z}$이므로 (마)에 의해 $n_0 \le a$이다. (L2)에 의해 $a = n_0$이고 $T = a\mathbb{Z}$이다. 이것이 $I \cap \iota(\mathbb{Z}) = \iota(a\mathbb{Z})$라는 것이다.

(iii) (i)에 의해 $\operatorname{Nm}_d(\alpha) \in T = a\mathbb{Z}$이다($\alpha = 0$이면 $\operatorname{Nm}_d(0) = 0$이다).

**(3)** $I \ne \{0\}$이고 $a$가 (2)의 것이라 하자. $Y$를 $I$의 원소의 둘째 좌표 전체의 집합이라 하자. $0 \in I$의 둘째 좌표는 $0$이고, $\alpha, \alpha' \in I$이면 $\alpha - \alpha' \in I$의 둘째 좌표는 (가)에 의해 둘째 좌표의 차이므로 $Y$는 $(\mathbb{Z}, +)$의 부분군이다. 아이디얼의 (7)에 의해 $Y = c\mathbb{Z}$인 $0$ 이상의 정수 $c$가 있다. 흡수 조건에 의해 $\theta\,\iota(a) \in I$이고 (가)에 의해 그 좌표는 $a[\theta]_{\mathcal{E}_d} = (0, a)$이므로 $a \in Y$이다. $a \ne 0$이므로 $c \ne 0$이고 $c > 0$이다. $Y$의 양의 원소 $cq$는 (마)의 논법에 의해 $q \ge 1$이므로 $c$ 이상이고, $c \in Y$이므로 $c$는 $Y$의 가장 작은 양의 원소이다. 또 $a \in c\mathbb{Z}$이므로 $c \mid a$이다.

*기저 만들기.* $c \in Y$이므로 둘째 좌표가 $c$인 $\beta_0 \in I$가 있다. $[\beta_0]_{\mathcal{E}_d} = (x_0, c)$라 하자. [[division-theorem|나눗셈 정리]]에 의해 $x_0 = ta + b$이고 $0 \le b < a$인 정수 $t$, $b$가 있다. $\beta = \beta_0 - \iota(t)\iota(a)$로 두면, $\iota(a) \in I$이므로 흡수 조건과 부분군의 성질에 의해 $\beta \in I$이고, (가)에 의해 $[\beta]_{\mathcal{E}_d} = (x_0 - ta, c) = (b, c)$이다.

*(ii)의 판정.* $[\alpha]_{\mathcal{E}_d} = (x, y)$라 하자. 정수 $p$, $q$에 대하여 (가)에 의해 $[\iota(p)\iota(a) + \iota(q)\beta]_{\mathcal{E}_d} = (pa + qb, qc)$이다. $\alpha \in I$라 하자. $y \in Y = c\mathbb{Z}$이므로 $y = cq$인 정수 $q$가 있다. $\alpha - \iota(q)\beta \in I$의 좌표는 $(x - qb, 0)$이므로 (가)에 의해 $\alpha - \iota(q)\beta = \iota(x - qb)$이고, (2)의 (ii)에 의해 $a \mid x - qb$이다. $x - qb = ap$로 두면 $\alpha = \iota(p)\iota(a) + \iota(q)\beta$이다. 거꾸로 $y = cq$이고 $x - qb = ap$인 정수 $q$, $p$가 있으면 $\alpha$와 $\iota(p)\iota(a) + \iota(q)\beta$는 좌표가 같아 같은 원소이고, $\iota(a), \beta \in I$이므로 이 원소는 $I$에 든다. $c \ne 0$이므로 $y = cq$인 $q$는 정수의 소거의 (2)에 의해 하나뿐이고, 판정은 $q$를 어떻게 잡든 같은 조건이다.

*기저임.* (ii)에 의해 $I$의 모든 원소는 $\iota(p)\iota(a) + \iota(q)\beta$ 꼴이고, [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (1)에 의해 이것은 $\mathbb{Z}$-가군의 일차결합 $p\,\iota(a) + q\beta$이다. 따라서 열 $\iota(a), \beta$는 $I$를 생성한다. $p\,\iota(a) + q\beta = 0$이면 좌표 $(pa + qb, qc)$가 $(0, 0)$이므로, $c \ne 0$과 정수의 소거의 (1)에 의해 $q = 0$이고, 다시 $pa = 0$과 $a \ne 0$에 의해 $p = 0$이다. 따라서 이 열은 일차독립이고 $I$의 기저이다([[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 정의와 그 (7)). $a > 0$, $c > 0$, $0 \le b < a$이므로 $(a, b, c)$는 $I$의 표준 기저이다.

*(i).* $c \mid a$는 위에서 보였다. $a = ca''$로 두자. $\theta\,\iota(a) \in I$의 좌표 $(0, a)$에 (ii)를 쓰면 $q = a''$이고 $a \mid 0 - a''b$이다. (라)에 의해 $a \mid a''b$이고, $a''b = as = ca''s$인 정수 $s$에 대하여 $a'' \ne 0$이므로 정수의 소거의 (2)에 의해 $b = cs$이다. 곧 $c \mid b$이다.

*유일성.* $(a_1, b_1, c_1)$이 $I$의 표준 기저이고 $\iota(a_1), \beta_1$이 그 열이라 하자. 기저이므로 $I$의 원소는 정확히 $\iota(p)\iota(a_1) + \iota(q)\beta_1$($p, q \in \mathbb{Z}$)이고 그 좌표는 $(pa_1 + qb_1, qc_1)$이다. 둘째 좌표 전체는 $c_1\mathbb{Z}$이므로 $c_1\mathbb{Z} = Y = c\mathbb{Z}$이고, 아이디얼의 (7)의 $n$의 유일성에 의해 $c_1 = c$이다. 둘째 좌표가 $0$인 원소는 $qc_1 = 0$, 곧 $q = 0$인 것이므로 $I \cap \iota(\mathbb{Z}) = \iota(a_1\mathbb{Z})$이고, (다)와 (2)의 (ii)에 의해 $a_1\mathbb{Z} = a\mathbb{Z}$이며 다시 $a_1 = a$이다. 끝으로 $\beta_1 - \beta \in I$의 좌표는 $(b_1 - b, 0)$이므로 (2)의 (ii)에 의해 $b_1 - b = at$인 정수 $t$가 있다. 그러면 $b_1 = 0 \cdot a + b_1 = t \cdot a + b$이고 $0 \le b_1 < a$, $0 \le b < a$이므로 나눗셈 정리의 유일성에 의해 $b_1 = b$이다.

**(1)** $I$가 $\mathcal{O}_d$의 아이디얼이면 $I$는 덧셈군 $(\mathcal{O}_d, +)$의 부분군이다. $\mathbb{Z}$-가군 $\mathcal{O}_d$는 아벨군 $(\mathcal{O}_d, +)$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 본 것이므로, [[submodule|부분가군]]의 (8)에 의해 $I$는 그 부분가군이다. [[euclidean-domain|유클리드 정역]]의 (2)에 의해 $\mathbb{Z}$는 유클리드 정역이고, $\mathbb{Z}$-가군 $\mathcal{O}_d$에는 길이 $2$인 기저 $\mathcal{E}_d$가 있으므로, [[submodules-of-free-module-over-euclidean-domain|유클리드 정역 위의 자유 가군의 부분가군]]의 (1)에 의해 $I$는 길이가 $2$ 이하인 기저를 갖는 자유 가군이다.

$I = \{0\}$이면 $I$는 영가군이고, 가군의 일차독립과 기저의 (4)의 (i)에 의해 길이 $0$인 열이 그 기저이다. $I \ne \{0\}$이면 (3)에 의해 $I$에는 길이 $2$인 기저가 있다. [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이므로 [[rank-of-free-module-over-a-domain|정역 위의 자유 가군의 자유 계수]]의 (3)에 의해 $I$의 기저는 모두 길이가 $2$이고 자유 계수는 $2$이다.

**(4)** $S = \operatorname{span}_{\mathbb{Z}}(\iota(a), \beta)$로 두자. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (1)에 의해 $S$는 $\mathbb{Z}$-가군 $\mathcal{O}_d$의 부분가군이고 덧셈군 $(\mathcal{O}_d, +)$의 부분군이며, 이차 수체의 정수 기저의 (1)에 의해 $S = \{\iota(p)\iota(a) + \iota(q)\beta : p, q \in \mathbb{Z}\}$이다. 그 원소의 좌표는 $(pa + qb, qc)$이다. (3)의 *(ii)의 판정*과 같은 계산으로, $[\gamma]_{\mathcal{E}_d} = (x, y)$인 $\gamma$가 $S$에 드는 것은 정확히 $c \mid y$이고 $y = cq$인 $q$에 대하여 $a \mid x - qb$일 때이다. 이것을 (별)이라 하자.

*흡수 조건의 줄이기.* $S$가 아이디얼인 것은 정확히 모든 $r \in \mathcal{O}_d$와 $s \in S$에서 $rs \in S$일 때이다($\mathcal{O}_d$는 가환환이다). $r = \iota(m) + \iota(n)\theta$이면 $rs = \iota(m)s + \iota(n)(\theta s)$이고, $S$는 정수배와 합에 닫혀 있으므로, 모든 $s \in S$에서 $\theta s \in S$이기만 하면 $S$는 아이디얼이다. 또 $\theta(\iota(p)\iota(a) + \iota(q)\beta) = \iota(p)(\theta\,\iota(a)) + \iota(q)(\theta\beta)$이므로, 이것은 다시 $\theta\,\iota(a) \in S$이고 $\theta\beta \in S$인 것과 같다. 거꾸로 $S$가 아이디얼이면 흡수 조건에 의해 두 원소는 $S$에 든다. 따라서 $S$가 아이디얼인 것은 정확히 $\theta\,\iota(a) \in S$이고 $\theta\beta \in S$일 때이다.

*$\theta\,\iota(a)$.* 그 좌표는 $(0, a)$이다. (별)에 의해 이것이 $S$에 드는 것은 정확히 $c \mid a$이고, $a = ca''$에 대하여 $a \mid a''b$일 때이다((라)로 부호를 바꾼다). $c \mid a$일 때 $a \mid a''b$는 $c \mid b$와 같다: $a''b = as$이면 위 (3)의 *(i)*처럼 $b = cs$이고, 거꾸로 $b = cs$이면 $a''b = a''cs = as$이다. 따라서 $\theta\,\iota(a) \in S$인 것은 정확히 $c \mid a$이고 $c \mid b$일 때이다.

*$\theta\beta$.* $c \mid b$라 하고 $b = cb''$로 두자. $d \equiv 2, 3 \pmod 4$이면 (나)에 의해 $[\theta\beta]_{\mathcal{E}_d} = (dc, b)$이고, (별)의 $q$는 $b''$이므로 $\theta\beta \in S$인 것은 정확히
$$
a \mid dc - b''b = c\,(d - b''^2)
$$
일 때이다. (바)에 의해 이것은 $ac \mid c^2(d - b''^2) = dc^2 - b^2$과 같고, (라)에 의해 $ac \mid b^2 - dc^2 = \operatorname{Nm}_d(\beta)$와 같다. $d \equiv 1 \pmod 4$이면 $[\theta\beta]_{\mathcal{E}_d} = (kc, b + c)$이고 $b + c = c(b'' + 1)$이므로 $\theta\beta \in S$인 것은 정확히
$$
a \mid kc - (b'' + 1)b = c\,(k - b''^2 - b'')
$$
일 때이다. (바)와 (라)에 의해 이것은 $ac \mid b^2 + bc - kc^2 = \operatorname{Nm}_d(\beta)$와 같다. 두 노름 식은 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)이다. $c \nmid b$이면 위에서 이미 $\theta\,\iota(a) \notin S$이다.

세 경우를 모으면 $S$가 아이디얼인 것은 정확히 $c \mid a$, $c \mid b$, $ac \mid \operatorname{Nm}_d(\beta)$일 때이다. 그때 (3)의 *기저임*과 같은 계산으로 열 $\iota(a), \beta$는 일차독립이고 $S$를 생성하므로 $S$의 기저이며, $a > 0$, $c > 0$, $0 \le b < a$이므로 $S$의 표준 기저는 $(a, b, c)$이다.

마지막 문장: (3)에 의해 $\{0\}$이 아닌 아이디얼 $I$마다 표준 기저 $(a, b, c)$가 하나로 정해진다. 그 열 $\iota(a), \beta$는 $I$의 기저이므로 $I = S$이고, $S$가 아이디얼이므로 위의 판정에 의해 세 조건이 성립한다. 서로 다른 아이디얼은 기저가 생성하는 집합이 다르므로 표준 기저도 다르다. 거꾸로 조건을 만족하는 세 쌍마다 위의 $S$는 그것을 표준 기저로 갖는 아이디얼이다. 따라서 대응은 전단사이다.

**(5)** $a' \le 0$이면 (Z2)에 의해 $a = ca' \le 0$이 되어 $a > 0$과 어긋나므로, (Z5)에 의해 $a' > 0$이다. $b' < 0$이면 (Z2)에 의해 $b = cb' \le 0$이고 $b \ge 0$이므로 $b = 0$이며, 정수의 소거의 (1)에 의해 $b' = 0$이 되어 어긋난다. 따라서 $b' \ge 0$이다. $b' \ge a'$이면 (Z3)에 의해 $b = cb' \ge ca' = a$가 되어 $b < a$와 어긋나므로((L1)), $b' < a'$이다. $[\beta]_{\mathcal{E}_d} = (cb', c \cdot 1)$이므로 이차 수체의 정수 기저의 (5)에 의해 $[\beta']_{\mathcal{E}_d} = (b', 1)$이고 $\beta = \iota(c)\beta'$인 $\beta' \in \mathcal{O}_d$가 있다. 노름과 대각합의 (2)의 (i)에 의해 $\operatorname{Nm}_d(\beta) = c^2\operatorname{Nm}_d(\beta')$이다. (4)에 의해 $ac = c^2a' \mid c^2\operatorname{Nm}_d(\beta')$이고, $c^2 \ne 0$이므로 정수의 소거의 (2)에 의해 $a' \mid \operatorname{Nm}_d(\beta')$, 곧 $a' \cdot 1 \mid \operatorname{Nm}_d(\beta')$이다. $1 \mid a'$, $1 \mid b'$이므로 (4)에 의해 $J = \operatorname{span}_{\mathbb{Z}}(\iota(a'), \beta')$는 표준 기저가 $(a', b', 1)$인 아이디얼이다. 끝으로 모든 정수 $p$, $q$에서
$$
\begin{aligned}
&\iota(p)\iota(a) + \iota(q)\beta \\
&\quad = \iota(c)\bigl(\iota(p)\iota(a') + \iota(q)\beta'\bigr)
\end{aligned}
$$
이므로 $I = \iota(c)J$이다.

**(6)** (i) $\mathcal{O}_d$는 아이디얼의 (3)에 의해 아이디얼이고 $1 = \iota(1) \in \mathcal{O}_d$이다. (Z1)에 의해 자연수는 $1$ 이상이므로 (2)의 $a$는 $1$이다. (3)의 (i)과 (마)에 의해 $0 < c \le 1$이므로 (Z1)에 의해 $c = 1$이고, $0 \le b < 1$이므로 $b = 0$이다. 둘째 문장: $I$의 $a$가 $1$이면 $1 = \iota(1) \in I$이고 아이디얼의 (4)에 의해 $I = \mathcal{O}_d$이다. 거꾸로 $I = \mathcal{O}_d$이면 방금 본 것처럼 $a = 1$이다.

(ii) $I = \iota(n)\mathcal{O}_d$는 아이디얼의 (6)에 의해 아이디얼이고, $\iota(n) \ne 0$이므로 $\{0\}$이 아니다. $r \in \mathcal{O}_d$이고 $[r]_{\mathcal{E}_d} = (x, y)$이면 $\iota(n)r = \iota(x)\iota(n) + \iota(y)(\iota(n)\theta)$이고 $[\iota(n)\theta]_{\mathcal{E}_d} = (0, n)$이다. 따라서 열 $\iota(n), \iota(n)\theta$는 $I$를 생성하고, 좌표 $(n, 0)$, $(0, n)$에서 (3)의 *기저임*과 같은 계산으로 일차독립이다. $n > 0$, $0 \le 0 < n$이므로 $(n, 0, n)$은 $I$의 표준 기저이고, (3)의 유일성에 의해 이것이 그 표준 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −2 에서 판정으로 만든 아이디얼]
$d = -2 \equiv 2 \pmod 4$이므로 $\mathcal{E}_{-2}$는 $1, \sqrt{-2}$입니다. $(a, b, c) = (3, 1, 1)$이면 $\beta = 1 + \sqrt{-2}$이고 $\operatorname{Nm}_{-2}(\beta) = 1 + 2 = 3$입니다. $c = 1$은 $a$와 $b$를 나누고 $ac = 3 \mid 3$이므로, (4)에 의해 $\iota(3)$과 $1 + \sqrt{-2}$의 정수 계수 일차결합 전체는 표준 기저가 $(3, 1, 1)$인 아이디얼입니다. (3)의 (ii)로 $5 + 3\sqrt{-2}$를 판정하면, 좌표 $(5, 3)$에서 $q = 3$이고 $5 - 3 = 2$는 $3$의 배수가 아니므로 이 원소는 아이디얼에 들지 않습니다. $4 + \sqrt{-2}$는 $q = 1$, $4 - 1 = 3$이므로 들고, $4 + \sqrt{-2} = \iota(1)\iota(3) + \iota(1)\beta$입니다.
:::

:::counterexample[덧셈군이지만 아이디얼이 아닌 격자]
$d = -2$에서 $(a, b, c) = (2, 1, 1)$로 바꾸면 $\iota(2)$와 $1 + \sqrt{-2}$의 정수 계수 일차결합 전체 $S$는 덧셈군이지만, $ac = 2$가 노름 $3$을 나누지 않으므로 아이디얼이 아닙니다. 실제로 $\sqrt{-2}\,(1 + \sqrt{-2}) = -2 + \sqrt{-2}$의 좌표 $(-2, 1)$에서 $q = 1$이고 $-2 - 1 = -3$은 $2$의 배수가 아니므로, 이 곱은 $S$에 들지 않습니다. 덧셈군인지만 보아서는 아이디얼인지 알 수 없습니다.
:::

## 확인 질문

:::check[$d = -1$에서 세 정수 $(5, 3, 1)$은 어떤 아이디얼의 표준 기저인가?]
그렇습니다. $\beta = 3 + i$이고 $\operatorname{Nm}_{-1}(3 + i) = 9 + 1 = 10$입니다. $c = 1$은 $5$와 $3$을 나누고 $ac = 5 \mid 10$이므로 (4)에 의해 $\iota(5)$와 $3 + i$의 정수 계수 일차결합 전체가 표준 기저 $(5, 3, 1)$인 아이디얼입니다.
:::

:::check[$\{0\}$이 아닌 아이디얼의 표준 기저에서 $c = a$이면 그 아이디얼은 무엇인가?]
$c \mid b$이고 $0 \le b < a = c$이므로 $b = 0$입니다. 따라서 표준 기저는 $(a, 0, a)$이고, (6)의 (ii)와 (4)의 일대일 대응에 의해 그 아이디얼은 주 아이디얼 $\iota(a)\mathcal{O}_d$입니다.
:::
