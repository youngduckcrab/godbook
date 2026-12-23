---
title: S₆ 의 지표표
title_en: Character Table of S₆
aliases: [S6 의 지표표, 대칭군 S₆ 의 지표표, S₆ 의 기약 지표, character table of S6, character table of the symmetric group on six letters]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: S₆ 의 켤레류와 기약 지표는 각각 열하나이고 둘 다 6의 분할로 이름이 붙는다. 두 행 분할의 지표는 그대로 있는 부분집합을 세어, (4,1²) 과 (3,2,1) 의 지표는 무르나간–나카야마 규칙으로 구하고, 나머지 다섯은 켤레 분할에 부호를 곱해 얻는다.
requires: [symmetric-group, cycle-permutation, conjugacy-class, sign-of-a-permutation, integer-partition, specht-representation, irreducible-characters, character-of-a-representation, linear-characters, partitions-and-cycle-types, conjugacy-class-size-in-symmetric-group, specht-representation-examples, young-diagram, sign-twist-of-specht-representation, irreducible-representations-of-symmetric-group, two-row-specht-representations, number-of-subsets-of-given-size, murnaghan-nakayama-rule, character-table-of-s4, character-values-at-long-cycles, standard-basis-theorem, hook-length-formula-examples, class-function, branching-rule-for-symmetric-groups, character-table-of-s5-by-partitions]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.17.8. Characters of small symmetric groups (pp.537–538); 5.17.9. An explicit formula for the character of S^λ, Corollary 5.17.35 (p. 542); 5.17.10. An outlook on the Murnaghan–Nakayama rule, Theorem 5.17.40 (p. 546)"
    checked: original
    note: "출처는 n ≤ 4 의 표를 싣고 'Character tables of S₅, S₆, …, S₁₀ can be found in [JamKer81, §I.A]' 라고 적는다. 그 책은 보지 않았다. 이 항목의 값은 증명에서 계산한 것이고, 행의 직교 관계로도 확인했다. 행을 슈페히트 표현의 분할로, 열을 순환형의 분할로 적는 방식은 출처의 표와 같고, 열의 차례는 짝치환을 앞에, 홀치환을 뒤에 두어 출처와 다르다. 호환에서의 값인 ℰ₇ 열은 Corollary 5.17.35 의 식으로도 얻을 수 있다. Theorem 5.17.40 은 (4,1²) 과 (3,2,1) 의 행에 쓰는 규칙을 증명 없이 진술한 것이다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "1. Introduction, Theorem 1.1 (p. 1)"
    checked: original
    note: "(4,1²) 과 (3,2,1) 의 행을 구할 때 쓰는 규칙이 이 정리이다. 이 항목은 그것을 무르나간–나카야마 규칙 항목의 번호 집합 꼴로 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$S_6$과 항등치환 $i$는 [[symmetric-group|대칭군]], 순환치환의 표기는 [[cycle-permutation|순환치환]], 켤레류 $\operatorname{cl}(\sigma)$는 [[conjugacy-class|켤레류]], 부호와 짝치환·홀치환은 [[sign-of-a-permutation|치환의 부호]]의 것이다. 켤레류는 이 항목에서 늘 $S_6$에서의 켤레류이다. $\chi^\lambda$는 $6$의 [[integer-partition|분할]] $\lambda$의 [[specht-representation|슈페히트 표현]] $S^\lambda$의 지표이고, $\operatorname{Irr}(S_6)$은 [[irreducible-characters|기약 지표 전체]], $u_{S_6}$은 [[character-of-a-representation|표현의 지표]], $\operatorname{sgn}$과 점마다의 곱은 [[linear-characters|1차원 지표]]의 것이다.

다음 치환의 켤레류를 차례로 $\mathcal{E}_1, \dots, \mathcal{E}_{11}$로 쓴다. 이 이름들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

