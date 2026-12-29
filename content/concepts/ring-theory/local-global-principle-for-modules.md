---
title: 극대 아이디얼마다 확인하기
title_en: Checking at Maximal Ideals
aliases: [국소–대역 원리, 국소 성질, local-global principle, local property]
kind: theorem
field: ring-theory
msc: ["13B30", "13C05"]
level: undergrad
summary: 극대 조건을 갖는 환 위의 가군에서 원소가 부분가군에 드는지, 가군이 영가군인지, 준동형이 단사이거나 전사인지는 모든 극대 아이디얼에서 분수가군으로 옮겨 확인하면 된다. 정역은 분수체 안에서 극대 아이디얼마다 만든 분수환의 교집합이다.
requires: [ring, module, submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, ideal, integral-domain, field-of-fractions, maximal-and-prime-ideals, ring-homomorphism, maximal-condition-on-submodules, ring-of-fractions, module-of-fractions, exactness-of-fractions, ideals-of-a-ring-of-fractions, local-ring]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Glueing properties, Lemma 00HN, algebra.tex:4057–4138; 절 Normal rings, Lemma 030B 의 증명, algebra.tex:8195–8205"
    checked: original
    note: "출처의 Lemma 00HN 은 원소, 가군, 완전열, 단사와 전사를 극대 아이디얼마다(소 아이디얼마다) 확인할 수 있다는 것을 여러 번호로 적고, 원소의 소멸 아이디얼이 어느 극대 아이디얼에도 포함되지 않아 환 전체라는 것으로 증명한다. 이 항목도 같은 생각을 쓰되, 부분가군에 드는지를 (1)로 두고 나머지를 거기서 얻는다. 출처는 아무 환에서나 진술하고, 이 항목은 진아이디얼을 품는 극대 아이디얼을 극대 조건에서 얻으므로 R 의 극대 조건을 가정한다. (5)는 분모가 될 수 있는 원소의 아이디얼에 같은 논증을 쓴 것이다. 정역 R 이 분수체 안에서 모든 R_𝔪 의 교집합이라는 것은 Lemma 030B 의 증명에 같은 아이디얼 {x ∈ R : xg ∈ R} 을 쓰는 논증으로 들어 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 국소화와 국소환의 진술을 끝의 경우와 인용한 번호로 다시 따지고 출처 메모를 원문과 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 [[maximal-condition-on-submodules|극대 조건]]을 갖는, 단위원을 갖는 [[ring|가환환]]이고 $M$, $M'$이 $R$-[[module|가군]]이라 하자($M$, $M'$에는 유한생성이나 극대 조건을 가정하지 않는다). $R$의 [[maximal-and-prime-ideals|극대 아이디얼]] $\mathfrak{m}$은 소 아이디얼이므로 $R_{\mathfrak{m}}$([[ring-of-fractions|곱셈에 닫힌 집합과 분수환]])과 $M_{\mathfrak{m}}$, $\varphi_{\mathfrak{m}}$([[module-of-fractions|분수가군]])이 있다. $N$이 $M$의 [[submodule|부분가군]]일 때 $N_{\mathfrak{m}} \subseteq M_{\mathfrak{m}}$은 [[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 (2)의 것이다. 아래에서 $\mathfrak{m}$은 $R$의 극대 아이디얼이다.

1. (원소) $x \in M$이고 $N$이 $M$의 부분가군이라 하자. $x \in N$인 것은 정확히 모든 $\mathfrak{m}$에서 $\frac{x}{1} \in N_{\mathfrak{m}}$일 때이다. 특히 $x = 0_M$인 것은 정확히 모든 $\mathfrak{m}$에서 $M_{\mathfrak{m}}$의 원소 $\frac{x}{1}$이 $0$일 때이다.
2. (영가군) $M = \{0_M\}$인 것은 정확히 모든 $\mathfrak{m}$에서 $M_{\mathfrak{m}} = \{0\}$일 때이다.
3. (부분가군) $N$, $N'$이 $M$의 부분가군이라 하자. $N \subseteq N'$인 것은 정확히 모든 $\mathfrak{m}$에서 $N_{\mathfrak{m}} \subseteq N'_{\mathfrak{m}}$일 때이고, $N = N'$인 것은 정확히 모든 $\mathfrak{m}$에서 $N_{\mathfrak{m}} = N'_{\mathfrak{m}}$일 때이다. 특히 $R$의 두 아이디얼 $I$, $I'$이 같은 것은 정확히 모든 $\mathfrak{m}$에서 $IR_{\mathfrak{m}} = I'R_{\mathfrak{m}}$일 때이다($IR_{\mathfrak{m}}$은 [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 것이고, $M = R$일 때의 $I_{\mathfrak{m}}$이다).
4. (준동형) $\varphi : M \to M'$이 $R$-[[module-homomorphism|준동형]]이라 하자. $\varphi$가 단사인 것은 정확히 모든 $\mathfrak{m}$에서 $\varphi_{\mathfrak{m}}$이 단사일 때이다. 전사와 동형사상에 대해서도 같다.
5. (정역) $R = D$가 [[integral-domain|정역]]이고 $\operatorname{Frac} D$, $\iota_D$가 [[field-of-fractions|분수체]]의 것이라 하자. $z \in \operatorname{Frac} D$에 대하여 $z \in \iota_D(D)$인 것은 정확히, 모든 $\mathfrak{m}$에서 $z = \iota_D(a)\,\iota_D(s)^{-1}$인 $a \in D$와 $s \in D - \mathfrak{m}$이 있을 때이다($a$, $s$는 $\mathfrak{m}$마다 달라도 된다). 곧 $D_{\mathfrak{m}}$을 분수환의 (6)의 단사 준동형으로 $\operatorname{Frac} D$에 옮긴 부분환을 모두 교집합하면 $\iota_D(D)$이다.
:::

