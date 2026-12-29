---
title: 쌍선형 형식의 리 대수
title_en: The Lie Algebra of a Bilinear Form
aliases: [복소 직교 리 대수, 심플렉틱 리 대수, 사교 리 대수, 쌍선형 형식을 보존하는 행렬의 리 대수, 𝔰𝔬ₙ(ℂ), 𝔰𝔭₂ₘ(ℂ), complex orthogonal Lie algebra, symplectic Lie algebra, classical Lie algebras]
kind: definition
field: lie-groups
msc: ["17B20", "17B05", "15A63"]
level: undergrad
summary: 정사각행렬 Q 가 주는 쌍선형 형식에 대하여 반대칭으로 작용하는 복소행렬 전체는 리 대수이다. Q 가 가역인 대칭 또는 반대칭 행렬이고 크기가 3 이상이면 이 리 대수는 기약으로 작용하고 반단순이다. 계산하기 좋은 Q 를 골라 직교 리 대수와 심플렉틱 리 대수를 정하고 기저와 차원을 구한다.
requires: [dual-space, bilinear-map-over-a-field, rank-nullity-over-a-field, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, invertible-matrix-over-a-field, trace-over-a-field, lie-algebra, lie-algebras-of-classical-groups, radical-of-a-lie-algebra, irreducible-linear-lie-algebra]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.6 The classical Lie algebras, p.35–40 (Proposition 1.6.1, p.36–37, Exercise 1.6.2, p.37, Proposition 1.6.3, p.37–38, Exercise 1.6.4, p.38, Proposition 1.6.6, p.39–40, Remark 1.6.7, p.40), Chapter 2, 2.5 Classical Lie algebras revisited, Lemma 2.5.1, p.82–83"
    checked: original
    note: "정의와 (1), (3)은 이 절의 첫머리와 Exercise 1.6.2, (4)는 Proposition 1.6.1 과 Proposition 1.6.3, (5)는 Proposition 1.6.6 과 Remark 1.6.7(괄호는 Lemma 2.5.1), (6)은 Exercise 1.6.2 의 (b)와 Exercise 1.6.4 의 (a)이다. 예 '$\\mathfrak{so}_3(\\mathbb{C})$의 원소' 의 행렬은 Exercise 1.6.4 의 (b)에서 부호를 모두 1 로 둔 것이고, 반례 '$n = 2$에서는 기약이 아닐 수 있다' 는 Exercise 1.6.4 의 (a)와 같은 내용이다. 출처는 이 리 대수를 go_n(Q, k) 로 적는다. (4)의 증명은 같은 사상 v ↦ β(v, x)y − β(y, v)x 를 쓰고, 끝의 차원 셈 대신 핵이 같은 두 범함수가 비례한다는 것으로 마친다. (5)의 F_{i,j} 는 출처의 A_ij 에 부호 δ_i 를 곱한 것이고, 출처의 부호 δ_i 는 δ_iδ_{n+1−i} 만 정해져 있으며 이 항목은 하나로 고른다."
  - ref: etingof-lie-groups
    loc: "16절, 16.2 Invariant inner products, Proposition 16.16 과 그 뒤의 문장, p.84, 20절 Structure of semisimple Lie algebras, II, 20.3 Root systems of classical Lie algebras, Example 20.12–20.14, p.103–104"
    checked: original
    note: "Proposition 16.16 뒤의 문장은 n 이 2 가 아닌 so_n 과 sp_{2n} 이 반단순이라고 적으며 (4)의 뒷부분에 해당한다. 출처는 표준표현의 대각합 형식이 비퇴화라는 것과 중심이 {0} 이라는 것을 쓴다. Example 20.12–20.14 가 sp_{2n}, so_{2n}, so_{2n+1} 을 정한다. 출처는 조건을 AJ + JA^T = 0 으로 적고 J 를 블록 꼴로 잡으며, 이 항목은 A^TQ + QA = O 로 적고 Q 를 반대각선 위에 잡는다. 둘 다 대각행렬이 극대 토랄 부분대수가 되도록 고른 것이다."
  - ref: hall-groups-and-representations
    loc: "Chapter 3, 5. The Lie Algebra of a Matrix Lie Group, 5.5, 5.7, p.38; Chapter 2, 2.7, p.12–13"
    checked: original
    note: "so(n; C) 를 전치가 자기 자신의 음수인 복소행렬 전체로 정하며, 이것은 (2)의 𝔬(I_n) 이다. sp(n; C) 는 교대 형식의 행렬 J 로 정하는 2n × 2n 행렬의 리 대수이고, 이 항목의 𝔰𝔭_{2m}(ℂ) 과 좌표를 바꾸면 같다. 이름의 숫자는 행렬의 크기의 절반이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 리 대수 $\mathfrak{gl}_n(\mathbb{C})$와 $\mathfrak{sl}_n(\mathbb{C})$는 [[lie-algebra|리 대수]], 행렬의 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 $A^{-1}$는 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 반단순은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 기약으로 작용한다는 말은 [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 것이다. 행렬 $A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 $T_A$로 $\mathbb{C}^n$에 작용한다. $E_{j,k}$는 $(j, k)$ 성분이 $1$이고 나머지 성분이 $0$인 $n \times n$ 행렬이다.

