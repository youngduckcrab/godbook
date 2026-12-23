---
title: 멱합의 곱을 슈어 다항식으로 펼친 예
title_en: Examples of Schur Expansions of Products of Power Sums
aliases: [슈어 다항식 전개의 예, 작은 대칭군의 지표와 슈어 다항식, Schur expansions of power sums]
kind: theorem
field: combinatorics
msc: ["05E05", "05E10", "20C30"]
level: undergrad
summary: 차수가 2, 3, 4 인 멱합의 곱을 모두 슈어 다항식으로 펼친다. 그 계수는 S₂, S₃, S₄ 의 지표표의 열이다. 거꾸로 차수가 2, 3 인 슈어 다항식의 상수배를 멱합의 곱으로 적고, 부정원이 모자랄 때 어떤 등식이 남는지 본다.
requires: [integer-partition, partitions-and-cycle-types, symmetric-group, cycle-permutation, polynomial-ring-in-several-variables, elementary-symmetric-polynomials, semistandard-young-tableau, complex-field, character-table-of-s3, character-table-of-s4, linear-characters, specht-representation, specht-representation-examples, power-sums-and-permutation-characters, schur-polynomial]
proof: full
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.2. Other Bases, Example 2.2.3 (p. 45), Remark 2.2.12 (p. 49); 2.5. Cauchy product, Hall inner product, self-duality 의 Exercise 2.5.26 의 식 (2.5.17), (2.5.18) (p. 67); 4.4. Symmetric groups, Theorem 4.4.1 의 (a) (p. 125)"
    checked: original
    note: "Example 2.2.3 은 s_(2,1) 의 단항식과, 차수가 3 인 멱합의 곱과 슈어 함수를 단항식 대칭함수로 적은 행렬을 준다. (4)의 식과 (2)의 식은 그 두 행렬을 맞추어 보아도 얻을 수 있다. Remark 2.2.12 는 e_2 가 멱합의 곱의 정수 계수 합이 아니라는 예를 든다. 반례 '멱합의 곱의 정수 계수 합으로 적을 수 없는 대칭다항식'은 s_(2) 로 같은 것을 한다. (2.5.17)과 (2.5.18)은 h_n 과 e_n 을 멱합의 곱의 유리수 계수 합으로 적는 일반 공식이고, n = 2, 3 이면 (5)의 식 가운데 s_(n) 과 s_(1^n) 에 관한 것이 된다. Theorem 4.4.1 은 기약 지표가 슈어 함수로 가는 사상을 준다. (1)–(3)이 지표표의 열이라는 것은 이 사상을 켤레류의 지시함수에서 읽은 것과 같다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.17.8. Characters of small symmetric groups, n = 2, 3, 4 의 표 (pp. 537–538); 5.12.5. A combinatorial consequence, Example 5.12.19 (p. 426)"
    checked: original
    note: "출처의 표는 슈페히트 가군의 지표를 행에, 순환형을 열에 놓은 지표표이다. (1), (2), (3)의 줄마다 나오는 계수가 이 표의 열이다. Example 5.12.19 는 n = 4 에서 차원의 제곱의 합이 4! 임을 확인하며, 확인 질문 '(3)에서 첫 줄의 계수를 제곱해 더하면 얼마인가요?'와 같은 셈이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.20 Schur polynomials, Proposition 4.61 (p. 66)"
    checked: original
    note: "멱합의 곱을 슈어 다항식으로 펼친 계수가 기약 지표의 값이라는 일반 등식이다. (1), (2), (3)은 n = 2, 3, 4 에서 이 등식을 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 $1$ 이상인 정수이고 $P_N = \mathbb{Z}[X_1, \dots, X_N]$([[polynomial-ring-in-several-variables|여러 변수의 다항식환]])이다. $\mathsf{p}_k \in P_N$은 부정원 $N$개의 $k$째 멱합([[power-sums-and-permutation-characters|멱합과 순열 표현의 지표]])이고, $s_\lambda \in P_N$은 부정원 $N$개의 [[schur-polynomial|슈어 다항식]]이다. 다음 등식은 모든 $N \ge 1$에서 $P_N$의 등식으로 성립하고, $\ell(\lambda) > N$인 $s_\lambda$는 $0$이다.

