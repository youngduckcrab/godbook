---
title: 윌리엄슨 정리
title_en: Williamson's Theorem
aliases: [심플렉틱 고윳값, 심플렉틱 대각화, 윌리엄슨 표준꼴, Williamson normal form, symplectic eigenvalues, symplectic diagonalization]
kind: theorem
field: linear-algebra
msc: ["15A21", "15A63", "70H15"]
level: undergrad
summary: 2n × 2n 양의 정부호 대칭행렬은 심플렉틱 행렬로 변수를 바꾸어 같은 양수 n 개가 두 번 되풀이되는 대각행렬로 만들 수 있다. 이 양수들은 행렬만으로 정해지고, 그 행렬이 정하는 선형 방정식을 서로 독립인 진동 n 개로 나눈다.
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, matrix, matrix-vector-product, matrix-product, matrix-product-properties, transpose, invertible-matrix, inverse-matrix-properties, diagonalizable, eigenvalue-and-eigenvector, dimension, isomorphism, isomorphic-iff-equal-dimension, kernel-and-range, standard-inner-product, orthogonal-matrix, self-adjoint-map, quadratic-form, positive-definite-matrix, positive-semidefinite-square-root, block-triangular-determinant, change-of-basis-and-similarity, eigenvalue-iff-root, complex-roots-of-characteristic-polynomial, cosine-and-sine, chain-rule, derivatives-of-cosine-and-sine, interval, curves-and-mean-value-inequality, matrix-valued-functions, constant-coefficient-linear-system, simultaneous-diagonalization-of-two-quadratic-forms, symplectic-matrix, skew-symmetric-normal-form]
proof: full
sources:
  - ref: nicacio-williamson-theorem
    loc: "I절의 A starting example, 식 (1)–(7), pp.1–2; II절의 Theorem, 식 (15)–(18), 그 아래의 말들과 Outline of the Proof, p.4; III절 A, 식 (32)–(39), pp.5–6; 보충 자료 SM1절, 식 (SM-13)–(SM-17), Supplementary Material-1–2; 보충 자료 SM3절, Supplementary Material-2–3"
    checked: original
    note: "출처는 SMSᵀ = Λ 꼴로 진술하므로 출처의 S 의 전치가 이 항목의 S 이다. 출처의 식 (17)은 S 를 양의 정부호 제곱근과 직교행렬의 곱으로 적고, 그 직교행렬이 만족할 식 (18)을 준다. 이 항목은 출처의 Outline of the Proof 처럼 그 직교행렬을 반대칭행렬의 표준꼴에서 얻는다. 보충 자료의 증명은 반대칭행렬의 제곱을 대각화하는 데서 시작한다. (4)는 보충 자료 SM3절이 라그랑주 쪽과 해밀턴 쪽의 진동수를 견주는 것과 같은 사실이고, 여기서는 두 이차형식의 동시 대각화로 S 를 적어 보인다. (3)의 진동은 출처의 식 (39)이다. 예시 '$n = 1$일 때의 심플렉틱 고윳값'의 식과, 확인 질문 '$S'$이 심플렉틱이면 $V$와 $S'^T V S'$의 심플렉틱 고윳값은 같은가?'의 답의 앞부분은 p.4 의 말들에 있다. 출처의 첫 예는 자유도가 1 인 이차 해밀토니안이 ab > 0 이면 진동수가 √(ab) 인 진동자가 된다고 하며, 반례 '부정부호인 경우'는 ab < 0 인 쪽에 해당한다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, 식 (8.76)–(8.80), pp.245–246"
    checked: original
    note: "출처는 퍼텐셜의 극소점 둘레를 이차식으로 근사한 조화 진동자를, 직교행렬로 만든 심플렉틱 변환으로 서로 독립인 진동자들로 나눈다. (4)와 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 영벡터·영행렬에서 거짓이던 설명 문장과 출처 메모를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $V$는 $2n \times 2n$ [[self-adjoint-map|대칭행렬]]이며 [[positive-definite-matrix|양의 정부호]]이다. $\mathbb{J} = \mathbb{J}_n$과 심플렉틱 행렬은 [[symplectic-matrix|심플렉틱 행렬]]의 것이고, 블록은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]], $\operatorname{diag}$는 [[diagonalizable|대각화 가능]]의 것이다.