**쌍선형 형식의 리 대수.** $Q \in M_{n \times n}(\mathbb{C})$에 대하여
$$
\begin{aligned}
\mathfrak{o}(Q) = \{&A \in M_{n \times n}(\mathbb{C}) : \\
&A^TQ + QA = O\}
\end{aligned}
$$
로 정한다. $Q = (q_{j,k})$일 때 $x, y \in \mathbb{C}^n$에 대하여
$$
b_Q(x, y) = \sum_{j=1}^{n} \sum_{k=1}^{n} q_{j,k}\, x_j y_k
$$
로 두면 $b_Q$는 $\mathbb{C}^n \times \mathbb{C}^n$ 위의 [[bilinear-map-over-a-field|쌍선형 범함수]]이다. 켤레를 쓰지 않는다.

**표준 꼴.** $1 \le i \le n$에 대하여 $i^* = n + 1 - i$로 쓴다. $(i^*)^* = i$이고, $n$이 홀수일 때만 $i^* = i$인 $i$가 하나 있다. 부호 $\eta$는 $1$이거나 $-1$이고, $\eta = -1$이면 $n$은 짝수라 하자. $\eta_1, \dots, \eta_n$을 다음과 같이 정한다. $\eta = 1$이면 모두 $1$이다. $\eta = -1$이고 $n = 2m$이면 $i \le m$에서 $\eta_i = 1$, $i > m$에서 $\eta_i = -1$이다. 두 경우 모두 $\eta_i\eta_{i^*} = \eta$이다. $(i, i^*)$ 성분이 $\eta_i$이고($1 \le i \le n$) 나머지 성분이 $0$인 $n \times n$ 행렬을 $\eta = 1$이면 $Q_n^+$, $\eta = -1$이면 $Q_n^-$라 하고
$$
\begin{aligned}
\mathfrak{so}_n(\mathbb{C}) &= \mathfrak{o}(Q_n^+) \quad (n \ge 1), \\
\mathfrak{sp}_{2m}(\mathbb{C}) &= \mathfrak{o}(Q_{2m}^-) \quad (m \ge 1)
\end{aligned}
$$
로 정한다. 앞의 것을 **복소 직교 리 대수**(complex orthogonal Lie algebra), 뒤의 것을 **심플렉틱 리 대수**(symplectic Lie algebra)라 한다. 실 반대칭행렬 전체인 [[lie-algebras-of-classical-groups|고전적인 행렬군의 리 대수]]의 $\mathfrak{so}(n)$은 $\mathbb{R}$ 위의 리 대수이고, $\mathfrak{so}_n(\mathbb{C})$와는 다른 것이다.

다음이 성립한다.

1. (리 대수) $\mathfrak{o}(Q)$는 $\mathfrak{gl}_n(\mathbb{C})$의 부분 리 대수이다. $A \in \mathfrak{o}(Q)$인 것은 정확히 모든 $x, y \in \mathbb{C}^n$에서
   $$
   b_Q(Ax, y) + b_Q(x, Ay) = 0
   $$
   일 때이다.
2. (좌표 바꾸기) $S \in M_{n \times n}(\mathbb{C})$가 가역이면, $A$를 $S^{-1}AS$로 보내는 함수는 $\mathfrak{o}(Q)$에서 $\mathfrak{o}(S^TQS)$로의 리 대수의 동형사상이다. $\mathfrak{o}(I_n)$은 $A^T = -A$인 복소행렬 전체이고, $\mathfrak{so}_n(\mathbb{C})$와 리 대수로서 동형이다.
3. (대각합) $Q$가 가역이면 모든 $A \in \mathfrak{o}(Q)$에서 $\operatorname{tr} A = 0$이다. 곧 $\mathfrak{o}(Q) \subseteq \mathfrak{sl}_n(\mathbb{C})$이다.
4. (기약과 반단순) $n \ge 3$이고 $Q$가 가역이며 $Q^T = Q$이거나 $Q^T = -Q$라 하자. 그러면 $\mathfrak{o}(Q)$는 $\mathbb{C}^n$에 기약으로 작용하고, 반단순이다.
5. (표준 꼴의 성분과 기저) $Q$가 $Q_n^+$이거나 $Q_n^-$라 하자. $Q^T = \eta Q$이고 $Q^TQ = I_n$이므로 $Q$는 가역이다.
   - (i) $A = (a_{i,j}) \in \mathfrak{o}(Q)$인 것은 정확히 모든 $i$, $j$에서 $a_{j^*, i^*} = -\eta_i\eta_j\, a_{i,j}$일 때이다.
   - (ii) $1 \le i, j \le n$에 대하여
     $$
     F_{i,j} = E_{i,j} - \eta_i\eta_j E_{j^*, i^*}
     $$
     로 두면 $F_{i,j} \in \mathfrak{o}(Q)$이고 $F_{j^*, i^*} = -\eta_i\eta_j F_{i,j}$이다. 특히 $F_{i, i^*} = (1 - \eta)E_{i, i^*}$이다. $F_{i,j}$ 전체는 $\mathfrak{o}(Q)$를 생성한다.
   - (iii) $\eta = 1$이면 $i + j \le n$인 $F_{i,j}$ 전체가, $\eta = -1$이면 $i + j \le n + 1$인 $F_{i,j}$ 전체가 $\mathfrak{o}(Q)$의 기저이다. 따라서
     $$
     \begin{aligned}
     &\dim_{\mathbb{C}} \mathfrak{so}_n(\mathbb{C}) = \frac{n(n-1)}{2}, \\
     &\dim_{\mathbb{C}} \mathfrak{sp}_{2m}(\mathbb{C}) \\
     &\quad = m(2m+1)
     \end{aligned}
     $$
     이다.
   - (iv) 대각행렬 $h = \operatorname{diag}(x_1, \dots, x_n)$이 $\mathfrak{o}(Q)$에 드는 것은 정확히 모든 $i$에서 $x_{i^*} = -x_i$일 때이고, 이때 모든 $i$, $j$에서 $[h, F_{i,j}] = (x_i - x_j)F_{i,j}$이다.
