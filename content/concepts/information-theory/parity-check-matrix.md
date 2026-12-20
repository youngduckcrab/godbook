---
title: 검사 행렬
title_en: Parity-Check Matrix
aliases: [선형 부호의 검사 행렬, 옆으로 붙인 행렬, 위아래로 붙인 행렬, parity-check matrix, check matrix]
kind: definition
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 차원 k 가 n 보다 작은 선형 부호 C 의 검사 행렬은 행이 일차독립이고 C 가 그 핵인 행렬 H 이다. H 는 (n − k) × n 이고, 그 행들은 쌍대 부호의 기저이며, 생성 행렬 G 와 HG = O 이다. 거꾸로 크기가 맞고 일차독립인 G, H 가 HG = O 이면 둘은 같은 선형 부호의 생성 행렬과 검사 행렬이다. 행렬을 옆으로 붙인 (B | D) 와 위아래로 붙인 행렬을 이 항목에서 정의한다.
requires: [set, subset, finite-set, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, invertible-matrix-over-a-field, rank-of-transpose-over-a-field, block-code-and-minimum-distance, linear-code, generator-matrix, standard-bilinear-form-on-fn, dual-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.2절 Linear Codes 의 null space 의 정의, Example 8.20, Theorem 8.21, p.100; 8.3절 Parity-Check and Generator Matrices 첫 문단(canonical parity-check matrix 와 standard generator matrix 의 정의), p.101; Example 8.23, p.101–102; Lemma 8.27, p.103; Theorem 8.28, p.103–104; 8.5절 Reading Question 4, p.109; 8.6절 Exercise 25, p.112; 22.2절 Proposition 22.18 과 Example 22.19, p.285"
    checked: original
    note: "출처는 H ∈ M_{m×n}(ℤ₂) 의 null space 가 선형 부호를 정한다고만 하고, 행이 일차독립인 검사 행렬 일반은 정의하지 않는다. 8.3절은 n > m 이고 H = (A | I_m) 꼴인 m × n 행렬을 canonical parity-check matrix, 위 n − m 행이 I_{n−m} 이고 아래가 A 인 n × (n − m) 행렬을 standard generator matrix 라 부르고, Lemma 8.27 은 이 둘의 곱이 HG = 0 임을 성분 a_ij + a_ij = 0 으로 보이며, Theorem 8.28 은 G 가 생성하는 부호의 원소가 정확히 Hy = 0 인 y 라는 것을 보인다(증명 첫 줄 'Gx = y for some x ∈ ℤ₂ᵐ' 의 x 는 증명의 뒤에서 쓰는 대로 ℤ₂^{n−m} 의 원소여야 한다). 이 항목의 (3)은 그 결론을 행과 열이 일차독립인 아무 G, H 로 넓힌 것이고, 증명은 출처의 성분 계산 대신 포함과 차원의 셈이다. (6)의 옆으로 붙인 행렬과 위아래로 붙인 행렬은 출처가 (A | I_m) 와 세로로 쓴 블록으로 쓰는 표기를 성분으로 정의한 것이다. 출처의 ℤ₂ 에서는 −A = A 이므로 (A | I_m) 이 일반 체에서의 (−A | I_m) 과 같다. Exercise 25 는 C 와 C^⊥ 의 standard generator matrix 와 parity-check matrix 를 구하라고 하고, 이 항목의 (2)와 (4)는 C^⊥ 와 검사 행렬 사이의 관계를 진술한다. 예시 '부호어가 넷인 이진 선형 부호의 검사 행렬' 의 H 는 Example 8.20 의 행렬이고, 8.5절 Reading Question 4(p.109)도 같은 H 를 'parity-check matrix' 라 부르며 쓴다. 이 H 는 표준형(canonical)이 아닌데, 출처는 Reading Question 4 와 22.2절의 Proposition 22.18, Example 22.19(p.285)에서 표준형이 아닌 행렬도 정의 없이 parity-check matrix 라 부른다. 확인 질문 '$1 \\le k < n$일 때 $C$의 생성 행렬 $G$와 검사 행렬 $H$가 있으면, $C^{\\perp}$의 생성 행렬과 검사 행렬은 무엇인가?' 는 Exercise 25(c)의 'What happens in general?' 과 같은 물음이다. 예시 '옆으로 붙인 행렬과 위아래로 붙인 행렬로 쓴 이진 검사 행렬' 의 A, G, H 는 Example 8.23 의 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것, 생성 행렬은 [[generator-matrix|생성 행렬]]의 것, $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 것, 쌍대 부호 $C^{\perp}$는 [[dual-code|쌍대 부호]]의 것이다. $M_{m \times n}(F)$, 행, 열, $I_k$, 영행렬 $O$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 곱과 전치 $A^T$는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, $T_H$, $\operatorname{Ker}$, $\operatorname{rank}$, 가역은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], [[linear-maps-over-a-field|체 위의 선형사상과 핵]], [[rank-nullity-over-a-field|체 위의 차원 정리]], [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다.

**검사 행렬.** $F$가 유한체, $n$이 자연수이고, $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $k < n$이라 하자. $m$이 자연수이고 $H \in M_{m \times n}(F)$의 행 $\mathbf{r}_1, \dots, \mathbf{r}_m$이 일차독립이며 $C = \operatorname{Ker} T_H$일 때, $H$를 $C$의 **검사 행렬**(parity-check matrix)이라 한다. 차원이 $n$인 선형 부호 $F^n$에는 검사 행렬을 정하지 않는다.

다음이 성립한다. 아래에서 $F$는 유한체, $n$은 자연수, $C$는 $F$ 위의 길이 $n$인 선형 부호이고 $k$는 그 차원이다.

1. (크기와 판정) $k < n$이고 $H \in M_{m \times n}(F)$가 $C$의 검사 행렬이면 $m = n - k$이다. 또 $x \in F^n$에 대하여 $x \in C$인 것은 정확히 $Hx = 0$일 때이고, 정확히 모든 $j \in \{1, \dots, m\}$에서 $\mathbf{r}_j \cdot x = 0$일 때이다.
2. (쌍대 부호의 기저) $k < n$이고 $H \in M_{m \times n}(F)$라 하자.
   - (i) $H$가 $C$의 검사 행렬인 것은 정확히 $H$의 행 $\mathbf{r}_1, \dots, \mathbf{r}_m$이 $C^{\perp}$의 기저일 때이고, 정확히 $H^T$가 $C^{\perp}$의 생성 행렬일 때이다.
   - (ii) $C$에는 검사 행렬이 있다.
   - (iii) $H$가 $C$의 검사 행렬이고 $H' \in M_{(n-k) \times n}(F)$이면, $H'$이 $C$의 검사 행렬인 것은 정확히 $H' = PH$인 가역행렬 $P \in M_{(n-k) \times (n-k)}(F)$가 있을 때이다.
3. (생성 행렬과 검사 행렬)
   - (i) $1 \le k < n$이고 $G$가 $C$의 생성 행렬, $H$가 $C$의 검사 행렬이면 $HG = O$이다.
   - (ii) $k$가 $1 \le k < n$인 정수이고, $G \in M_{n \times k}(F)$의 열이 일차독립이며, $H \in M_{(n-k) \times n}(F)$의 행이 일차독립이고, $HG = O$라 하자. 그러면 $\operatorname{Ran} T_G = \operatorname{Ker} T_H$이고, 이 선형 부호의 차원은 $k$이며, $G$는 그 생성 행렬이고 $H$는 그 검사 행렬이다.
4. (쌍대 부호의 검사 행렬) $1 \le k < n$이고 $G$가 $C$의 생성 행렬이면 $G^T$는 $C^{\perp}$의 검사 행렬이다.
5. (차원이 n 인 경우) $k = n$이면, 곧 $C = F^n$이면, $C = \operatorname{Ker} T_H$인 행렬 $H \in M_{m \times n}(F)$는 영행렬뿐이고 그 행은 일차독립이 아니다.
6. (붙인 행렬) $a$, $b$, $m$, $p$가 자연수라 하자.
   - **옆으로 붙인 행렬.** $B \in M_{m \times a}(F)$이고 $D \in M_{m \times b}(F)$이면, $l \le a$일 때 $l$번째 열이 $B$의 $l$번째 열이고 $a < l \le a + b$일 때 $l$번째 열이 $D$의 $(l - a)$번째 열인 $M_{m \times (a+b)}(F)$의 원소를 $(B \mid D)$로 쓰고 $B$와 $D$를 **옆으로 붙인 행렬**이라 한다.
   - **위아래로 붙인 행렬.** $B \in M_{a \times m}(F)$이고 $D \in M_{b \times m}(F)$이면, $j \le a$일 때 $j$번째 행이 $B$의 $j$번째 행이고 $a < j \le a + b$일 때 $j$번째 행이 $D$의 $(j - a)$번째 행인 $M_{(a+b) \times m}(F)$의 원소를
     $$
     \begin{pmatrix} B \\ D \end{pmatrix}
     $$
     로 쓰고 $B$와 $D$를 **위아래로 붙인 행렬**이라 한다.
   - (i) (전치) $B \in M_{m \times a}(F)$, $D \in M_{m \times b}(F)$이면 $(B \mid D)^T$는 $B^T$와 $D^T$를 위아래로 붙인 행렬이다. $B \in M_{a \times m}(F)$, $D \in M_{b \times m}(F)$이면 $B$와 $D$를 위아래로 붙인 행렬의 전치는 $(B^T \mid D^T)$이다.
   - (ii) (곱) $B \in M_{m \times a}(F)$, $D \in M_{m \times b}(F)$, $X \in M_{a \times p}(F)$, $Y \in M_{b \times p}(F)$이면
     $$
     (B \mid D) \begin{pmatrix} X \\ Y \end{pmatrix} = BX + DY
     $$
     이다. $B \in M_{a \times m}(F)$, $D \in M_{b \times m}(F)$, $X \in M_{m \times p}(F)$이면 $B$와 $D$를 위아래로 붙인 행렬과 $X$의 곱은 $BX$와 $DX$를 위아래로 붙인 행렬이다.
   - (iii) (일차독립) $k$와 $r$이 자연수이고 $A, B \in M_{r \times k}(F)$이면, $I_k$와 $A$를 위아래로 붙인 $(k + r) \times k$ 행렬의 열은 일차독립이고, $(B \mid I_r)$의 행은 일차독립이다.
:::

:::english
Linear codes, generator matrices, $x \cdot y$, dual codes, matrices, products, transposes, $T_H$, $\operatorname{Ker}$, $\operatorname{rank}$ and invertibility are as in the corresponding entries.

**Parity-check matrix.** Let $F$ be a finite field, $n$ a natural number and $C$ a linear code of length $n$ over $F$ of dimension $k < n$. A matrix $H \in M_{m \times n}(F)$ whose rows are linearly independent and with $C = \operatorname{Ker} T_H$ is called a **parity-check matrix** of $C$. None is defined for $F^n$.

1. (Size and membership) If $H \in M_{m \times n}(F)$ is a parity-check matrix of $C$, then $m = n - k$, and $x \in C$ exactly when $Hx = 0$, exactly when $\mathbf{r}_j \cdot x = 0$ for all rows $\mathbf{r}_j$.
2. (A basis of the dual code) Let $k < n$. (i) $H$ is a parity-check matrix of $C$ exactly when its rows form a basis of $C^{\perp}$, exactly when $H^T$ is a generator matrix of $C^{\perp}$. (ii) $C$ has a parity-check matrix. (iii) If $H$ is one, then $H' \in M_{(n-k) \times n}(F)$ is one exactly when $H' = PH$ for an invertible $P$.
3. (Generator and parity-check matrices) (i) If $1 \le k < n$, $G$ is a generator matrix and $H$ a parity-check matrix of $C$, then $HG = O$. (ii) If $1 \le k < n$, $G \in M_{n \times k}(F)$ has independent columns, $H \in M_{(n-k) \times n}(F)$ has independent rows and $HG = O$, then $\operatorname{Ran} T_G = \operatorname{Ker} T_H$ is a linear code of dimension $k$ with generator matrix $G$ and parity-check matrix $H$.
4. (Of the dual code) If $1 \le k < n$ and $G$ is a generator matrix of $C$, then $G^T$ is a parity-check matrix of $C^{\perp}$.
5. (Dimension $n$) If $C = F^n$, the only $H$ with $C = \operatorname{Ker} T_H$ is the zero matrix, whose rows are not independent.
6. (Joined matrices) $(B \mid D)$ is the matrix whose columns are those of $B$ followed by those of $D$; the matrix $\begin{pmatrix} B \\ D \end{pmatrix}$ has the rows of $B$ followed by those of $D$. (i) $(B \mid D)^T$ is $B^T$ above $D^T$, and the transpose of $B$ above $D$ is $(B^T \mid D^T)$. (ii) $(B \mid D)\begin{pmatrix} X \\ Y \end{pmatrix} = BX + DY$, and ($B$ above $D$)$X$ is $BX$ above $DX$. (iii) The columns of $I_k$ above $A$ are independent, and the rows of $(B \mid I_r)$ are independent.
:::

## 직관

생성 행렬이 "부호어를 만드는 법"이라면 검사 행렬은 "부호어를 알아보는 법"입니다. 받은 단어 $y$에 $H$를 곱해 $Hy = 0$이면 부호어이고, 아니면 부호어가 아닙니다((1)). $H$의 각 행은 "이 자리들의 좌표에 이 계수를 곱해 더하면 $0$"이라는 검사 하나이고, 행이 일차독립이라는 것은 쓸데없이 겹친 검사가 없다는 뜻입니다. 차원이 $k$인 선형 부호를 걸러 내려면 검사가 정확히 $n - k$개 필요합니다.

$H$의 행은 모든 부호어와의 값이 $0$이므로 쌍대 부호 $C^{\perp}$에 속합니다. 일차독립인 $n - k$개이니 $C^{\perp}$의 기저입니다((2)). 그래서 검사 행렬을 찾는 일은 쌍대 부호의 생성 행렬을 찾는 일과 같고, 역할을 바꾸면 $C$의 생성 행렬의 전치가 $C^{\perp}$의 검사 행렬입니다((4)).

(3)의 (ii)는 실제로 쓰기 좋은 판정입니다. 열이 일차독립인 $G$와 행이 일차독립인 $H$가 크기가 맞고 $HG = O$이면, $G$가 만드는 부호어 전체와 $H$가 알아보는 단어 전체가 같습니다. $HG = O$는 한쪽 포함만 말해 주지만, 두 쪽의 차원이 모두 $k$여서 같아집니다.

## 증명

:::idea
(1)은 행이 일차독립인 행렬의 계수와 차원 정리이다. (2)는 행들이 $C^{\perp}$에 속하고 개수가 $C^{\perp}$의 차원과 같다는 것, 거꾸로는 $(C^{\perp})^{\perp} = C$이다. (3)의 (ii)는 포함과 차원이다. (6)은 성분과 유한 합의 쪼개기이다.
:::

:::proof
**(1)의 증명.** [[rank-of-transpose-over-a-field|체 위의 행렬과 전치의 계수]]의 (4)에 의해 행이 일차독립이면 $\operatorname{rank} H = m$이다. [[linear-code|선형 부호]]의 (2)의 (i)에 의해 $\operatorname{Ker} T_H = C$의 차원은 $n - m$이고, 이것이 $k$이므로 $m = n - k$이다. $x \in C = \operatorname{Ker} T_H$인 것이 정확히 $Hx = 0$일 때라는 것은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 (ii)이고, 정확히 모든 $\mathbf{r}_j \cdot x = 0$일 때라는 것은 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (3)의 (ii)이다.

**(2)의 (i)의 증명.** [[dual-code|쌍대 부호]]의 (3)에 의해 $C^{\perp}$의 차원은 $n - k \ge 1$이다.

$H$가 검사 행렬이라 하자. (1)에 의해 $m = n - k$이다. $c \in C$이면 $Hc = 0$이므로 표준 쌍선형 형식의 (3)의 (i)과 (1)의 (i)에 의해 각 $j$에서 $\mathbf{r}_j \cdot c = 0$, 곧 $\mathbf{r}_j \in C^{\perp}$이다. 행들은 일차독립이고 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (5)에 의해 벡터공간 $C^{\perp}$의 열로 보아도 일차독립이며, 길이 $n - k$가 $C^{\perp}$의 차원과 같으므로 [[basis-extension-over-a-field|체 위의 기저 늘리기]]의 (3)에 의해 $C^{\perp}$의 기저이다.

거꾸로 행 $\mathbf{r}_1, \dots, \mathbf{r}_m$이 $C^{\perp}$의 기저라 하자. 행들은 일차독립이다. $C^{\perp} = \operatorname{span}_F(\mathbf{r}_1, \dots, \mathbf{r}_m)$이므로 쌍대 부호의 (2)의 (i)과 표준 쌍선형 형식의 (1)의 (i), (3)의 (ii)에 의해
$$
\begin{aligned}
(C^{\perp})^{\perp} &= \{x : \text{모든 } j\text{에서 } \mathbf{r}_j \cdot x = 0\} \\
&= \operatorname{Ker} T_H
\end{aligned}
$$
이고, 쌍대 부호의 (4)에 의해 이것은 $C$이다. 따라서 $H$는 검사 행렬이다.

[[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (5)의 (ii)에 의해 $H^T \in M_{n \times m}(F)$의 $j$번째 열은 $\mathbf{r}_j$이다. 따라서 행들이 $C^{\perp}$의 기저인 것은 정확히 $m = n - k$이고 $H^T$가 $C^{\perp}$의 생성 행렬일 때이다(생성 행렬은 열의 개수가 차원과 같다). 앞의 두 문단에서 어느 쪽이든 $m = n - k$이므로 세 조건이 같다.

**(2)의 (ii)의 증명.** [[generator-matrix|생성 행렬]]의 (3)에 의해 차원이 $n - k \ge 1$인 $C^{\perp}$의 생성 행렬 $G'$이 있다. $H = G'^T$이면 환 위의 행렬의 곱과 전치의 (5)의 (i)에 의해 $H^T = G'$이므로 (i)에 의해 $H$는 $C$의 검사 행렬이다.

**(2)의 (iii)의 증명.** $H'$이 검사 행렬이면 (i)에 의해 $H^T$와 $H'^T$는 $C^{\perp}$의 생성 행렬이므로, 생성 행렬의 (4)에 의해 $H'^T = H^T Q$인 가역행렬 $Q$가 있다. 전치하면 환 위의 행렬의 곱과 전치의 (5)의 (i), (iii)에 의해 $H' = Q^T H$이고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)의 (iv)에 의해 $P = Q^T$는 가역이다. 거꾸로 $H' = PH$이고 $P$가 가역이면 $H'^T = H^T P^T$이고 $P^T$가 가역이므로, 생성 행렬의 (4)에 의해 $H'^T$는 $C^{\perp}$의 생성 행렬이고 (i)에 의해 $H'$은 $C$의 검사 행렬이다.

**(3)의 (i)의 증명.** $G$의 각 열 $\mathbf{g}_l$은 $C = \operatorname{Ker} T_H$에 속하므로 $H\mathbf{g}_l = 0$이다. 환 위의 행렬의 곱과 전치의 (1)에 의해 $HG$의 $l$번째 열은 $H\mathbf{g}_l = 0$이므로 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)에 의해 $HG = O$이다.

**(3)의 (ii)의 증명.** 생성 행렬의 (1)에 의해 $\operatorname{Ran} T_G$는 차원이 $k$인 선형 부호이고 $G$는 그 생성 행렬이다. $x = Gy$이면 환 위의 행렬의 곱과 전치의 (3), (4)에 의해 $Hx = (HG)y = Oy = 0$이므로 $\operatorname{Ran} T_G \subseteq \operatorname{Ker} T_H$이다. 체 위의 행렬과 전치의 계수의 (4)에 의해 $\operatorname{rank} H = n - k$이고, 선형 부호의 (2)의 (i)에 의해 $\operatorname{Ker} T_H$의 차원은 $n - (n - k) = k$이다. 둘 다 $F^n$의 부분공간이고 차원이 같으므로 체 위의 기저 늘리기의 (5)에 의해 $\operatorname{Ran} T_G = \operatorname{Ker} T_H$이다. $H$의 행은 일차독립이므로 $H$는 이 선형 부호의 검사 행렬이다.

**(4)의 증명.** 쌍대 부호의 (3)에 의해 $C^{\perp}$의 차원은 $n - k$이고, $k \ge 1$이므로 $n - k < n$이다. 따라서 $C^{\perp}$에 (2)의 (i)을 쓸 수 있고, $G^T$가 $C^{\perp}$의 검사 행렬인 것은 정확히 $G^T$의 행들이 $(C^{\perp})^{\perp}$의 기저일 때이다. 환 위의 행렬의 곱과 전치의 (5)의 (ii)에 의해 $G^T$의 행들은 $G$의 열들이고, 이것은 $C$의 기저이며 쌍대 부호의 (4)에 의해 $C = (C^{\perp})^{\perp}$이다.

**(5)의 증명.** $\operatorname{Ker} T_H = F^n$이면 각 $i \in \{1, \dots, n\}$에서 $He_i = 0$이고, 환 위의 행렬의 곱과 전치의 (1)에 의해 $H$의 $i$번째 열은 $He_i = 0$이므로 $H = O$이다. 영행렬의 행은 모두 $0$이므로 체 위의 생성과 일차독립의 (3)의 (i)에 의해 일차독립이 아니다.

**(6)의 증명.** 옆으로 붙인 행렬과 위아래로 붙인 행렬이 하나씩 정해진다는 것은 환 위의 행렬의 (3)이다. 성분으로 쓰면 $(B \mid D)$의 $(j, l)$ 성분은 $l \le a$일 때 $b_{j,l}$이고 $l > a$일 때 $d_{j,l-a}$이며, 위아래로 붙인 행렬의 $(j, l)$ 성분은 $j \le a$일 때 $b_{j,l}$이고 $j > a$일 때 $d_{j-a,l}$이다.

(i): 위의 성분과 전치의 정의를 비교하면 된다. 예컨대 $(B \mid D)^T$의 $(l, j)$ 성분은 $(B \mid D)$의 $(j, l)$ 성분이고, 이것은 $l \le a$일 때 $b_{j,l} = (B^T)_{l,j}$, $l > a$일 때 $d_{j,l-a} = (D^T)_{l-a,j}$이므로 $B^T$와 $D^T$를 위아래로 붙인 행렬의 $(l, j)$ 성분과 같다. 둘째 등식도 같다.

(ii): 첫째 등식의 왼쪽의 $(j, s)$ 성분은 행렬의 곱의 정의에 의해 $\sum_{l=1}^{a+b} u_{j,l} v_{l,s}$이다. 여기서 $u$, $v$는 두 붙인 행렬의 성분이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (4)로 $l = a$에서 나누고 (5)로 뒤쪽의 첨자를 $a$만큼 옮기면
$$
\begin{aligned}
\sum_{l=1}^{a} b_{j,l} x_{l,s} + \sum_{l=1}^{b} d_{j,l} y_{l,s}
\end{aligned}
$$
이고, 이것은 $BX + DY$의 $(j, s)$ 성분이다. 둘째 등식: 환 위의 행렬의 곱과 전치의 (5)의 (iv)에 의해, 붙인 행렬과 $X$의 곱의 $j$번째 행은 $X^T u$이다. 여기서 $u$는 붙인 행렬의 $j$번째 행으로, $j \le a$이면 $B$의 $j$번째 행이고 $j > a$이면 $D$의 $(j - a)$번째 행이다. 같은 (iv)에 의해 이것은 $j \le a$이면 $BX$의 $j$번째 행, $j > a$이면 $DX$의 $(j - a)$번째 행이다.

(iii): $I_k$와 $A$를 위아래로 붙인 행렬의 $l$번째 열을 $\mathbf{w}_l$이라 하면, $i \le k$일 때 $\mathbf{w}_l$의 $i$번째 좌표는 $I_k$의 $(i, l)$ 성분이다. $\sum_{l=1}^{k} \alpha_l \mathbf{w}_l = 0$이면 $i \le k$인 $i$번째 좌표를 보아 환 위의 행렬의 (1)의 (iii)과 환의 유한 합의 (6)의 (v)에 의해 $\alpha_i = 0$이다. 따라서 열은 일차독립이다. $(B \mid I_r)$의 행도 같다. $j$번째 행의 $(k + i)$번째 좌표($1 \le i \le r$)는 $I_r$의 $(j, i)$ 성분이므로, 행의 일차결합이 $0$이면 $(k + i)$번째 좌표를 보아 $i$번째 계수가 $0$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[부호어가 넷인 이진 선형 부호의 검사 행렬]
$F = \mathbb{Z}_2$, $n = 5$에서
$$
H = \begin{pmatrix}
0 & 1 & 0 & 1 & 0 \\ 1 & 1 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 & 1
\end{pmatrix}
$$
의 핵은 $C = \{00000, 01011, 10101, 11110\}$입니다. $C$의 차원은 $2$이고 $H$는 $3 = 5 - 2$개의 행을 가지며, 세 행은 일차독립입니다(첫째 열을 보면 둘째 행의 계수가 $0$이고, 이어서 다섯째 열을 보면 셋째 행의 계수가 $0$이며, 남은 첫째 행은 $0$이 아닙니다). 따라서 $H$는 $C$의 검사 행렬입니다. (2)의 (i)에 의해 세 행 $01010$, $11110$, $00111$은 $C^{\perp}$의 기저이고, 실제로 [[dual-code|쌍대 부호]]의 예시에서 구한 $C^{\perp}$의 원소입니다.
:::

:::example[옆으로 붙인 행렬과 위아래로 붙인 행렬로 쓴 이진 검사 행렬]
$F = \mathbb{Z}_2$에서
$$
A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}
$$
이라 하고, $G$를 $I_3$과 $A$를 위아래로 붙인 $6 \times 3$ 행렬, $H = (-A \mid I_3)$이라 합시다. $\mathbb{Z}_2$에서는 $-A = A$이므로
$$
H = \begin{pmatrix}
0 & 1 & 1 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 1 & 0 & 0 & 1
\end{pmatrix}
$$
입니다. (6)의 (ii)에 의해 $HG = (-A)I_3 + I_3 A = -A + A = O$이고, (6)의 (iii)에 의해 $G$의 열과 $H$의 행은 일차독립입니다. (3)의 (ii)에 의해 $H$는 $G$가 생성하는 차원 $3$인 선형 부호의 검사 행렬입니다. 그 부호어는
$$
\begin{aligned}
&000000, 001101, 010110, 011011, \\
&100011, 101110, 110101, 111000
\end{aligned}
$$
이고, 각각이 $Hx = 0$을 만족합니다.
:::

