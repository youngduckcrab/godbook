---
title: 체 위의 유한생성 정역에서 원소 하나로 자르기
title_en: Minimal Primes over an Element of an Affine Domain
aliases: [원소 하나로 자를 때의 차원, 초곡면 절단의 차원, dimension of a hypersurface section]
kind: theorem
field: ring-theory
msc: ["13C15", "13B22"]
level: undergrad
summary: 체 위의 유한생성 가환 대수인 정역에서 0 도 가역원도 아닌 원소 하나를 잡으면, 그 원소 위의 극소 소 아이디얼로 나눈 환의 크룰 차원은 어느 것이나 꼭 하나 줄어든다. 원소 하나를 분모로 허락해도 크룰 차원은 바뀌지 않는다. 증명은 최소다항식의 상수항으로 문제를 다항식환으로 옮긴다.
requires: [ring, field, integral-domain, subring, ideal, quotient-ring, maximal-and-prime-ideals, ideals-of-a-quotient-ring, third-isomorphism-theorem-for-rings, product-of-finitely-many-ideals, radical-of-an-ideal, minimal-prime-ideals, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, field-of-fractions, algebraic-element-and-minimal-polynomial, integral-element-over-a-ring, integral-extension-basic-properties, integrally-closed-domain, lying-over-and-going-up, maximal-condition-on-submodules, finitely-generated-algebra, noether-normalization, krull-dimension, dimension-of-an-integral-extension, dimension-and-algebraic-independence, height-of-a-prime-ideal, dimension-of-a-hypersurface, ring-of-fractions, ideals-of-a-ring-of-fractions]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Dimension of finite type algebras over fields, Lemma 00OR, algebra.tex:27754–27778, Lemma 00OS, algebra.tex:27780–27797; 절 Dimension, Lemma 00KV 의 (1), algebra.tex:14640–14669; 절 Going down for integral over normal, Lemma 00H7, algebra.tex:8505–8522"
    checked: original
    note: "00KV 의 (1)은 뇌터 환에서 원소 하나 위의 극소 소 아이디얼의 높이가 0 이거나 1 이라는 것이고, 00OR 은 체 위의 다항식환에서 두 소 아이디얼 사이의 더 늘릴 수 없는 사슬의 길이가 높이의 차라는 것이다. 이 둘과 00OS 를 합치면 (2)의 두 등식이 나온다. 이 항목의 증명은 그 길을 따르지 않는다. 출처는 다항식환의 국소환이 정칙이고 코언–매콜리 환이라는 것을 쓰고, 이 항목은 (3)의 상수항을 써서 다항식환의 초곡면으로 옮긴다. (3)의 증명에서 쓰는, 정수적인 원소의 최소다항식의 계수가 아래 환에 든다는 사실이 00H7 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 $k$ 위의 [[finitely-generated-algebra|유한생성 가환 대수]]이면서 [[integral-domain|정역]]이라 하자. $k \subseteq A$로 본다. [[krull-dimension|크룰 차원]] $d = \operatorname{kdim} A$는 유한하다. [[ring-of-fractions|분수환]] $A_g$, $fA$ 위의 [[minimal-prime-ideals|극소 소 아이디얼]], [[radical-of-an-ideal|근기]] $\operatorname{rad}$, [[height-of-a-prime-ideal|높이]] $\operatorname{ht}$는 각 항목의 것이다. 다음이 성립한다.

1. (분모를 하나 허락하기) $g \in A$이고 $g \ne 0$이면 $\operatorname{kdim} A_g = d$이다.
2. (원소 하나로 자르기) $f \in A$가 $0$도 가역원도 아니라 하자. 그러면 $d \ge 1$이고, $fA$ 위의 모든 극소 소 아이디얼 $P$에서
   $$
   \begin{aligned}
   \operatorname{kdim} A/P &= d - 1, \\
   \operatorname{ht} P &= 1
   \end{aligned}
   $$
   이다. 또 $\operatorname{kdim} A/fA = d - 1$이다.