| | 대표 | 순환형의 분할 |
|---|---|---|
| $\mathcal{E}_1$ | $i$ | $(1^6)$ |
| $\mathcal{E}_2$ | $(1\ 2)(3\ 4)$ | $(2^2, 1^2)$ |
| $\mathcal{E}_3$ | $(1\ 2\ 3)$ | $(3, 1^3)$ |
| $\mathcal{E}_4$ | $(1\ 2\ 3)(4\ 5\ 6)$ | $(3^2)$ |
| $\mathcal{E}_5$ | $(1\ 2\ 3\ 4)(5\ 6)$ | $(4, 2)$ |
| $\mathcal{E}_6$ | $(1\ 2\ 3\ 4\ 5)$ | $(5, 1)$ |
| $\mathcal{E}_7$ | $(1\ 2)$ | $(2, 1^4)$ |
| $\mathcal{E}_8$ | $(1\ 2)(3\ 4)(5\ 6)$ | $(2^3)$ |
| $\mathcal{E}_9$ | $(1\ 2\ 3)(4\ 5)$ | $(3, 2, 1)$ |
| $\mathcal{E}_{10}$ | $(1\ 2\ 3\ 4)$ | $(4, 1^2)$ |
| $\mathcal{E}_{11}$ | $(1\ 2\ 3\ 4\ 5\ 6)$ | $(6)$ |

1. (켤레류) $S_6$의 켤레류는 정확히 $\mathcal{E}_1, \dots, \mathcal{E}_{11}$의 열하나이고 서로 다르다. 원소의 순환형의 분할은 표와 같고, 원소의 개수는 차례로 $1$, $45$, $40$, $40$, $90$, $144$, $15$, $15$, $120$, $90$, $120$이다. $\mathcal{E}_1, \dots, \mathcal{E}_6$의 원소는 짝치환이고 $\mathcal{E}_7, \dots, \mathcal{E}_{11}$의 원소는 홀치환이다.
2. (부호를 곱해 생기는 짝)
   $$
   \begin{aligned}
   \chi^{(1^6)} &= \operatorname{sgn}, \\
   \chi^{(2, 1^4)} &= \operatorname{sgn}\chi^{(5, 1)}, \\
   \chi^{(2^2, 1^2)} &= \operatorname{sgn}\chi^{(4, 2)}, \\
   \chi^{(3, 1^3)} &= \operatorname{sgn}\chi^{(4, 1^2)}, \\
   \chi^{(2^3)} &= \operatorname{sgn}\chi^{(3^2)}
   \end{aligned}
   $$
   이고 $\chi^{(3, 2, 1)} = \operatorname{sgn}\chi^{(3, 2, 1)}$이다. $\chi^{(6)} = u_{S_6}$이다.
