---
title: 정수적 확대의 몫환과 분수환, 체
title_en: Integral Extensions, Quotients, Fractions and Fields
aliases: [정수적 폐포와 국소화, integral closure commutes with localization, integral extension of fields]
kind: theorem
field: ring-theory
msc: ["13B21", "13B30"]
level: undergrad
summary: 정수적 확대는 아이디얼로 나누어도 분수환으로 옮겨도 정수적이고, 정수적 폐포를 취하는 일은 분수환을 만드는 일과 순서를 바꿀 수 있다. 정역의 정수적 확대에서는 위의 환이 체인 것과 아래의 환이 체인 것이 같다.
requires: [field, integral-domain, subring, ideal, ring-homomorphism, quotient-ring, homomorphism-through-a-quotient-ring, well-ordering-principle, ring-of-fractions, module-of-fractions, integral-element-over-a-ring, integral-closure-in-a-ring, gaussian-integers]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Finite and integral ring extensions, Lemma 0307, algebra.tex:7603–7634; Lemma 02JK, algebra.tex:7671–7693; Lemma 00GR, algebra.tex:7771–7786; Lemma 00GS, algebra.tex:7788–7817"
    checked: original
    note: "(2)는 Lemma 0307 이고, 관계식의 분모를 없애는 계산이 출처의 증명과 같다. (4)는 Lemma 00GR 의 앞부분과 00GS 의 (2)를 합친 것이다. 출처는 00GR 을 모든 소 아이디얼 위에 소 아이디얼이 있다는 Lemma 00GQ 에서, 00GS 를 유한차원 벡터공간의 곱셈 사상이 전사라는 것에서 얻는다. 이 항목은 정수적 관계식을 직접 고쳐 둘 다 보이므로 극대 아이디얼의 존재를 쓰지 않는다. (3)은 그 계산에서 나오는 것을 따로 적었다. (1)은 관계식을 몫환으로 옮긴 것이다. (2)의 (iii)은 정수적 확대와 유한 확대가 R′ ⊗_R S 로 옮겨 간다는 Lemma 02JK 와 견줄 수 있고, 이 항목은 텐서곱을 쓰지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 작은 환에서 정리를 전수로 셈하고, 출처 메모의 절 이름과 줄을 바로잡았다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
가환환의 확대, 정수적이라는 말, 정수적 확대, 유한 확대, $R[b]$는 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 것이고, 정수적 폐포는 [[integral-closure-in-a-ring|정수적 폐포와 추이성]]의 것이다. 부분환은 [[subring|부분환]]의 뜻, 정역은 [[integral-domain|영인자와 정역]]의 뜻이고 체는 [[field|가역원과 체]]의 뜻이다. $R \subseteq B$가 가환환의 확대라 하자.

1. (몫환) $J$가 $B$의 진[[ideal|아이디얼]]이라 하자. $J \cap R$은 $R$의 진아이디얼이고, $\overline{R} = \{r + J : r \in R\}$은 $1$을 품는 [[quotient-ring|몫환]] $B/J$의 부분환이며, 모든 $r \in R$에서 $r + (J \cap R)$을 $r + J$로 보내는 함수 $R/(J \cap R) \to \overline{R}$은 [[ring-homomorphism|환 동형사상]]이다. $B$가 $R$의 정수적 확대이면 $B/J$는 $\overline{R}$의 정수적 확대이고, $B$가 $R$의 유한 확대이면 $B/J$는 $\overline{R}$의 유한 확대이다.
2. (분수환) $S$가 $0 \notin S$인 $R$의 [[ring-of-fractions|곱셈에 닫힌 집합]]이라 하자. [[module-of-fractions|분수가군]]의 (6)의 단사 준동형으로 $S^{-1}R$을 $S^{-1}B$의 부분환 $\{\frac{r}{s} : r \in R,\ s \in S\}$로 본다. $B$ 안의 $R$의 정수적 폐포를 $\widetilde{R}$이라 하자.
   - (i) $S^{-1}B$ 안의 $S^{-1}R$의 정수적 폐포는 $S^{-1}\widetilde{R} = \{\frac{b}{s} : b \in \widetilde{R},\ s \in S\}$이다.
   - (ii) $b \in B$, $s \in S$에 대하여 $\frac{b}{s}$가 $S^{-1}R$ 위에서 정수적인 것은 정확히 $ub$가 $R$ 위에서 정수적인 $u \in S$가 있을 때이다.
   - (iii) $B$가 $R$의 정수적 확대이면 $S^{-1}B$는 $S^{-1}R$의 정수적 확대이다. $B$가 $R$의 유한 확대이면 $S^{-1}B$는 $S^{-1}R$의 유한 확대이다.