6. (작은 경우) $\mathfrak{so}_1(\mathbb{C}) = \{O\}$이고 $\mathfrak{sp}_2(\mathbb{C}) = \mathfrak{sl}_2(\mathbb{C})$이며 둘 다 반단순이다. $\mathfrak{so}_2(\mathbb{C})$는 $\operatorname{diag}(x, -x)$($x \in \mathbb{C}$) 전체로 된 $1$차원 가환 리 대수이다. 이것은 $\mathbb{C}^2$에 기약으로 작용하지 않고 반단순이 아니다.
:::

:::english
Let $n$ be a positive integer. $\mathfrak{gl}_n(\mathbb{C})$ and $\mathfrak{sl}_n(\mathbb{C})$ are the usual matrix Lie algebras, $A^T$ is the transpose, and invertible matrices, semisimple Lie algebras and Lie algebras acting irreducibly are as defined before. A matrix $A$ acts on $\mathbb{C}^n$ by $T_A$. $E_{j,k}$ is the $n \times n$ matrix whose $(j, k)$ entry is $1$ and whose other entries are $0$.

**The Lie algebra of a bilinear form.** For $Q \in M_{n \times n}(\mathbb{C})$ put
$$
\begin{aligned}
\mathfrak{o}(Q) = \{&A \in M_{n \times n}(\mathbb{C}) : \\
&A^TQ + QA = O\}.
\end{aligned}
$$
If $Q = (q_{j,k})$ and we put
$$
b_Q(x, y) = \sum_{j=1}^{n} \sum_{k=1}^{n} q_{j,k}\, x_j y_k
$$
for $x, y \in \mathbb{C}^n$, then $b_Q$ is a bilinear functional on $\mathbb{C}^n \times \mathbb{C}^n$. No complex conjugation is used.

**Standard forms.** For $1 \le i \le n$ write $i^* = n + 1 - i$. Then $(i^*)^* = i$, and there is an $i$ with $i^* = i$, exactly one, only when $n$ is odd. Let the sign $\eta$ be $1$ or $-1$, and let $n$ be even if $\eta = -1$. Define $\eta_1, \dots, \eta_n$ as follows. If $\eta = 1$, all of them are $1$. If $\eta = -1$ and $n = 2m$, then $\eta_i = 1$ for $i \le m$ and $\eta_i = -1$ for $i > m$. In both cases $\eta_i\eta_{i^*} = \eta$. The $n \times n$ matrix whose $(i, i^*)$ entry is $\eta_i$ ($1 \le i \le n$) and whose other entries are $0$ is called $Q_n^+$ if $\eta = 1$ and $Q_n^-$ if $\eta = -1$, and we put
$$
\begin{aligned}
\mathfrak{so}_n(\mathbb{C}) &= \mathfrak{o}(Q_n^+) \quad (n \ge 1), \\
\mathfrak{sp}_{2m}(\mathbb{C}) &= \mathfrak{o}(Q_{2m}^-) \quad (m \ge 1).
\end{aligned}
$$
The former is called the **complex orthogonal Lie algebra** and the latter the **symplectic Lie algebra**. The Lie algebra $\mathfrak{so}(n)$ of all real skew-symmetric matrices is a Lie algebra over $\mathbb{R}$ and is different from $\mathfrak{so}_n(\mathbb{C})$.

The following hold.

1. (Lie algebra) $\mathfrak{o}(Q)$ is a Lie subalgebra of $\mathfrak{gl}_n(\mathbb{C})$. We have $A \in \mathfrak{o}(Q)$ exactly when, for all $x, y \in \mathbb{C}^n$,
   $$
   b_Q(Ax, y) + b_Q(x, Ay) = 0.
   $$
