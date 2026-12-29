---
title: 단순 복소 리 대수의 분류
title_en: Classification of Simple Complex Lie Algebras
aliases: [카르탕–킬링 분류, 단순 리 대수의 분류, 반단순 리 대수의 분류, 예외형 단순 리 대수, Cartan–Killing classification]
kind: theorem
field: lie-groups
msc: ["17B20", "17B22"]
level: undergrad
summary: 유한차원 단순 복소 리 대수는 딘킨 도형의 형 하나로 정해지고, 표의 모든 형이 나온다. 네 계열은 행렬 리 대수 sl, so, sp 이고 나머지는 차원이 78, 133, 248, 52, 14인 다섯 개이다.
requires: [simple-lie-algebra, radical-of-a-lie-algebra, lie-algebra, lie-algebra-of-a-bilinear-form, classification-of-connected-dynkin-diagrams, conjugacy-of-maximal-toral-subalgebras, regular-elements-of-a-semisimple-lie-algebra, dimension-over-a-field, exceptional-root-systems, simple-lie-algebra-of-a-root-system, roots-of-orthogonal-and-symplectic, simplicity-and-irreducible-root-systems, decomposition-into-simple-ideals, root-system-of-sl-n, root-spaces-are-one-dimensional, classical-root-systems, direct-sum-of-lie-algebras]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "24절 Construction of a semisimple Lie algebra from a Dynkin diagram, 24.2 The Serre presentation for semisimple Lie algebras, Corollary 24.4, p.125; 21절 Root systems, 21.3 Root systems of rank 2, Theorem 21.9 의 증명 다음 글, p.106; 23절 Dynkin diagrams, Remark 23.18, p.121"
    checked: original
    note: "단순 리 대수의 동형류가 딘킨 도형과 하나씩 짝지어진다는 결론이다. 이 항목은 동형류의 집합을 말하지 않고, 단순 리 대수마다 형이 정확히 하나 있고 형이 같은 것이 동형인 것과 같다고 진술한다. (3)의 동형은 Remark 23.18 이 딘킨 도형의 동형 D₂ = A₁ × A₁, D₃ = A₃, B₂ = C₂ 로 적고, sp_4 와 so_5 가 동형이라는 것은 21.3절에도 있다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "Section 4, Theorem 4.6, p.8"
    checked: original
    note: "형마다 단순 리 대수가 있다는 부분에 쓴 만들기이다. 차원의 표는 이 항목에서 근의 개수로 계산했다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.6 The classical Lie algebras, Exercise 1.6.4, p.38, Theorem 1.6.9, p.41; Chapter 3, 3.2 Finite root systems, Exercise 3.2.18, p.135"
    checked: original
    note: "Theorem 1.6.9 는 반단순 리 대수가 sl_n, 고전 리 대수, 다섯 예외형 가운데 하나와 동형인 단순 리 대수들의 직접곱이라는 것과 예외형의 차원 14, 52, 78, 133, 248 을 적는다. 증명은 다른 교과서를 가리킨다. Exercise 1.6.4 는 (3)의 so_3, sp_2, so_4 에 관한 동형이다. Exercise 3.2.18 은 차원이 4, 5, 7 인 것이 없다는 문제이고, 예 '차원이 $6$인 반단순 리 대수' 의 마지막 문장과 같다."
  - ref: hall-groups-and-representations
    loc: "6장 The Representations of SU(3), and Beyond, 7절 Complex Semisimple Lie Algebras, Definition 6.23 앞의 글, p.115; 3장 Lie Algebras and the Exponential Mapping, 10절 Exercises, 연습문제 10, 11, p.51"
    checked: original
    note: "6장 7절은 so(4; C) 가 sl(2; C) 두 개의 직합과 동형이고 나머지 고전 리 대수는 단순이라고 증명 없이 적는다. 연습문제 10, 11 은 su(2) 가 so(3) 과 동형이고 sl(2; R) 과는 동형이 아니라는 것으로, 반례 '$\\mathbb{R}$ 위에서는 $3$차원 단순 리 대수가 하나가 아니다' 와 같은 대상이다. 출처의 힌트는 2차원 부분대수가 없다는 것이고, 이 항목은 ad-멱영인 원소가 없다는 것으로 구별한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[simple-lie-algebra|단순 리 대수]]와 [[radical-of-a-lie-algebra|반단순]]은 그 항목, $\mathfrak{sl}_n(\mathbb{C})$는 [[lie-algebra|리 대수]], $\mathfrak{so}_n(\mathbb{C})$와 $\mathfrak{sp}_{2m}(\mathbb{C})$는 [[lie-algebra-of-a-bilinear-form|쌍선형 형식의 리 대수]], 형의 이름은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]], $L$의 형은 [[conjugacy-of-maximal-toral-subalgebras|극대 토랄 부분대수의 켤레]], $L$의 계수는 [[regular-elements-of-a-semisimple-lie-algebra|반단순 리 대수의 정칙 원소]]의 것이다. 이 항목에서 리 대수는 모두 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] 리 대수이고, $\cong$은 리 대수로서 동형이라는 뜻이다.