3. (최소다항식의 상수항) $y_1, \dots, y_d$가 $A$의 [[noether-normalization|뇌터 정규화]]이고 $B = k[y_1, \dots, y_d] \subseteq A$라 하자. $A$를 그 [[field-of-fractions|분수체]] $E$의 부분환으로 보고 $K = \{ab^{-1} : a, b \in B,\ b \ne 0\} \subseteq E$라 하자. $f \in A$, $f \ne 0$이면 $f$는 $K$ 위에서 대수적이고, 그 [[algebraic-element-and-minimal-polynomial|최소다항식]]의 상수항을 $a_0$이라 하면
   $$
   \begin{aligned}
   &a_0 \in B,\quad a_0 \ne 0,\quad a_0 \in fA, \\
   &\operatorname{rad}(fA) \cap B = \operatorname{rad}(a_0B)
   \end{aligned}
   $$
   이다. $f$가 $A$의 가역원인 것은 정확히 $a_0$이 $B$의 가역원일 때이다.
:::

:::english
Let $k$ be a field, and let $A$ be a finitely generated commutative $k$-algebra that is an integral domain. We regard $k \subseteq A$. The Krull dimension $d = \operatorname{kdim} A$ is finite. The ring of fractions $A_g$, the minimal prime ideals over $fA$, the radical $\operatorname{rad}$ and the height $\operatorname{ht}$ are as in the respective entries. The following hold.

1. (Allowing one denominator) If $g \in A$ and $g \ne 0$, then $\operatorname{kdim} A_g = d$.
2. (Cutting by one element) Let $f \in A$ be neither $0$ nor a unit. Then $d \ge 1$, and for every minimal prime ideal $P$ over $fA$ we have
   $$
   \begin{aligned}
   \operatorname{kdim} A/P &= d - 1, \\
   \operatorname{ht} P &= 1.
   \end{aligned}
   $$
   Moreover $\operatorname{kdim} A/fA = d - 1$.
3. (The constant term of the minimal polynomial) Let $y_1, \dots, y_d$ be a Noether normalization of $A$ and $B = k[y_1, \dots, y_d] \subseteq A$. Regard $A$ as a subring of its field of fractions $E$ and let $K = \{ab^{-1} : a, b \in B,\ b \ne 0\} \subseteq E$. If $f \in A$ and $f \ne 0$, then $f$ is algebraic over $K$, and if $a_0$ is the constant term of its minimal polynomial, then
   $$
   \begin{aligned}
   &a_0 \in B,\quad a_0 \ne 0,\quad a_0 \in fA, \\
   &\operatorname{rad}(fA) \cap B = \operatorname{rad}(a_0B).
   \end{aligned}
   $$
   The element $f$ is a unit of $A$ exactly when $a_0$ is a unit of $B$.
:::

## 직관

한 덩어리인 곡면을 식 하나로 자르면 곡선이 나오고, 한 덩어리인 곡선을 식 하나로 자르면 점들이 나옵니다. 자른 자리가 여러 조각이어도 조각마다 차원이 꼭 하나 줄어듭니다. 자른 자리의 어느 조각은 곡선이고 어느 조각은 외딴 점인 일은 일어나지 않습니다. (2)가 그 말입니다.

다항식환에서는 이미 압니다. 상수가 아닌 다항식 하나로 나누면 차원이 하나 줄어듭니다. 일반의 $A$는 다항식환 $B$ 위에 유한 겹으로 얹혀 있습니다. 그러면 위에서 $f = 0$으로 자른 도형을 아래로 내려 그림자를 보면 됩니다. 문제는 그림자의 식이 무엇인가입니다. 유한 겹이라는 말은 아래의 점 하나 위에 $A$의 점이 유한 개 있다는 것이고, 그 점들에서 $f$의 값을 모두 곱한 것이 $0$이 되는 자리가 그림자입니다. 최소다항식의 상수항 $a_0$이 (부호와 거듭제곱을 빼면) 그 곱의 노릇을 합니다. (3)은 $f = 0$의 그림자가 정확히 $a_0 = 0$이라는 말입니다.

자른 도형의 조각이 여럿이면 한 조각만 남기고 다른 조각을 치워야 합니다. 다른 조각 위에서 $0$이고 이 조각 위에서는 $0$이 아닌 원소 $g$를 분모로 허락하면 다른 조각이 사라집니다. 그래도 차원이 바뀌지 않는다는 것이 (1)입니다.

## 증명

:::idea
$fA$ 위의 극소 소 아이디얼 가운데 $P$만 남도록 분모를 하나 허락한 뒤, $P$를 뇌터 정규화 $B$로 내린다. 최소다항식의 상수항 $a_0$이 $P \cap B = \operatorname{rad}(a_0B)$를 주므로 다항식환의 초곡면의 차원으로 끝난다.
:::