1. (윌리엄슨 정리) 실수 $0 < d_1 \le \cdots \le d_n$과 심플렉틱 행렬 $S$가 있어, $D = \operatorname{diag}(d_1, \dots, d_n)$에 대하여
   $$
   S^T V S = \begin{pmatrix} D & O \\ O & D \end{pmatrix}
   $$
   이다.
2. (수의 유일성) $S$가 심플렉틱이고 어떤 실수 $c_1, \dots, c_n$에 대하여 $C = \operatorname{diag}(c_1, \dots, c_n)$일 때 $S^T V S = \begin{pmatrix} C & O \\ O & C \end{pmatrix}$이면, 모든 $c_j$는 양수이고 작은 것부터 늘어놓은 열은 (1)의 $d_1, \dots, d_n$이다. 실수 $d > 0$에 대하여 $d_j = d$인 $j$의 개수는 $\{x \in \mathbb{R}^{2n} : \mathbb{J}V\mathbb{J}Vx = -d^2 x\}$의 차원의 절반이고, $\mathbb{J}V$의 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]은 정확히 $d_j i$와 $-d_j i$ ($1 \le j \le n$)이다. $d_1, \dots, d_n$을 $V$의 **심플렉틱 고윳값**(symplectic eigenvalue)이라 한다.
3. (독립인 진동) $S$와 $d_j$가 (1)의 것이고 $I$가 [[interval|구간]]이라 하자. 곡선 $y : I \to \mathbb{R}^{2n}$의 $j$번째 성분 함수를 $\xi_j$, $(n + j)$번째 성분 함수를 $\eta_j$로 쓰자($1 \le j \le n$). $x = Sy$가 $I$ 위에서 $x' = \mathbb{J}Vx$의 해인 것은 정확히 $y$가 미분가능하고 모든 $j$에서
   $$
   \begin{aligned}
   \xi_j' &= d_j \eta_j, \\
   \eta_j' &= -d_j \xi_j
   \end{aligned}
   $$
   일 때이다. $0 \in I$이면 이런 $y$는
   $$
   \begin{aligned}
   \xi_j(t) &= \xi_j(0)\cos(d_j t) \\
   &\quad + \eta_j(0)\sin(d_j t), \\
   \eta_j(t) &= -\xi_j(0)\sin(d_j t) \\
   &\quad + \eta_j(0)\cos(d_j t)
   \end{aligned}
   $$
   이다. 또 $x = Sy$이면 $\langle Vx, x \rangle = \sum_{j=1}^{n} d_j(\xi_j^2 + \eta_j^2)$이다.
4. (두 블록으로 된 경우) $K$와 $M$이 $n \times n$ 양의 정부호 대칭행렬이고 $V = \begin{pmatrix} K & O \\ O & M^{-1} \end{pmatrix}$이면 $V$는 양의 정부호이고, 모든 $j$에서
   $$
   d_j = \sqrt{\lambda_j(K, M)}
   $$
   이다. $\lambda_j(K, M)$은 [[simultaneous-diagonalization-of-two-quadratic-forms|두 이차형식의 동시 대각화]]의 비의 고윳값이다.
:::

:::english
Let $V$ be a symmetric positive definite $2n \times 2n$ matrix and $\mathbb{J} = \mathbb{J}_n$. (1) There are real numbers $0 < d_1 \le \cdots \le d_n$ and a symplectic matrix $S$ such that $S^TVS$ is the block diagonal matrix with both diagonal blocks equal to $D = \operatorname{diag}(d_1, \dots, d_n)$. (2) If $S$ is symplectic and $S^TVS$ is block diagonal with both blocks equal to $\operatorname{diag}(c_1, \dots, c_n)$, then all $c_j$ are positive and, listed in increasing order, they are $d_1, \dots, d_n$. For $d > 0$ the number of $j$ with $d_j = d$ is half the dimension of $\{x : \mathbb{J}V\mathbb{J}Vx = -d^2x\}$, and the complex roots of the characteristic polynomial of $\mathbb{J}V$ are exactly the numbers $\pm d_ji$. The numbers $d_1, \dots, d_n$ are called the **symplectic eigenvalues** of $V$. (3) Let $S$ and $d_j$ be as in (1), let $I$ be an interval, and let $y : I \to \mathbb{R}^{2n}$ have components $\xi_1, \dots, \xi_n, \eta_1, \dots, \eta_n$. Then $x = Sy$ solves $x' = \mathbb{J}Vx$ on $I$ exactly when $y$ is differentiable with $\xi_j' = d_j\eta_j$ and $\eta_j' = -d_j\xi_j$ for all $j$. If $0 \in I$, such $y$ is given by the cosine and sine formulas displayed above. Moreover $\langle Vx, x\rangle = \sum_{j=1}^n d_j(\xi_j^2 + \eta_j^2)$ for $x = Sy$. (4) If $K$ and $M$ are symmetric positive definite $n \times n$ matrices and $V$ is block diagonal with blocks $K$ and $M^{-1}$, then $V$ is positive definite and $d_j = \sqrt{\lambda_j(K, M)}$ for all $j$, where $\lambda_j(K, M)$ are the eigenvalues of $K$ relative to $M$.
:::

