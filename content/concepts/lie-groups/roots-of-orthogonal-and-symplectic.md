---
title: 직교 리 대수와 심플렉틱 리 대수의 근계
title_en: Root Systems of the Orthogonal and Symplectic Lie Algebras
aliases: [𝔰𝔬ₙ(ℂ)의 근계, 𝔰𝔭₂ₘ(ℂ)의 근계, 고전 리 대수의 근계, B형 C형 D형 리 대수, 고전 리 대수의 단순성, root systems of classical Lie algebras, types B C D]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20"]
level: undergrad
summary: 복소 직교 리 대수와 심플렉틱 리 대수에서 대각행렬 전체는 극대 토랄 부분대수이다. 근계는 크기가 홀수인 직교 리 대수에서 B 계열, 심플렉틱 리 대수에서 C 계열, 크기가 짝수인 직교 리 대수에서 D 계열과 동형이고, 크기가 4 인 직교 리 대수를 빼면 모두 단순이다.
requires: [dual-space, lie-algebra, simple-lie-algebra, direct-sum-of-lie-algebras, decomposition-into-simple-ideals, toral-subalgebra, root-space-decomposition, sl2-triple-of-a-root, root-spaces-are-one-dimensional, root-system, base-of-a-root-system, irreducible-root-system, cartan-matrix-of-a-root-system, classification-of-connected-dynkin-diagrams, classical-root-systems, root-system-of-a-semisimple-lie-algebra, simplicity-and-irreducible-root-systems, root-system-of-sl-n, lie-algebra-of-a-bilinear-form]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.5 Classical Lie algebras revisited, Lemma 2.5.1, p.82–83, Remark 2.5.2, Lemma 2.5.3, p.83–84, Proposition 2.5.4, p.84, Remark 2.5.5, p.84–85, Proposition 2.5.8 과 Table 2, p.86–87, Theorem 2.5.10, p.87, 2.2 Lie algebras of Cartan–Killing type, Example 2.2.10, p.57, 2.3 The Weyl group, Example 2.3.9, p.68, Chapter 3, 3.1 Classification, Definition 3.1.8 뒤의 보기, p.122, Chapter 1, 1.6 The classical Lie algebras, Exercise 1.6.4, p.38"
    checked: original
    note: "Lemma 2.5.3 과 Proposition 2.5.4 가 (2), Remark 2.5.2 와 Proposition 2.5.8 의 증명이 (3), Theorem 2.5.10 이 (5), Exercise 1.6.4 의 (b)와 (c)가 (6)이다. 출처는 근이 더 없다는 것을 차원을 세어 얻고, 이 항목은 생성하는 행렬이 모두 근 벡터이거나 대각행렬이라는 것으로 얻는다. (4)의 표의 처음 세 줄은 p.122 의 보기와 같다. 출처는 단순근의 번호를 거꾸로 붙이고(Remark 2.5.5) 카르탕 행렬이 연결되어 있다는 것으로 단순임을 보인다. 이 항목은 앞에서 다룬 네 계열의 근계와의 동형사상을 적는다. 출처의 절은 n 이 3 이상이라고 가정하고, sp_2 는 Exercise 1.6.4 의 (a)에 있다. 예 '$\\mathfrak{so}_3(\\mathbb{C})$의 $\\mathfrak{sl}_2$-삼중' 과 반례 '(B)에서 $h_{\\varepsilon_i}$는 $d_i$가 아니다' 의 계산은 Example 2.2.10 과 같다. 예 '$\\mathfrak{sp}_4(\\mathbb{C})$의 여덟 근' 은 Example 2.3.9 와 같은 리 대수이고 단순근의 번호가 반대이다. 예 '$\\mathfrak{so}_4(\\mathbb{C})$의 두 아이디얼' 의 I_2 는 Exercise 1.6.4 의 (c)의 L_1 과 같은 꼴이다. 반례 '$\\mathfrak{so}_2(\\mathbb{C})$는 이 표에 들지 않는다' 는 Exercise 1.6.4 의 (a)의 리 대수이다."
  - ref: etingof-lie-groups
    loc: "20절 Structure of semisimple Lie algebras, II, 20.3 Root systems of classical Lie algebras, Example 20.12–20.14, p.103–104, 21절 Root systems, 21.4 Positive and simple roots, Example 21.18, p.108, 23.8 Proof of Theorem 23.7, Remark 23.18, p.121"
    checked: original
    note: "Example 20.12–20.14 가 세 경우의 근을, Example 21.18 이 단순근을 적는다. 출처는 형식의 행렬을 블록 꼴로 잡으므로 대각행렬의 뒤쪽 성분의 순서가 이 항목과 다르다. Remark 23.18 의 작은 계수의 겹침이 (4)의 표의 뒤쪽 줄에 해당한다."
  - ref: hall-groups-and-representations
    loc: "Chapter 6 The Representations of SU(3), and Beyond, 7. Complex Semisimple Lie Algebras, 첫머리, p.115, Definition 6.26 뒤의 문단, p.116"
    checked: original
    note: "n 이 3 이상인 so(n; C) 와 sp(n; C) 가 so(4; C) 를 빼고 모두 단순이라는 (5)와, so(4; C) 가 sl(2; C) 둘의 직합과 동형이라는 (6)의 뒷부분을 증명 없이 적는다. so(2n; C) 와 so(2n + 1; C) 의 계수가 n 이라는 것도 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathfrak{so}_n(\mathbb{C})$, $\mathfrak{sp}_{2m}(\mathbb{C})$, $i^* = n + 1 - i$, 행렬 $E_{i,j}$와 $F_{i,j}$는 [[lie-algebra-of-a-bilinear-form|쌍선형 형식의 리 대수]]의 것이다. 극대 토랄 부분대수는 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], 근과 근 공간은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$는 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], $\mathfrak{t}$에 관한 근계는 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], $\Phi(\mathrm{B}_m)$, $\Phi(\mathrm{C}_m)$, $\Phi(\mathrm{D}_m)$과 $\mathbb{R}^m$의 표준기저 $e_1, \dots, e_m$은 [[classical-root-systems|고전형 근계]], 근계의 동형사상과 $n(v, \alpha)$는 [[root-system|근계]], 번호 붙인 밑은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]], 근계의 형은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]], 단순은 [[simple-lie-algebra|단순 리 대수]], 리 대수로서 동형이라는 말은 [[lie-algebra|리 대수]]의 것이다.