3. (지표표) $\operatorname{Irr}(S_6)$은 $6$의 분할 열한 개의 $\chi^\lambda$로 이루어지고 이들은 서로 다르다. 값은 다음 네 표와 같다. 앞의 두 표가 짝치환, 뒤의 두 표가 홀치환에서의 값이다.

   |  | $\mathcal{E}_1$ | $\mathcal{E}_2$ | $\mathcal{E}_3$ |
   |---|---|---|---|
   | $\chi^{(6)}$ | $1$ | $1$ | $1$ |
   | $\chi^{(5, 1)}$ | $5$ | $1$ | $2$ |
   | $\chi^{(4, 2)}$ | $9$ | $1$ | $0$ |
   | $\chi^{(4, 1^2)}$ | $10$ | $-2$ | $1$ |
   | $\chi^{(3^2)}$ | $5$ | $1$ | $-1$ |
   | $\chi^{(3, 2, 1)}$ | $16$ | $0$ | $-2$ |
   | $\chi^{(3, 1^3)}$ | $10$ | $-2$ | $1$ |
   | $\chi^{(2^3)}$ | $5$ | $1$ | $-1$ |
   | $\chi^{(2^2, 1^2)}$ | $9$ | $1$ | $0$ |
   | $\chi^{(2, 1^4)}$ | $5$ | $1$ | $2$ |
   | $\chi^{(1^6)}$ | $1$ | $1$ | $1$ |

   |  | $\mathcal{E}_4$ | $\mathcal{E}_5$ | $\mathcal{E}_6$ |
   |---|---|---|---|
   | $\chi^{(6)}$ | $1$ | $1$ | $1$ |
   | $\chi^{(5, 1)}$ | $-1$ | $-1$ | $0$ |
   | $\chi^{(4, 2)}$ | $0$ | $1$ | $-1$ |
   | $\chi^{(4, 1^2)}$ | $1$ | $0$ | $0$ |
   | $\chi^{(3^2)}$ | $2$ | $-1$ | $0$ |
   | $\chi^{(3, 2, 1)}$ | $-2$ | $0$ | $1$ |
   | $\chi^{(3, 1^3)}$ | $1$ | $0$ | $0$ |
   | $\chi^{(2^3)}$ | $2$ | $-1$ | $0$ |
   | $\chi^{(2^2, 1^2)}$ | $0$ | $1$ | $-1$ |
   | $\chi^{(2, 1^4)}$ | $-1$ | $-1$ | $0$ |
   | $\chi^{(1^6)}$ | $1$ | $1$ | $1$ |

   |  | $\mathcal{E}_7$ | $\mathcal{E}_8$ | $\mathcal{E}_9$ |
   |---|---|---|---|
   | $\chi^{(6)}$ | $1$ | $1$ | $1$ |
   | $\chi^{(5, 1)}$ | $3$ | $-1$ | $0$ |
   | $\chi^{(4, 2)}$ | $3$ | $3$ | $0$ |
   | $\chi^{(4, 1^2)}$ | $2$ | $-2$ | $-1$ |
   | $\chi^{(3^2)}$ | $1$ | $-3$ | $1$ |
   | $\chi^{(3, 2, 1)}$ | $0$ | $0$ | $0$ |
   | $\chi^{(3, 1^3)}$ | $-2$ | $2$ | $1$ |
   | $\chi^{(2^3)}$ | $-1$ | $3$ | $-1$ |
   | $\chi^{(2^2, 1^2)}$ | $-3$ | $-3$ | $0$ |
   | $\chi^{(2, 1^4)}$ | $-3$ | $1$ | $0$ |
   | $\chi^{(1^6)}$ | $-1$ | $-1$ | $-1$ |

   |  | $\mathcal{E}_{10}$ | $\mathcal{E}_{11}$ |
   |---|---|---|
   | $\chi^{(6)}$ | $1$ | $1$ |
   | $\chi^{(5, 1)}$ | $1$ | $-1$ |
   | $\chi^{(4, 2)}$ | $-1$ | $0$ |
   | $\chi^{(4, 1^2)}$ | $0$ | $1$ |
   | $\chi^{(3^2)}$ | $-1$ | $0$ |
   | $\chi^{(3, 2, 1)}$ | $0$ | $0$ |
   | $\chi^{(3, 1^3)}$ | $0$ | $-1$ |
   | $\chi^{(2^3)}$ | $1$ | $0$ |
   | $\chi^{(2^2, 1^2)}$ | $1$ | $0$ |
   | $\chi^{(2, 1^4)}$ | $-1$ | $1$ |
   | $\chi^{(1^6)}$ | $-1$ | $-1$ |

   $S_6$의 1차원 지표는 정확히 $u_{S_6}$과 $\operatorname{sgn}$이다.
:::

:::english
$S_6$ and the identity permutation $i$ are those of the entry on symmetric groups, cycle notation is that of the entry on cycles, conjugacy classes $\operatorname{cl}(\sigma)$ are those of the entry on conjugacy classes, and signs and even and odd permutations are those of the entry on the sign of a permutation. In this entry conjugacy classes are always taken in $S_6$. $\chi^\lambda$ is the character of the Specht representation $S^\lambda$ of a partition $\lambda$ of $6$; $\operatorname{Irr}(S_6)$ is the set of irreducible characters, $u_{S_6}$ is the trivial character, and $\operatorname{sgn}$ and pointwise products are as in the entry on one-dimensional characters.

Write $\mathcal{E}_1, \dots, \mathcal{E}_{11}$ for the conjugacy classes of the permutations in the first table, in that order. These names are used in this entry and in entries that cite it. The table lists for each class a representative and its cycle type as a partition.

1. (Conjugacy classes) The conjugacy classes of $S_6$ are exactly the eleven classes $\mathcal{E}_1, \dots, \mathcal{E}_{11}$, and they are distinct. The cycle types of their elements are as in the table, and their numbers of elements are $1$, $45$, $40$, $40$, $90$, $144$, $15$, $15$, $120$, $90$, $120$ in this order. The elements of $\mathcal{E}_1, \dots, \mathcal{E}_6$ are even and those of $\mathcal{E}_7, \dots, \mathcal{E}_{11}$ are odd.
2. (Pairs given by the sign) $\chi^{(1^6)} = \operatorname{sgn}$, $\chi^{(2, 1^4)} = \operatorname{sgn}\chi^{(5, 1)}$, $\chi^{(2^2, 1^2)} = \operatorname{sgn}\chi^{(4, 2)}$, $\chi^{(3, 1^3)} = \operatorname{sgn}\chi^{(4, 1^2)}$, $\chi^{(2^3)} = \operatorname{sgn}\chi^{(3^2)}$, and $\chi^{(3, 2, 1)} = \operatorname{sgn}\chi^{(3, 2, 1)}$. Also $\chi^{(6)} = u_{S_6}$.
3. (Character table) $\operatorname{Irr}(S_6)$ consists of the $\chi^\lambda$ for the eleven partitions of $6$, and these are distinct. The values are those in the four tables; the first two give the values at even permutations and the last two those at odd permutations. The one-dimensional characters of $S_6$ are exactly $u_{S_6}$ and $\operatorname{sgn}$.
:::