3. ($R$에 드는 배수) $B$가 정역이고 $b \in B$가 $0$이 아니며 $R$ 위에서 정수적이면, $bc \in R$이고 $bc \ne 0$인 $c \in R[b]$가 있다.
4. (체) $B$가 정역이고 $R$의 정수적 확대이면, $B$가 체인 것은 정확히 $R$이 체일 때이다.
:::

:::english
Extensions of commutative rings, integral elements, integral extensions, finite extensions and $R[b]$ are as in integral elements over a ring, and integral closures are as in integral closure and transitivity. Integral domains and fields are as in the corresponding items. Let $R \subseteq B$ be an extension of commutative rings.

1. (Quotient rings) Let $J$ be a proper ideal of $B$. Then $J \cap R$ is a proper ideal of $R$, $\overline{R} = \{r + J : r \in R\}$ is a subring of the quotient ring $B/J$ containing $1$, and the function $R/(J \cap R) \to \overline{R}$ sending $r + (J \cap R)$ to $r + J$ for all $r \in R$ is a ring isomorphism. If $B$ is an integral extension of $R$, then $B/J$ is an integral extension of $\overline{R}$, and if $B$ is a finite extension of $R$, then $B/J$ is a finite extension of $\overline{R}$.
2. (Rings of fractions) Let $S$ be a multiplicative subset of $R$ with $0 \notin S$. By the injective homomorphism in (6) of modules of fractions we view $S^{-1}R$ as the subring $\{\frac{r}{s} : r \in R,\ s \in S\}$ of $S^{-1}B$. Let $\widetilde{R}$ be the integral closure of $R$ in $B$.
   - (i) The integral closure of $S^{-1}R$ in $S^{-1}B$ is $S^{-1}\widetilde{R} = \{\frac{b}{s} : b \in \widetilde{R},\ s \in S\}$.
   - (ii) For $b \in B$ and $s \in S$, $\frac{b}{s}$ is integral over $S^{-1}R$ exactly when there is $u \in S$ such that $ub$ is integral over $R$.
   - (iii) If $B$ is an integral extension of $R$, then $S^{-1}B$ is an integral extension of $S^{-1}R$. If $B$ is a finite extension of $R$, then $S^{-1}B$ is a finite extension of $S^{-1}R$.
3. (Multiples in $R$) If $B$ is an integral domain and $b \in B$ is nonzero and integral over $R$, then there is $c \in R[b]$ with $bc \in R$ and $bc \ne 0$.
4. (Fields) If $B$ is an integral domain and an integral extension of $R$, then $B$ is a field exactly when $R$ is a field.
:::

## 직관

정수적 관계식은 등식 하나입니다. 등식은 몫환으로 보내도 성립하고, 양변을 분모의 거듭제곱으로 나누어도 성립합니다. 그래서 정수적이라는 성질은 환을 줄이거나 분모를 늘려도 남습니다. (1)과 (2)의 (iii)이 이것입니다. (2)의 (i)은 새로 생긴 정수적인 원소가 없다는 것까지 말합니다. 관계식의 분모를 없애면 원래 환의 관계식이 되기 때문입니다.

(3)과 (4)는 관계식의 상수항을 보는 데서 나옵니다. $b(b^{D-1} + \cdots + a_1) = -a_0$이므로 상수항이 $0$이 아니면 $b$의 배수 가운데 $R$의 원소가 있습니다. $R$이 체이면 그 배수를 나누어 $b$의 역원을 얻습니다. 상수항이 $0$이면 정역에서는 $b$를 지워 차수를 낮출 수 있습니다.

다락방과 거실에 비유할 수 있습니다. 정수적 확대에서는 위층의 $0$이 아닌 원소마다 아래층 $R$로 내려오는 계단이 있습니다. (3)의 $c$를 곱하는 것이 그 계단입니다. 정역이라는 가정이 없으면 계단이 없는 원소가 있을 수 있고, 아래의 반례가 그렇습니다.