:::example[원소가 셋인 체 위의 검사 행렬]
$F = \mathbb{Z}_3$에서 $A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$이고 $G$가 $I_2$와 $A$를 위아래로 붙인 행렬이면 $G$의 열은 $1011$, $0112$입니다. $-A$의 성분은 $-1 = 2$, $-2 = 1$이므로
$$
H = (-A \mid I_2) = \begin{pmatrix} 2 & 2 & 1 & 0 \\ 2 & 1 & 0 & 1 \end{pmatrix}
$$
이고, 앞의 예시처럼 (6)과 (3)의 (ii)에 의해 $H$는 $G$가 생성하는 선형 부호의 검사 행렬입니다. 이 선형 부호는 [[dual-code|쌍대 부호]]의 예시에서 본 자기 쌍대 부호이므로 (4)에 의해 $G^T$도 그 검사 행렬이고, (2)의 (iii)에 의해 $H = PG^T$인 가역행렬 $P$가 있습니다. 실제로 $P = \begin{pmatrix} 2 & 2 \\ 2 & 1 \end{pmatrix}$입니다.
:::

:::counterexample[핵은 같지만 행이 일차종속인 이진 행렬]
첫 예시의 $H$에 넷째 행으로 세 행의 합 $10011$을 붙인 $4 \times 5$ 행렬 $H'$을 봅시다. $Hx = 0$이면 $10011 \cdot x$는 세 행과의 값의 합이므로 $0$이고, 그래서 $\operatorname{Ker} T_{H'} = \operatorname{Ker} T_H = C$입니다. 그러나 $H'$의 행은 일차종속이므로 $H'$은 $C$의 검사 행렬이 아닙니다. (1)의 $m = n - k = 3$과도 맞지 않습니다.
:::

## 확인 질문

:::check[길이 $7$, 차원 $4$인 선형 부호의 검사 행렬은 몇 행 몇 열인가?]
(1)에 의해 $7 - 4 = 3$행 $7$열입니다.
:::

:::check[$1 \le k < n$일 때 $C$의 생성 행렬 $G$와 검사 행렬 $H$가 있으면, $C^{\perp}$의 생성 행렬과 검사 행렬은 무엇인가?]
(2)의 (i)에 의해 $H^T$가 $C^{\perp}$의 생성 행렬이고, (4)에 의해 $G^T$가 $C^{\perp}$의 검사 행렬입니다.
:::