## 직관

열한 개의 행과 열한 개의 열이면 칸이 $121$개입니다. 그러나 실제로 계산할 행은 여섯뿐입니다. 영 그림의 행과 열을 맞바꾸면 지표에 부호가 곱해지므로, $6$의 분할 열하나는 켤레끼리 다섯 쌍을 이루고 $(3, 2, 1)$ 하나가 남습니다. 쌍의 한쪽을 알면 다른 쪽은 홀치환의 열에서 부호만 바꾸면 됩니다. $(3, 2, 1)$은 자기 자신과 짝이므로 홀치환의 열이 모두 $0$입니다.

여섯 행 가운데 $(6)$, $(5, 1)$, $(4, 2)$, $(3^2)$은 행이 둘 이하인 분할입니다. 이런 지표는 치환이 그대로 두는 부분집합의 개수를 빼서 얻습니다. 남은 $(4, 1^2)$과 $(3, 2, 1)$에서는 궤도를 하나 떼어 $S_4$나 $S_3$, $S_1$의 값으로 내려갑니다. 떼어 낼 띠가 없는 열에서는 계산할 것도 없이 $0$입니다.

## 증명

:::idea
켤레류는 분할로 이미 분류되어 있고 크기도 알려져 있다. 두 행 분할의 지표는 $F_k - F_{k-1}$로, $(4, 1^2)$과 $(3, 2, 1)$의 지표는 무르나간–나카야마 규칙을 한 번 써서 구한다. 나머지 다섯 행은 켤레 분할에 부호를 곱해 얻는다.
:::

:::hint
- $\sigma$가 그대로 두는 부분집합은 $\sigma$의 궤도의 합집합이다. 원소가 $1$, $2$, $3$개인 것을 순환형에서 센다.
- $(4, 1^2)$의 길이 $3$인 번호 집합은 $\{6, 2, 1\}$, $(3, 2, 1)$의 것은 $\{5, 3, 1\}$이다. 열마다 떼어 낼 궤도를 잘 고르면 한 번에 끝난다.
- $\chi^{(3, 2, 1)}$은 홀치환에서 모두 $0$이다.
:::

:::proof
**1의 증명.** [[partitions-and-cycle-types|순환형의 분할]]의 (5)로 표의 대표의 순환형의 분할을 읽으면 표와 같다. 그 열하나는 서로 다르고, [[integer-partition|수의 분할과 합성열]]의 (6)에 의해 $6$의 분할은 $11$개이므로 $6$의 분할 전부이다. 순환형의 분할의 (3)에 의해 켤레류와 분할은 전단사로 대응하므로, $\mathcal{E}_1, \dots, \mathcal{E}_{11}$은 서로 다르고 $S_6$의 켤레류 전부이다. 원소의 개수는 [[conjugacy-class-size-in-symmetric-group|대칭군의 켤레류의 크기와 중심화 부분군]]의 (5)의 표에서 읽는다. 순환형의 분할의 (4)에 의해 짝치환인 것은 정확히 짝수인 항의 개수가 짝수일 때이다. 짝수인 항의 개수는 $\mathcal{E}_1, \dots, \mathcal{E}_{11}$에서 차례로 $0, 2, 0, 0, 2, 0, 1, 3, 1, 1, 1$이다.

