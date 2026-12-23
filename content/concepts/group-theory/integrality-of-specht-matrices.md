---
title: 정수 행렬과 정수 지표
title_en: Integrality of Specht matrices and characters of symmetric groups
aliases: [슈페히트 표현의 정수 행렬, 대칭군의 지표는 정수, integer matrices of Specht representations, integrality of characters of the symmetric group]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 슈페히트 표현 S^λ 의 벡터의 계수가 모두 정수이면 표준 폴리타블로이드 기저에 관한 좌표도 모두 정수이다. 따라서 이 기저에 관한 대칭군의 행렬은 모두 정수 행렬이고, 대칭군의 모든 표현에서 지표의 값은 정수이다.
requires: [integer-partition, standard-young-tableau, young-permutation-representation, column-sign-operator, specht-representation, irreducible-representations-of-symmetric-group, leading-tabloid-lemma, standard-basis-theorem, representation-of-a-group, character-of-a-representation, function-space-on-a-finite-set, matrix-over-a-ring, matrix-in-bases-over-a-field, basis-over-a-field, subring, complex-field, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, character-values-are-algebraic-integers, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "2.2. Garnir relations and the Standard Basis Theorem, Theorem 2.1 (p.4)"
    checked: original
    note: "Theorem 2.1 이 (2)와 (3)에 해당한다. (i)은 모든 폴리타블로이드가 표준 폴리타블로이드의 정수 계수 일차결합이라는 것이고, (ii)는 정수 계수로 정의한 skew Specht module 에서 표준 폴리타블로이드가 정수 위의 기저라는 것이다. 출처는 가넷 관계로 표준이 아닌 것을 고쳐 쓰는 다른 문헌의 증명을 가리킨다. 이 항목은 앞항 보조정리로 좌표를 하나씩 읽는다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.7.1. Introduction and main result, Theorem 5.7.4 (p.335); 5.9.1. The theorem, Theorem 5.9.1 (p.361); 5.9.4. Proof of the standard basis theorem, Proposition 5.9.14 (p.370); 5.17.2. Examples, Example 5.17.11 (pp.510–511); 5.17.7. Characters and centralized Young symmetrizers, Lemma 5.17.32 와 그 증명 (pp.532–534); 6.8.1. Introductory example: n = 3 (p.725)"
    checked: original
    note: "Theorem 5.9.1 은 임의의 가환환 위에서 표준 폴리타블로이드가 기저라는 정리이다. 가환환을 정수의 환으로 두면 (2)와 (3)이 나온다. Proposition 5.9.14 는 정수 계수라는 말까지 넣은 (2)이고, 가넷 관계로 증명한다. Lemma 5.17.32 의 증명은 표준 폴리타블로이드 기저에 관한 행렬의 성분이 정수라는 것과 지표가 그 대각합이라는 것을 적는데, 이것이 (3)과 (4)이다. 6.8.1 은 n = 3 에서 군환의 다른 기저에 관한 행렬이 모두 정수 행렬인 까닭을 같은 말로 설명한다. Example 5.17.11 은 n = 3 에서 좌표의 합이 0 인 벡터의 표현의 행렬로 지표를 구하며, '$S^{(2, 1)}$의 행렬'과 같은 셈이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12 Representations of Sn, Corollary 4.38 (p.59)"
    checked: original
    note: "Corollary 4.38 은 S_n 의 기약 표현을 모두 유리수 행렬로 적을 수 있다는 것이다. (3)은 정수 행렬로 적을 수 있다는 더 강한 진술이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.4. Symmetric groups, Exercise 4.4.6, Remark 4.4.7 (p.127)"
    checked: original
    note: "Exercise 4.4.6 의 (a)가 (5)이고, (b)는 모든 표현을 유리수 위에서 적을 수 있다는 것이다. Remark 4.4.7 은 정수 위의 자유 가군으로도 적을 수 있다고 하며, 영 타블로와 타블로이드로 기약 표현을 만드는 다른 문헌을 가리킨다. (3)은 기약 표현에서 이것을 기저를 정해 적은 것이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "14장 Restriction of a Representation, 14.1절 Character Table of A5, Exercise 14.6 뒤의 Remark (p.68)"
    checked: original
    note: "대칭군의 지표의 값이 늘 정수라고 적는다. 까닭으로는 치환이, 같은 부분군을 생성하는 자신의 거듭제곱과 모두 켤레라는 것을 든다. (5)와 같은 결론이고, 이 항목은 행렬의 성분에서 얻는다. 출처는 교대군에서는 성립하지 않는다고 덧붙인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 [[integer-partition|분할]]이다. $\lambda$-타블로와 표준 타블로, 그 개수 $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 단어의 집합 $X_\lambda$와 표현 $M^\lambda$, 그 기저 $e_f$는 [[young-permutation-representation|영 부분군과 순열 표현]], 폴리타블로이드 $\mathbf{e}_t$와 슈페히트 표현 $S^\lambda$, 그 지표 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 것이다. $\rho$는 $M^\lambda$의 준동형이다. $M^\lambda = \mathbb{C}^{X_\lambda}$이므로 $v \in M^\lambda$에서 $e_f$의 계수는 함수 $v$의 값 $v(f)$이다([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)).

**정수인 복소수.** 이 항목에서 복소수 $z$가 정수라는 것은 $z = \iota(a)$인 정수 $a$가 있다는 뜻이다. $\iota$는 [[complex-field|복소수체]]의 (2)의 함수이다. 성분이 모두 이 뜻의 정수인 복소 행렬을 정수 행렬이라 한다.

$m = f^\lambda$이고 $t_1, \dots, t_m$은 표준 $\lambda$-타블로를 겹치지 않게 모두 늘어놓은 열이다. [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (1)에 의해 $\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_m}$은 $S^\lambda$의 기저이다. 이 기저를 $\mathcal{B}$로 쓴다.

다음이 성립한다.

1. (정수 좌표) $v \in S^\lambda$이고 $v = \sum_{k=1}^{m} c_k \mathbf{e}_{t_k}$라 하자. 모든 $f \in X_\lambda$에서 $v(f)$가 정수인 것은 정확히 $c_1, \dots, c_m$이 모두 정수일 때이다.
2. (모든 폴리타블로이드) $t$가 아무 $\lambda$-타블로이면 $\mathbf{e}_t = \sum_{k=1}^{m} c_k \mathbf{e}_{t_k}$인 $c_1, \dots, c_m$은 모두 정수이다.
3. (정수 행렬) 모든 $\sigma \in S_n$에서, $S^\lambda$ 위의 $\rho(\sigma)$의 $\mathcal{B}$에 관한 행렬은 정수 행렬이다. 그 역행렬은 $\rho(\sigma^{-1})$의 행렬이므로 역시 정수 행렬이다.
4. (기약 지표) 모든 $\sigma \in S_n$에서 $\chi^\lambda(\sigma)$는 정수이다.
5. (모든 지표) $(V, \rho_V)$가 $S_n$의 표현이면 모든 $\sigma \in S_n$에서 $\chi_V(\sigma)$는 정수이다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number and $\lambda$ a partition of $n$. Tableaux, standard tableaux and their number $f^\lambda$, the set of words $X_\lambda$, the representation $M^\lambda$ with its basis $e_f$, polytabloids $\mathbf{e}_t$, the Specht representation $S^\lambda$ and its character $\chi^\lambda$ are as in their entries. The homomorphism of $M^\lambda$ is $\rho$. Since $M^\lambda = \mathbb{C}^{X_\lambda}$, the coefficient of $e_f$ in $v \in M^\lambda$ is the value $v(f)$.

**Complex numbers that are integers.** In this entry a complex number $z$ is called an integer if $z = \iota(a)$ for some integer $a$, where $\iota$ is the map of (2) of the entry on the field of complex numbers. A complex matrix whose entries are all integers in this sense is called an integer matrix.

Let $m = f^\lambda$ and let $t_1, \dots, t_m$ be a list, without repetition, of all standard $\lambda$-tableaux. By (1) of the standard basis theorem $\mathbf{e}_{t_1}, \dots, \mathbf{e}_{t_m}$ is a basis of $S^\lambda$, written $\mathcal{B}$.

The following hold.

1. (Integer coordinates) Let $v \in S^\lambda$ and $v = \sum_{k=1}^{m} c_k \mathbf{e}_{t_k}$. All values $v(f)$, $f \in X_\lambda$, are integers if and only if $c_1, \dots, c_m$ are all integers.
2. (All polytabloids) If $t$ is any $\lambda$-tableau, the numbers $c_1, \dots, c_m$ with $\mathbf{e}_t = \sum_{k=1}^{m} c_k \mathbf{e}_{t_k}$ are all integers.
3. (Integer matrices) For every $\sigma \in S_n$ the matrix of $\rho(\sigma)$ on $S^\lambda$ with respect to $\mathcal{B}$ is an integer matrix. Its inverse is the matrix of $\rho(\sigma^{-1})$, so it is an integer matrix too.
4. (Irreducible characters) $\chi^\lambda(\sigma)$ is an integer for every $\sigma \in S_n$.
5. (All characters) If $(V, \rho_V)$ is a representation of $S_n$, then $\chi_V(\sigma)$ is an integer for every $\sigma \in S_n$.

For computations and inequalities with integers the proof uses (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

표준 폴리타블로이드가 기저라는 정리는 좌표가 복소수로 정해진다는 것까지만 말합니다. 증명이 개수를 센 것이었으므로 좌표가 어떤 수인지는 알려 주지 않습니다. 정수로 된 벡터들이 기저여도 정수로 된 벡터의 좌표가 분수일 수 있습니다. 예를 들어 $\mathbb{C}^1$의 기저 $2$에 관한 $1$의 좌표는 $\frac{1}{2}$입니다.

이 문제를 없애는 것이 앞항의 계수가 $1$이라는 사실입니다. 벡터 $v$를 표준 폴리타블로이드로 전개했을 때 실제로 쓰인 것들 가운데 앞항이 가장 앞선 것을 보면, 그 앞항의 단어는 쓰인 다른 폴리타블로이드에는 나오지 않습니다. 그래서 그 단어에서의 $v$의 값이 곧 그 좌표입니다. 이 값은 정수입니다. 그 항을 빼도 남는 벡터의 계수는 정수이고 쓰인 폴리타블로이드는 하나 줄어들므로, 같은 일을 되풀이하면 모든 좌표를 읽습니다.

## 증명

:::idea
좌표가 $0$이 아닌 표준 타블로 가운데 $\mathsf{n}_{k,i}(\operatorname{row}_s)$를 모두 더한 수가 가장 큰 $s$를 잡고, $v$의 $\operatorname{row}_s$에서의 값을 본다.
:::

:::hint
$\alpha = (1^n)$일 때의 앞항 보조정리의 (5)의 (i)을 쓴다. $\operatorname{row}_s$에서 값이 $0$이 아닌 다른 표준 폴리타블로이드가 있으면 그 앞항은 어떻게 되는가?
:::

:::hint
$v$에서 $c\,\mathbf{e}_s$를 뺀 벡터는 $v$와 같은 가정을 만족하는가? 그 좌표 가운데 $0$이 아닌 것은 몇 개인가?
:::

:::proof
$\mathbb{Z}$는 $\mathbb{R}$의 [[subring|부분환]]이고 $\iota$는 환 준동형이므로 정수인 복소수 전체는 합, 차, 곱에 닫혀 있고 $0$, $1$을 포함한다. 아래에서 이것을 되풀이해 쓴다.

**앞항.** [[leading-tabloid-lemma|앞항 보조정리]]를 $\alpha = (1^n)$에 쓴다. 이때 $s_k = k$이고, 그 (1)에 의해 표준 $\lambda$-타블로 $s$는 $\alpha$를 내용으로 하는 준표준 타블로로서 $t_s = s$이다. $f \in X_\lambda$에 대하여 $1 \le k \le n$, $1 \le i \le \ell(\lambda)$인 모든 $k$, $i$에서 $\mathsf{n}^\alpha_{k,i}(f)$를 더한 정수를 $N(f)$라 하자. $\mathsf{n}^\alpha(f) \le \mathsf{n}^\alpha(g)$이고 $\mathsf{n}^\alpha(f) \ne \mathsf{n}^\alpha(g)$이면, 항마다 $\le$이고 적어도 한 항에서 $<$이므로 $N(f) < N(g)$이다. 다음을 보인다.

(가) $s$, $u$가 서로 다른 표준 $\lambda$-타블로이고 $\mathbf{e}_u(\operatorname{row}_s) \ne 0$이면 $N(\operatorname{row}_s) < N(\operatorname{row}_u)$이다.

앞항 보조정리의 (3)에 의해 $s \ne u$이면 $\mathsf{n}^\alpha(\operatorname{row}_s) \ne \mathsf{n}^\alpha(\operatorname{row}_u)$이고, 특히 $\operatorname{row}_s \ne \operatorname{row}_u$이다. 따라서 같은 항목의 (5)의 (i)을 $t = u$, $f = \operatorname{row}_s$에 쓰면 $\mathsf{n}^\alpha(\operatorname{row}_s) \le \mathsf{n}^\alpha(\operatorname{row}_u)$이고 둘은 다르다. (가)가 나온다.

**(1)의 증명.** $c_1, \dots, c_m$이 모두 정수라 하자. [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 (1)에 의해 $\mathbf{e}_{t_k}(f)$는 $0$, $1$, $-1$ 가운데 하나이므로 $v(f) = \sum_{k=1}^{m} c_k \mathbf{e}_{t_k}(f)$는 정수이다.

거꾸로 $q$가 $0$ 이상인 정수일 때, 다음 명제를 $P(q)$라 하자. "$v \in S^\lambda$의 값이 모두 정수이고 $v = \sum_{k=1}^{m} c_k \mathbf{e}_{t_k}$이며 $c_k \ne 0$인 $k$가 정확히 $q$개이면, $c_1, \dots, c_m$은 모두 정수이다." $P(q)$를 $q$에 대한 귀납법으로 보인다.

$q = 0$이면 모든 $c_k$가 $0$이다. $q \ge 1$이고 $P(q - 1)$이 성립한다고 하자. $v$와 $c_k$가 $P(q)$의 가정을 만족한다고 하고, $c_k \ne 0$인 $k$ 가운데 $N(\operatorname{row}_{t_k})$가 가장 큰 것을 하나 잡아 $p$라 하자. 그런 것이 여럿이면 번호가 가장 작은 것을 잡는다. $s = t_p$라 하면
$$
v(\operatorname{row}_s) = \sum_{k=1}^{m} c_k\, \mathbf{e}_{t_k}(\operatorname{row}_s)
$$
이다. $k = p$인 항은 $\mathbf{e}_s(\operatorname{row}_s) = 1$이므로 $c_p$이다. $k \ne p$인 항이 $0$이 아니면 $c_k \ne 0$이고 $\mathbf{e}_{t_k}(\operatorname{row}_s) \ne 0$이므로 (가)에 의해 $N(\operatorname{row}_{t_p}) < N(\operatorname{row}_{t_k})$인데, 이것은 $p$를 잡은 방법에 어긋난다. 따라서 $k \ne p$인 항은 모두 $0$이고
$$
c_p = v(\operatorname{row}_s)
$$
이다. 가정에 의해 $c_p$는 정수이다.

$v' = v - c_p \mathbf{e}_s$라 하자. $v' \in S^\lambda$이고, $c_p$와 $\mathbf{e}_s(f)$가 정수이므로 모든 $f$에서 $v'(f) = v(f) - c_p \mathbf{e}_s(f)$도 정수이다. $v'$의 $\mathcal{B}$에 관한 좌표는 $p$번째가 $0$이고 나머지는 $v$의 것과 같으므로 $0$이 아닌 것이 정확히 $q - 1$개이다. $P(q - 1)$에 의해 $k \ne p$인 $c_k$도 모두 정수이다. 곧 $P(q)$가 성립한다.

**(2)의 증명.** 폴리타블로이드와 슈페히트 표현의 (1)에 의해 $\mathbf{e}_t$의 계수는 $0$, $1$, $-1$ 가운데 하나이고 $\mathbf{e}_t \in S^\lambda$이다. (1)을 $v = \mathbf{e}_t$에 쓴다.

**(3)의 증명.** 폴리타블로이드와 슈페히트 표현의 (2)에 의해 $\rho(\sigma)\mathbf{e}_{t_k} = \mathbf{e}_{\sigma \circ t_k}$이다. 체 위의 기저에 관한 행렬의 (2)에 의해 행렬의 $k$번째 열은 이 벡터의 $\mathcal{B}$에 관한 좌표이고, (2)에 의해 모두 정수이다. $\rho(\sigma)\rho(\sigma^{-1})$은 항등사상이므로 체 위의 기저에 관한 행렬의 (5)에 의해 $\rho(\sigma^{-1})$의 행렬이 역행렬이고, 같은 까닭으로 정수 행렬이다.

**(4)의 증명.** [[character-of-a-representation|표현의 지표]]의 (6)에 의해 $\chi^\lambda(\sigma)$는 (3)의 행렬의 대각성분의 합이다. $S^\lambda \ne \{0\}$이므로 $m \ge 1$이다. 정수의 합은 정수이다.

**(5)의 증명.** [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (6)에 의해 $\chi_V(\sigma)$는 $n$의 분할 $\lambda$ 전체에 걸친 $m_\lambda \chi^\lambda(\sigma)$의 합이고, $m_\lambda$는 $0$ 이상인 정수이다. (4)에 의해 이 합은 정수이다.
:::

## 예시와 반례

:::example[$S^{(2, 1)}$의 행렬]
$\lambda = (2, 1)$이고 $t_1$은 첫째 행이 $1, 2$인 표준 타블로, $t_2$는 첫째 행이 $1, 3$인 표준 타블로라 합시다. 단어를 글자를 이어 적어 나타내면 $\mathbf{e}_{t_1} = e_{112} - e_{211}$, $\mathbf{e}_{t_2} = e_{121} - e_{211}$입니다. $(1\ 2)$는 첫째 글자와 둘째 글자를 맞바꾸므로
$$
\begin{aligned}
\rho((1\ 2))\mathbf{e}_{t_1} &= e_{112} - e_{121} \\
&= \mathbf{e}_{t_1} - \mathbf{e}_{t_2}, \\
\rho((1\ 2))\mathbf{e}_{t_2} &= e_{211} - e_{121} \\
&= -\mathbf{e}_{t_2}
\end{aligned}
$$
입니다. $(2\ 3)$은 두 벡터를 맞바꿉니다. $(1\ 2\ 3)$은 둘을 이어 한 것, 곧 $(1\ 2)(2\ 3)$입니다. 세 행렬은 차례로
$$
\begin{gathered}
\begin{pmatrix} 1 & 0 \\ -1 & -1 \end{pmatrix}, \quad
\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \\
\begin{pmatrix} 0 & 1 \\ -1 & -1 \end{pmatrix}
\end{gathered}
$$
입니다. 대각성분의 합 $0$, $0$, $-1$이 $\chi^{(2, 1)}$의 값입니다.
:::

:::example[좌표를 하나씩 읽기]
같은 $\mathbf{e}_{t_1}$, $\mathbf{e}_{t_2}$에서 $v = 2e_{112} - 5e_{121} + 3e_{211}$의 좌표를 구해 봅시다. $v$의 값의 합은 $0$이고 $S^{(2, 1)}$은 값의 합이 $0$인 함수 전체이므로 $v \in S^{(2, 1)}$입니다. $112$는 $\mathbf{e}_{t_1}$에만 나오므로 $c_1 = v(112) = 2$입니다. $v - 2\mathbf{e}_{t_1} = -5e_{121} + 5e_{211}$이고, 남은 벡터의 $121$에서의 값에서 $c_2 = -5$입니다. 곧 $v = 2\mathbf{e}_{t_1} - 5\mathbf{e}_{t_2}$입니다.
:::

:::counterexample[행렬이 정수가 아닌 다른 기저]
정수로 된 벡터로 이루어진 기저가 모두 정수 행렬을 주지는 않습니다. $S^{(2, 1)}$의 기저 $2\mathbf{e}_{t_1}, \mathbf{e}_{t_2}$도 계수가 정수인 벡터들입니다. 그러나 $\rho((2\ 3))\mathbf{e}_{t_2} = \mathbf{e}_{t_1} = \frac{1}{2}(2\mathbf{e}_{t_1})$이므로 이 기저에 관한 $\rho((2\ 3))$의 행렬에는 성분 $\frac{1}{2}$이 있습니다. $2\mathbf{e}_{t_1}$의 앞항의 계수가 $1$이 아니라 $2$여서 증명의 $c_p = v(\operatorname{row}_s)$가 $2c_p = v(\operatorname{row}_s)$로 바뀝니다. 지표의 값은 기저와 무관하므로 이 기저로 셈해도 정수입니다.
:::

:::counterexample[원소가 $3$개인 순환군의 지표]
(5)는 대칭군의 성질입니다. $\mathbb{Z}_3$에는 $\psi([1]) = \omega_3$인 [[characters-of-finite-abelian-groups|1차원 지표]]가 있고, 여기서 $\omega_3$은 세제곱이 $1$이면서 $1$이 아닌 복소수입니다. 이것은 실수인 복소수도 아닙니다. $\mathbb{Z}_3$은 $S_3$의 부분군 $\langle (1\ 2\ 3) \rangle$과 동형이지만, 이 지표는 $S_3$의 지표를 제한한 것이 아닙니다. $S_3$의 지표의 값은 (5)에 의해 정수이기 때문입니다.
:::

## 확인 질문

:::check[(3)의 행렬의 행렬식은 어떤 값을 가질 수 있는가?]
$1$이나 $-1$입니다. 정수 행렬의 행렬식은 정수이고, 역행렬도 정수 행렬이므로 두 정수의 곱이 $1$입니다. 위의 예에서 $(1\ 2)$와 $(2\ 3)$의 행렬식은 $-1$이고 $(1\ 2\ 3)$의 행렬식은 $1$입니다.
:::

:::check[유리수 행렬로 적힌다는 것만 알아도 지표의 값이 정수임을 알 수 있는가?]
알 수 있습니다. 그러면 지표의 값은 유리수이고, [[character-values-are-algebraic-integers|지표의 값은 대수적 정수]]의 (3)에 의해 지표의 유리수인 값은 정수이기 때문입니다. (4)의 증명은 그 정리를 쓰지 않고 행렬에서 바로 읽습니다.
:::