:::hint
$f$의 최소다항식이 $T^m + a_{m-1}T^{m-1} + \cdots + a_0$이면 $a_0 = -f(f^{m-1} + \cdots + a_1)$입니다. 계수가 $B$에 드는 까닭은 $B$가 정수적으로 닫힌 정역이라는 것입니다.
:::

:::hint
$b \in B$의 거듭제곱이 $fg$이면 $g = b^ef^{-1}$의 최소다항식의 상수항을 $a_0$으로 적어 보십시오. $g$도 $B$ 위에서 정수적입니다.
:::

:::hint
극소 소 아이디얼이 $P = P_1, P_2, \dots, P_r$이면, $P_2, \dots, P_r$에는 모두 들고 $P$에는 들지 않는 원소를 분모로 허락하십시오.
:::

:::proof
$A$와 그 몫환, $A_g$는 모두 유한생성 가환 $k$-대수이고(유한생성 대수의 (3)의 (i), (ii)) 따라서 극대 조건을 가지며(그 (4)), 크룰 차원이 유한하다([[dimension-and-algebraic-independence|크룰 차원과 대수적 독립]]의 (2)). 몫환은 진아이디얼로 나눈 것만 생각한다.

**(1)** $A$는 정역이므로 $m \ge 0$이면 $g^m \ne 0$이고 $A_g$가 있다. $A_g$는 정역이다([[ring-of-fractions|분수환]]의 (6)). 그래서 $\{0\}$이 $A_g$의 소 아이디얼이고, 크룰 차원의 (4)의 (ii)에 의해 $\operatorname{kdim} A_g \le d$이다. $a$를 $\frac{a}{1}$로 보내는 $k$-대수 준동형 $A \to A_g$는 단사이므로(분수환의 (4)의 (i)) 크룰 차원과 대수적 독립의 (4)에 의해 $d \le \operatorname{kdim} A_g$이다.