**2의 증명.** [[specht-representation-examples|슈페히트 표현의 예]]의 (1), (2)에 의해 $\chi^{(6)} = u_{S_6}$, $\chi^{(1^6)} = \operatorname{sgn}$이다. [[young-diagram|영 그림과 켤레 분할]]의 (3)의 식 $\lambda'_j = |\{i : \lambda_i \ge j\}|$로 계산하면
$$
\begin{aligned}
(5, 1)' &= (2, 1^4), \\
(4, 2)' &= (2^2, 1^2), \\
(4, 1^2)' &= (3, 1^3), \\
(3^2)' &= (2^3), \\
(3, 2, 1)' &= (3, 2, 1)
\end{aligned}
$$
이다. [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (1)에 의해 진술의 등식이 성립한다.

**3의 증명.** 첫 문장은 [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (5)이다. 값은 켤레류 위에서 상수이다.

*두 행 분할.* [[two-row-specht-representations|부분집합 위의 순열 표현]]의 $F_k(\sigma)$는 $\{1, \dots, 6\}$의 원소가 $k$개인 부분집합 $U$ 가운데 $\sigma(U) = U$인 것의 개수이다. $\sigma(U) = U$이면 $\sigma$의 거듭제곱도 $U$를 $U$로 보내므로 $U$는 $\sigma$의 궤도의 합집합이고, 궤도의 합집합은 이 조건을 만족한다. 원소가 $1$, $2$, $3$개인 궤도의 개수를 $a$, $b$, $c$라 하면
$$
\begin{aligned}
F_1(\sigma) &= a, \\
F_2(\sigma) &= C(a, 2) + b, \\
F_3(\sigma) &= C(a, 3) + ab + c
\end{aligned}
$$
이다. 여기서 이항계수 $C(a, k)$는 원소가 $a$개인 집합의 원소가 $k$개인 부분집합의 개수이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]). 그 항목의 (4)를 $n = 6$에 쓰면 $\chi^{(5, 1)} = F_1 - F_0$, $\chi^{(4, 2)} = F_2 - F_1$, $\chi^{(3^2)} = F_3 - F_2$이고 $F_0 = 1$이다. 값은 다음과 같다.
$$
\begin{array}{c|ccc|ccc}
 & a & b & c & F_1 & F_2 & F_3 \\ \hline
\mathcal{E}_1 & 6 & 0 & 0 & 6 & 15 & 20 \\
\mathcal{E}_2 & 2 & 2 & 0 & 2 & 3 & 4 \\
\mathcal{E}_3 & 3 & 0 & 1 & 3 & 3 & 2 \\
\mathcal{E}_4 & 0 & 0 & 2 & 0 & 0 & 2 \\
\mathcal{E}_5 & 0 & 1 & 0 & 0 & 1 & 0 \\
\mathcal{E}_6 & 1 & 0 & 0 & 1 & 0 & 0 \\
\mathcal{E}_7 & 4 & 1 & 0 & 4 & 7 & 8 \\
\mathcal{E}_8 & 0 & 3 & 0 & 0 & 3 & 0 \\
\mathcal{E}_9 & 1 & 1 & 1 & 1 & 1 & 2 \\
\mathcal{E}_{10} & 2 & 0 & 0 & 2 & 1 & 0 \\
\mathcal{E}_{11} & 0 & 0 & 0 & 0 & 0 & 0
\end{array}
$$
차를 구하면 표의 $\chi^{(5, 1)}$, $\chi^{(4, 2)}$, $\chi^{(3^2)}$의 행이다.

*규칙을 쓰는 방법.* 남은 두 행은 [[murnaghan-nakayama-rule|무르나간–나카야마 규칙]]을 $N = 3$으로 쓴다. 순환형의 분할이 $\mu$인 $\tau \in S_6$에 원소가 $r$개인 궤도가 있으면, 그 항목의 (5)에 의해 $\chi^\lambda(\tau)$는 그 항목의 (1)의 합이고, $r < 6$이면 $\pi$의 순환형의 분할은 $\mu$에서 $r$ 하나를 뺀 것이다. $S_3$과 $S_4$의 지표의 값은 슈페히트 표현의 예의 (1)–(5)와 [[character-table-of-s4|S₄ 의 지표표]]의 (3)에서 읽는다.

*$\lambda = (4, 1^2)$.* 번호 집합은 $M = \{4 + 2,\ 1 + 1,\ 1 + 0\} = \{6, 2, 1\}$이다.