1. ($2$차)
   $$
   \begin{aligned}
   \mathsf{p}_1^{\,2} &= s_{(2)} + s_{(1^2)} \\
   \mathsf{p}_2 &= s_{(2)} - s_{(1^2)}
   \end{aligned}
   $$
2. ($3$차)
   $$
   \begin{aligned}
   \mathsf{p}_1^{\,3} &= s_{(3)} + 2s_{(2,1)} + s_{(1^3)} \\
   \mathsf{p}_2\mathsf{p}_1 &= s_{(3)} - s_{(1^3)} \\
   \mathsf{p}_3 &= s_{(3)} - s_{(2,1)} + s_{(1^3)}
   \end{aligned}
   $$
3. ($4$차)
   $$
   \begin{aligned}
   \mathsf{p}_1^{\,4} &= s_{(4)} + 3s_{(3,1)} + 2s_{(2^2)} \\
   &\quad + 3s_{(2,1^2)} + s_{(1^4)} \\
   \mathsf{p}_2\mathsf{p}_1^{\,2} &= s_{(4)} + s_{(3,1)} \\
   &\quad - s_{(2,1^2)} - s_{(1^4)} \\
   \mathsf{p}_2^{\,2} &= s_{(4)} - s_{(3,1)} + 2s_{(2^2)} \\
   &\quad - s_{(2,1^2)} + s_{(1^4)} \\
   \mathsf{p}_3\mathsf{p}_1 &= s_{(4)} - s_{(2^2)} + s_{(1^4)} \\
   \mathsf{p}_4 &= s_{(4)} - s_{(3,1)} \\
   &\quad + s_{(2,1^2)} - s_{(1^4)}
   \end{aligned}
   $$
4. ($s_{(2,1)}$의 단항식) $N = 2$이면 $s_{(2,1)} = X_1^2X_2 + X_1X_2^2$이고, $N = 3$이면
   $$
   \begin{aligned}
   s_{(2,1)} &= X_1^2X_2 + X_1^2X_3 \\
   &\quad + X_1X_2^2 + X_2^2X_3 \\
   &\quad + X_1X_3^2 + X_2X_3^2 \\
   &\quad + 2X_1X_2X_3
   \end{aligned}
   $$
   이다.
5. (거꾸로 적기)
   $$
   \begin{aligned}
   2s_{(2)} &= \mathsf{p}_1^{\,2} + \mathsf{p}_2 \\
   2s_{(1^2)} &= \mathsf{p}_1^{\,2} - \mathsf{p}_2 \\
   6s_{(3)} &= \mathsf{p}_1^{\,3} + 3\mathsf{p}_2\mathsf{p}_1 + 2\mathsf{p}_3 \\
   3s_{(2,1)} &= \mathsf{p}_1^{\,3} - \mathsf{p}_3 \\
   6s_{(1^3)} &= \mathsf{p}_1^{\,3} - 3\mathsf{p}_2\mathsf{p}_1 + 2\mathsf{p}_3
   \end{aligned}
   $$
:::

:::english
Let $N \ge 1$ be an integer and $P_N = \mathbb{Z}[X_1, \dots, X_N]$. Let $\mathsf{p}_k \in P_N$ be the $k$th power sum and $s_\lambda \in P_N$ the Schur polynomial in $N$ indeterminates. The following equalities hold in $P_N$ for all $N \ge 1$, and $s_\lambda = 0$ if $\ell(\lambda) > N$.

1. (Degree $2$)
   $$
   \begin{aligned}
   \mathsf{p}_1^{\,2} &= s_{(2)} + s_{(1^2)} \\
   \mathsf{p}_2 &= s_{(2)} - s_{(1^2)}
   \end{aligned}
   $$
2. (Degree $3$)
   $$
   \begin{aligned}
   \mathsf{p}_1^{\,3} &= s_{(3)} + 2s_{(2,1)} + s_{(1^3)} \\
   \mathsf{p}_2\mathsf{p}_1 &= s_{(3)} - s_{(1^3)} \\
   \mathsf{p}_3 &= s_{(3)} - s_{(2,1)} + s_{(1^3)}
   \end{aligned}
   $$