## 직관

양의 정부호 대칭행렬 $V$의 집합 $\{x : \langle Vx, x \rangle \le 1\}$은 $2n$차원의 타원체입니다. 직교행렬로 돌리면 타원체의 축을 좌표축에 맞출 수 있고, 축의 길이는 보통의 고윳값으로 정해집니다. 그런데 직교행렬은 짝지은 좌표 $(q_j, p_j)$의 구조를 망가뜨릴 수 있습니다. 심플렉틱 행렬만 쓰기로 하면 할 수 있는 일이 줄지만, 대신 늘리고 줄이는 일이 어느 정도 허용됩니다. 한 좌표를 늘이면 짝이 되는 좌표를 그만큼 줄여야 합니다.

윌리엄슨 정리는 이렇게 해서 각 $(q_j, p_j)$ 평면에서 타원체의 단면을 원으로 만들 수 있다고 말합니다. $j$번째 원의 반지름의 제곱은 $1/d_j$입니다. $n = 1$이면 타원을 넓이가 같은 원으로 바꾸는 일입니다.

방정식 $x' = \mathbb{J}Vx$의 쪽에서 보면 (3)이 이 정리의 쓸모입니다. 섞여 있던 $2n$개의 식이 둘씩 떨어져 나가고, 각 쌍은 원 위를 일정한 빠르기로 도는 운동입니다. 도는 빠르기가 $d_j$입니다.

## 증명

:::idea
$R = \sqrt{V}$라 하면 $R\mathbb{J}R$은 가역인 반대칭행렬이다. 그 표준꼴을 주는 직교행렬 $Q$를 잡고, $R^{-1}Q$의 $j$번째 열과 $(n + j)$번째 열에 $\sqrt{d_j}$를 곱한 행렬을 $S$로 둔다. 이 배수를 곱해야 $S$가 심플렉틱이 된다.
:::

:::hint
$R^{-1}\mathbb{J}R^{-1} = -(R\mathbb{J}R)^{-1}$이다.
:::

:::hint
(4)에서는 $P^T M P = I_n$이고 $P^T K P$가 대각행렬인 $P$의 열의 길이를 바꾸어 $A$를 만들고, $S = \begin{pmatrix} A & O \\ O & (A^T)^{-1} \end{pmatrix}$을 넣어 본다.
:::

:::proof
$n$개의 수 $c_1, \dots, c_n$으로 만든 $C = \operatorname{diag}(c_1, \dots, c_n)$에 대하여 $[C] = \begin{pmatrix} C & O \\ O & C \end{pmatrix}$로 쓰자. 블록의 곱에 의해 $[C]\mathbb{J} = \begin{pmatrix} O & C \\ -C & O \end{pmatrix} = \mathbb{J}[C]$이고, 이런 두 행렬의 곱은 성분끼리 곱한 수로 만든 것이다.

**(1)** [[positive-semidefinite-square-root|양의 준정부호 제곱근]]의 (1), (4)에 의해 $R = \sqrt{V}$는 $RR = V$인 가역 대칭행렬이다. $A = R\mathbb{J}R$은 가역이고 $A^T = R\mathbb{J}^T R = -A$이다. [[skew-symmetric-normal-form|반대칭행렬의 표준꼴]]의 (4)에 의해 실수 $0 < d_1 \le \cdots \le d_n$과 직교행렬 $Q$가 있어 $D = \operatorname{diag}(d_1, \dots, d_n)$에 대하여 $Q^T A Q = \mathbb{J}[D]$이다. $E = \operatorname{diag}(\sqrt{d_1}, \dots, \sqrt{d_n})$이라 하고 $S = R^{-1}Q[E]$로 두면
$$
\begin{aligned}
S^T V S &= [E]Q^T R^{-1} RR R^{-1} Q[E] \\
&= [E][E] = [D]
\end{aligned}
$$
이다. 또 $A^{-1} = R^{-1}\mathbb{J}^{-1}R^{-1} = -R^{-1}\mathbb{J}R^{-1}$이고 $(Q^T A Q)^{-1} = Q^T A^{-1} Q$이므로
$$
\begin{aligned}
S^T\mathbb{J}S &= [E]Q^T R^{-1}\mathbb{J}R^{-1}Q[E] \\
&= -[E]Q^T A^{-1} Q[E] \\
&= -[E](\mathbb{J}[D])^{-1}[E] \\
&= [E][D]^{-1}\mathbb{J}[E] \\
&= [E][D]^{-1}[E]\,\mathbb{J} = \mathbb{J}
\end{aligned}
$$
이다. 넷째 등호에서 $(\mathbb{J}[D])^{-1} = [D]^{-1}\mathbb{J}^{-1} = -[D]^{-1}\mathbb{J}$를 썼다. 따라서 $S$는 심플렉틱이다.