:::english
Let $R$ be a commutative ring with unity having the maximal condition, and let $M$, $M'$ be $R$-modules (neither finite generation nor the maximal condition is assumed for $M$, $M'$). A maximal ideal $\mathfrak{m}$ of $R$ is prime, so we have $R_{\mathfrak{m}}$ (rings of fractions) and $M_{\mathfrak{m}}$, $\varphi_{\mathfrak{m}}$ (modules of fractions). For a submodule $N$ of $M$, $N_{\mathfrak{m}} \subseteq M_{\mathfrak{m}}$ is as in (2) of exactness of fractions. Below, $\mathfrak{m}$ denotes a maximal ideal of $R$.

1. (Elements) Let $x \in M$ and let $N$ be a submodule of $M$. Then $x \in N$ exactly when $\frac{x}{1} \in N_{\mathfrak{m}}$ for all $\mathfrak{m}$. In particular, $x = 0_M$ exactly when the element $\frac{x}{1}$ of $M_{\mathfrak{m}}$ is $0$ for all $\mathfrak{m}$.
2. (Zero module) $M = \{0_M\}$ exactly when $M_{\mathfrak{m}} = \{0\}$ for all $\mathfrak{m}$.
3. (Submodules) Let $N$, $N'$ be submodules of $M$. Then $N \subseteq N'$ exactly when $N_{\mathfrak{m}} \subseteq N'_{\mathfrak{m}}$ for all $\mathfrak{m}$, and $N = N'$ exactly when $N_{\mathfrak{m}} = N'_{\mathfrak{m}}$ for all $\mathfrak{m}$. In particular, two ideals $I$, $I'$ of $R$ are equal exactly when $IR_{\mathfrak{m}} = I'R_{\mathfrak{m}}$ for all $\mathfrak{m}$ ($IR_{\mathfrak{m}}$ is as in ideals of a ring of fractions; it is $I_{\mathfrak{m}}$ for $M = R$).
4. (Homomorphisms) Let $\varphi : M \to M'$ be an $R$-homomorphism. Then $\varphi$ is injective exactly when $\varphi_{\mathfrak{m}}$ is injective for all $\mathfrak{m}$. The same holds for surjective and for isomorphism.
5. (Integral domains) Let $R = D$ be an integral domain and let $\operatorname{Frac} D$ and $\iota_D$ be as in the field of fractions. For $z \in \operatorname{Frac} D$, we have $z \in \iota_D(D)$ exactly when for every $\mathfrak{m}$ there are $a \in D$ and $s \in D - \mathfrak{m}$ with $z = \iota_D(a)\,\iota_D(s)^{-1}$ ($a$ and $s$ may depend on $\mathfrak{m}$). That is, the intersection of all the subrings obtained by carrying $D_{\mathfrak{m}}$ into $\operatorname{Frac} D$ by the injective homomorphism in (6) of rings of fractions is $\iota_D(D)$.
:::

## 직관

정수가 $0$인지 알고 싶을 때 소수마다 그 소수로 몇 번이나 나누어떨어지는지를 따로 볼 수 있습니다. 이 항목은 가군에 관한 물음을 극대 아이디얼마다 따로 보고 모으는 방법입니다. $\mathfrak{m}$ 하나를 고르면 $\mathfrak{m}$ 바깥의 원소는 모두 나눌 수 있게 되어 환이 [[local-ring|국소환]]으로 단순해집니다. 그 대신 다른 극대 아이디얼에 관한 정보는 잃습니다. 정보가 하나도 빠지지 않으려면 모든 극대 아이디얼을 보아야 하고, 그것으로 충분하다는 것이 정리의 내용입니다.