2. (Change of coordinates) If $S \in M_{n \times n}(\mathbb{C})$ is invertible, then the function sending $A$ to $S^{-1}AS$ is an isomorphism of Lie algebras from $\mathfrak{o}(Q)$ to $\mathfrak{o}(S^TQS)$. $\mathfrak{o}(I_n)$ consists of all complex matrices with $A^T = -A$, and it is isomorphic to $\mathfrak{so}_n(\mathbb{C})$ as a Lie algebra.
3. (Trace) If $Q$ is invertible, then $\operatorname{tr} A = 0$ for all $A \in \mathfrak{o}(Q)$. That is, $\mathfrak{o}(Q) \subseteq \mathfrak{sl}_n(\mathbb{C})$.
4. (Irreducible and semisimple) Let $n \ge 3$, let $Q$ be invertible, and let $Q^T = Q$ or $Q^T = -Q$. Then $\mathfrak{o}(Q)$ acts irreducibly on $\mathbb{C}^n$ and is semisimple.
5. (Entries and bases for the standard forms) Let $Q$ be $Q_n^+$ or $Q_n^-$. Since $Q^T = \eta Q$ and $Q^TQ = I_n$, the matrix $Q$ is invertible.
   - (i) $A = (a_{i,j}) \in \mathfrak{o}(Q)$ exactly when $a_{j^*, i^*} = -\eta_i\eta_j\, a_{i,j}$ for all $i$, $j$.
   - (ii) For $1 \le i, j \le n$ put
     $$
     F_{i,j} = E_{i,j} - \eta_i\eta_j E_{j^*, i^*}.
     $$
     Then $F_{i,j} \in \mathfrak{o}(Q)$ and $F_{j^*, i^*} = -\eta_i\eta_j F_{i,j}$. In particular $F_{i, i^*} = (1 - \eta)E_{i, i^*}$. The matrices $F_{i,j}$ together span $\mathfrak{o}(Q)$.
   - (iii) If $\eta = 1$, the matrices $F_{i,j}$ with $i + j \le n$ form a basis of $\mathfrak{o}(Q)$. If $\eta = -1$, those with $i + j \le n + 1$ form a basis of $\mathfrak{o}(Q)$. Hence
     $$
     \begin{aligned}
     &\dim_{\mathbb{C}} \mathfrak{so}_n(\mathbb{C}) = \frac{n(n-1)}{2}, \\
     &\dim_{\mathbb{C}} \mathfrak{sp}_{2m}(\mathbb{C}) \\
     &\quad = m(2m+1).
     \end{aligned}
     $$
   - (iv) A diagonal matrix $h = \operatorname{diag}(x_1, \dots, x_n)$ lies in $\mathfrak{o}(Q)$ exactly when $x_{i^*} = -x_i$ for all $i$, and then $[h, F_{i,j}] = (x_i - x_j)F_{i,j}$ for all $i$, $j$.
6. (Small cases) $\mathfrak{so}_1(\mathbb{C}) = \{O\}$ and $\mathfrak{sp}_2(\mathbb{C}) = \mathfrak{sl}_2(\mathbb{C})$, and both are semisimple. $\mathfrak{so}_2(\mathbb{C})$ is the $1$-dimensional abelian Lie algebra of all $\operatorname{diag}(x, -x)$ with $x \in \mathbb{C}$. It does not act irreducibly on $\mathbb{C}^2$ and is not semisimple.
:::

## 직관

회전은 내적을 바꾸지 않습니다. 회전을 아주 조금만 하는 것을 생각하면, 내적이 바뀌는 속도가 $0$이라는 조건이 남습니다. 그 조건이 $b_Q(Ax, y) + b_Q(x, Ay) = 0$입니다. 곱의 미분처럼 두 자리에 한 번씩 $A$를 쓴 합이 $0$이라는 것입니다. 이 항목은 군이나 미분을 쓰지 않고 이 조건만으로 리 대수를 정합니다.

쌍선형 형식의 행렬은 좌표를 바꾸면 모양이 바뀝니다. 단위행렬을 쓰면 $\mathfrak{o}(I_n)$은 반대칭행렬 전체라서 보기 좋지만, 대각성분이 모두 $0$이라 대각행렬을 축으로 삼을 수가 없습니다. 그래서 $1$을 반대각선에 놓은 $Q_n^+$를 씁니다. 그러면 $\operatorname{diag}(x_1, x_2, \dots, -x_2, -x_1)$ 꼴의 대각행렬이 리 대수 안에 들어옵니다. 복소수에서는 두 형식이 좌표만 다르므로 잃는 것이 없습니다.

성분으로 보면 $\mathfrak{o}(Q)$의 조건은 반대각선에 대한 거울입니다. $(i, j)$ 자리의 거울은 $(j^*, i^*)$ 자리이고, 두 자리의 성분은 부호만 정해진 대로 서로 묶여 있습니다. 반대각선 위의 자리는 자기 자신이 거울입니다. 그래서 $\mathfrak{so}_n(\mathbb{C})$에서는 $0$이어야 하고 $\mathfrak{sp}_{2m}(\mathbb{C})$에서는 자유롭습니다. 두 차원의 차이가 여기에서 나옵니다.