$L$은 다음 셋 가운데 하나이다. 오른쪽의 $\Psi$는 $L$과 짝지을 $\mathbb{R}^m$ 안의 근계이다.

- (B) $L = \mathfrak{so}_{2m+1}(\mathbb{C})$, $m \ge 1$, $n = 2m + 1$, $\Psi = \Phi(\mathrm{B}_m)$
- (C) $L = \mathfrak{sp}_{2m}(\mathbb{C})$, $m \ge 1$, $n = 2m$, $\Psi = \Phi(\mathrm{C}_m)$
- (D) $L = \mathfrak{so}_{2m}(\mathbb{C})$, $m \ge 2$, $n = 2m$, $\Psi = \Phi(\mathrm{D}_m)$

$1 \le i \le m$에 대하여 $d_i = E_{i,i} - E_{i^*, i^*}$로 두고, $L$에 드는 대각행렬 전체를 $\mathfrak{t}$라 하자.

1. (극대 토랄 부분대수) $L$은 반단순이다. $d_1, \dots, d_m$은 $\mathfrak{t}$의 기저이고 $\mathfrak{t}$는 $L$의 극대 토랄 부분대수이다. 곧 $\dim_{\mathbb{C}} \mathfrak{t} = m$이다.

$\varepsilon_1, \dots, \varepsilon_m \in \mathfrak{t}^\vee$을 $d_1, \dots, d_m$의 [[dual-space|쌍대기저]]라 하자. $\varepsilon_i(h)$는 $h$의 $i$번째 대각성분이다.

2. (근과 근 벡터) $\mathfrak{t}$에 관한 $L$의 근은 다음 표의 범함수이고, 서로 다르다. 근마다 오른쪽의 행렬이 근 공간을 생성한다. 첨자는 $1$ 이상 $m$ 이하이다.

   | 경우 | 근 | 근 벡터 |
   |---|---|---|
   | 모두, $i \ne j$ | $\varepsilon_i - \varepsilon_j$ | $F_{i,j}$ |
   | 모두, $i < j$ | $\varepsilon_i + \varepsilon_j$ | $F_{i,j^*}$ |
   | 모두, $i < j$ | $-\varepsilon_i - \varepsilon_j$ | $F_{j^*,i}$ |
   | (B) | $\varepsilon_i$ | $F_{i,m+1}$ |
   | (B) | $-\varepsilon_i$ | $F_{m+1,i}$ |
   | (C) | $2\varepsilon_i$ | $E_{i,i^*}$ |
   | (C) | $-2\varepsilon_i$ | $E_{i^*,i}$ |

3. ($h_\alpha$) $h_{-\alpha} = -h_\alpha$이고 다음이 성립한다. 셋째 줄은 (B), 넷째 줄은 (C)일 때이다.
   $$
   \begin{aligned}
   &h_{\varepsilon_i - \varepsilon_j} = d_i - d_j \quad (i \ne j), \\
   &h_{\varepsilon_i + \varepsilon_j} = d_i + d_j \quad (i \ne j), \\
   &h_{\varepsilon_i} = 2d_i, \\
   &h_{2\varepsilon_i} = d_i
   \end{aligned}
   $$