**(3)** $B$는 다항식환 $k[Y_1, \dots, Y_d]$와 동형이므로 [[integrally-closed-domain|정수적으로 닫힌 정역]]의 (3)과 (1)에 의해 정수적으로 닫힌 정역이다. $A$는 $B$의 유한 확대이므로 $A$의 모든 원소는 $B$ 위에서 정수적이다([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (i)). 정수적으로 닫힌 정역의 (6)에 의해 다음이 성립한다.

(ㄱ) $\alpha \in A$이면 $\alpha$는 $K$ 위에서 대수적이고, $K$ 위의 최소다항식의 계수는 모두 $B$에 속한다.

$f$의 최소다항식을 $h = T^m + a_{m-1}T^{m-1} + \cdots + a_0$이라 하자. $m \ge 1$이고 (ㄱ)에 의해 $a_i \in B$이다. $a_0 = 0$이면 $T \mid h$이고 $h$는 모닉인 기약 다항식이므로 $h = T$, 곧 $f = 0$이 되어 모순이다. 따라서 $a_0 \ne 0$이다. $h(f) = 0$에서
$$
\begin{aligned}
a_0 = -f \cdot (&f^{m-1} + a_{m-1}f^{m-2} \\
&+ \cdots + a_1)
\end{aligned}
$$
이고 괄호 안은 $A$의 원소이므로($m = 1$이면 $1$이다) $a_0 \in fA$이다. 그러므로 $b \in B$이고 $b^e \in a_0B$이면 $b^e \in fA$이고, $\operatorname{rad}(a_0B) \subseteq \operatorname{rad}(fA) \cap B$이다.

거꾸로의 포함을 보이려고 먼저 다음을 보이자.

(ㄴ) $\alpha \in E$가 $0$이 아니고 $K$ 위에서 대수적이며 최소다항식의 차수가 $m$, 상수항이 $c_0$이라 하자. $s \in K$, $s \ne 0$이면 $\beta = s\alpha^{-1}$도 $K$ 위에서 대수적이고, 그 최소다항식의 차수는 $m$, 상수항은 $s^mc_0^{-1}$이다.

$\alpha$의 최소다항식을 $T^m + c_{m-1}T^{m-1} + \cdots + c_0$이라 하면, 위와 같은 까닭으로 $c_0 \ne 0$이다. 등식 $\alpha^m + c_{m-1}\alpha^{m-1} + \cdots + c_1\alpha + c_0 = 0$에 $s^mc_0^{-1}\alpha^{-m}$을 곱하면
$$
\begin{aligned}
&\beta^m + \sum_{i=1}^{m-1} c_ic_0^{-1}s^i\beta^{m-i} \\
&\quad + s^mc_0^{-1} = 0
\end{aligned}
$$
이다. $s^m\alpha^{i-m} = s^i\beta^{m-i}$이기 때문이다. 그래서 $\beta$는 상수항이 $s^mc_0^{-1}$이고 차수가 $m$인 모닉 다항식의 근이고, $\beta$의 최소다항식의 차수는 $m$ 이하이다(최소다항식의 (3)의 (ii)). $\beta \ne 0$이고 $\alpha = s\beta^{-1}$이므로 $\alpha$와 $\beta$를 바꾸어 같은 말을 하면 $m$은 $\beta$의 최소다항식의 차수 이하이다. 두 차수가 같으므로 최소다항식의 (3)의 (iii)에 의해 위의 다항식이 $\beta$의 최소다항식이다. (ㄴ)이 증명되었다.

$b \in B$이고 $b^e = fg$인 $e \ge 1$과 $g \in A$가 있다고 하자. $b = 0$이면 $b \in \operatorname{rad}(a_0B)$이다. $b \ne 0$이면 $s = b^e$은 $0$이 아닌 $K$의 원소이고 $g = sf^{-1}$이므로, (ㄴ)에 의해 $g$의 최소다항식의 상수항은 $b^{em}a_0^{-1}$이다. $g \in A$이므로 (ㄱ)에 의해 $b^{em}a_0^{-1} \in B$이다. 따라서 $b^{em} \in a_0B$이고 $b \in \operatorname{rad}(a_0B)$이다.

끝으로 아이디얼이 환 전체인 것은 정확히 근기가 환 전체일 때이고([[radical-of-an-ideal|아이디얼의 근기]]의 (2)), $\operatorname{rad}(fA) = A$인 것은 정확히 $1 \in \operatorname{rad}(fA) \cap B$일 때이다. 그래서 $fA = A$인 것은 정확히 $a_0B = B$일 때이다.

**(2)** $fA$는 진아이디얼이므로 $fA$ 위의 극소 소 아이디얼은 하나 이상 있고 유한 개이다(극소 소 아이디얼의 (2)). 그것을 $P = P_1, P_2, \dots, P_r$이라 하자.

*하나만 남기기.* 다음을 만족하는 정역 $A'$과 $f' \in A'$이 있음을 보이자: $A'$은 유한생성 가환 $k$-대수이고 $\operatorname{kdim} A' = d$이며, $f' \ne 0$이고, $P' = \operatorname{rad}(f'A')$은 $A'$의 소 아이디얼이며 $\operatorname{kdim} A'/P' = \operatorname{kdim} A/P$이다.

$r = 1$이면 $A' = A$, $f' = f$로 둔다. $\operatorname{rad}(fA) = P$이다(극소 소 아이디얼의 (3)). $r \ge 2$라 하자. $2 \le i \le r$이면 $P_i \not\subseteq P$이다. $fA \subseteq P_i \subseteq P$라면 $P$가 극소이므로 $P_i = P$가 되기 때문이다. $P$가 소 아이디얼이므로 $P_2P_3 \cdots P_r \not\subseteq P$이고([[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (9)) 이 곱의 원소 가운데 $P$에 들지 않는 $g$가 있다. $g$는 $P_2, \dots, P_r$에 모두 든다. $A' = A_g$, $f' = \frac{f}{1}$로 두자. $g \ne 0$이므로 (1)에 의해 $\operatorname{kdim} A' = d$이고, $A \to A_g$가 단사이므로 $f' \ne 0$이다.

$S = \{g^m : m \ge 0\}$이라 하자. [[ideals-of-a-ring-of-fractions|분수환의 아이디얼]]의 (3)의 (ii)에 의해 $A_g$의 소 아이디얼은 $g \notin Q$인 $A$의 소 아이디얼 $Q$로 만든 $S^{-1}Q$이고, $f' \in S^{-1}Q$인 것은 정확히 $f \in Q$일 때이다(그 (i)). 그런 $Q$는 어떤 $P_i$를 포함하는데(극소 소 아이디얼의 (2)) $i \ge 2$이면 $g \in P_i \subseteq Q$가 되어 모순이므로 $P \subseteq Q$이다. $g \notin P$이므로 $S^{-1}P$도 $f'$을 원소로 갖는 소 아이디얼이다. 그러므로 $S^{-1}P$는 $f'A'$ 위의 하나뿐인 극소 소 아이디얼이고, 극소 소 아이디얼의 (3)에 의해 $P' = \operatorname{rad}(f'A') = S^{-1}P$이다. 분수환의 아이디얼의 (4)에 의해 $A'/P'$은 $A/P$에서 $g + P$를 분모로 허락한 분수환과 동형이다. $A/P$는 유한생성 가환 $k$-대수인 정역이고 $g + P \ne 0$이므로, (1)을 $A/P$에 쓰면 $\operatorname{kdim} A'/P' = \operatorname{kdim} A/P$이다.

*다항식환으로 내리기.* 이제 $\operatorname{kdim} A'/P' = d - 1$을 보이면 된다. $y_1, \dots, y_l$을 $A'$의 뇌터 정규화라 하면(뇌터 정규화의 (1)) 크룰 차원과 대수적 독립의 (1)에 의해 $l = d$이다. $B = k[y_1, \dots, y_d]$라 하고 (3)을 $A'$과 $f'$에 써서 $a_0 \in B$를 얻으면
$$
P' \cap B = \operatorname{rad}(a_0B)
$$
이다. $P'$은 진아이디얼이므로 $1 \notin P' \cap B$이고, 따라서 $a_0$은 $B$의 가역원이 아니다. $a_0 \ne 0$이기도 하므로, 동형사상 $k[Y_1, \dots, Y_d] \to B$에서 $a_0$에 대응하는 다항식은 상수가 아니다. 특히 $d \ge 1$이고, [[dimension-of-a-hypersurface|초곡면의 크룰 차원]]의 (1)에 의해 $\operatorname{kdim} B/a_0B = d - 1$이다.

$\mathfrak{p} = P' \cap B$는 $B$의 소 아이디얼이다. $a_0$을 원소로 갖는 $B$의 소 아이디얼은 근기 아이디얼이므로 $\operatorname{rad}(a_0B) = \mathfrak{p}$를 포함한다. 그래서 [[ideals-of-a-quotient-ring|몫환의 소 아이디얼]]의 (3)과 (4)에 의해 $B/a_0B$의 극소 소 아이디얼은 $\mathfrak{p}/a_0B$ 하나이고, 크룰 차원의 (5)와 [[third-isomorphism-theorem-for-rings|환의 제3 동형 정리]]에 의해 $\operatorname{kdim} B/\mathfrak{p} = \operatorname{kdim} B/a_0B = d - 1$이다. $A'/P'$은 $B/\mathfrak{p}$와 동형인 부분환의 유한 확대이므로([[integral-extension-basic-properties|정수적 확대의 기본 성질]]의 (1)) [[dimension-of-an-integral-extension|정수적 확대의 크룰 차원]]의 (3)에 의해 $\operatorname{kdim} A'/P' = \operatorname{kdim} B/\mathfrak{p} = d - 1$이다.

*나머지.* $f \in P$이고 $f \ne 0$이므로 $P \ne \{0\}$이고 높이의 (2)에 의해 $\operatorname{ht} P \ge 1$이다. 높이의 (4)의 (ii)에 의해 $\operatorname{ht} P \le d - (d - 1) = 1$이다. $A/fA$의 극소 소 아이디얼은 $P_i/fA$ 전체이고 $(A/fA)/(P_i/fA) \cong A/P_i$의 크룰 차원은 모두 $d - 1$이므로, 크룰 차원의 (5)에 의해 $\operatorname{kdim} A/fA = d - 1$이다.
:::

## 예시와 반례

:::example[뾰족한 곡선과 직선]
$A = k[X, Y]/(Y^2 - X^3)$이고 $x$, $y$가 잉여류라 합시다. $Y^2 - X^3$은 $Y$에 관한 이차식이고 $X^3$은 $k[X]$에서 제곱이 아니므로 기약이고, $A$는 정역입니다. $B = k[x]$ 위에서 $A$는 $1, y$로 생성되고 $d = 1$입니다.

$f = y - x$라 하면 $y = f + x$이므로 $(f + x)^2 = x^3$이고, $f$의 최소다항식은 $T^2 + 2xT + x^2 - x^3$입니다. 상수항은 $a_0 = x^2(1 - x)$입니다. 직선 $Y = X$와 곡선이 만나는 점은 $(0, 0)$과 $(1, 1)$이고, $a_0$이 $0$이 되는 자리는 그 $x$좌표 $0$과 $1$입니다. $fA$ 위의 극소 소 아이디얼은 $(x, y)$와 $(x - 1, y - 1)$ 둘이고, 두 몫환은 $k$와 동형이어서 크룰 차원이 $0 = d - 1$입니다.
:::

:::example[원뿔을 접하는 평면으로 자르기]
$A = k[X, Y, Z]/(XY - Z^2)$에서 $B = k[x + y, z]$로 두면, $x$는 $T^2 - (x + y)T + z^2$의 근이고 $A = B[x]$이므로 $A$는 $B$의 유한 확대입니다. $x + y, z$는 뇌터 정규화이고 $d = 2$입니다. $f = x$이면 $a_0 = z^2$입니다. $xA$ 위의 극소 소 아이디얼은 $P = (x, z)$ 하나이고, $P \cap B$는 $z$가 생성하는 $B$의 아이디얼로 $\operatorname{rad}(z^2B)$와 같습니다. $A/P \cong k[Y]$의 크룰 차원은 $1 = d - 1$입니다.
:::

:::example[$B$에 드는 원소]
$f \in B$이면 최소다항식은 $T - f$이고 $a_0 = -f$입니다. (3)은 $\operatorname{rad}(fA) \cap B = \operatorname{rad}(fB)$가 됩니다. $f$의 배수를 $A$에서 만들어도 $B$에 새로 들어오는 것은 거듭제곱이 이미 $f$의 배수였던 것뿐입니다.
:::

:::counterexample[평면과 직선을 합친 도형 자르기]
$A = k[X, Y, Z]/(XZ, YZ)$는 평면 $Z = 0$과 직선 $X = Y = 0$을 합친 도형의 환이고 크룰 차원은 $2$입니다. $f = z - 1$은 $0$도 가역원도 아닙니다. $z - 1$을 품는 소 아이디얼은 $xz = yz = 0$에서 $x$와 $y$를 품으므로 $(x, y, z - 1)$뿐이고, 그것으로 나눈 환 $k$의 크룰 차원은 $0$입니다. $f = 0$으로 자르면 평면은 아예 비껴가고 직선에서 점 하나만 남습니다. (2)의 $d - 1 = 1$이 아닙니다.
:::

:::counterexample[유한생성이 아닌 정역 자르기]
$V$가 $k[X]$에서 소 아이디얼 $(X)$에서의 분수환이고 $A = V[Y]$라 합시다. $A$는 $k$를 품는 정역이지만 유한생성 $k$-대수가 아닙니다. $\{0\}$, $(X)$, $(X, Y)$가 길이 $2$인 사슬이므로 크룰 차원은 $1$보다 큽니다. $f = XY - 1$로 나누면 $V$에 $X$의 역원을 붙인 환, 곧 체 $k(X)$가 됩니다. 그래서 $P = fA$는 소 아이디얼이고 $A/P$의 크룰 차원은 $0$입니다. 원소 하나로 잘랐는데 차원이 둘 이상 줄었습니다. (1)도 어긋납니다. $V$에서 $X$를 분모로 허락하면 크룰 차원이 $1$에서 $0$으로 줄어듭니다.
:::

## 확인 질문

:::check[$d = 0$이면 (2)는 무엇을 말합니까?]
아무것도 말하지 않습니다. $d = 0$이면 정역 $A$는 체이므로 $0$이 아닌 원소가 모두 가역원이고, (2)의 가정을 만족하는 $f$가 없습니다. (2)의 "$d \ge 1$이다"가 바로 그런 $f$가 있으면 $A$가 체가 아니라는 말입니다.
:::

:::check[$fA$ 위의 극소 소 아이디얼이 아니라 $f$를 원소로 갖는 아무 소 아이디얼 $Q$에서는 $\operatorname{kdim} A/Q$가 얼마입니까?]
$d - 1$ 이하입니다. $Q$는 어떤 극소 소 아이디얼 $P$를 포함하고 $A/Q$는 $A/P$의 몫환이기 때문입니다. $Q \ne P$이면 $d - 1$보다 작습니다. $k[X, Y]$에서 $f = X$, $Q = (X, Y)$이면 $\operatorname{kdim} A/Q = 0$입니다.
:::