## 증명

:::idea
(4)가 핵심이다. 벡터 $x$, $y$마다 $\mathfrak{o}(Q)$의 원소를 하나씩 만들어, 불변 부분공간에 $0$이 아닌 $w$가 있으면 $w$와 직교하는 벡터가 모두 들어온다는 것을 보인다. 그러면 불변 부분공간은 너무 커서, $n \ge 3$이면 전체일 수밖에 없다. 반단순은 기약과 대각합 $0$에서 나온다. 나머지는 성분의 계산이다.
:::

:::hint
$x, y \in \mathbb{C}^n$에 대하여 $v$를 $b_Q(v, x)y - b_Q(y, v)x$로 보내는 선형사상의 행렬은 $\mathfrak{o}(Q)$에 드는가?
:::

:::hint
$\{0\} \ne U \ne \mathbb{C}^n$이 불변이면, $0$이 아닌 모든 $w \in U$에서 $U = \{x : b_Q(x, w) = 0\}$임을 보여라. $U$에 일차독립인 두 벡터가 있으면 무엇이 잘못되는가?
:::

:::hint
$\mathfrak{o}(I_n)$과 $\mathfrak{so}_n(\mathbb{C})$를 잇는 $S$는 두 좌표씩 묶어 만든다. $e_k + ie_{k^*}$와 자기 자신의 $b_{I_n}$ 값은 $1 + i^2 = 0$이다.
:::

:::proof
$x, y \in \mathbb{C}^n$을 열로 보면 $b_Q(x, y)$는 $1 \times 1$ 행렬 $x^TQy$의 성분이다.

**1의 증명.** 조건 $A^TQ + QA = O$는 $A$에 대해 선형이므로 $\mathfrak{o}(Q)$는 부분공간이다. $A, B \in \mathfrak{o}(Q)$이면 $A^TQ = -QA$, $B^TQ = -QB$이므로
$$
\begin{aligned}
&[A, B]^TQ \\
&= B^TA^TQ - A^TB^TQ \\
&= -B^TQA + A^TQB \\
&= QBA - QAB \\
&= -Q[A, B]
\end{aligned}
$$
이다. 곧 $[A, B] \in \mathfrak{o}(Q)$이다. 또 $b_Q(Ax, y) + b_Q(x, Ay) = x^T(A^TQ + QA)y$이고, $x = e_j$, $y = e_k$일 때의 값은 $A^TQ + QA$의 $(j, k)$ 성분이다. 따라서 이 값이 모든 $x$, $y$에서 $0$인 것은 정확히 $A^TQ + QA = O$일 때이다.