4. (근계의 형) $x \in \mathbb{R}^m$을 $x_1\varepsilon_1 + \cdots + x_m\varepsilon_m$으로 보내는 함수는 $\Psi$에서 $\mathfrak{t}$에 관한 $L$의 근계로의 동형사상이고, $e_i$를 $\varepsilon_i$로 보낸다. $\alpha_i = \varepsilon_i - \varepsilon_{i+1}$($1 \le i \le m - 1$)로 두면 $\alpha_1, \dots, \alpha_{m-1}$에 마지막 항으로 (B)에서 $\varepsilon_m$, (C)에서 $2\varepsilon_m$, (D)에서 $\varepsilon_{m-1} + \varepsilon_m$을 붙인 열은 번호 붙인 밑이다. 근계의 형은 다음과 같다.

   | 리 대수 | 형 |
   |---|---|
   | $\mathfrak{so}_{2m+1}(\mathbb{C})$, $m \ge 2$ | $\mathrm{B}_m$ |
   | $\mathfrak{sp}_{2m}(\mathbb{C})$, $m \ge 3$ | $\mathrm{C}_m$ |
   | $\mathfrak{so}_{2m}(\mathbb{C})$, $m \ge 4$ | $\mathrm{D}_m$ |
   | $\mathfrak{so}_3(\mathbb{C})$, $\mathfrak{sp}_2(\mathbb{C})$ | $\mathrm{A}_1$ |
   | $\mathfrak{sp}_4(\mathbb{C})$ | $\mathrm{B}_2$ |
   | $\mathfrak{so}_4(\mathbb{C})$ | $\mathrm{A}_1 \times \mathrm{A}_1$ |
   | $\mathfrak{so}_6(\mathbb{C})$ | $\mathrm{A}_3$ |

5. (단순) $\mathfrak{so}_4(\mathbb{C})$는 단순이 아니고, (B), (C), (D)의 나머지 $L$은 모두 단순이다. 곧 $\mathfrak{so}_n(\mathbb{C})$는 $n = 3$이거나 $n \ge 5$일 때, $\mathfrak{sp}_{2m}(\mathbb{C})$는 $m \ge 1$일 때 단순이다.
6. ($\mathfrak{so}_3(\mathbb{C})$와 $\mathfrak{so}_4(\mathbb{C})$) $\mathfrak{so}_3(\mathbb{C})$는 $\mathfrak{sl}_2(\mathbb{C})$와 리 대수로서 동형이고, $\mathfrak{so}_4(\mathbb{C})$는 $\mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$와 리 대수로서 동형이다.
:::

:::english
$\mathfrak{so}_n(\mathbb{C})$, $\mathfrak{sp}_{2m}(\mathbb{C})$, $i^* = n + 1 - i$ and the matrices $E_{i,j}$ and $F_{i,j}$ are those of the Lie algebra of a bilinear form. Maximal toral subalgebras, roots, root spaces, $h_\alpha$ and the root system with respect to $\mathfrak{t}$ are those of a semisimple Lie algebra. $\Phi(\mathrm{B}_m)$, $\Phi(\mathrm{C}_m)$, $\Phi(\mathrm{D}_m)$ and the standard basis $e_1, \dots, e_m$ of $\mathbb{R}^m$ are those of the classical root systems. Ordered bases and the types of root systems are as defined for root systems.

Let $L$ be one of the following three. On the right, $\Psi$ is the root system in $\mathbb{R}^m$ to be matched with $L$.

- (B) $L = \mathfrak{so}_{2m+1}(\mathbb{C})$, $m \ge 1$, $n = 2m + 1$, $\Psi = \Phi(\mathrm{B}_m)$
- (C) $L = \mathfrak{sp}_{2m}(\mathbb{C})$, $m \ge 1$, $n = 2m$, $\Psi = \Phi(\mathrm{C}_m)$
- (D) $L = \mathfrak{so}_{2m}(\mathbb{C})$, $m \ge 2$, $n = 2m$, $\Psi = \Phi(\mathrm{D}_m)$

For $1 \le i \le m$ put $d_i = E_{i,i} - E_{i^*, i^*}$, and let $\mathfrak{t}$ be the set of all diagonal matrices in $L$.

1. (Maximal toral subalgebra) $L$ is semisimple. $d_1, \dots, d_m$ is a basis of $\mathfrak{t}$, and $\mathfrak{t}$ is a maximal toral subalgebra of $L$. In particular $\dim_{\mathbb{C}} \mathfrak{t} = m$.

Let $\varepsilon_1, \dots, \varepsilon_m \in \mathfrak{t}^\vee$ be the dual basis of $d_1, \dots, d_m$. Then $\varepsilon_i(h)$ is the $i$-th diagonal entry of $h$.

