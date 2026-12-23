---
title: 영의 규칙
title_en: Young's rule
aliases: [순열 표현 M^α 의 분해, 코스트카 수와 기약 성분의 개수, Young's rule, decomposition of Young permutation representations]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 순열 표현 M^α 에서 슈페히트 표현 S^λ 의 기약 성분의 개수는 모양이 λ 이고 내용이 α 인 준표준 타블로의 개수, 곧 코스트카 수 K_{λ,α} 이다. 같은 말로 영 부분군 S_α 의 S^λ 안의 불변 벡터의 공간은 K_{λ,α} 차원이고, 준표준 타블로마다 정한 벡터들이 그 기저이다. 합성열의 항의 순서를 바꾸거나 0 을 넣어도 코스트카 수는 같다.
requires: [integer-partition, dominance-order, standard-young-tableau, semistandard-young-tableau, robinson-schensted-correspondence, words-with-prescribed-letter-counts, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, subgroup, young-permutation-representation, column-sign-operator, specht-representation, irreducible-representations-of-symmetric-group, leading-tabloid-lemma, standard-basis-theorem, representation-of-a-group, character-of-a-representation, multiplicity-of-irreducible-representation, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, complex-field, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.4. Symmetric groups, Theorem 4.4.1 (a) (p.125); 2.7. The Pieri and Assaf-McNamara skew Pieri rule, Exercise 2.7.10 (a) (p.75)"
    checked: original
    note: "Exercise 2.7.10 의 (a)는 완전 동차 대칭함수 h_μ 를 슈어 함수로 전개한 계수가 코스트카 수라는 것이고, Theorem 4.4.1 의 (a)의 대응은 영 부분군의 자명한 지표를 유도한 것을 h_λ 로, 기약 지표 χ^λ 를 s_λ 로 보낸다. 둘을 합하면 α 가 분할일 때의 (2)이다. 이 항목은 대칭함수를 쓰지 않고 개수를 센다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "7. Schur to Complete and Elementary via Tableaux, Example 7.2 (p.9), Theorem 7.13 (p.11)"
    checked: original
    note: "Theorem 7.13 의 앞 식은 완전 동차 대칭다항식 h_μ 를 슈어 다항식으로 전개한 계수가 코스트카 수라는 것으로, (2)의 식을 다항식에서 적은 꼴이다. 피에리 규칙을 되풀이해 얻는다. Example 7.2 가 μ = (2, 2, 1)인 경우를 펼쳐 계수 1, 2, 2, 1, 1 을 얻는데, '$M^{(3, 1, 1)}$의 성분'은 n = 5 인 다른 내용에서 같은 셈을 한 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14 Induced representations for Sn, Proposition 4.44, Definition 4.45 (p.60)"
    checked: original
    note: "Proposition 4.44 는 영 부분군의 자명한 표현을 유도한 것의 분해에 나오는 수를 K 로 적고, Definition 4.45 는 그 수를 Kostka number 라 이름 붙인다. 곧 출처의 정의가 이 항목에서는 준표준 타블로의 개수로 정의한 수에 대한 정리 (2)이다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "3. Pieri’s rule and Young’s rule, Lemma 3.2 뒤의 문단, Remark 3.3 (p.10)"
    checked: original
    note: "이 출처가 'Young’s rule'이라 부르는 것은 기약 지표와 대칭군 하나의 자명한 지표의 곱을 유도하면 가로 띠를 붙인 모양들이 한 번씩 나온다는 진술이다. α 의 항을 하나씩 더하며 이것을 되풀이하면 (2)가 된다. 준표준 타블로를 글자 하나씩의 가로 띠로 쌓는 것이 그 셈이다."
  - ref: rhoades-increasing-subsequences-viennot-shadows
    loc: "4. Module structure, Theorem 4.2 의 증명, 식 (4.19)와 다음 문장 (p.18)"
    checked: original
    note: "S_{n-k} 로 제한한 기약 표현에 자명한 성분이 있는 것은 정확히 λ_1 ≥ n − k 일 때라고 한다. '$n \\ge 2$이고 $S^\\lambda$에 $S_{(n-1, 1)}$의 $0$이 아닌 불변 벡터가 있으면 $\\lambda$는 무엇인가?'는 k = 1 인 경우이다. 출처는 분기 규칙에서 얻고, 이 항목은 코스트카 수를 센다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 분할, $\alpha = (\alpha_1, \dots, \alpha_r)$는 $n$의 합성열이다. 분할과 합성열, 합성열을 크기순으로 놓은 분할 $\alpha^+$는 [[integer-partition|수의 분할과 합성열]], 표준 타블로의 개수 $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 코스트카 수 $K_{\lambda, \alpha}$는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. 영 부분군 $S_\alpha$, 표현 $M^\alpha$, 기호 $V^H$는 [[young-permutation-representation|영 부분군과 순열 표현]], 타블로 $t$의 행 안정자 $R_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]], 슈페히트 표현 $S^\lambda$와 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]], 준표준 타블로 $T$가 정하는 벡터 $\mathbf{v}_T$는 [[leading-tabloid-lemma|앞항 보조정리]]의 것이다. 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]], $n$의 분할 $\lambda$ 전체에 걸친 합 $\sum_{\lambda \vdash n}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다.

1. (영 부분군의 불변 벡터)
   $$
   \dim_{\mathbb{C}} (S^\lambda)^{S_\alpha} = K_{\lambda, \alpha}
   $$
   이다. $m = K_{\lambda, \alpha}$이고 $T_1, \dots, T_m$이 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로를 겹치지 않게 모두 늘어놓은 열이면, $\mathbf{v}_{T_1}, \dots, \mathbf{v}_{T_m}$은 $(S^\lambda)^{S_\alpha}$의 기저이다.
2. (영의 규칙) $M^\alpha$에서 $S^\lambda$의 기약 성분의 개수는 $K_{\lambda, \alpha}$이다. 따라서
   $$
   \chi_{M^\alpha} = \sum_{\lambda \vdash n} K_{\lambda, \alpha}\, \chi^\lambda
   $$
   이다. 특히 $M^{(1^n)}$에서 $S^\lambda$의 기약 성분의 개수는 $f^\lambda$이다.
3. (항의 순서와 $0$) $\beta$도 $n$의 합성열이고 $\alpha^+ = \beta^+$이면 $K_{\lambda, \alpha} = K_{\lambda, \beta}$이다. 곧 합성열의 항을 다른 순서로 적거나 $0$을 넣거나 빼도 코스트카 수는 같다. 특히 $K_{\lambda, \alpha} = K_{\lambda, \alpha^+}$이다.
4. (켤레인 부분군) $H$가 $S_n$에서 $S_\alpha$와 켤레인 부분군이면 $\dim_{\mathbb{C}} (S^\lambda)^H = K_{\lambda, \alpha}$이다. 특히 $\mu$가 $n$의 분할이고 $t$가 $\mu$-타블로이면 $\dim_{\mathbb{C}} (S^\lambda)^{R_t} = K_{\lambda, \mu}$이고, $\lambda = \mu$이면 이 수는 $1$이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$ and $\alpha = (\alpha_1, \dots, \alpha_r)$ a weak composition of $n$. Partitions, weak compositions, the partition $\alpha^+$ obtained by sorting $\alpha$, the number $f^\lambda$ of standard tableaux and the Kostka number $K_{\lambda, \alpha}$ are as in their entries. The Young subgroup $S_\alpha$, the representation $M^\alpha$ and the notation $V^H$ are as in the entry on Young subgroups; the row stabilizer $R_t$ of a tableau $t$, the Specht representation $S^\lambda$ with its character $\chi^\lambda$, and the vector $\mathbf{v}_T$ determined by a semistandard tableau $T$ are as in their entries. Characters $\chi_V$, multiplicities, and the sum $\sum_{\lambda \vdash n}$ over all partitions $\lambda$ of $n$ are as in their entries, and real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers.

The following hold.

1. (Invariant vectors of a Young subgroup)
   $$
   \dim_{\mathbb{C}} (S^\lambda)^{S_\alpha} = K_{\lambda, \alpha}.
   $$
   If $m = K_{\lambda, \alpha}$ and $T_1, \dots, T_m$ is a list, without repetition, of all semistandard tableaux of shape $\lambda$ and content $\alpha$, then $\mathbf{v}_{T_1}, \dots, \mathbf{v}_{T_m}$ is a basis of $(S^\lambda)^{S_\alpha}$.
2. (Young's rule) The multiplicity of $S^\lambda$ in $M^\alpha$ is $K_{\lambda, \alpha}$. Hence
   $$
   \chi_{M^\alpha} = \sum_{\lambda \vdash n} K_{\lambda, \alpha}\, \chi^\lambda.
   $$
   In particular, the multiplicity of $S^\lambda$ in $M^{(1^n)}$ is $f^\lambda$.
3. (Order of the parts and zeros) If $\beta$ is also a weak composition of $n$ and $\alpha^+ = \beta^+$, then $K_{\lambda, \alpha} = K_{\lambda, \beta}$. That is, writing the parts of a weak composition in another order, or inserting or deleting zeros, does not change the Kostka number. In particular $K_{\lambda, \alpha} = K_{\lambda, \alpha^+}$.
4. (Conjugate subgroups) If $H$ is a subgroup of $S_n$ conjugate to $S_\alpha$, then $\dim_{\mathbb{C}} (S^\lambda)^H = K_{\lambda, \alpha}$. In particular, if $\mu$ is a partition of $n$ and $t$ is a $\mu$-tableau, then $\dim_{\mathbb{C}} (S^\lambda)^{R_t} = K_{\lambda, \mu}$, and this number is $1$ if $\lambda = \mu$.

For computations and inequalities with integers the proof uses (Z1)–(Z3) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

$M^\alpha$는 단어를 세어 만든 표현이라 눈에 잘 보이지만 기약 표현이 아닙니다. $S^\lambda$는 기약 표현이지만 눈에 잘 보이지 않습니다. 영의 규칙은 앞의 것이 뒤의 것 몇 개로 이루어지는지를 표를 채우는 문제로 바꿉니다. 모양 $\lambda$에 $1$을 $\alpha_1$번, $2$를 $\alpha_2$번, … 넣어 준표준 타블로를 만드는 방법이 $K_{\lambda, \alpha}$가지이면 $S^\lambda$가 그만큼 들어 있습니다.

증명은 표준 폴리타블로이드 기저를 얻을 때와 같은 방식입니다. 앞항 보조정리가 성분의 개수의 아래 어림 $K_{\lambda, \alpha}$를 주고, $M^\alpha$의 차원, 곧 단어의 개수를 두 방법으로 세면 어림이 모두 등호여야 합니다. 이번에는 로빈슨–셴스테드 대응을 순열이 아니라 내용이 $\alpha$인 단어에 씁니다.

(3)은 타블로만 보아서는 분명하지 않습니다. 내용이 $(1, 2)$인 타블로와 $(2, 1)$인 타블로는 서로 다른 표입니다. 그러나 $M^{(1, 2)}$와 $M^{(2, 1)}$은 글자의 이름만 바꾼 표현이라 동형이고, 동형인 표현에는 같은 성분이 같은 개수로 들어 있습니다.

## 증명

:::idea
$M^\alpha$의 차원을 두 번 센다. 한 번은 기약 성분으로 나누어 세고, 한 번은 로빈슨–셴스테드 대응으로 단어를 센다. 성분의 개수에 관한 부등식이 이미 있으므로 등호가 된다.
:::

:::hint
$M^\alpha$의 지표를 $\chi^\lambda$로 전개한 식의 항등원에서의 값은 무엇인가? $\chi^\lambda(e) = f^\lambda$를 쓴다.
:::

:::hint
$|X_\alpha| = \sum_{\lambda \vdash n} K_{\lambda, \alpha} f^\lambda$이다. 두 식을 빼면 $0$ 이상인 수들의 합이 $0$이 된다.
:::

:::proof
**(1)의 증명.** $n$의 분할 $\lambda$마다 $m_\lambda = \dim_{\mathbb{C}} (S^\lambda)^{S_\alpha}$로 쓴다. 앞항 보조정리의 (6)에 의해 모든 $\lambda$에서 $m_\lambda \ge K_{\lambda, \alpha}$이다. [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (3)에 의해 $M^\alpha$에서 $S^\lambda$의 기약 성분의 개수는 $m_\lambda$이고, 같은 항목의 (6)에 의해 $\chi_{M^\alpha} = \sum_{\lambda \vdash n} m_\lambda \chi^\lambda$이다. 항등원에서의 값을 비교하면, 표현의 지표의 항등원에서의 값은 차원이고([[character-of-a-representation|표현의 지표]]) [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $\chi^\lambda(e) = f^\lambda$이므로
$$
\dim_{\mathbb{C}} M^\alpha = \sum_{\lambda \vdash n} m_\lambda f^\lambda
$$
이다. 한편 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 $\dim_{\mathbb{C}} M^\alpha = |X_\alpha|$이고, $X_\alpha$는 내용이 $\alpha$인 단어 전체의 집합이므로 [[robinson-schensted-correspondence|로빈슨–셴스테드 대응]]의 (3)에 의해
$$
|X_\alpha| = \sum_{\lambda \vdash n} K_{\lambda, \alpha} f^\lambda
$$
이다. 두 식을 빼면 $\sum_{\lambda \vdash n} (m_\lambda - K_{\lambda, \alpha}) f^\lambda = 0$이다. $m_\lambda - K_{\lambda, \alpha} \ge 0$이고 $f^\lambda \ge 1$([[standard-young-tableau|표준 영 타블로와 그 개수]]의 (3))이므로 모든 항이 $0$ 이상이다. 어느 한 항이 $0$보다 크면 합이 $0$보다 크므로, 모든 항이 $0$이다. $f^\lambda \ne 0$이므로 모든 $\lambda$에서 $m_\lambda = K_{\lambda, \alpha}$이다.

앞항 보조정리의 (6)에 의해 $\mathbf{v}_{T_1}, \dots, \mathbf{v}_{T_m}$은 $(S^\lambda)^{S_\alpha}$ 안의 일차독립인 열이고 그 길이는 이 공간의 차원과 같다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 이것은 기저이다.

**(2)의 증명.** (1)의 $m_\lambda = K_{\lambda, \alpha}$를 위의 두 문장에 넣은 것이다. $\alpha = (1^n)$이면 준표준 영 타블로와 코스트카 수의 (1)에 의해 $K_{\lambda, (1^n)} = f^\lambda$이다.

**(3)의 증명.** 영 부분군과 순열 표현의 (6)에 의해 $\dim_{\mathbb{C}} (S^\lambda)^{S_\alpha} = \dim_{\mathbb{C}} (S^\lambda)^{S_\beta}$이고, (1)에 의해 두 수는 $K_{\lambda, \alpha}$와 $K_{\lambda, \beta}$이다. 항의 순서를 바꾸거나 $0$을 넣거나 빼도 값이 자연수 $k$인 항의 개수는 그대로이므로 $\alpha^+$가 같다. $\alpha^+$를 크기순으로 놓은 분할은 $\alpha^+$ 자신이므로 마지막 말은 $\beta = \alpha^+$인 경우이다.

**(4)의 증명.** $\rho$를 $S^\lambda$의 준동형이라 하고 $H = \tau S_\alpha \tau^{-1}$, $\tau \in S_n$이라 하자. $v \in S^\lambda$와 $\sigma \in S_\alpha$에 대하여 $\rho(\tau \sigma \tau^{-1})\rho(\tau)v = \rho(\tau)\rho(\sigma)v$이고 $\rho(\tau)$는 단사이므로, $\rho(\tau)v \in (S^\lambda)^H$인 것은 정확히 $v \in (S^\lambda)^{S_\alpha}$일 때이다. $\rho(\tau)$는 $S^\lambda$에서 자신으로 가는 전단사인 선형사상이므로 $(S^\lambda)^{S_\alpha}$의 기저를 $(S^\lambda)^H$의 기저로 보낸다. 두 공간의 차원이 같으므로 (1)에 의해 첫 문장이 성립한다. 행 안정자와 열 안정자, 열 부호 합의 (1)에 의해 $R_t$는 $S_\mu$와 켤레이고, 준표준 영 타블로와 코스트카 수의 (4)에 의해 $K_{\mu, \mu} = 1$이다.
:::

## 예시와 반례

:::example[$S_3$의 정칙 표현과 그 부분들]
$n = 3$이면 준표준 영 타블로와 코스트카 수의 (9)의 표에서
$$
\begin{aligned}
\chi_{M^{(3)}} &= \chi^{(3)}, \\
\chi_{M^{(2, 1)}} &= \chi^{(3)} + \chi^{(2, 1)}, \\
\chi_{M^{(1^3)}} &= \chi^{(3)} + 2\chi^{(2, 1)} + \chi^{(1^3)}
\end{aligned}
$$
입니다. 차원은 차례로 $1$, $1 + 2 = 3$, $1 + 4 + 1 = 6$이고, 단어의 개수 $|X_\alpha|$와 같습니다. 마지막 표현은 $S_3$의 정칙 표현과 동형입니다.
:::

:::example[$M^{(3, 1, 1)}$의 성분]
$n = 5$, $\alpha = (3, 1, 1)$이라 합시다. 단어는 $5!/(3!\,1!\,1!) = 20$개입니다. 첫째 행의 처음 세 칸은 늘 $1$이고 나머지 $2$와 $3$을 놓는 방법을 세면
- $\lambda = (5)$: 첫째 행 끝에 $2, 3$. $1$개입니다.
- $\lambda = (4, 1)$: 둘째 행에 $2$나 $3$. $2$개입니다.
- $\lambda = (3, 2)$: 둘째 행에 $2, 3$. $1$개입니다.
- $\lambda = (3, 1^2)$: 둘째 행에 $2$, 셋째 행에 $3$. $1$개입니다.

다른 분할의 첫째 행은 칸이 셋보다 적어 $1$ 셋을 놓을 수 없습니다. 차원을 더하면 $1 + 2 \cdot 4 + 5 + 6 = 20$입니다.
:::

:::example[불변 벡터 하나를 손으로 찾기]
$S^{(2, 1)}$에서 $S_{(1, 2)} = \{e, (2\ 3)\}$의 불변 벡터의 공간은 $K_{(2, 1), (1, 2)} = 1$차원입니다. 앞항 보조정리의 벡터는 $e_{121} + e_{112} - 2e_{211}$입니다. $S^{(2, 1)}$은 $e_{112}$, $e_{121}$, $e_{211}$의 계수의 합이 $0$인 벡터 전체이고, $(2\ 3)$은 앞의 두 단어를 맞바꾸고 $211$을 고정합니다. 따라서 불변 벡터는 계수가 $c, c, -2c$인 것이고, 셈이 맞습니다.
:::

:::counterexample[$S_3$에서 $(1\ 2\ 3)$이 생성하는 부분군]
$H = \{e, (1\ 2\ 3), (1\ 3\ 2)\}$는 영 부분군과 켤레가 아닌 부분군이고, 그 불변 벡터의 차원은 어떤 $\alpha$의 코스트카 수로도 적히지 않습니다. $\lambda = (3), (2, 1), (1^3)$에서 $\dim_{\mathbb{C}} (S^\lambda)^H$는 $1, 0, 1$입니다. $3$차 순환치환은 짝치환이라 부호 표현을 움직이지 않고, $S^{(2, 1)}$에서는 지표의 평균이 $\frac{1}{3}(2 - 1 - 1) = 0$이기 때문입니다. 그런데 $K_{(1^3), \alpha} = 1$이면 $\alpha^+ = (1^3)$이고, 이때 $K_{(2, 1), \alpha} = 2$입니다.
:::

## 확인 질문

:::check[$n \ge 2$이고 $S^\lambda$에 $S_{(n-1, 1)}$의 $0$이 아닌 불변 벡터가 있으면 $\lambda$는 무엇인가?]
$(n)$이거나 $(n-1, 1)$입니다. (1)에 의해 $K_{\lambda, (n-1, 1)} \ne 0$이어야 하고, 글자 $1$이 $n - 1$개 모두 첫째 행에 놓이므로 $\lambda_1 \ge n - 1$입니다. 두 경우 모두 준표준 타블로가 하나뿐이라 불변 벡터의 공간은 $1$차원입니다. (2)로 읽으면 $M^{(n-1, 1)}$의 지표가 $\chi^{(n)} + \chi^{(n-1, 1)}$이라는 말입니다.
:::

:::check[$K_{(4, 1), (0, 1, 3, 0, 1)}$은 얼마인가?]
$(0, 1, 3, 0, 1)$을 크기순으로 놓은 분할은 $(3, 1, 1)$이므로 (3)에 의해 $K_{(4, 1), (3, 1, 1)} = 2$와 같습니다. 직접 세어도, 글자 $2$가 하나, $3$이 셋, $5$가 하나이고 $2$는 첫째 칸에 있어야 하므로 둘째 행에 $3$이나 $5$를 놓는 두 가지입니다.
:::
