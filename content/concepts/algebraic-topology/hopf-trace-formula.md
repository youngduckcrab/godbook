---
title: 호프 대각합 공식
title_en: Hopf Trace Formula
aliases: [호프 대각합 정리, 사슬 사상의 대각합의 교대합, Hopf trace theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "55N10", "15A15"]
level: undergrad
summary: 단체 복합체의 체 계수 사슬 복합체에서 자신으로의 사슬 사상에 대하여, 사슬군에서의 대각합의 교대합과 호몰로지에서의 대각합의 교대합이 같음을 보인다. 항등 사슬 사상에 쓰면 오일러–푸앵카레 공식을 체 안에서 읽은 등식이 된다.
requires: [field, abstract-simplicial-complex, simplicial-complex-examples, chain-group, cycles-and-boundaries, simplicial-homology, homology-of-simplex-and-its-boundary, chain-map-and-induced-map, chain-map-of-a-simplicial-map, homology-with-field-coefficients, matrix-in-bases-over-a-field, trace-of-linear-map-over-a-field, trace-on-subspace-and-quotient, sum-over-a-finite-set-in-an-abelian-group, finite-sums-in-a-ring, euler-characteristic-of-a-complex, euler-poincare-formula, quotient-module, integers-modulo-n]
sources:
  - ref: abdullahi-kumam-staecker-digital-lefschetz
    loc: "2.4 Traces in Homology, Theorem 21, pp.6–7; 3. Simplicial Lefschetz Number, Example 23 과 Definition 24 뒤 문단, p.7"
    checked: original
    note: "진술과 증명의 길의 근거이다. 출처는 B_{−1} = B_n = 0 을 가정한 사슬 복합체에서 C_q 와 Z_q, Z_q 와 B_q 에 Lemma 20 을 차례로 쓰고 C_q/Z_q 를 B_{q−1} 과 동일시해 tr(f_q) 를 세 항으로 나눈 뒤, 교대합에서 B_q 의 항이 부호가 반대로 두 번 나와 지워진다고 적는다. 이 등식을 문헌에서 흔히 'the Hopf Trace Formula' 라 부른다고도 적는다. 출처의 대각합은 유한생성 아벨군의 준동형의 것이고 이 항목의 것은 체 위의 선형사상의 것이다. Definition 24 뒤 문단은 Theorem 21 을 항등사상에 써서 오일러 지표의 두 식이 같다고 하고, (3)이 같은 셈이다. 확인 질문 '$K \\ne \\emptyset$이고 $g$가 상수 단체 사상이면 (2)의 두 합은 무엇인가?'는 상수함수를 다루는 Example 23 과 같은 물음이다. 출처는 호몰로지에서 셈하고, 확인 질문은 사슬군에서 셈한다."
  - ref: bjorner-brouwer
    loc: "4.1절, Theorem 4.1, p.39"
    checked: original
    note: "출처는 'The Hopf trace theorem' 이라는 이름으로 유한 단체 복합체와 아무 체 k 에서 진술하고, 증명은 단체 호몰로지의 정의와 간단한 선형대수를 쓴다고 하며 다른 책으로 미룬다. 출처는 정수 계수에서도 호몰로지를 꼬임 부분군으로 나눈 몫의 대각합으로 같은 등식이 성립한다고 적는다. 이 항목은 체 계수만 다룬다. (3)은 출처가 같은 쪽에서 이 정리를 항등사상에 쓰면 오일러–푸앵카레 공식이 된다고 적은 것이다."