2. (Roots and root vectors) The roots of $L$ with respect to $\mathfrak{t}$ are the functionals in the following table, and they are distinct. For each root, the matrix on the right spans the root space. The indices range from $1$ to $m$.

   | Case | Root | Root vector |
   |---|---|---|
   | all, $i \ne j$ | $\varepsilon_i - \varepsilon_j$ | $F_{i,j}$ |
   | all, $i < j$ | $\varepsilon_i + \varepsilon_j$ | $F_{i,j^*}$ |
   | all, $i < j$ | $-\varepsilon_i - \varepsilon_j$ | $F_{j^*,i}$ |
   | (B) | $\varepsilon_i$ | $F_{i,m+1}$ |
   | (B) | $-\varepsilon_i$ | $F_{m+1,i}$ |
   | (C) | $2\varepsilon_i$ | $E_{i,i^*}$ |
   | (C) | $-2\varepsilon_i$ | $E_{i^*,i}$ |

3. (The elements $h_\alpha$) We have $h_{-\alpha} = -h_\alpha$ and the following, where the third line is for (B) and the fourth line is for (C).
   $$
   \begin{aligned}
   &h_{\varepsilon_i - \varepsilon_j} = d_i - d_j \quad (i \ne j), \\
   &h_{\varepsilon_i + \varepsilon_j} = d_i + d_j \quad (i \ne j), \\
   &h_{\varepsilon_i} = 2d_i, \\
   &h_{2\varepsilon_i} = d_i
   \end{aligned}
   $$
4. (Type of the root system) The function sending $x \in \mathbb{R}^m$ to $x_1\varepsilon_1 + \cdots + x_m\varepsilon_m$ is an isomorphism from $\Psi$ to the root system of $L$ with respect to $\mathfrak{t}$, and it sends $e_i$ to $\varepsilon_i$. Put $\alpha_i = \varepsilon_i - \varepsilon_{i+1}$ for $1 \le i \le m - 1$. The sequence $\alpha_1, \dots, \alpha_{m-1}$ followed by $\varepsilon_m$ in case (B), $2\varepsilon_m$ in case (C) and $\varepsilon_{m-1} + \varepsilon_m$ in case (D) is an ordered base. The types of the root systems are as follows.

   | Lie algebra | Type |
   |---|---|
   | $\mathfrak{so}_{2m+1}(\mathbb{C})$, $m \ge 2$ | $\mathrm{B}_m$ |
   | $\mathfrak{sp}_{2m}(\mathbb{C})$, $m \ge 3$ | $\mathrm{C}_m$ |
   | $\mathfrak{so}_{2m}(\mathbb{C})$, $m \ge 4$ | $\mathrm{D}_m$ |
   | $\mathfrak{so}_3(\mathbb{C})$, $\mathfrak{sp}_2(\mathbb{C})$ | $\mathrm{A}_1$ |
   | $\mathfrak{sp}_4(\mathbb{C})$ | $\mathrm{B}_2$ |
   | $\mathfrak{so}_4(\mathbb{C})$ | $\mathrm{A}_1 \times \mathrm{A}_1$ |
   | $\mathfrak{so}_6(\mathbb{C})$ | $\mathrm{A}_3$ |

5. (Simplicity) $\mathfrak{so}_4(\mathbb{C})$ is not simple, and all other $L$ in (B), (C) and (D) are simple. That is, $\mathfrak{so}_n(\mathbb{C})$ is simple for $n = 3$ and for $n \ge 5$, and $\mathfrak{sp}_{2m}(\mathbb{C})$ is simple for $m \ge 1$.
6. ($\mathfrak{so}_3(\mathbb{C})$ and $\mathfrak{so}_4(\mathbb{C})$) $\mathfrak{so}_3(\mathbb{C})$ is isomorphic to $\mathfrak{sl}_2(\mathbb{C})$ as a Lie algebra, and $\mathfrak{so}_4(\mathbb{C})$ is isomorphic to $\mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$ as a Lie algebra.
:::

## 직관

$\mathfrak{t}$의 원소는 $\operatorname{diag}(x_1, \dots, x_m, -x_m, \dots, -x_1)$이고, 크기가 홀수이면 가운데에 $0$이 하나 더 있습니다. 행렬의 $(i, j)$ 자리에 붙는 값은 여느 때처럼 두 대각성분의 차입니다. 그런데 뒤쪽 절반의 대각성분은 앞쪽의 부호를 바꾼 것입니다. 그래서 왼쪽 위 칸에서는 차 $x_i - x_j$가 나오고, 오른쪽 위 칸에서는 $x_i - (-x_j) = x_i + x_j$가 나옵니다. 부호 있는 좌표의 합과 차가 모두 근이 되는 까닭입니다.

세 계열을 가르는 것은 나머지 자리입니다. 크기가 홀수이면 가운데 줄이 있어 $x_i - 0 = x_i$가 나옵니다. 심플렉틱이면 반대각선의 자리가 살아 있어 $x_i - (-x_i) = 2x_i$가 나옵니다. 크기가 짝수인 직교 리 대수에는 둘 다 없습니다. 근계에서 짧은 근 $e_i$와 긴 근 $2e_i$로만 보이던 $\mathrm{B}$ 계열과 $\mathrm{C}$ 계열의 차이가 여기서는 행렬의 어느 자리가 비어 있는지로 보입니다.