$\mathrm{X}$가 $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{G}_2$ 가운데 하나일 때, [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 근계 $\Phi(\mathrm{X})$와 거기 적은 번호 붙인 밑에서 만든 [[simple-lie-algebra-of-a-root-system|근계에서 만든 단순 리 대수]] $\mathfrak{g}$를 $\mathfrak{g}(\mathrm{X})$로 쓴다. 다음이 성립한다.

1. (분류) $L$이 단순 리 대수이면 $L$의 형은 다음 표의 형 가운데 정확히 하나이고, $L$은 그 줄의 리 대수와 동형이며, 계수와 차원은 표와 같다. 거꾸로 표의 리 대수는 모두 단순이고 그 줄의 형을 갖는다.

   | 형 | 리 대수 | 계수 | 차원 |
   |---|---|---|---|
   | $\mathrm{A}_\ell$ ($\ell \ge 1$) | $\mathfrak{sl}_{\ell+1}(\mathbb{C})$ | $\ell$ | $\ell(\ell + 2)$ |
   | $\mathrm{B}_\ell$ ($\ell \ge 2$) | $\mathfrak{so}_{2\ell+1}(\mathbb{C})$ | $\ell$ | $\ell(2\ell + 1)$ |
   | $\mathrm{C}_\ell$ ($\ell \ge 3$) | $\mathfrak{sp}_{2\ell}(\mathbb{C})$ | $\ell$ | $\ell(2\ell + 1)$ |
   | $\mathrm{D}_\ell$ ($\ell \ge 4$) | $\mathfrak{so}_{2\ell}(\mathbb{C})$ | $\ell$ | $\ell(2\ell - 1)$ |
   | $\mathrm{E}_6$ | $\mathfrak{g}(\mathrm{E}_6)$ | $6$ | $78$ |
   | $\mathrm{E}_7$ | $\mathfrak{g}(\mathrm{E}_7)$ | $7$ | $133$ |
   | $\mathrm{E}_8$ | $\mathfrak{g}(\mathrm{E}_8)$ | $8$ | $248$ |
   | $\mathrm{F}_4$ | $\mathfrak{g}(\mathrm{F}_4)$ | $4$ | $52$ |
   | $\mathrm{G}_2$ | $\mathfrak{g}(\mathrm{G}_2)$ | $2$ | $14$ |

2. (겹치지 않는다) 두 단순 리 대수가 동형인 것은 정확히 두 리 대수의 형이 같을 때이다. 따라서 표의 서로 다른 두 리 대수는 동형이 아니다.
3. (작은 경우의 동형) 다음이 성립한다.
   $$
   \begin{aligned}
   &\mathfrak{so}_3(\mathbb{C}) \cong \mathfrak{sp}_2(\mathbb{C}) \cong \mathfrak{sl}_2(\mathbb{C}), \\
   &\mathfrak{so}_5(\mathbb{C}) \cong \mathfrak{sp}_4(\mathbb{C}), \\
   &\mathfrak{so}_6(\mathbb{C}) \cong \mathfrak{sl}_4(\mathbb{C}), \\
   &\mathfrak{so}_4(\mathbb{C}) \cong \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})
   \end{aligned}
   $$
   $\mathfrak{so}_4(\mathbb{C})$는 단순이 아니다. $\mathfrak{sl}_n(\mathbb{C})$($n \ge 2$), $\mathfrak{so}_n(\mathbb{C})$($n \ge 7$), $\mathfrak{sp}_{2m}(\mathbb{C})$($m \ge 2$)는 모두 단순이고, 이 가운데 서로 다른 둘은 동형이 아니다. 특히 $m \ge 3$이면 $\mathfrak{so}_{2m+1}(\mathbb{C})$와 $\mathfrak{sp}_{2m}(\mathbb{C})$는 계수와 차원이 같지만 동형이 아니다.