증명의 생각은 "실패의 증거를 모은 아이디얼"입니다. $x$가 $N$에 드는지 물을 때, $rx \in N$인 $r$를 모으면 아이디얼이 됩니다. $1$이 여기 들면 성공입니다. 들지 않으면 이 아이디얼은 어떤 극대 아이디얼 안에 갇히고, 바로 그 극대 아이디얼에서 실패가 드러납니다.

주의할 점은 (4)의 준동형 $\varphi$가 처음부터 주어져 있다는 것입니다. 극대 아이디얼마다 $M_{\mathfrak{m}}$과 $M'_{\mathfrak{m}}$이 동형이라는 것만으로는 이 정리를 쓸 수 없습니다.

## 증명

:::idea
$\{r \in R : rx \in N\}$은 아이디얼이다. 이것이 진아이디얼이면 극대 아이디얼 $\mathfrak{m}$에 포함되고, 그러면 $\frac{x}{1} \in N_{\mathfrak{m}}$이 될 수 없다.
:::

:::hint
$\frac{x}{1} \in N_{\mathfrak{m}}$이라는 것을 $M$ 안의 조건으로 바꾸면, $sx \in N$인 $s \notin \mathfrak{m}$이 있다는 것입니다.
:::

:::proof
**1.** $x \in N$이면 $\frac{x}{1} \in N_{\mathfrak{m}}$이다. 거꾸로 모든 $\mathfrak{m}$에서 $\frac{x}{1} \in N_{\mathfrak{m}}$이라 하고 $J = \{r \in R : rx \in N\}$으로 두자. $J$는 $R$의 [[ideal|아이디얼]]이다($0x = 0_M \in N$이고, $rx, r'x \in N$, $c \in R$이면 $(r - r')x \in N$, $(cr)x \in N$이다). $J$가 진아이디얼이면 [[maximal-condition-on-submodules|극대 조건]]의 (4)에 의해 $J \subseteq \mathfrak{m}$인 극대 아이디얼 $\mathfrak{m}$이 있다. [[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 (2)의 (ii)에 의해 $sx \in N$인 $s \in R - \mathfrak{m}$이 있고, $s \in J \subseteq \mathfrak{m}$이 되어 모순이다. 따라서 $J = R$이고 $1 \in J$, 곧 $x \in N$이다. 둘째 문장은 $N = \{0_M\}$인 경우이다($N_{\mathfrak{m}} = \{0\}$).

**2.** $M = \{0_M\}$이면 $M_{\mathfrak{m}} = \{0\}$이다. 거꾸로 모든 $M_{\mathfrak{m}} = \{0\}$이면 (1)에 의해 모든 $x \in M$이 $0_M$이다.

**3.** $N \subseteq N'$이면 같은 항목의 (2)의 (i)에 의해 $N_{\mathfrak{m}} \subseteq N'_{\mathfrak{m}}$이다. 거꾸로 모든 $\mathfrak{m}$에서 $N_{\mathfrak{m}} \subseteq N'_{\mathfrak{m}}$이고 $x \in N$이면, 모든 $\mathfrak{m}$에서 $\frac{x}{1} \in N'_{\mathfrak{m}}$이므로 (1)에 의해 $x \in N'$이다. 등호는 두 포함을 합친 것이고, 아이디얼은 $M = R$인 경우이다.

**4.** 같은 항목의 (3)에 의해 $\operatorname{Ker}(\varphi_{\mathfrak{m}}) = (\operatorname{Ker} \varphi)_{\mathfrak{m}}$이고 $\operatorname{Ran}(\varphi_{\mathfrak{m}}) = (\operatorname{Ran} \varphi)_{\mathfrak{m}}$이다. $\varphi$가 단사인 것은 $\operatorname{Ker} \varphi = \{0_M\}$과 같고([[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)), (2)를 $\operatorname{Ker} \varphi$에 쓰면 이것은 모든 $\operatorname{Ker}(\varphi_{\mathfrak{m}}) = \{0\}$과 같다. 전사인 것은 $\operatorname{Ran} \varphi = M'$과 같고 (3)에 의해 모든 $\operatorname{Ran}(\varphi_{\mathfrak{m}}) = M'_{\mathfrak{m}}$과 같다. 동형사상은 둘을 합친 것이다.

**5.** $z = \iota_D(d)$이면 $a = d$, $s = 1$로 둔다. 거꾸로 $z$가 조건을 만족한다고 하고 $J = \{r \in D : \iota_D(r)z \in \iota_D(D)\}$로 두자. $\iota_D(D)$는 부분환이고 $\iota_D$는 [[ring-homomorphism|환 준동형]]이므로 $J$는 $D$의 아이디얼이다. $J$가 진아이디얼이면 $J \subseteq \mathfrak{m}$인 극대 아이디얼 $\mathfrak{m}$이 있고, $z = \iota_D(a)\iota_D(s)^{-1}$인 $s \in D - \mathfrak{m}$에 대하여 $\iota_D(s)z = \iota_D(a)$이므로 $s \in J \subseteq \mathfrak{m}$이 되어 모순이다. 따라서 $1 \in J$이고 $z \in \iota_D(D)$이다. 마지막 문장은 분수환의 (6)에서 상이 $\{[(a, s)] : a \in D,\ s \in D - \mathfrak{m}\}$이고 $[(a, s)] = \iota_D(a)\iota_D(s)^{-1}$인 것(분수체의 (6))이다.
:::

## 예시와 반례

:::example[ℤ 의 두 아이디얼을 소수마다 비교하기]
$\mathbb{Z}$는 극대 조건을 갖고 극대 아이디얼은 소수 $p$에 대한 $p\mathbb{Z}$입니다. $a = p^kb$, $p \nmid b$이면 $\mathfrak{m} = p\mathbb{Z}$에서 $b$가 가역원이 되므로 $(a\mathbb{Z})_{\mathfrak{m}} = (p^k\mathbb{Z})_{\mathfrak{m}}$입니다. $12\mathbb{Z}$는 $2$에서 $4\mathbb{Z}$, $3$에서 $3\mathbb{Z}$, 다른 소수에서는 전체가 됩니다. $36\mathbb{Z}$와는 $3$에서만 다르고, (3)대로 그 하나의 차이로 두 아이디얼이 구별됩니다.
:::

:::example[분수가 정수인지 소수마다 묻기]
$D = \mathbb{Z}$에 (5)를 쓰면, 유리수가 정수인 것은 정확히 소수 $p$마다 $p$로 나누어떨어지지 않는 분모로 쓸 수 있을 때입니다. $\frac{30}{6}$은 $p = 2$에서 $\frac{15}{3}$, $p = 3$에서 $\frac{10}{2}$, 다른 $p$에서는 그대로 두면 됩니다. $\frac{5}{6}$은 $p = 2$에서 홀수인 분모로 쓸 수 없습니다. $5s = 6a$이면 $s$가 짝수이기 때문입니다.
:::

:::counterexample[극대 아이디얼을 하나만 보는 경우]
$\mathbb{Z}$-가군 $M = \mathbb{Z}_3$과 $\mathfrak{m} = 2\mathbb{Z}$를 봅시다. $3 \in \mathbb{Z} - \mathfrak{m}$이고 $3M = \{0_M\}$이므로 $M_{\mathfrak{m}} = \{0\}$입니다. 그러나 $M \ne \{0_M\}$입니다. $M$의 원소는 $\mathfrak{m} = 3\mathbb{Z}$에서만 드러납니다.
:::

:::counterexample[극대 아이디얼마다 정역이지만 정역이 아닌 환]
환 $\mathbb{Z}_6$의 극대 아이디얼은 $[2]\mathbb{Z}_6$과 $[3]\mathbb{Z}_6$입니다. $\mathfrak{m} = [2]\mathbb{Z}_6$이면 분모는 $[1], [3], [5]$이고 $[3][2] = [0]$이므로 $\mathfrak{m}$의 원소가 모두 $0$이 되어, 분수환은 원소가 둘인 체입니다. $\mathfrak{m} = [3]\mathbb{Z}_6$이면 $[2][3] = [0]$이므로 마찬가지로 원소가 셋인 체입니다. 두 분수환이 모두 정역이지만 $\mathbb{Z}_6$은 $[2][3] = [0]$이라 정역이 아닙니다. 극대 아이디얼마다 성립하는 모든 성질이 환 자체로 넘어오는 것은 아닙니다.
:::

## 확인 질문

:::check[R 가 체이면 이 정리는 무엇을 말하는가?]
극대 아이디얼은 $\{0\}$ 하나이고 분모는 $0$이 아닌 원소, 곧 가역원뿐입니다. $M_{\{0\}}$은 $M$과 같은 정보를 가지므로 모든 번호가 당연한 말이 됩니다.
:::

:::check[유한 아벨군 M 을 ℤ-가군으로 보고 극대 아이디얼 pℤ 에서 M 이 {0} 이 되는 소수 p 는 어떤 것인가?]
$M$의 원소의 개수 $n$을 나누지 않는 $p$에서는 $n \in \mathbb{Z} - p\mathbb{Z}$이고 $nM = \{0_M\}$이므로 $\{0\}$이 됩니다. $p$가 $n$을 나누면 위수가 $p$인 원소 $x$가 있고, $p \nmid s$이면 $sx \ne 0_M$이므로 $\{0\}$이 아닙니다. 따라서 $n$을 나누지 않는 소수가 답입니다.
:::