- $r = 2$: $6$을 $4$로 줄이면 $\{4, 2, 1\}$, 곧 $(2, 1^2)$이고 뛰어넘는 수가 없다. $2$를 $0$으로 줄이면 $\{6, 1, 0\}$, 곧 $(4)$이고 $1$을 뛰어넘는다. $1$은 줄일 수 없다. 따라서 값은 $\chi^{(2, 1^2)}(\pi) - \chi^{(4)}(\pi)$이다. $\mathcal{E}_7$, $\mathcal{E}_2$, $\mathcal{E}_8$에서 $\pi$의 순환형의 분할은 $(1^4)$, $(2, 1^2)$, $(2^2)$이고 $\chi^{(2, 1^2)}(\pi)$는 $3$, $-1$, $-1$이므로, 값은 $2$, $-2$, $-2$이다.
- $r = 3$: $6$을 $3$으로 줄이면 $\{3, 2, 1\}$, 곧 $(1^3)$이고 뛰어넘는 수가 없다. $2$와 $1$은 줄일 수 없다. 값은 $\chi^{(1^3)}(\pi) = \operatorname{sgn} \pi$이다. $\mathcal{E}_3$, $\mathcal{E}_4$, $\mathcal{E}_9$에서 $\pi$의 순환형의 분할은 $(1^3)$, $(3)$, $(2, 1)$이므로 값은 $1$, $1$, $-1$이다.
- $r = 4$: $6 - 4 = 2$와 $r = 5$: $6 - 5 = 1$은 이미 $M$에 있고, $2$와 $1$은 줄일 수 없다. 따라서 $\mathcal{E}_5$, $\mathcal{E}_{10}$, $\mathcal{E}_6$에서 값은 $0$이다.
- $\mathcal{E}_{11}$에서 값은 [[character-values-at-long-cycles|긴 순환치환에서의 지표의 값]]의 (1)에 의해 $(-1)^2 = 1$이다.

*$\lambda = (3, 2, 1)$.* (2)의 마지막 등식에 의해, 홀치환 $\sigma$에서 $\chi^\lambda(\sigma) = -\chi^\lambda(\sigma)$, 곧 $\chi^\lambda(\sigma) = 0$이다. 번호 집합은 $M = \{3 + 2,\ 2 + 1,\ 1 + 0\} = \{5, 3, 1\}$이다.

- $r = 2$: $5 - 2 = 3$과 $3 - 2 = 1$은 $M$에 있고 $1$은 줄일 수 없다. $\mathcal{E}_2$에서 값은 $0$이다.
- $r = 4$: $5 - 4 = 1$은 $M$에 있고 $3$과 $1$은 줄일 수 없다. $\mathcal{E}_5$에서 값은 $0$이다.
- $r = 3$: $5$를 $2$로 줄이면 $\{3, 2, 1\}$, 곧 $(1^3)$이고 $3$을 뛰어넘는다. $3$을 $0$으로 줄이면 $\{5, 1, 0\}$, 곧 $(3)$이고 $1$을 뛰어넘는다. 값은 $-\chi^{(1^3)}(\pi) - \chi^{(3)}(\pi)$이다. $\mathcal{E}_3$과 $\mathcal{E}_4$에서 $\pi$는 짝치환이므로 값은 $-1 - 1 = -2$이다.
- $r = 5$: $5$를 $0$으로 줄이면 $\{3, 1, 0\}$, 곧 $(1)$이고 $3$과 $1$을 뛰어넘는다. $\mathcal{E}_6$에서 값은 $\chi^{(1)}(\pi) = 1$이다.