3. (Degree $4$)
   $$
   \begin{aligned}
   \mathsf{p}_1^{\,4} &= s_{(4)} + 3s_{(3,1)} + 2s_{(2^2)} \\
   &\quad + 3s_{(2,1^2)} + s_{(1^4)} \\
   \mathsf{p}_2\mathsf{p}_1^{\,2} &= s_{(4)} + s_{(3,1)} \\
   &\quad - s_{(2,1^2)} - s_{(1^4)} \\
   \mathsf{p}_2^{\,2} &= s_{(4)} - s_{(3,1)} + 2s_{(2^2)} \\
   &\quad - s_{(2,1^2)} + s_{(1^4)} \\
   \mathsf{p}_3\mathsf{p}_1 &= s_{(4)} - s_{(2^2)} + s_{(1^4)} \\
   \mathsf{p}_4 &= s_{(4)} - s_{(3,1)} \\
   &\quad + s_{(2,1^2)} - s_{(1^4)}
   \end{aligned}
   $$
4. (The monomials of $s_{(2,1)}$) If $N = 2$, then $s_{(2,1)} = X_1^2X_2 + X_1X_2^2$, and if $N = 3$, then
   $$
   \begin{aligned}
   s_{(2,1)} &= X_1^2X_2 + X_1^2X_3 \\
   &\quad + X_1X_2^2 + X_2^2X_3 \\
   &\quad + X_1X_3^2 + X_2X_3^2 \\
   &\quad + 2X_1X_2X_3.
   \end{aligned}
   $$
5. (The other way round)
   $$
   \begin{aligned}
   2s_{(2)} &= \mathsf{p}_1^{\,2} + \mathsf{p}_2 \\
   2s_{(1^2)} &= \mathsf{p}_1^{\,2} - \mathsf{p}_2 \\
   6s_{(3)} &= \mathsf{p}_1^{\,3} + 3\mathsf{p}_2\mathsf{p}_1 + 2\mathsf{p}_3 \\
   3s_{(2,1)} &= \mathsf{p}_1^{\,3} - \mathsf{p}_3 \\
   6s_{(1^3)} &= \mathsf{p}_1^{\,3} - 3\mathsf{p}_2\mathsf{p}_1 + 2\mathsf{p}_3
   \end{aligned}
   $$
:::

## 직관

(1)–(3)의 줄 하나는 켤레류 하나입니다. $\mathsf{p}_2\mathsf{p}_1$은 순환형이 $(2, 1)$인 켤레류, 곧 $S_3$의 호환들의 줄이고, 거기 나오는 계수 $1, 0, -1$은 호환에서의 $\chi^{(3)}$, $\chi^{(2,1)}$, $\chi^{(1^3)}$의 값입니다. 지표표의 열을 옆으로 눕혀 적은 셈입니다. 첫 줄에는 항등원에서의 값, 곧 차원이 나옵니다.