## 증명

:::idea
관계식 $b^D + a_{D-1}b^{D-1} + \cdots + a_0 = 0$을 몫환으로 보내고, 분모의 거듭제곱으로 나누거나 곱하고, 상수항을 옮긴다.
:::

:::hint
(2) $\frac{b}{s}$의 관계식의 계수를 공통 분모 $t$로 쓰고 양변에 $(st)^D$을 곱하면 $tb$의 관계식이 됩니다.
:::

:::hint
(3) 정수적 관계식 가운데 차수가 가장 작은 것을 잡으세요.
:::

:::proof
**1.** $1 \notin J$이므로 $J \cap R$은 $R$의 진아이디얼이다. $\overline{R}$은 표준 준동형 $B \to B/J$를 $R$로 제한한 준동형의 상이고 그 핵은 $J \cap R$이므로, [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1), (2)에 의해 진술의 함수는 환 동형사상이다. 표준 준동형은 $R$을 $\overline{R}$로 보내므로 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (6)에 의해 $B/J$의 원소는 모두 $\overline{R}$ 위에서 정수적이다. $b_1, \dots, b_n$이 $R$-가군 $B$를 생성하면 $b_1 + J, \dots, b_n + J$가 $\overline{R}$-가군 $B/J$를 생성한다.

**2.** (ii) $ub$가 $R$ 위에서 정수적이고 $(ub)^D + \sum_{e=0}^{D-1} a_e (ub)^e = 0$이라 하자. $S^{-1}B$에서 양변에 $\frac{1}{(us)^D}$을 곱하면
$$
\Bigl(\frac{b}{s}\Bigr)^D + \sum_{e=0}^{D-1} \frac{a_e}{(us)^{D-e}} \Bigl(\frac{b}{s}\Bigr)^e = 0
$$
이므로 $\frac{b}{s}$는 $S^{-1}R$ 위에서 정수적이다. 거꾸로 $\frac{b}{s}$가 정수적이라 하자. [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (3)의 (iii)에 의해 관계식의 계수를 공통 분모 $t \in S$로 써서
$$
\Bigl(\frac{b}{s}\Bigr)^D + \sum_{e=0}^{D-1} \frac{a_e}{t} \Bigl(\frac{b}{s}\Bigr)^e = 0, \quad a_e \in R
$$
이라 할 수 있다. 양변에 $\frac{(st)^D}{1}$을 곱하면
$$
\frac{(tb)^D + \sum_{e=0}^{D-1} c_e (tb)^e}{1} = 0
$$
이다. 여기서 $c_e = a_e s^{D-e} t^{D-1-e} \in R$이다($(st)^D \cdot \frac{a_e b^e}{t s^e} = a_e s^{D-e}t^{D-1} b^e$이고 $e \le D - 1$이다). 분수환의 (3)의 (ii)에 의해 $B$에서 분자에 어떤 $v \in S$를 곱하면 $0$이다. 여기에 $v^{D-1}$을 더 곱하면
$$
(vtb)^D + \sum_{e=0}^{D-1} c_e v^{D-e} (vtb)^e = 0
$$
이므로 $u = vt \in S$에 대하여 $ub$는 $R$ 위에서 정수적이다.

(i) $\frac{b}{s}$가 $S^{-1}R$ 위에서 정수적이면 (ii)의 $u$에 대하여 $\frac{b}{s} = \frac{ub}{us} \in S^{-1}\widetilde{R}$이다. 거꾸로 $b \in \widetilde{R}$이면 $u = 1$로 (ii)를 쓴다.

(iii) 앞은 (i)에서 $\widetilde{R} = B$인 경우이고, 뒤는 분수가군의 (4)의 (i)이다.

**3.** $b$의 $R$ 위의 정수적 관계식의 차수 가운데 가장 작은 것을 $D \ge 1$이라 하고([[well-ordering-principle|정렬 원리]]) $b^D + \sum_{e=0}^{D-1} a_e b^e = 0$이라 하자. $c = b^{D-1} + \sum_{e=1}^{D-1} a_e b^{e-1} \in R[b]$로 두면 $bc = -a_0 \in R$이다. $a_0 = 0$이면 $B$가 정역이고 $b \ne 0$이므로 $c = 0$이다. $D = 1$이면 $c = 1$이라 모순이고, $D \ge 2$이면 $c = 0$이 차수가 $D - 1$인 정수적 관계식이라 $D$를 고른 것에 어긋난다. 따라서 $bc \ne 0$이다.

**4.** $R$이 체라 하자. $b \in B$, $b \ne 0$이면 (3)의 $c$에 대하여 $r = bc$는 $R$의 $0$이 아닌 원소이므로 $b \cdot cr^{-1} = 1$이다. 따라서 $B$는 체이다.

$B$가 체라 하자. $r \in R$, $r \ne 0$이면 $r^{-1} \in B$는 $R$ 위에서 정수적이므로 $r^{-D} + \sum_{e=0}^{D-1} a_e r^{-e} = 0$인 $D \ge 1$, $a_e \in R$이 있다. 양변에 $r^{D-1}$을 곱하면
$$
r^{-1} = -\sum_{e=0}^{D-1} a_e r^{D-1-e} \in R
$$
이다. 따라서 $R$은 체이다.
:::

## 예시와 반례

:::example[가우스 정수를 3 으로 나누기]
$R = \iota(\mathbb{Z})$, $B = \mathbb{Z}[i]$([[gaussian-integers|가우스 정수]])이고 $J = 3B$라 합시다. $a + bi \in J$인 것은 $a$와 $b$가 모두 $3$의 배수일 때이므로 $J \cap R = 3R$이고, $\overline{R}$은 $\mathbb{Z}_3$과 동형입니다. $B/J$는 $\overline{R}$ 위에서 $1$과 $i$의 잉여류로 생성되고, $i$의 잉여류는 $X^2 + 1$의 근입니다.
:::

:::example[ℤ[i] 에서 5 의 배수 찾기]
$b = 2 + i$이면 $(b - 2)^2 = -1$이므로 $b^2 - 4b + 5 = 0$이고 $b(4 - b) = 5$입니다. (3)의 증명의 $c$는 $b - 4$이고 $bc = -5$입니다. $4 - b = 2 - i$이므로 이 식은 $(2 + i)(2 - i) = 5$입니다.
:::

:::counterexample[위의 환이 정역이 아닌 경우]
$F$가 체이고 $B = F[X]/X^2F[X]$, $R$이 상수 다항식의 잉여류 전체라 합시다. $B$의 원소 $a + bx$($x$는 $X$의 잉여류, $x^2 = 0$)는 $(a + bx - a)^2 = 0$이므로 $R$ 위에서 정수적이고, $R$은 체입니다. 그러나 $x \ne 0$이고 $x^2 = 0$이므로 $B$는 체가 아닙니다. (3)도 깨집니다. $x(a + bx) = ax$가 $R$에 속하는 것은 $a = 0$, 곧 곱이 $0$일 때뿐입니다.
:::

:::counterexample[정수적이 아닌 확대에서 체 비교하기]
$R = \iota(\mathbb{Z})$이고 $B = \mathbb{C}$이면 $B$는 체이지만 $R$은 체가 아닙니다. (4)에 의해 이 확대는 정수적이 아니고, 증명에서 보듯이 $r = 2$의 역원 $\frac{1}{2}$이 정수적이 아닌 원소의 예입니다.
:::

## 확인 질문

:::check[R ⊆ B 가 정수적 확대이고 B 가 정역이며 원소가 유한 개인 R 이면 B 는 체인가?]
그렇습니다. $R$은 정역 $B$의 부분환이므로 정역이고, 원소가 유한 개인 정역은 체입니다($r \ne 0$을 곱하는 함수 $R \to R$이 단사이므로 전사입니다). 따라서 (4)에 의해 $B$는 체입니다. $B$의 원소가 유한 개일 필요는 없습니다.
:::

:::check[(2)에서 b/s 가 정수적이면 b 자신도 R 위에서 정수적인가?]
아닐 수 있습니다. $R = \iota(\mathbb{Z})$, $B = \mathbb{C}$이고 $S$가 $2$의 거듭제곱 전체이면, $\frac{1}{2} \in B$를 분모 $1$로 쓴 분수는 $S^{-1}R$에 속하므로 정수적입니다. 그러나 $\frac{1}{2}$은 $R$ 위에서 정수적이 아닙니다. (ii)의 $u$로는 $2$를 쓸 수 있습니다.
:::