**(2)** $S^T V S = [C]$라 하자. $S$는 가역이므로 [[quadratic-form|쌍선형 형식과 이차형식]]의 (5)에 의해 $[C]$는 양의 정부호이고 모든 $c_j$는 양수이다. [[symplectic-matrix|심플렉틱 행렬]]의 (2)의 $S\mathbb{J}S^T = \mathbb{J}$에 의해 $\mathbb{J}(S^T)^{-1} = S\mathbb{J}$이므로
$$
\begin{aligned}
\mathbb{J}V &= \mathbb{J}(S^T)^{-1}[C]S^{-1} \\
&= S\,\mathbb{J}[C]\,S^{-1}
\end{aligned}
$$
이다. $B = \mathbb{J}[C]$라 하면 $BB = \mathbb{J}\mathbb{J}[C][C] = -[C][C]$는 $(j, j)$ 성분과 $(n + j, n + j)$ 성분이 $-c_j^2$인 대각행렬이다. 그러므로 $\{y : BBy = -d^2 y\}$의 차원은 $c_j = d$인 $j$의 개수의 두 배이다. $x = Sy$로 두면 $\mathbb{J}V\mathbb{J}Vx = SBBy$이므로, $S$는 이 부분공간을 $\{x : \mathbb{J}V\mathbb{J}Vx = -d^2 x\}$로 옮기고 두 차원은 같다. 뒤의 집합은 $S$와 무관하므로, 모든 $d > 0$에서 $c_j = d$인 $j$의 개수는 $V$만으로 정해지고 (1)의 $S$에서 얻은 개수와 같다.