4. (반단순 리 대수) $L$이 반단순 리 대수이면, $L$은 단순 아이디얼 $I_1, \dots, I_r$($r \ge 0$)의 직합이고 그 형의 열은 순서를 빼면 $L$만으로 정해진다. 두 반단순 리 대수가 동형인 것은 정확히 이 형의 열이 순서를 빼고 같을 때이다. 표의 형의 유한 열은 모두 어떤 반단순 리 대수의 것이다. 길이가 $0$인 열은 $\{0\}$의 것이다.
:::

:::english
Simple and semisimple Lie algebras, $\mathfrak{sl}_n(\mathbb{C})$, $\mathfrak{so}_n(\mathbb{C})$ and $\mathfrak{sp}_{2m}(\mathbb{C})$, the names of types, and the type and rank of a semisimple Lie algebra $L$ are as defined earlier. All Lie algebras here are finite-dimensional over $\mathbb{C}$, and $\cong$ means isomorphic as Lie algebras.

For $\mathrm{X}$ one of $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{G}_2$, write $\mathfrak{g}(\mathrm{X})$ for the simple Lie algebra $\mathfrak{g}$ built from the root system $\Phi(\mathrm{X})$ and its numbered base given earlier. The following hold.

1. (Classification) If $L$ is a simple Lie algebra, its type is exactly one of the types in the table, $L$ is isomorphic to the Lie algebra in that row, and its rank and dimension are as in the table. Conversely, every Lie algebra in the table is simple and has the type of its row. The rows are: $\mathrm{A}_\ell$ ($\ell \ge 1$), $\mathfrak{sl}_{\ell+1}(\mathbb{C})$, rank $\ell$, dimension $\ell(\ell+2)$; $\mathrm{B}_\ell$ ($\ell \ge 2$), $\mathfrak{so}_{2\ell+1}(\mathbb{C})$, rank $\ell$, dimension $\ell(2\ell+1)$; $\mathrm{C}_\ell$ ($\ell \ge 3$), $\mathfrak{sp}_{2\ell}(\mathbb{C})$, rank $\ell$, dimension $\ell(2\ell+1)$; $\mathrm{D}_\ell$ ($\ell \ge 4$), $\mathfrak{so}_{2\ell}(\mathbb{C})$, rank $\ell$, dimension $\ell(2\ell-1)$; and $\mathfrak{g}(\mathrm{E}_6)$, $\mathfrak{g}(\mathrm{E}_7)$, $\mathfrak{g}(\mathrm{E}_8)$, $\mathfrak{g}(\mathrm{F}_4)$, $\mathfrak{g}(\mathrm{G}_2)$ of ranks $6, 7, 8, 4, 2$ and dimensions $78, 133, 248, 52, 14$.
2. (No repetition) Two simple Lie algebras are isomorphic exactly when they have the same type. Hence no two different Lie algebras in the table are isomorphic.
3. (Isomorphisms in small cases) We have $\mathfrak{so}_3(\mathbb{C}) \cong \mathfrak{sp}_2(\mathbb{C}) \cong \mathfrak{sl}_2(\mathbb{C})$, $\mathfrak{so}_5(\mathbb{C}) \cong \mathfrak{sp}_4(\mathbb{C})$, $\mathfrak{so}_6(\mathbb{C}) \cong \mathfrak{sl}_4(\mathbb{C})$ and $\mathfrak{so}_4(\mathbb{C}) \cong \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$. The Lie algebra $\mathfrak{so}_4(\mathbb{C})$ is not simple. The Lie algebras $\mathfrak{sl}_n(\mathbb{C})$ ($n \ge 2$), $\mathfrak{so}_n(\mathbb{C})$ ($n \ge 7$) and $\mathfrak{sp}_{2m}(\mathbb{C})$ ($m \ge 2$) are all simple, and no two different ones among them are isomorphic. In particular, for $m \ge 3$ the Lie algebras $\mathfrak{so}_{2m+1}(\mathbb{C})$ and $\mathfrak{sp}_{2m}(\mathbb{C})$ have the same rank and dimension but are not isomorphic.
4. (Semisimple Lie algebras) If $L$ is a semisimple Lie algebra, it is the direct sum of simple ideals $I_1, \dots, I_r$ ($r \ge 0$), and the sequence of their types is determined by $L$ up to order. Two semisimple Lie algebras are isomorphic exactly when these sequences of types agree up to order. Every finite sequence of types in the table belongs to some semisimple Lie algebra. The sequence of length $0$ belongs to $\{0\}$.
:::