status: reviewed
added: 2026-12-22
updated: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $C_p(K; F)$와 $e_\sigma$는 [[chain-group|사슬군]], $H_p(K; F)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. 사슬 복합체 $C(K; F)$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (1)의 것이고, 사슬 사상과 유도 사상 $H_p(f)$는 [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 것이다. $F$는 [[field|체]]이다. $C_p(K; F)$와 $H_p(K; F)$는 $F$ 위의 유한차원 벡터공간이고([[homology-with-field-coefficients|체 계수 호몰로지의 차원]]), 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. $(-1)^p$는 [[euler-characteristic-of-a-complex|오일러 지표]]의 $1$ 또는 $-1$이고, $F$의 원소에 곱할 때는 $F$의 $1$ 또는 $-1$로 읽는다.

$K$가 단체 복합체이고 $f : C(K; F) \to C(K; F)$가 사슬 사상이며, $m \ge -1$은 $p > m$인 모든 정수 $p$에서 $K^{(p)} = \emptyset$인 정수라 하자.

1. (사슬군에서의 대각합) $0$ 이상인 모든 정수 $p$에서
   $$
   \operatorname{tr} f_p = \sum_{\sigma \in K^{(p)}} f_p(e_\sigma)(\sigma)
   $$
   이다. 여기서 $f_p(e_\sigma)(\sigma)$는 $p$-사슬 $f_p(e_\sigma)$의 $\sigma$에서의 값이다.
2. (호프 대각합 공식) $F$에서
   $$
   \begin{aligned}
   &\sum_{p=0}^{m} (-1)^p \operatorname{tr} f_p \\
   &\quad = \sum_{p=0}^{m} (-1)^p \operatorname{tr} H_p(f)
   \end{aligned}
   $$
   이다.
3. (항등 사슬 사상) $f$가 항등 사슬 사상이면 (2)는 $F$에서의 등식
   $$
   \begin{aligned}
   &\sum_{p=0}^{m} (-1)^p\, |K^{(p)}| \cdot 1 \\
   &\ = \sum_{p=0}^{m} (-1)^p \dim_F H_p(K; F) \cdot 1
   \end{aligned}
   $$
   이다. 이것은 [[euler-poincare-formula|오일러–푸앵카레 공식]]의 (2), (3)의 정수의 등식의 양변에 $F$의 $1$을 곱한 것이다.
:::

:::english
Let $K$ be a (finite) simplicial complex, $F$ a field, $f : C(K;F) \to C(K;F)$ a chain map, and $m \ge -1$ an integer with $K^{(p)} = \emptyset$ for all $p > m$. (1) For $p \ge 0$, $\operatorname{tr} f_p = \sum_{\sigma \in K^{(p)}} f_p(e_\sigma)(\sigma)$. (2) (Hopf trace formula) In $F$, $\sum_{p=0}^{m} (-1)^p \operatorname{tr} f_p = \sum_{p=0}^{m} (-1)^p \operatorname{tr} H_p(f)$. (3) For the identity chain map this reads $\sum_{p=0}^{m} (-1)^p |K^{(p)}| \cdot 1 = \sum_{p=0}^{m} (-1)^p \dim_F H_p(K;F) \cdot 1$ in $F$, the image in $F$ of the Euler–Poincaré formula.
:::

## 직관

호몰로지에서의 대각합을 알려면 보통 순환과 경계를 구해야 하지만, 사슬군에서의 대각합은 단체를 하나씩 보면 됩니다. (1)에 따르면 단체 $\sigma$가 보태는 것은 $f_p(e_\sigma)$에서 $e_\sigma$ 자신의 계수뿐입니다. (2)는 차원마다 부호를 바꾸어 더하면 쉬운 쪽의 합으로 어려운 쪽의 합을 알 수 있다는 말입니다.

차원 하나에서는 두 대각합이 다를 수 있습니다. 그 차이는 차원 $p$의 경계가 보태는 것과 차원 $p - 1$의 경계가 보태는 것의 합입니다. 뒤의 것은 순환이 아닌 $p$-사슬이 $\partial_p$를 거쳐 차원 $p - 1$의 경계와 짝을 이루어 생깁니다. 그래서 같은 양이 이웃한 두 차원에 한 번씩 나타나고, 부호를 바꾸어 더하면 지워집니다. [[euler-poincare-formula|오일러–푸앵카레 공식]]의 증명에서 차원을 세던 자리에 대각합을 놓은 것입니다.

## 증명

:::idea
$C_p \supseteq Z_p \supseteq B_p$의 두 단계에 부분공간과 몫공간의 대각합의 등식을 쓴다. $C_p$에서 $Z_p$를 나눈 자리는 $\partial_p$를 거쳐 $B_{p-1}$이 되고, $Z_p$에서 $B_p$를 나눈 것은 $H_p$이다. 그러면 차원 $p$의 차이가 이웃한 두 차원의 경계에서의 대각합의 합이 된다.
:::

:::hint
$t_p$를 $f_p$를 $B_p(K; F)$로 제한한 것의 대각합이라 하고 $\operatorname{tr} f_p$를 $\operatorname{tr} H_p(f)$, $t_p$, $t_{p-1}$로 나타낸다.
:::

:::hint
$\partial_p$를 $C_p(K; F)$에서 $B_{p-1}(K; F)$로의 전사로 본다. $\partial_p \circ f_p = f_{p-1} \circ \partial_p$이다.
:::

:::proof
$C_p(K; F)$, $Z_p(K; F)$, $B_p(K; F)$, $H_p(K; F)$를 $C_p$, $Z_p$, $B_p$, $H_p$로 줄여 쓴다.

**(1)** $n = |K^{(p)}|$라 하자. $n = 0$이면 $C_p = \{0\}$이고 양변이 $0$이다. $n \ge 1$이고 $h$가 $K^{(p)}$의 나열이면 [[chain-group|사슬군]]의 (2)에 의해 $e_{h(1)}, \dots, e_{h(n)}$은 $C_p$의 기저이고 $f_p(e_{h(j)}) = \sum_{\sigma \in K^{(p)}} f_p(e_{h(j)})(\sigma)\,e_\sigma$이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)에 의해 이 기저에 관한 $f_p$의 행렬의 $j$번째 대각성분은 $f_p(e_{h(j)})(h(j))$이다. $j = 1, \dots, n$에서 더한 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 정의에 의해 오른쪽이다.