**2의 증명.** $B = S^{-1}AS$, $Q' = S^TQS$라 하자. $B^T = S^TA^T(S^T)^{-1}$이므로
$$
\begin{aligned}
&B^TQ' + Q'B \\
&= S^TA^TQS + S^TQAS \\
&= S^T(A^TQ + QA)S
\end{aligned}
$$
이다. $S$와 $S^T$는 가역이므로 $A \in \mathfrak{o}(Q)$인 것은 정확히 $B \in \mathfrak{o}(Q')$일 때이다. $A$를 $S^{-1}AS$로 보내는 함수는 $\mathfrak{gl}_n(\mathbb{C})$에서 자신으로의 선형인 전단사이고(역은 $B$를 $SBS^{-1}$로 보낸다), $S^{-1}(AC - CA)S = [S^{-1}AS, S^{-1}CS]$이므로 괄호를 보존한다.

$Q = I_n$이면 조건은 $A^T + A = O$이다. 열이 다음과 같은 행렬 $S$를 잡는다. $k < k^*$이면 $k$번째 열은 $e_k + ie_{k^*}$이고 $k^*$번째 열은 $\frac{1}{2}(e_k - ie_{k^*})$이다. $n$이 홀수이고 $k = k^*$이면 $k$번째 열은 $e_k$이다. $S^TS$의 $(j, k)$ 성분은 $j$번째 열과 $k$번째 열의 $b_{I_n}$ 값, 곧 같은 자리의 성분을 곱해 더한 것이다. 서로 다른 묶음의 열은 $0$이 아닌 성분의 자리가 겹치지 않으므로 값이 $0$이다. 한 묶음 안에서는
$$
\begin{aligned}
&1 + i^2 = 0, \\
&\tfrac{1}{4}(1 + (-i)^2) = 0, \\
&\tfrac{1}{2}(1 + i(-i)) = 1
\end{aligned}
$$
이고, 이것은 차례로 $(k, k)$, $(k^*, k^*)$, $(k, k^*)$ 성분이다. $k = k^*$이면 $(k, k)$ 성분은 $1$이다. 따라서 $S^TS = Q_n^+$이다. $Q_n^+$는 가역이므로((5)에서 보인다) $S$도 가역이다([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)의 (v)). 앞의 결과를 $Q = I_n$에 쓰면 $\mathfrak{o}(I_n)$은 $\mathfrak{o}(S^TS) = \mathfrak{so}_n(\mathbb{C})$와 동형이다.

**3의 증명.** $QA = -A^TQ$이므로 $A = -Q^{-1}A^TQ$이다. [[trace-over-a-field|대각합]]의 (4)와 (2)에 의해 $\operatorname{tr} A = -\operatorname{tr} A^T = -\operatorname{tr} A$이고, 따라서 $\operatorname{tr} A = 0$이다.

**4의 증명.** $b = b_Q$로 쓰고, $Q^T = \theta Q$라 하자. $\theta$는 $1$이거나 $-1$이다. 그러면 모든 $x$, $y$에서 $b(y, x) = \theta\, b(x, y)$이다.

*$\mathfrak{o}(Q)$의 원소 만들기.* $x, y \in \mathbb{C}^n$에 대하여 $P(v) = b(v, x)y - b(y, v)x$인 사상 $P : \mathbb{C}^n \to \mathbb{C}^n$은 선형이다. $v, w \in \mathbb{C}^n$이면
$$
\begin{aligned}
b(P(v), w) &= b(v, x)b(y, w) \\
&\quad - b(y, v)b(x, w), \\
b(v, P(w)) &= b(w, x)b(v, y) \\
&\quad - b(y, w)b(v, x)
\end{aligned}
$$
이고, 두 식을 더하면 $b(w, x)b(v, y) - b(y, v)b(x, w)$이다. $b(w, x) = \theta b(x, w)$이고 $b(v, y) = \theta b(y, v)$이며 $\theta^2 = 1$이므로 이것은 $0$이다. (1)에 의해 $P$의 행렬은 $\mathfrak{o}(Q)$에 든다.

*기약.* $U$가 $\mathbb{C}^n$의 부분공간이고 $\mathfrak{o}(Q)$의 모든 원소에 대하여 불변이며 $U \ne \{0\}$, $U \ne \mathbb{C}^n$이라고 가정하자. $w \in \mathbb{C}^n$에 대하여 $f_w(x) = b(x, w)$인 [[dual-space|선형 범함수]] $f_w \in (\mathbb{C}^n)^\vee$를 생각하자. $f_w(e_j)$는 $Qw$의 $j$번째 성분이고 $Q$는 가역이므로, $w \ne 0$이면 $f_w \ne 0$이다. 또 $f_w$는 $w$에 대해 선형이다.

$w \in U$이고 $w \ne 0$이라 하자. $f_w(y) = 1$인 $y$를 잡는다. $f_w(x) = 0$이면, 이 $x$, $y$로 만든 $P$에 대하여
$$
\begin{aligned}
P(w) &= b(w, x)y - b(y, w)x \\
&= \theta f_w(x)y - f_w(y)x = -x
\end{aligned}
$$
이고 $P(w) \in U$이므로 $x \in U$이다. 곧 $\operatorname{Ker} f_w \subseteq U$이다. $f_w \ne 0$이므로 $\dim_{\mathbb{C}} \operatorname{Ker} f_w = n - 1$이고([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)), $U \ne \mathbb{C}^n$이므로 $U = \operatorname{Ker} f_w$이다. 이것은 $0$이 아닌 모든 $w \in U$에서 성립한다.

$\dim_{\mathbb{C}} U = n - 1 \ge 2$이므로 $U$에 일차독립인 $w$, $w'$이 있다. $f_w(y) = 1$인 $y$를 잡고 $c = f_{w'}(y)$라 하자. 범함수 $f_{w'} - cf_w$는 $U = \operatorname{Ker} f_w = \operatorname{Ker} f_{w'}$에서 $0$이고 $y$에서도 $0$이다. 모든 $v \in \mathbb{C}^n$은 $v = (v - f_w(v)y) + f_w(v)y$이고 $v - f_w(v)y \in \operatorname{Ker} f_w$이므로 $f_{w'} - cf_w = f_{w' - cw}$는 영범함수이다. 그러면 $w' - cw = 0$이고, 이것은 $w$, $w'$이 일차독립이라는 것에 모순이다. 따라서 $\mathfrak{o}(Q)$는 $\mathbb{C}^n$에 기약으로 작용한다.