## 직관

이 정리는 강의에서 쌓아 온 것을 한 줄로 꿰는 자리입니다. 단순 리 대수에서 극대 토랄 부분대수를 고르고, 근을 읽고, 단순근을 고르고, 단순근 사이의 정수를 그래프로 그리면 딘킨 도형이 나옵니다. 가는 길에 고른 것이 여럿이지만 결과는 고르는 데 달려 있지 않습니다. 그리고 도형에서 리 대수로 돌아오는 길도 있습니다.

네 가지가 맞물려야 이 말이 됩니다.

- 도형은 리 대수만으로 정해집니다(켤레).
- 도형이 같으면 리 대수가 같습니다(동형 정리).
- 표의 도형마다 리 대수가 있습니다(존재 정리).
- 연결된 딘킨 도형은 표에 있는 것뿐입니다(도형의 분류).

결과는 조금 뜻밖입니다. 단순 리 대수의 정의에는 행렬식이나 내적이 나오지 않는데, 답은 거의 다 익숙한 행렬 리 대수입니다. 대각합이 $0$인 행렬, 대칭 형식을 보존하는 행렬, 교대 형식을 보존하는 행렬이 네 계열을 이룹니다. 나머지는 다섯 개뿐이고, 어느 계열에도 들지 않습니다.

작은 차원에서는 계열끼리 만납니다. $\mathrm{B}_2$와 $\mathrm{C}_2$는 같은 도형이고 $\mathrm{D}_3$은 $\mathrm{A}_3$과 같은 도형이기 때문입니다. $\mathfrak{so}_5$와 $\mathfrak{sp}_4$, $\mathfrak{so}_6$과 $\mathfrak{sl}_4$가 동형인 까닭을 행렬로 찾으려면 수고가 들지만, 도형으로는 한눈에 보입니다.

## 증명

:::idea
단순 리 대수의 근계는 기약이고, 기약 근계의 형은 표의 것 가운데 정확히 하나이다. 형은 리 대수만으로 정해지고, 형이 같으면 근계가 동형이라 리 대수도 동형이다. 형마다 리 대수가 있다는 것은 고전형은 행렬로, 예외형은 근계에서 만든 리 대수로 보인다. 차원은 계수와 근의 개수의 합이다.
:::

:::hint
$\dim_{\mathbb{C}} L = \dim_{\mathbb{C}} \mathfrak{t} + |\Phi|$이다. $\mathrm{E}_8$형이면 $8 + 240$이다.
:::

:::hint
(3)의 뒷부분은 세 무리의 리 대수가 갖는 형을 적어 보면 겹치는 것이 없다는 것이다.
:::