**(2)** 네 단계로 보인다.

*첫째, 제한.* [[cycles-and-boundaries|순환과 경계]]의 (6)에 의해 $Z_p$와 $B_p$는 $C_p$의 부분공간이고, 사슬 사상은 순환과 경계를 보존하므로([[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (1)) 둘 다 $f_p$-불변이다. 모든 정수 $p$에서 $t_p = \operatorname{tr}(f_p|_{B_p})$라 하자.

*둘째, $C_p$에서 $Z_p$로.* $\partial_p$를 $C_p$에서 $B_{p-1} = \operatorname{Ran} \partial_p$로의 함수로 본 것은 전사 선형사상이고 핵은 $Z_p$이다. $f$가 사슬 사상이므로 모든 $c \in C_p$에서 $\partial_p(f_p(c)) = (f_{p-1}|_{B_{p-1}})(\partial_p(c))$이다. [[trace-on-subspace-and-quotient|부분공간과 몫공간의 대각합]]의 (1)에 의해
$$
\operatorname{tr} f_p = \operatorname{tr}(f_p|_{Z_p}) + t_{p-1}
$$
이다.

*셋째, $Z_p$에서 $H_p$로.* $z$를 $z + B_p$로 보내는 $Z_p \to H_p$는 전사 선형사상이고 핵은 $B_p$이며([[quotient-module|몫가군]]의 (3)), [[chain-map-and-induced-map|사슬 사상과 유도 사상]]의 (2)에 의해 모든 $z \in Z_p$에서 $H_p(f)(z + B_p) = f_p(z) + B_p$이다. $f_p|_{Z_p}$를 $B_p$로 제한한 것은 $f_p|_{B_p}$이므로, 부분공간과 몫공간의 대각합의 (1)에 의해
$$
\operatorname{tr}(f_p|_{Z_p}) = t_p + \operatorname{tr} H_p(f)
$$
이다.

*넷째, 교대합.* 위의 두 식에 의해 모든 정수 $p$에서
$$
\operatorname{tr} f_p - \operatorname{tr} H_p(f) = t_p + t_{p-1}
$$
이다. $0 \le p \le m + 1$에서 $u_p = (-1)^{p+1}\,t_{p-1}$이라 하자. $(-1)^{p+2} = (-1)^p$이고 $(-1)^{p+1} = -(-1)^p$이므로([[euler-characteristic-of-a-complex|오일러 지표]]의 (2))
$$
\begin{aligned}
u_{p+1} - u_p &= (-1)^p\,t_p + (-1)^p\,t_{p-1} \\
&= (-1)^p (t_p + t_{p-1})
\end{aligned}
$$
이다. 망원 합([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi))에 의해
$$
\begin{aligned}
&\sum_{p=0}^{m} (-1)^p \bigl(\operatorname{tr} f_p - \operatorname{tr} H_p(f)\bigr) \\
&\quad = u_{m+1} - u_0 \\
&\quad = (-1)^m\,t_m + t_{-1}
\end{aligned}
$$
이다($m = -1$이면 왼쪽은 빈 합이고, $u_{m+1} - u_0 = u_0 - u_0 = 0$이다). $C_{-1} = \{0\}$이므로 $B_{-1} = \{0\}$이고 $t_{-1} = 0$이다. $K^{(m+1)} = \emptyset$이므로 순환과 경계의 (4)의 (iii)에 의해 $B_m = \{0\}$이고 $t_m = 0$이다. 따라서 $m \ge 0$에서도 오른쪽은 $0$이고, 환의 유한 합의 (6)의 (ii)에 의해 (2)가 따른다.

**(3)** 항등 사슬 사상의 $f_p$는 항등함수이고 $H_p(f)$도 항등함수이다(사슬 사상과 유도 사상의 (3)). [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)에 의해 두 대각합은 $\dim_F C_p \cdot 1 = |K^{(p)}| \cdot 1$과 $\dim_F H_p \cdot 1$이다. 정수 $k$를 $k \cdot 1$로 보내는 함수는 $(\mathbb{Z}, +)$에서 $(F, +)$로의 군 준동형이므로 환의 유한 합의 (7)에 의해 두 교대합은 [[euler-poincare-formula|오일러–푸앵카레 공식]]의 (2), (3)의 양변을 이 함수로 옮긴 것이다.
:::

## 예시와 반례

:::example[삼각형의 둘레를 뒤집기와 돌리기]
$L$이 꼭짓점이 $1, 2, 3$인 [[simplicial-complex-examples|단체의 둘레]]라 하자. $L^{(1)} = \{\{1, 2\}, \{1, 3\}, \{2, 3\}\}$이고 $m = 1$로 둘 수 있다. [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)에 의해 $H_0(L; F)$와 $H_1(L; F)$는 차원이 $1$이고 $H_0(L; F)$는 $e_{\{1\}}$의 호몰로지류로 생성된다. 꼭짓점 $v \ne 1$에서 $\partial_1[1, v] = e_{\{v\}} - e_{\{1\}}$이므로 모든 $e_{\{v\}}$의 호몰로지류가 같고, 단체 사상 $g : L \to L$이 유도하는 $H_0(g_\#)$는 항등함수이며 그 대각합은 $1$이다.

$g$가 $1$과 $2$를 맞바꾸고 $3$을 그대로 두면 $\operatorname{tr} (g_\#)_0 = 1$이다. $(g_\#)_1(e_{\{1, 2\}}) = [2, 1] = -e_{\{1, 2\}}$이고 나머지 두 변은 서로 바뀌므로 $\operatorname{tr} (g_\#)_1 = -1$이다. (2)의 왼쪽은 $1 - (-1) = 1 + 1$이고 오른쪽은 $1 - \operatorname{tr} H_1(g_\#)$이므로 $\operatorname{tr} H_1(g_\#) = -1$이다.

$g$가 $1$을 $2$로, $2$를 $3$으로, $3$을 $1$로 보내면 자신으로 가는 단체가 없으므로 왼쪽은 $0 - 0 = 0$이고 $\operatorname{tr} H_1(g_\#) = 1$이다.
:::

:::counterexample[사슬 사상이 아닌 선형사상의 열]
$K = \{\{1\}, \{2\}, \{1, 2\}\}$이고 $f_0$이 $C_0(K; F)$의 항등함수, $f_1$이 $C_1(K; F)$의 영사상이라 하자. $\partial_1(f_1(e_{\{1, 2\}})) = 0$이지만 $f_0(\partial_1(e_{\{1, 2\}})) = e_{\{2\}} - e_{\{1\}} \ne 0$이므로 이것은 사슬 사상의 조건을 어긴다. $Z_p$와 $B_p$는 모두 보존되므로 (2)의 $H_p(f)$의 식은 여전히 뜻이 있고, $H_0$에는 항등함수를, 영가군인 $H_1$에는 영사상을 준다. $H_0(K; F)$의 차원은 $1$이므로 호몰로지 쪽의 교대합은 $1$인데 사슬군 쪽의 교대합은 $1 + 1$이다. $F$에서 $1 \ne 0$이므로 둘은 다르다.
:::

## 확인 질문

:::check[$K \ne \emptyset$이고 $g$가 상수 단체 사상이면 (2)의 두 합은 무엇인가?]
$1$이다. $g$의 값을 $v$라 하면 $(g_\#)_0(e_{\{w\}}) = e_{\{v\}}$이므로 (1)의 합에서 $\{v\}$의 항만 $1$이고 나머지는 $0$이다. $p \ge 1$이면 $(g_\#)_p$는 영사상이다([[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (3)). 따라서 왼쪽은 $1$이고, (2)에 의해 오른쪽도 $1$이다.
:::

:::check[$F = \mathbb{Z}_2$일 때 (3)은 $K$의 오일러 지표에 대하여 무엇을 알려 주는가?]
[[integers-modulo-n|체 ℤ₂]]에서 정수 $k$에 대한 $k \cdot 1$은 $k$가 짝수이면 $0$, 홀수이면 $1$이다. 그래서 (3)은 오일러 지표와 $\sum_{p=0}^{m} (-1)^p \dim_F H_p(K; F)$의 홀짝이 같다는 것만 말한다. 두 정수가 같다는 것은 [[euler-poincare-formula|오일러–푸앵카레 공식]]의 (2)와 (3)이고, (3)만으로는 나오지 않는다.
:::