*반단순.* $A$를 $T_A$로 보내는 함수는 $\mathfrak{o}(Q)$에서 $L(\mathbb{C}^n, \mathbb{C}^n)$의 부분 리 대수로의 동형사상이다. 그 부분 리 대수는 $\mathbb{C}^n$에 기약으로 작용하고 원소의 대각합이 모두 $0$이므로((3)) 반단순이다([[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (3)). 따라서 $\mathfrak{o}(Q)$도 반단순이다.

**5의 증명.** $Q$의 $(i^*, i)$ 성분은 $\eta_{i^*} = \eta\eta_i$이므로 $Q^T = \eta Q$이다. $Q^TQ$의 $(j, k)$ 성분은 $\sum_i q_{i,j}q_{i,k}$이고, $q_{i,j} \ne 0$인 $i$는 $j^*$뿐이므로 $j \ne k$이면 $0$, $j = k$이면 $\eta_{j^*}^2 = 1$이다. 따라서 $Q^TQ = I_n$이다.

(i) $A^TQ$의 $(j, k)$ 성분은 $\sum_l a_{l,j}q_{l,k} = \eta_{k^*}a_{k^*, j}$이고, $QA$의 $(j, k)$ 성분은 $\eta_j a_{j^*, k}$이다. $k = i^*$로 쓰면 $A \in \mathfrak{o}(Q)$인 것은 정확히 모든 $i$, $j$에서 $\eta_i a_{i,j} + \eta_j a_{j^*, i^*} = 0$일 때이다. $\eta_j^2 = 1$이므로 이것은 $a_{j^*, i^*} = -\eta_i\eta_j a_{i,j}$와 같다.

(ii) $\eta_{i^*}\eta_{j^*} = \eta^2\eta_i\eta_j = \eta_i\eta_j$이므로
$$
\begin{aligned}
F_{j^*, i^*} &= E_{j^*, i^*} - \eta_i\eta_j E_{i,j} \\
&= -\eta_i\eta_j F_{i,j}
\end{aligned}
$$
이다. $(i, j)$ 자리와 $(j^*, i^*)$ 자리를 바꾸는 것이 (i)의 조건이고 $F_{i,j}$의 두 항은 이 조건대로 놓여 있으므로 $F_{i,j} \in \mathfrak{o}(Q)$이다. $j = i^*$이면 두 자리가 같고 $\eta_i\eta_{i^*} = \eta$이므로 $F_{i,i^*} = (1 - \eta)E_{i,i^*}$인데, $\eta = 1$이면 $O$이고 $\eta = -1$이면 (i)의 조건은 $a_{i,i^*} = a_{i,i^*}$이므로 이때도 $\mathfrak{o}(Q)$에 든다. $A \in \mathfrak{o}(Q)$이면 (i)에 의해
$$
\begin{aligned}
\sum_{i,j} a_{i,j}F_{i,j} &= A - \sum_{i,j} \eta_i\eta_j a_{i,j}E_{j^*, i^*} \\
&= A + \sum_{i,j} a_{j^*, i^*}E_{j^*, i^*} \\
&= 2A
\end{aligned}
$$
이므로 $F_{i,j}$ 전체는 $\mathfrak{o}(Q)$를 생성한다.

(iii) $j^* + i^* = 2(n + 1) - (i + j)$이므로, (ii)의 관계에 의해 $i + j > n + 1$인 $F_{i,j}$는 $i + j \le n$인 것의 배수이다. $i + j = n + 1$이면 $j = i^*$이고 $\eta = 1$일 때 $F_{i,i^*} = O$이다. 따라서 적은 $F_{i,j}$들은 $\mathfrak{o}(Q)$를 생성한다. 적은 $(i, j)$마다 $F_{i,j}$의 $(i, j)$ 성분은 $i + j \le n$이면 $1$, $j = i^*$이고 $\eta = -1$이면 $2$이다. 적은 다른 $F_{k,l}$의 $(i, j)$ 성분은 $0$이다. $(i, j) = (l^*, k^*)$이려면 $i + j = 2(n+1) - (k + l) \ge n + 1$이어야 하고, 그러면 $i + j = k + l = n + 1$이어서 $(k, l) = (i, j)$이기 때문이다. 그러므로 적은 것들은 일차독립이다. $i + j \le n$인 $(i, j)$는 $(n - 1) + (n - 2) + \cdots + 0 = \frac{n(n-1)}{2}$개이고, $i + j = n + 1$인 것은 $n$개이다. $\eta = -1$, $n = 2m$이면 합은 $\frac{n(n+1)}{2} = m(2m + 1)$이다.

(iv) (i)에 의해 $h \in \mathfrak{o}(Q)$인 것은 정확히 모든 $i$에서 $x_{i^*} = -\eta_i^2x_i = -x_i$일 때이다. $i \ne j$인 자리의 성분은 모두 $0$이라 조건이 저절로 성립한다. $[h, E_{i,j}] = (x_i - x_j)E_{i,j}$이고 $[h, E_{j^*, i^*}] = (x_{j^*} - x_{i^*})E_{j^*, i^*} = (x_i - x_j)E_{j^*, i^*}$이므로 $[h, F_{i,j}] = (x_i - x_j)F_{i,j}$이다.

**6의 증명.** (5)의 (iii)에 의해 $\dim_{\mathbb{C}} \mathfrak{so}_1(\mathbb{C}) = 0$이다. $\{O\}$는 반단순이다. $\mathfrak{sp}_2(\mathbb{C})$는 $3$차원이고 (3)에 의해 $3$차원인 $\mathfrak{sl}_2(\mathbb{C})$에 포함되므로 둘은 같다. $\mathfrak{sl}_2(\mathbb{C})$는 반단순이다(기약으로 작용하는 리 대수의 근기의 (5)). $\mathfrak{so}_2(\mathbb{C})$는 $F_{1,1} = E_{1,1} - E_{2,2}$로 생성되는 $1$차원 공간이고 가환이다. $\{0\}$이 아닌 가환 리 대수는 자기 자신이 가해 아이디얼이므로 반단순이 아니다. $\operatorname{span}_{\mathbb{C}}(e_1)$은 불변이므로 기약으로 작용하지 않는다.
:::

## 예시와 반례

:::example[$\mathfrak{so}_3(\mathbb{C})$의 원소]
$n = 3$이면 $1^* = 3$, $2^* = 2$이고 기저는 $F_{1,1}, F_{1,2}, F_{2,1}$입니다. $\mathfrak{so}_3(\mathbb{C})$의 원소는 복소수 $a, b, c$로
$$
\begin{pmatrix}
a & b & 0 \\
c & 0 & -b \\
0 & -c & -a
\end{pmatrix}
$$
꼴인 행렬입니다. 반대각선의 세 성분은 모두 $0$이고, 반대각선에 대해 마주 보는 두 성분은 부호가 반대입니다.
:::

:::example[$\mathfrak{sp}_4(\mathbb{C})$의 원소]
$n = 4$, $\eta = -1$이면 $\eta_1 = \eta_2 = 1$, $\eta_3 = \eta_4 = -1$입니다. 원소는 열 개의 복소수로
$$
\begin{pmatrix}
a & b & p & q \\
c & d & r & p \\
s & t & -d & -b \\
u & s & -c & -a
\end{pmatrix}
$$
로 적힙니다. 오른쪽 위와 왼쪽 아래의 $2 \times 2$ 칸에서는 마주 보는 성분이 같고, 나머지 두 칸 사이에서는 부호가 반대입니다. 차원 $10$은 $m(2m + 1)$에서 $m = 2$로 둔 값입니다.
:::

:::example[$\mathfrak{o}(I_2)$와 $\mathfrak{so}_2(\mathbb{C})$]
$\mathfrak{o}(I_2)$는 $J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$의 배수 전체입니다. (2)의 증명의 $S$는 열이 $(1, i)$, $\frac{1}{2}(1, -i)$인 행렬입니다. $J$는 $(1, i)$를 $(i, -1) = i(1, i)$로, $(1, -i)$를 $(-i, -1) = -i(1, -i)$로 보내므로 $S^{-1}JS = \operatorname{diag}(i, -i)$입니다. 이것은 $\mathfrak{so}_2(\mathbb{C})$의 원소입니다. 좌표를 바꾸면 반대칭행렬이 대각행렬이 됩니다.
:::

:::counterexample[$Q$가 가역이 아니면 대각합이 $0$이 아닐 수 있다]
$n = 2$이고 $Q = E_{1,1}$이면, $A = E_{2,2}$에 대하여 $A^TQ + QA = O$이므로 $E_{2,2} \in \mathfrak{o}(Q)$입니다. 그런데 $\operatorname{tr} E_{2,2} = 1$입니다. (3)에서 $Q$가 가역이라는 것을 뺄 수 없습니다.
:::

:::counterexample[$n = 2$에서는 기약이 아닐 수 있다]
$\mathfrak{so}_2(\mathbb{C})$의 원소 $\operatorname{diag}(x, -x)$는 $e_1$의 배수 전체를 자기 안으로 보냅니다. (4)의 증명에서 $U$는 $n - 1 = 1$차원이라 일차독립인 두 벡터를 고를 수 없습니다. $Q_2^-$에서는 같은 $n = 2$인데도 $\mathfrak{sp}_2(\mathbb{C}) = \mathfrak{sl}_2(\mathbb{C})$가 기약으로 작용합니다.
:::

## 확인 질문

:::check[$E_{1,4}$는 $\mathfrak{so}_4(\mathbb{C})$와 $\mathfrak{sp}_4(\mathbb{C})$ 가운데 어느 것에 드는가?]
$\mathfrak{sp}_4(\mathbb{C})$에만 듭니다. $4 = 1^*$이므로 (5)의 (i)의 조건은 $a_{1,4} = -\eta a_{1,4}$입니다. $\eta = 1$이면 $a_{1,4} = 0$이어야 하고, $\eta = -1$이면 언제나 성립합니다.
:::

:::check[$\mathfrak{so}_5(\mathbb{C})$와 $\mathfrak{sp}_4(\mathbb{C})$의 차원은 각각 얼마인가?]
둘 다 $10$입니다. 앞의 것은 $\frac{5 \cdot 4}{2}$이고 뒤의 것은 $2 \cdot 5$입니다. $\mathfrak{so}_{2m+1}(\mathbb{C})$의 차원도 $\frac{(2m+1) \cdot 2m}{2} = m(2m+1)$이므로 모든 $m \ge 1$에서 $\mathfrak{so}_{2m+1}(\mathbb{C})$와 $\mathfrak{sp}_{2m}(\mathbb{C})$의 차원은 같습니다.
:::