$\mathfrak{so}_4(\mathbb{C})$만 단순이 아닌 것도 근에서 읽힙니다. 근이 $\pm(\varepsilon_1 - \varepsilon_2)$와 $\pm(\varepsilon_1 + \varepsilon_2)$ 네 개뿐이고 두 쌍은 수직입니다. 좌표가 셋이 되면 $\varepsilon_2 - \varepsilon_3$이 두 쌍을 이어 줍니다.

## 증명

:::idea
$F_{i,j}$는 모두 $\mathfrak{t}$의 원소이거나, 표에 있는 행렬의 배수이거나, 영행렬이다. 그래서 근 벡터로 읽는 판정을 바로 쓸 수 있다. 표의 두 행렬의 괄호에서 $h_\alpha$를 읽으면, $\beta(h_\alpha)$가 $\mathbb{R}^m$의 근계에서 셈한 정수와 같다는 것이 드러난다.
:::

:::hint
$F_{j^*, i^*}$는 $F_{i,j}$에 부호를 곱한 것이다. $i$와 $j$가 앞쪽 절반, 가운데, 뒤쪽 절반 가운데 어디에 있는지로 나누어 본다.
:::

:::hint
$[F_{i,j}, F_{j,i}]$, $[F_{i,j^*}, F_{j^*,i}]$, $[F_{i,m+1}, F_{m+1,i}]$, $[E_{i,i^*}, E_{i^*,i}]$를 계산하고, 결과를 $\alpha$의 값이 $2$가 되도록 맞춘다.
:::

:::hint
$\mathfrak{so}_4(\mathbb{C})$의 단순 아이디얼마다 근계는 $\mathrm{A}_1$형이다. 그 차원은 얼마인가?
:::

:::proof
"형식의 (n)"은 [[lie-algebra-of-a-bilinear-form|쌍선형 형식의 리 대수]], "판정의 (n)"은 [[simplicity-and-irreducible-root-systems|근 벡터로 근계 읽기와 단순성의 판정]], "고전형의 (n)"은 [[classical-root-systems|고전형 근계]]의 (n)이다. (B), (D)이면 $\eta = 1$, (C)이면 $\eta = -1$이고, $\eta_i$는 형식 항목의 것이다. $i \le m$이면 $\eta_i = 1$이고 $\eta_{i^*} = \eta$이다. (B)에서 $c = m + 1$로 쓰면 $c^* = c$이고 $\eta_c = 1$이다.

**1과 2의 증명.** (C)이고 $m = 1$이면 $L = \mathfrak{sl}_2(\mathbb{C})$는 반단순이다(형식의 (6)). 나머지 경우에는 $n \ge 3$이므로 $L$은 반단순이다(형식의 (4)와 (5)).

형식의 (5)의 (iv)에 의해 $\mathfrak{t}$는 $x_{i^*} = -x_i$인 대각행렬 전체이다. (B)이면 $x_c = -x_c$에서 $x_c = 0$이다. 따라서 $\mathfrak{t}$의 원소는 $x_1d_1 + \cdots + x_md_m$ 꼴로 꼭 한 가지로 쓸 수 있고, $d_1, \dots, d_m$은 $\mathfrak{t}$의 기저이다. $h \in \mathfrak{t}$의 $i$번째 대각성분을 $x_i$라 하면, $i \le m$일 때 $x_i = \varepsilon_i(h)$이고 $x_{i^*} = -\varepsilon_i(h)$이다. 형식의 (5)의 (iv)의 식 $[h, F_{i,j}] = (x_i - x_j)F_{i,j}$에 이것을 넣으면, 표의 각 행렬 $x$와 그 왼쪽의 범함수 $\gamma$에 대하여 모든 $h \in \mathfrak{t}$에서 $[h, x] = \gamma(h)x$이다. (C)에서는 $F_{i,i^*} = 2E_{i,i^*}$, $F_{i^*,i} = 2E_{i^*,i}$이므로 마지막 두 줄도 그렇다.

*표의 행렬은 $O$가 아니다.* 앞의 다섯 줄의 $F_{k,l}$에서는 $l \ne k^*$이므로 $(k, l)$ 성분이 $1$이다. *표의 범함수는 $0$이 아니고 서로 다르다.* $\varepsilon_1, \dots, \varepsilon_m$은 일차독립이고, 표의 범함수들의 계수의 열은 $0$이 아니며 서로 다르기 때문이다.