$\mathbb{J}V$와 $\mathbb{J}[D]$는 닮았으므로 특성다항식이 같다([[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (4)). $\mathbb{J}[D]$는 가역인 반대칭행렬이고, $j$번째 표준기저 벡터를 $u_j$, $(n + j)$번째를 $v_j$로 두면 반대칭행렬의 표준꼴의 (1)의 식을 만족한다. 그 (3)에 의해 복소수 근은 $d_j i$와 $-d_j i$들이다.

**(3)** $S$가 가역이므로 $x = Sy$가 미분가능한 것은 $y$가 미분가능한 것과 같고 $x' = Sy'$이다([[matrix-valued-functions|행렬값 함수]]의 (3)). (2)의 식에서 $C = D$로 두면 $\mathbb{J}VSy = S\,\mathbb{J}[D]y$이므로, $x' = \mathbb{J}Vx$는 $y' = \mathbb{J}[D]y$와 같다. 이것을 성분으로 쓰면 진술의 두 식이다. 진술의 코사인과 사인의 식은 미분해 보면 이 방정식을 만족하고 $t = 0$에서 $(\xi_j(0), \eta_j(0))$이므로, [[constant-coefficient-linear-system|상수계수 선형 연립 방정식]]의 (2)에 의해 하나뿐인 해이다. 끝으로 $\langle VSy, Sy \rangle = \langle S^T V Sy, y \rangle = \langle [D]y, y \rangle$이다.

**(4)** $\langle V(q, p), (q, p) \rangle = \langle Kq, q \rangle + \langle M^{-1}p, p \rangle$이다. $M^{-1}$은 대칭행렬이고 $p = Mz$로 쓰면 $\langle M^{-1}p, p \rangle = \langle Mz, z \rangle$이므로 $V$는 양의 정부호이다. $\lambda_j = \lambda_j(K, M)$이라 하자. 두 이차형식의 동시 대각화의 (5)에 의해 $\lambda_j > 0$이고, 그 (1)에 의해 $P^T M P = I_n$, $P^T K P = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$인 가역행렬 $P$가 있다. $\nu_j = \sqrt{\lambda_j}$라 하고
$$
\begin{aligned}
G &= \operatorname{diag}\Bigl(\frac{1}{\sqrt{\nu_1}}, \dots, \frac{1}{\sqrt{\nu_n}}\Bigr), \\
A &= PG
\end{aligned}
$$
로 두면 $A^T K A = \operatorname{diag}(\lambda_1/\nu_1, \dots, \lambda_n/\nu_n) = \operatorname{diag}(\nu_1, \dots, \nu_n)$이고 $A^T M A = \operatorname{diag}(1/\nu_1, \dots, 1/\nu_n)$이다. 심플렉틱 행렬의 (3)에 의해 $S = \begin{pmatrix} A & O \\ O & (A^T)^{-1} \end{pmatrix}$은 심플렉틱이고, $S^T V S$의 두 대각 블록은 $A^T K A$와
$$
\begin{aligned}
A^{-1}M^{-1}(A^T)^{-1} &= (A^T M A)^{-1} \\
&= \operatorname{diag}(\nu_1, \dots, \nu_n)
\end{aligned}
$$
이다. 따라서 (2)에 의해 $V$의 심플렉틱 고윳값은 $\nu_1 \le \cdots \le \nu_n$이다.
:::

## 예시와 반례

:::example[$n = 1$일 때의 심플렉틱 고윳값]
$V = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$가 양의 정부호이면
$$
\mathbb{J}_1 V = \begin{pmatrix} b & c \\ -a & -b \end{pmatrix}
$$
이고 그 제곱은 $(b^2 - ac)I_2$이므로 $d_1 = \sqrt{ac - b^2} = \sqrt{\det V}$입니다. 예를 들어 $V = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}$이면 $d_1 = 2$이고
$$
S = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix}
$$
로 두면 $\det S = 1$, $S^T V S = 2I_2$입니다. $V$의 보통의 고윳값은 $3 - \sqrt{5}$와 $3 + \sqrt{5}$이고 심플렉틱 고윳값과 다릅니다. 심플렉틱 고윳값이 한 번만 적히는데 대각성분에는 두 번 나오는 것에 주의하십시오.
:::

:::counterexample[양의 준정부호이기만 한 경우]
$V = \operatorname{diag}(0, 1)$이면 어떤 가역행렬 $S$로도 $S^T V S$의 계수는 $1$입니다. $\operatorname{diag}(d, d)$의 계수는 $0$이거나 $2$이므로 (1)의 꼴이 될 수 없습니다. 방정식 $x' = \mathbb{J}_1 Vx$는 $q' = p$, $p' = 0$이고 해 $q(t) = q(0) + p(0)t$는 $p(0) \ne 0$이면 진동하지 않고 멀어집니다.
:::

:::counterexample[부정부호인 경우]
$V = \operatorname{diag}(1, -1)$이면 $x' = \mathbb{J}_1 Vx$는 $q' = -p$, $p' = -q$이고 $q(t) = \exp(t)$, $p(t) = -\exp(t)$가 해입니다. $\mathbb{J}_1 V$의 고윳값은 실수 $1$과 $-1$입니다. $V$가 가역이어도 양의 정부호가 아니면 (3)의 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$K$, $M$이 양수 $k$, $m$이고 $V = \operatorname{diag}(k, 1/m)$이면 심플렉틱 고윳값은 무엇인가?]
(4)에 의해 $\sqrt{k/m}$입니다. $n = 1$의 식 $\sqrt{\det V}$로 구해도 같습니다. 용수철 상수가 $k$이고 질량이 $m$인 진동자의 식 $q' = p/m$, $p' = -kq$에서 (3)의 도는 빠르기가 이 수입니다.
:::

:::check[$S'$이 심플렉틱이면 $V$와 $S'^T V S'$의 심플렉틱 고윳값은 같은가?]
같습니다. $S^T V S$가 (1)의 꼴이면 $S'^{-1}S$도 심플렉틱이고 $(S'^{-1}S)^T(S'^T V S')(S'^{-1}S) = S^T V S$이므로 (2)를 쓰면 됩니다. $S'$이 가역이기만 할 때는 성립하지 않을 수 있습니다. $n = 1$에서 $V = I_2$, $S' = 2I_2$이면 $d_1$이 $1$에서 $4$로 바뀝니다.
:::