:::proof
"켤레의 (n)"은 [[conjugacy-of-maximal-toral-subalgebras|극대 토랄 부분대수의 켤레]], "예외의 (n)"은 [[exceptional-root-systems|예외형 근계와 분류의 완성]], "도형의 (n)"은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]], "직교의 (n)"은 [[roots-of-orthogonal-and-symplectic|직교 리 대수와 심플렉틱 리 대수의 근계]], "성분의 (n)"은 [[simplicity-and-irreducible-root-systems|근 벡터로 근계 읽기와 단순성의 판정]], "아이디얼의 (n)"은 [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (n)이다.

**2의 증명.** 단순 리 대수의 근계는 기약이다(성분의 (4)). 두 단순 리 대수가 동형인 것은 정확히 근계가 동형일 때이고(켤레의 (3)), 기약 근계가 동형인 것은 정확히 형이 같을 때이다(도형의 (2)). 마지막 문장은 (1)에서 표의 리 대수가 저마다 그 줄의 형을 갖는다는 것을 보이면 나온다.

**1의 증명.** *표의 리 대수.* $\mathfrak{sl}_{\ell+1}(\mathbb{C})$($\ell \ge 1$)는 단순이고 $\mathrm{A}_\ell$형이다([[root-system-of-sl-n|slₙ(ℂ)의 근계]]의 (4), (5)). $\mathfrak{so}_{2\ell+1}(\mathbb{C})$($\ell \ge 2$), $\mathfrak{sp}_{2\ell}(\mathbb{C})$($\ell \ge 3$), $\mathfrak{so}_{2\ell}(\mathbb{C})$($\ell \ge 4$)는 단순이고 차례로 $\mathrm{B}_\ell$형, $\mathrm{C}_\ell$형, $\mathrm{D}_\ell$형이다(직교의 (4), (5)). $\Phi(\mathrm{X})$는 $\mathrm{X}$형인 기약 근계이므로(예외의 (1)–(5)), [[simple-lie-algebra-of-a-root-system|근계에서 만든 단순 리 대수]]의 (2)와 (3)에 의해 $\mathfrak{g}(\mathrm{X})$는 단순이고 $\mathrm{X}$형이다.

*분류.* $L$이 단순이면 $L$의 근계는 기약이므로 도형의 (1)에 의해 $L$의 형은 표의 형 가운데 정확히 하나이다. 그 줄의 리 대수도 단순이고 형이 같으므로 (2)의 첫 문장에 의해 $L$은 그것과 동형이다.

*계수와 차원.* 형이 $\mathrm{X}_\ell$이면 근계의 계수는 $\ell$이고, $\dim_{\mathbb{C}} \mathfrak{t} = \ell$이다. $L$의 계수는 $\dim_{\mathbb{C}} \mathfrak{t}$이다([[regular-elements-of-a-semisimple-lie-algebra|반단순 리 대수의 정칙 원소]]의 (4)). [[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (3)에 의해 $\dim_{\mathbb{C}} L = \ell + |\Phi|$이다. 근의 개수는 [[classical-root-systems|고전형 근계]]의 (1)과 예외의 (1)–(5)에 의해 다음과 같다.

| 형 | $\lvert \Phi \rvert$ | $\ell + \lvert \Phi \rvert$ |
|---|---|---|
| $\mathrm{A}_\ell$ | $\ell(\ell + 1)$ | $\ell(\ell + 2)$ |
| $\mathrm{B}_\ell$, $\mathrm{C}_\ell$ | $2\ell^2$ | $\ell(2\ell + 1)$ |
| $\mathrm{D}_\ell$ | $2\ell(\ell - 1)$ | $\ell(2\ell - 1)$ |
| $\mathrm{E}_6$ | $72$ | $78$ |
| $\mathrm{E}_7$ | $126$ | $133$ |
| $\mathrm{E}_8$ | $240$ | $248$ |
| $\mathrm{F}_4$ | $48$ | $52$ |
| $\mathrm{G}_2$ | $12$ | $14$ |

**3의 증명.** 직교의 (5)와 [[root-system-of-sl-n|slₙ(ℂ)의 근계]]의 (5)에 의해 (3)에 나오는 리 대수는 $\mathfrak{so}_4(\mathbb{C})$를 빼고 모두 단순이고, $\mathfrak{so}_4(\mathbb{C})$는 단순이 아니다. 직교의 (4)와 [[root-system-of-sl-n|slₙ(ℂ)의 근계]]의 (4)에 의해 $\mathfrak{so}_3(\mathbb{C})$, $\mathfrak{sp}_2(\mathbb{C})$, $\mathfrak{sl}_2(\mathbb{C})$는 $\mathrm{A}_1$형, $\mathfrak{so}_5(\mathbb{C})$와 $\mathfrak{sp}_4(\mathbb{C})$는 $\mathrm{B}_2$형, $\mathfrak{so}_6(\mathbb{C})$와 $\mathfrak{sl}_4(\mathbb{C})$는 $\mathrm{A}_3$형이다. (2)에 의해 처음 세 줄이 성립한다. 넷째 줄은 직교의 (6)이다.

$\mathfrak{sl}_n(\mathbb{C})$($n \ge 2$)는 $\mathrm{A}_{n-1}$형, $\mathfrak{so}_n(\mathbb{C})$($n \ge 7$)는 $n = 2m + 1$이면 $\mathrm{B}_m$형($m \ge 3$), $n = 2m$이면 $\mathrm{D}_m$형($m \ge 4$), $\mathfrak{sp}_4(\mathbb{C})$는 $\mathrm{B}_2$형, $\mathfrak{sp}_{2m}(\mathbb{C})$($m \ge 3$)는 $\mathrm{C}_m$형이다. 이 형들은 서로 다르므로 (2)에 의해 서로 동형이 아니다. 마지막 문장의 계수와 차원은 (1)의 표이다.

**4의 증명.** 분해가 있다는 것과 단순 아이디얼이 순서를 빼고 정해진다는 것은 아이디얼의 (2)와 (3)의 (i)이다. $L$의 근계의 기약 성분은 $I_1, \dots, I_r$의 근계와 하나씩 동형이므로(성분의 (3)의 (iii), (4)), $I_1, \dots, I_r$의 형의 열은 $L$의 근계의 기약 성분의 형의 열이다. $r = 0$인 것은 정확히 $L = \{0_L\}$일 때이고, 이때 $L$은 길이가 $0$인 열을 갖는 반단순 리 대수와만 동형이다. 두 반단순 리 대수가 $\{0\}$이 아니면, 둘이 동형인 것은 정확히 근계가 동형일 때이고(켤레의 (3)), 이것은 정확히 기약 성분의 형의 열이 순서를 빼고 같을 때이다(예외의 (6)의 (ii)). 표의 형의 열 $\mathrm{X}^{(1)}, \dots, \mathrm{X}^{(r)}$이 주어지면 (1)의 표에서 그 형의 단순 리 대수를 차례로 잡아 [[direct-sum-of-lie-algebras|리 대수의 직합]]을 만든다. 이것은 단순 아이디얼의 직합이므로 반단순이고(아이디얼의 (5)) 형의 열은 주어진 것이다.
:::

## 예시와 반례

:::example[차원이 $20$ 이하인 단순 리 대수]
표의 차원 가운데 $20$ 이하인 것은 $\mathrm{A}_1$형의 $3$, $\mathrm{A}_2$형의 $8$, $\mathrm{B}_2$형의 $10$, $\mathrm{G}_2$형의 $14$, $\mathrm{A}_3$형의 $15$뿐입니다. 따라서 차원이 $20$ 이하인 단순 리 대수는
$$
\begin{gathered}
\mathfrak{sl}_2(\mathbb{C}), \quad \mathfrak{sl}_3(\mathbb{C}), \quad \mathfrak{so}_5(\mathbb{C}), \\
\mathfrak{g}(\mathrm{G}_2), \quad \mathfrak{sl}_4(\mathbb{C})
\end{gathered}
$$
가운데 하나와 동형입니다. 예컨대 차원이 $4$에서 $7$ 사이인 단순 리 대수는 없습니다.
:::

:::example[차원이 $6$인 반단순 리 대수]
단순 리 대수의 차원으로 $6$을 만드는 방법은 $3 + 3$뿐입니다. 그러므로 $6$차원 반단순 리 대수는 모두 $\mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$와 동형이고, $\mathfrak{so}_4(\mathbb{C})$가 그 하나입니다. 차원이 $4$, $5$, $7$인 반단순 리 대수는 없습니다.
:::

:::counterexample[계수와 차원만으로는 단순 리 대수가 정해지지 않는다]
계수가 $6$이고 차원이 $78$인 단순 리 대수는 동형을 빼고 셋입니다. $\mathrm{B}_6$형과 $\mathrm{C}_6$형의 차원은 $6 \cdot 13 = 78$이고 $\mathrm{E}_6$형의 차원도 $78$입니다. $\mathfrak{so}_{13}(\mathbb{C})$, $\mathfrak{sp}_{12}(\mathbb{C})$, $\mathfrak{g}(\mathrm{E}_6)$은 서로 동형이 아닙니다.
:::

:::counterexample[$\mathbb{R}$ 위에서는 $3$차원 단순 리 대수가 하나가 아니다]
$\mathbb{C}$ 위에서 $3$차원 단순 리 대수는 모두 $\mathfrak{sl}_2(\mathbb{C})$와 동형입니다. $\mathbb{R}$ 위에서는 $\mathfrak{sl}_2(\mathbb{R})$와, $3 \times 3$ 실 반대칭행렬 전체 $\mathfrak{so}(3)$을 생각해 봅시다. $\mathfrak{so}(3)$에는 $[a_1, a_2] = a_3$, $[a_2, a_3] = a_1$, $[a_3, a_1] = a_2$인 기저가 있습니다. $\mathfrak{sl}_2(\mathbb{R})$는 단순입니다. $\mathfrak{so}(3)$의 아이디얼이 $x_1 \ne 0$인 $x = x_1a_1 + x_2a_2 + x_3a_3$을 품으면 $[a_1, [a_2, x]] = x_1a_2$도 품고, 그래서 기저를 모두 품습니다. $x_2$나 $x_3$이 $0$이 아닐 때도 같으므로 $\mathfrak{so}(3)$도 단순입니다. $\mathfrak{sl}_2(\mathbb{R})$의 $E_{1,2}$에서는 $\operatorname{ad}(E_{1,2})^3 = o$입니다. 그런데 $\mathfrak{so}(3)$의 원소 $x = x_1a_1 + x_2a_2 + x_3a_3$에서는
$$
\begin{aligned}
&\operatorname{ad}(x)^3 \\
&= -(x_1^2 + x_2^2 + x_3^2)\operatorname{ad}(x)
\end{aligned}
$$
이므로 $\mathfrak{so}(3)$에는 $0$이 아닌 ad-멱영인 원소가 없습니다. 따라서 둘은 동형이 아닙니다. 이 정리에서 체가 $\mathbb{C}$라는 것을 뺄 수 없습니다.
:::

## 확인 질문

:::check[표에서 $\mathrm{B}_\ell$은 $\ell \ge 2$, $\mathrm{C}_\ell$은 $\ell \ge 3$, $\mathrm{D}_\ell$은 $\ell \ge 4$부터 시작하는 까닭은 무엇인가?]
같은 리 대수를 두 번 적지 않으려는 것입니다. $\mathfrak{so}_3(\mathbb{C})$와 $\mathfrak{sp}_2(\mathbb{C})$는 $\mathrm{A}_1$형, $\mathfrak{sp}_4(\mathbb{C})$는 $\mathrm{B}_2$형, $\mathfrak{so}_6(\mathbb{C})$는 $\mathrm{A}_3$형이고, $\mathfrak{so}_4(\mathbb{C})$는 단순이 아닙니다.
:::

:::check[단순 리 대수 $L$의 차원이 $248$이고 계수가 $8$이면 $L$의 형은 무엇인가?]
$\mathrm{E}_8$형입니다. 계수가 $8$인 다른 형의 차원은 $\mathrm{A}_8$형이 $80$, $\mathrm{B}_8$형과 $\mathrm{C}_8$형이 $136$, $\mathrm{D}_8$형이 $120$입니다.
:::