*$L$은 $\mathfrak{t}$와 표의 행렬로 생성된다.* 형식의 (5)의 (ii)에 의해 $L$은 $F_{k,l}$ 전체로 생성되고, $F_{l^*,k^*}$는 $F_{k,l}$에 부호를 곱한 것이다. $i, j \le m$이라 하자.
- $F_{i,j}$는 $i \ne j$이면 표에 있고, $i = j$이면 $E_{i,i} - E_{i^*,i^*} = d_i$이다. $F_{j^*,i^*}$는 그 배수이다.
- $F_{i,j^*}$는 $i < j$이면 표에 있다. $i > j$이면 $F_{j,i^*}$의 배수이다. $i = j$이면 (B), (D)에서는 $O$이고 (C)에서는 $2E_{i,i^*}$이다.
- $F_{j^*,i}$는 $i < j$이면 표에 있다. $i > j$이면 $F_{i^*,j}$의 배수이다. $i = j$이면 (B), (D)에서는 $O$이고 (C)에서는 $2E_{i^*,i}$이다.
- (B)에서는 첨자에 $c$가 있는 것이 더 있다. $F_{i,c}$와 $F_{c,i}$는 표에 있고, $F_{c,i^*}$와 $F_{i^*,c}$는 차례로 그 배수이며, $F_{c,c} = O$이다.