모양을 켤레로 바꾸면 계수가 어떻게 달라지는지도 보입니다. $S_3$과 $S_4$에서 $\chi^{\lambda}$와 $\chi^{\lambda'}$은 짝치환의 줄에서 같고 홀치환의 줄에서 부호가 반대입니다. $4$차에서 홀치환의 줄은 $\mathsf{p}_2\mathsf{p}_1^{\,2}$과 $\mathsf{p}_4$입니다. 자기 자신과 켤레인 $(2^2)$는 이 두 줄에서 계수가 $0$일 수밖에 없습니다.

(5)는 반대로 가는 식입니다. 슈어 다항식을 멱합으로 적으려면 분모가 필요합니다. $s_{(3)}$의 식에 나오는 $1, 3, 2$는 $S_3$의 켤레류의 원소의 개수이고, $6$은 군의 원소의 개수입니다.

## 증명

:::idea
(1)–(3)은 슈어 다항식의 (4)에 작은 대칭군의 지표표의 값을 넣은 것이다. (4)는 타블로를 늘어놓은 것이고, (5)는 (1)과 (2)의 식을 더하고 뺀 것이다.
:::

:::hint
(2)의 세 식을 켤레류의 원소의 개수 $1, 3, 2$배 하여 더하면 $s_{(2,1)}$과 $s_{(1^3)}$의 계수는 얼마가 되는가?
:::

:::proof
$n \ge 1$이고 $\sigma \in S_n$이면 슈어 다항식의 (4)에 의해 $\mathsf{p}_\sigma = \sum_{\lambda \vdash n} \chi^\lambda(\sigma)\, s_\lambda$이고, $\ell(\lambda) > N$인 항은 $0$이다. $\sigma$의 [[partitions-and-cycle-types|순환형의 분할]]이 $\mu$이면 멱합과 순열 표현의 지표의 (2)에 의해 $\mathsf{p}_\sigma = \mathsf{p}_{\mu_1} \cdots \mathsf{p}_{\mu_{\ell(\mu)}}$이다. 따라서 필요한 것은 지표의 값이다. $n$의 분할은 [[integer-partition|수의 분할과 합성열]]의 (6)에 모두 적혀 있다.

**(1)** [[specht-representation-examples|슈페히트 표현의 예]]의 (1)과 (2)에 의해 $\chi^{(2)}$의 값은 모두 $1$이고 $\chi^{(1^2)} = \operatorname{sgn}$이다. 항등원과 호환 $(1\ 2)$에서 $\operatorname{sgn}$의 값은 $1$과 $-1$이다.

**(2)** 같은 항목의 (4)에 의해 $\chi^{(3)}$, $\chi^{(2,1)}$, $\chi^{(1^3)}$은 [[character-table-of-s3|S₃ 의 지표표]]의 (2)의 $u_{S_3}$, $\chi$, $\operatorname{sgn}$이다. 순환형이 $(1^3)$, $(2, 1)$, $(3)$인 치환은 그 표의 켤레류 $\{i\}$, $T$, $C$의 원소이고, 세 지표의 값은 차례로 $(1, 2, 1)$, $(1, 0, -1)$, $(1, -1, 1)$이다.

**(3)** 같은 항목의 (5)에 의해 $\chi^{(4)}$, $\chi^{(3,1)}$, $\chi^{(2^2)}$, $\chi^{(2,1^2)}$, $\chi^{(1^4)}$은 [[character-table-of-s4|S₄ 의 지표표]]의 (3)의 $u_{S_4}$, $\chi$, $\xi$, $\operatorname{sgn}\chi$, $\operatorname{sgn}$이다. 순환형이 $(1^4)$, $(2, 1^2)$, $(2^2)$, $(3, 1)$, $(4)$인 치환은 그 표의 켤레류 $\{i\}$, $T$, $D$, $C$, $F$의 원소이고, 다섯 지표의 값은 차례로
$$
\begin{gathered}
(1, 3, 2, 3, 1), \quad (1, 1, 0, -1, -1), \\
(1, -1, 2, -1, 1), \quad (1, 0, -1, 0, 1), \\
(1, -1, 0, 1, -1)
\end{gathered}
$$
이다.

**(4)** 슈어 다항식의 정의에 의해 계수는 코스트카 수이고, 합성열의 항의 순서를 바꾸거나 $0$을 빼도 코스트카 수가 같으므로 $\alpha$를 크기순으로 놓은 분할만 보면 된다(슈어 다항식의 (2), [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (6)). 뒤 항목의 (9)의 표에서 $K_{(2,1),(3)} = 0$, $K_{(2,1),(2,1)} = 1$, $K_{(2,1),(1^3)} = 2$이다. $N = 2$이면 $(2, 1)$과 $(1, 2)$에서 계수가 $1$이고, $N = 3$이면 성분이 $2, 1, 0$인 여섯 지수 벡터에서 $1$, $(1, 1, 1)$에서 $2$이다.

**(5)** (1)의 두 식을 더하고 빼면 처음 두 식을 얻는다. (2)의 세 식에서 $s_{(3)}$, $s_{(2,1)}$, $s_{(1^3)}$의 계수를 차례로 적으면
$$
\begin{aligned}
&\mathsf{p}_1^{\,3} + 3\mathsf{p}_2\mathsf{p}_1 + 2\mathsf{p}_3 : \\
&\quad 1 + 3 + 2 = 6, \\
&\quad 2 + 0 - 2 = 0, \\
&\quad 1 - 3 + 2 = 0
\end{aligned}
$$
이고, $\mathsf{p}_1^{\,3} - \mathsf{p}_3$에서는 $0, 3, 0$, $\mathsf{p}_1^{\,3} - 3\mathsf{p}_2\mathsf{p}_1 + 2\mathsf{p}_3$에서는 $1 - 3 + 2 = 0$, $2 - 0 - 2 = 0$, $1 + 3 + 2 = 6$이다.
:::

## 예시와 반례

:::example[계수 하나로 맞추어 보기]
$\mathsf{p}_1^{\,4} = (X_1 + \cdots + X_N)^4$에서 $X_1^2X_2^2$의 계수는 $\frac{4!}{2!\,2!} = 6$입니다. (3)의 오른쪽에서는 $s_{(4)}$, $s_{(3,1)}$, $s_{(2^2)}$에 $X_1^2X_2^2$이 한 번씩 나오고 나머지 둘에는 나오지 않으므로 $1 + 3 + 2 = 6$입니다. 셈이 맞습니다.
:::

:::example[부정원이 둘일 때 생기는 관계]
$N = 2$이면 $s_{(1^3)} = 0$이므로 (5)의 마지막 식에서
$$
\begin{aligned}
&(X_1 + X_2)^3 + 2(X_1^3 + X_2^3) \\
&\quad = 3(X_1^2 + X_2^2)(X_1 + X_2)
\end{aligned}
$$
를 얻습니다. 두 쪽은 모두 $3X_1^3 + 3X_1^2X_2 + 3X_1X_2^2 + 3X_2^3$입니다. $N = 3$이면 $s_{(1^3)} = X_1X_2X_3$이므로 이런 관계가 없고, 대신 $6X_1X_2X_3$을 멱합으로 적는 식이 됩니다.
:::

:::counterexample[멱합의 곱의 정수 계수 합으로 적을 수 없는 대칭다항식]
$N = 2$라 합시다. $s_{(2)} = X_1^2 + X_1X_2 + X_2^2$이 정수 $a$, $b$로 $a\mathsf{p}_1^{\,2} + b\mathsf{p}_2$와 같다면 $X_1X_2$의 계수에서 $2a = 1$이어야 하므로 그런 정수가 없습니다. $2$차 동차 대칭다항식은 슈어 다항식으로는 늘 정수 계수로 적히지만, 멱합의 곱으로는 그렇지 않습니다. (5)의 왼쪽에 $2$, $3$, $6$이 붙은 까닭입니다.
:::

:::counterexample[부정원 둘로는 부호 표현을 볼 수 없다]
$N = 2$이면 (2)의 둘째 식은 $\mathsf{p}_2\mathsf{p}_1 = s_{(3)}$이 됩니다. $s_{(1^3)}$이 $0$이어서 그 계수 $-1$은 보이지 않습니다. 이 등식만 보고 호환에서 $\chi^{(1^3)}$의 값이 $0$이라고 읽으면 틀립니다. $S_3$의 지표를 모두 읽으려면 $N \ge 3$이어야 합니다.
:::

## 확인 질문

:::check[N = 1 이면 (3)의 다섯 식은 무엇이 되나요?]
모두 $X_1^4 = s_{(4)}$가 됩니다. 멱합 $\mathsf{p}_k$가 $X_1^{\,k}$이고, 행이 둘 이상인 모양의 슈어 다항식은 $0$이기 때문입니다.
:::

:::check[(3)에서 첫 줄의 계수를 제곱해 더하면 얼마인가요?]
$1 + 9 + 4 + 9 + 1 = 24 = 4!$입니다. 계수가 기약 표현의 차원이고, 차원의 제곱의 합은 군의 원소의 개수이기 때문입니다.
:::

:::check[3s₍₂,₁₎ = 𝗉₁³ − 𝗉₃ 을 N = 3 에서 직접 확인하려면 어떻게 하나요?]
$(X_1 + X_2 + X_3)^3$을 펼치면 $X_i^3$의 계수는 $1$, $X_i^2X_j$($i \ne j$)의 계수는 $3$, $X_1X_2X_3$의 계수는 $6$입니다. $\mathsf{p}_3$을 빼면 $X_i^3$이 사라지고, 남은 계수를 $3$으로 나누면 $1$과 $2$가 되어 (4)의 $s_{(2,1)}$과 같습니다.
:::