*항등치환.* $\mathcal{E}_1$에서의 값은 [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $f^\lambda$이고, [[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (4)의 표에 의해 $f^{(4, 1^2)} = 10$, $f^{(3, 2, 1)} = 16$이다.

*나머지 다섯 행.* (1)과 (2)에 의해 $\mathcal{E}_1, \dots, \mathcal{E}_6$에서는 짝이 되는 행과 같고 $\mathcal{E}_7, \dots, \mathcal{E}_{11}$에서는 부호가 반대이다.

*1차원 지표.* 1차원 지표의 (3)에 의해 1차원 지표는 $\operatorname{Irr}(S_6)$의 원소 가운데 $\mathcal{E}_1$에서의 값이 $1$인 것이고, 표에서 $\chi^{(6)} = u_{S_6}$과 $\chi^{(1^6)} = \operatorname{sgn}$뿐이다.
:::

## 예시와 반례

:::example[$\chi^{(3^2)}$의 노름으로 표를 검산하기]
[[class-function|류함수와 그 내적]]의 (5)로 $\langle \chi^{(3^2)}, \chi^{(3^2)} \rangle_{S_6}$을 계산합니다. 원소의 개수에 값의 제곱을 곱해 더하면 짝치환에서
$$
25 + 45 + 40 + 160 + 90 + 0 = 360
$$
이고 홀치환에서
$$
15 + 135 + 120 + 90 + 0 = 360
$$
입니다. 합은 $720 = |S_6|$이므로 노름은 $1$이고, 기약 지표라는 것과 맞습니다.
:::

:::example[$S_5$로의 제한]
$S_5$를 $6$을 고정하는 치환 전체로 봅니다. [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]에 의해 $\chi^{(3, 2, 1)}$의 제한은 칸 하나를 뗀 세 분할의 지표의 합 $\chi^{(3, 2)} + \chi^{(3, 1^2)} + \chi^{(2^2, 1)}$입니다. 두 표에서 순환형의 분할이 $(3, 1^2)$인 치환을 견주면, [[character-table-of-s5-by-partitions|분할로 적은 S₅ 의 지표표]]의 (2)에서 $-1 + 0 - 1 = -2$이고 이 항목의 $\mathcal{E}_3$에서 $-2$입니다. $(5)$에서는 $0 + 1 + 0 = 1$이고 $\mathcal{E}_6$에서 $1$입니다.
:::

:::counterexample[차원이 같은 네 지표]
$S_4$와 $S_5$에서는 차원이 같은 기약 지표가 많아야 둘이고 둘은 부호를 곱한 짝이었습니다. $S_6$에서는 $(5, 1)$, $(3^2)$, $(2^3)$, $(2, 1^4)$이 모두 $5$차원입니다. $\chi^{(5, 1)}$과 $\chi^{(3^2)}$은 $\mathcal{E}_1$, $\mathcal{E}_2$, $\mathcal{E}_5$, $\mathcal{E}_6$에서 값이 같지만 $\mathcal{E}_3$에서 $2$와 $-1$로 다릅니다. 짝치환에서 이미 다르므로 부호를 곱한 짝이 아닙니다.
:::

:::counterexample[호환에서의 값이 같은 $\chi^{(5, 1)}$과 $\chi^{(4, 2)}$]
두 지표는 $(1\ 2)$에서 값이 모두 $3$이지만 차원이 $5$와 $9$입니다. 호환 하나에서의 값만으로 분할을 알아낼 수는 없습니다.
:::

## 확인 질문

:::check[차원과 $(1\ 2)$에서의 값을 함께 보면 열한 지표가 모두 구별되나요?]
구별됩니다. 표의 $\mathcal{E}_1$, $\mathcal{E}_7$ 열에서 두 값의 쌍은 위에서부터
$$
\begin{gathered}
(1, 1),\ (5, 3),\ (9, 3),\ (10, 2), \\
(5, 1),\ (16, 0),\ (10, -2),\ (5, -1), \\
(9, -3),\ (5, -3),\ (1, -1)
\end{gathered}
$$
이고 모두 다릅니다.
:::

:::check[$\mathcal{E}_{11}$ 열에서 $0$이 아닌 행은 왜 여섯 개인가요?]
길이 $6$인 순환치환에서 $\chi^\lambda$의 값은 $\lambda$가 훅 모양 $(6 - k, 1^k)$일 때만 $0$이 아니고, $k = 0, \dots, 5$의 여섯 개입니다([[character-values-at-long-cycles|긴 순환치환에서의 지표의 값]]의 (2)). 표에서 $(6)$, $(5, 1)$, $(4, 1^2)$, $(3, 1^3)$, $(2, 1^4)$, $(1^6)$의 값은 차례로 $1, -1, 1, -1, 1, -1$입니다.
:::

:::check[$\mathcal{E}_9$에서 $\chi^{(4, 1^2)}$의 값을 $r = 2$로 구해도 같은 값이 나오나요?]
나옵니다. $r = 2$이면 값은 $\chi^{(2, 1^2)}(\pi) - \chi^{(4)}(\pi)$이고 $\pi$의 순환형의 분할은 $(3, 1)$입니다. $S_4$의 표에서 $\chi^{(2, 1^2)}(\pi) = 0$이므로 $0 - 1 = -1$입니다. $r = 3$으로 구한 값과 같습니다.
:::