$\mathfrak{t}$는 가환이므로 판정의 (2)를 쓸 수 있다. $\mathfrak{t}$는 극대 토랄 부분대수이고 근의 집합은 표의 범함수 전체이다. 근 공간은 $1$차원이므로([[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (1)) 표의 행렬 하나가 근 공간을 생성한다.

**3의 증명.** 표에서 $\alpha$의 행렬과 $-\alpha$의 행렬의 괄호를 계산한다. $i \ne j$이고 $i, j \le m$이면 $\eta_i\eta_j = 1$, $\eta_i\eta_{j^*} = \eta$이므로
$$
\begin{aligned}
F_{i,j} &= E_{i,j} - E_{j^*,i^*}, \\
F_{i,j^*} &= E_{i,j^*} - \eta E_{j,i^*}, \\
F_{j^*,i} &= E_{j^*,i} - \eta E_{i^*,j}
\end{aligned}
$$
이다. $E_{p,q}E_{r,s}$는 $q = r$이면 $E_{p,s}$이고 아니면 $O$이므로
$$
\begin{aligned}
&F_{i,j}F_{j,i} = E_{i,i} + E_{j^*,j^*}, \\
&F_{j,i}F_{i,j} = E_{j,j} + E_{i^*,i^*}, \\
&F_{i,j^*}F_{j^*,i} = E_{i,i} + E_{j,j}, \\
&F_{j^*,i}F_{i,j^*} = E_{j^*,j^*} + E_{i^*,i^*}
\end{aligned}
$$
이다. (B)에서는 $F_{i,c} = E_{i,c} - E_{c,i^*}$, $F_{c,i} = E_{c,i} - E_{i^*,c}$이므로 $F_{i,c}F_{c,i} = E_{i,i} + E_{c,c}$, $F_{c,i}F_{i,c} = E_{c,c} + E_{i^*,i^*}$이다. 따라서
$$
\begin{aligned}
[F_{i,j}, F_{j,i}] &= d_i - d_j, \\
[F_{i,j^*}, F_{j^*,i}] &= d_i + d_j, \\
[F_{i,c}, F_{c,i}] &= d_i, \\
[E_{i,i^*}, E_{i^*,i}] &= d_i
\end{aligned}
$$
이다. 이들은 차례로 $\alpha = \varepsilon_i - \varepsilon_j$, $\varepsilon_i + \varepsilon_j$, $\varepsilon_i$, $2\varepsilon_i$일 때의 $[L_\alpha, L_{-\alpha}]$의 원소이고, $\alpha$의 값은 차례로 $2, 2, 1, 2$이다. $h_\alpha$는 $[L_\alpha, L_{-\alpha}]$의 원소 가운데 $\alpha$의 값이 $2$인 하나뿐인 원소이므로([[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (2)의 (iii)) 진술의 식을 얻는다. $h_{-\alpha} = -h_\alpha$는 같은 항목의 (2)의 (ii)이다.

**4의 증명.** 진술의 함수를 $\Theta : \mathbb{R}^m \to \mathfrak{t}^\vee$라 하자. $\mathfrak{t}^\vee$를 $\mathbb{R}$ 위로 보면 $\Theta$는 $\mathbb{R}$-선형이고, $\varepsilon_1, \dots, \varepsilon_m$이 $\mathbb{C}$ 위에서 일차독립이므로 단사이다. $\Psi$의 정의와 (2)의 표를 견주면 $\Theta(\Psi)$는 근의 집합 $\Phi$이다. $\Psi$는 $\mathbb{R}^m$을 생성하므로 $\Theta$의 상은 $E = \operatorname{span}_{\mathbb{R}} \Phi$이고, $\Theta : \mathbb{R}^m \to E$는 벡터공간의 동형사상이다.

$a \in \Psi$이고 $\alpha = \Theta(a)$라 하자. $a^\vee = \frac{2}{\langle a, a \rangle}a$는 $a = \pm e_i \pm e_j$이면 $a$ 자신, $a = \pm e_i$이면 $2a$, $a = \pm 2e_i$이면 $\frac{1}{2}a$이다. (3)과 견주면 모든 경우에
$$
h_\alpha = \sum_{k=1}^{m} \langle e_k, a^\vee \rangle\, d_k
$$
이다. $b \in \Psi$이면 $\Theta(b)(d_k)$는 $b$의 $k$번째 좌표이므로
$$
\begin{aligned}
\Theta(b)(h_\alpha) &= \sum_{k=1}^{m} \langle e_k, a^\vee \rangle \langle b, e_k \rangle \\
&= \langle b, a^\vee \rangle = n(b, a)
\end{aligned}
$$
이다. 왼쪽은 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (4)에 의해 $n(\Theta(b), \Theta(a))$이다. 따라서 $\Theta$는 근계의 동형사상이다.

번호 붙인 밑은 고전형의 (1)의 것을 $\Theta$로 옮긴 것이다([[base-of-a-root-system|근계의 밑]]의 (5)). 형은 동형인 근계에서 같으므로 고전형의 (3)에서 표를 얻는다. $\mathfrak{so}_3(\mathbb{C})$는 $\Phi(\mathrm{B}_1)$, $\mathfrak{sp}_2(\mathbb{C})$는 $\Phi(\mathrm{C}_1)$, $\mathfrak{sp}_4(\mathbb{C})$는 $\Phi(\mathrm{C}_2)$, $\mathfrak{so}_4(\mathbb{C})$는 $\Phi(\mathrm{D}_2)$, $\mathfrak{so}_6(\mathbb{C})$는 $\Phi(\mathrm{D}_3)$의 경우이다.

**5의 증명.** 고전형의 (3)에 의해 $\Psi$는 $\Phi(\mathrm{D}_2)$일 때만 기약이 아니다. 기약은 동형사상으로 보존되므로([[irreducible-root-system|기약 근계와 가장 높은 근]]의 (6)) 판정의 (4)에 의해 $L$은 $\mathfrak{so}_4(\mathbb{C})$일 때만 단순이 아니다.

**6의 증명.** $L$이 $\mathfrak{so}_3(\mathbb{C})$이면 $L$은 $3$차원이고(형식의 (5)), 근 $\alpha$를 하나 잡으면 $\mathfrak{sl}_2(\mathbb{C})$와 동형인 부분 리 대수 $\operatorname{span}_{\mathbb{C}}(e_\alpha, h_\alpha, f_\alpha)$가 있다(근마다 있는 sl₂-삼중의 (4)). 이것도 $3$차원이므로 $L$과 같다.

$L = \mathfrak{so}_4(\mathbb{C})$라 하자. 근계는 $\mathrm{A}_1 \times \mathrm{A}_1$형이므로 기약 성분은 둘이고, 판정의 (4)에 의해 단순 아이디얼도 $I_1$, $I_2$ 둘이며 $L$은 이들의 직합이다([[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (2)와 (3)). 판정의 (3)에 의해 $I_k$의 근계는 $\mathrm{A}_1$형이다. 그러므로 $I_k$는 계수가 $1$이고 근이 둘이어서 $3$차원이고(근 공간은 1차원이다의 (3)), 앞에서와 같이 $\mathfrak{sl}_2(\mathbb{C})$와 동형이다. $L \cong I_1 \oplus I_2$이므로([[direct-sum-of-lie-algebras|리 대수의 직합]]의 (4)의 (ii)) $L \cong \mathfrak{sl}_2(\mathbb{C}) \oplus \mathfrak{sl}_2(\mathbb{C})$이다.
:::

## 예시와 반례

:::example[$\mathfrak{so}_3(\mathbb{C})$의 $\mathfrak{sl}_2$-삼중]
$m = 1$이고 근은 $\varepsilon_1$과 $-\varepsilon_1$입니다. $d_1 = \operatorname{diag}(1, 0, -1)$이고 $h_{\varepsilon_1} = 2d_1 = \operatorname{diag}(2, 0, -2)$입니다. $e = F_{1,2} = E_{1,2} - E_{2,3}$, $f = 2F_{2,1} = 2E_{2,1} - 2E_{3,2}$로 두면
$$
\begin{aligned}
[e, f] &= 2d_1 = h_{\varepsilon_1}, \\
[h_{\varepsilon_1}, e] &= 2e, \\
[h_{\varepsilon_1}, f] &= -2f
\end{aligned}
$$
입니다. $H, X, Y$를 $h_{\varepsilon_1}, e, f$로 보내는 것이 $\mathfrak{sl}_2(\mathbb{C})$에서 $\mathfrak{so}_3(\mathbb{C})$로의 동형사상입니다.
:::

:::example[$\mathfrak{sp}_4(\mathbb{C})$의 여덟 근]
$\mathfrak{t}$의 원소는 $\operatorname{diag}(x_1, x_2, -x_2, -x_1)$입니다. 짧은 근은 $\pm(\varepsilon_1 - \varepsilon_2)$, $\pm(\varepsilon_1 + \varepsilon_2)$이고 긴 근은 $\pm 2\varepsilon_1$, $\pm 2\varepsilon_2$입니다. 단순근 $\alpha_1 = \varepsilon_1 - \varepsilon_2$, $\alpha_2 = 2\varepsilon_2$에 대하여 $h_{\alpha_1} = d_1 - d_2$, $h_{\alpha_2} = d_2$이므로
$$
\begin{aligned}
\alpha_2(h_{\alpha_1}) &= -2, \\
\alpha_1(h_{\alpha_2}) &= -1
\end{aligned}
$$
입니다. 카르탕 행렬은 $\begin{pmatrix} 2 & -2 \\ -1 & 2 \end{pmatrix}$이고, 도형의 화살표는 긴 근 $\alpha_2$에서 짧은 근 $\alpha_1$로 갑니다. 번호의 순서를 바꾸면 $\mathrm{B}_2$의 표와 같아집니다. 차원은 $2 + 8 = 10$입니다.
:::

:::example[$\mathfrak{so}_4(\mathbb{C})$의 두 아이디얼]
근 $\pm(\varepsilon_1 - \varepsilon_2)$와 $\pm(\varepsilon_1 + \varepsilon_2)$에서 얻는
$$
\begin{aligned}
I_1 &= \operatorname{span}_{\mathbb{C}}(F_{1,2},\ d_1 - d_2,\ F_{2,1}), \\
I_2 &= \operatorname{span}_{\mathbb{C}}(F_{1,3},\ d_1 + d_2,\ F_{3,1})
\end{aligned}
$$
가 두 단순 아이디얼입니다. $3 = 2^*$입니다. 예를 들어 $F_{1,2} = E_{1,2} - E_{3,4}$와 $F_{1,3} = E_{1,3} - E_{2,4}$의 곱은 어느 순서로 하든 $-E_{1,4}$이므로 둘은 교환합니다. $(\varepsilon_1 - \varepsilon_2) + (\varepsilon_1 + \varepsilon_2) = 2\varepsilon_1$이 근이 아니라는 것과 맞습니다.
:::

:::counterexample[$\mathfrak{so}_2(\mathbb{C})$는 이 표에 들지 않는다]
$m = 1$, $n = 2$이면 $\mathfrak{so}_2(\mathbb{C})$는 $\operatorname{diag}(x, -x)$ 전체로 가환이고 반단순이 아닙니다. $\varepsilon_1$이 쓰일 근 벡터가 하나도 없습니다. (D)에서 $m \ge 2$라고 가정하는 까닭입니다.
:::

:::counterexample[(B)에서 $h_{\varepsilon_i}$는 $d_i$가 아니다]
$[F_{i,m+1}, F_{m+1,i}] = d_i$이지만 $\varepsilon_i(d_i) = 1$이므로 $d_i$는 $h_{\varepsilon_i}$가 아닙니다. $h_{\varepsilon_i} = 2d_i$입니다. (C)에서는 $2\varepsilon_i(d_i) = 2$이므로 $h_{2\varepsilon_i} = d_i$입니다. 근이 짧아지면 $h_\alpha$는 길어집니다.
:::

## 확인 질문

:::check[$\mathfrak{so}_7(\mathbb{C})$와 $\mathfrak{sp}_6(\mathbb{C})$의 근의 개수와 차원, 형은 각각 무엇인가?]
둘 다 근은 $2 \cdot 3^2 = 18$개이고 차원은 $3 + 18 = 21$입니다. 형은 $\mathrm{B}_3$과 $\mathrm{C}_3$으로 다릅니다. 짧은 근이 앞의 것에서는 $\pm\varepsilon_i$ 여섯 개이고, 뒤의 것에서는 $\pm\varepsilon_i \pm \varepsilon_j$ 열두 개입니다.
:::

:::check[$\mathfrak{so}_6(\mathbb{C})$와 근계의 형이 같은 $\mathfrak{sl}_n(\mathbb{C})$는 무엇인가?]
$\mathfrak{sl}_4(\mathbb{C})$입니다. $\mathfrak{sl}_n(\mathbb{C})$의 형은 $\mathrm{A}_{n-1}$이고([[root-system-of-sl-n|slₙ(ℂ)의 근계]]의 (4)) $\mathfrak{so}_6(\mathbb{C})$의 형은 $\mathrm{A}_3$입니다. 차원도 $15$로 같습니다.
:::
