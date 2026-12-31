---
title: 전달함수
title_en: Transfer Functions
aliases: [전달행렬, 전달함수 행렬, 상태공간 실현, transfer function, transfer matrix, state space realization]
kind: theorem
field: control-theory
msc: ["93B15", "93C05", "15A54"]
level: undergrad
summary: 출력이 있는 선형 제어계에 유리함수를 성분으로 갖는 행렬 C(XI − A)⁻¹B를 대응시킨다. 좌표를 바꾸어도 이 행렬은 그대로이고, 분자의 차수가 분모보다 작은 유리함수의 행렬은 모두 이렇게 얻어진다.
requires: [controllable-decomposition, controller-canonical-form, companion-matrix, field-of-fractions, field-of-fractions-examples, adjugate-over-a-commutative-ring, determinant-product-and-transpose-over-a-commutative-ring, degree-of-a-polynomial, evaluation-homomorphism, matrix-over-a-ring, linear-control-system]
proof: full
sources:
  - ref: basar-meyn-perkins-control-system-theory
    loc: "1.6절 Transfer Functions & State Space Models, pp.10–13; 3.1절 LTI state space models, p.48; 6.6절 Realization of MIMO transfer functions, pp.115–117; 7.5절 Exercise 7.5.6, p.137; 8.2절 Transfer function approach, p.151"
    checked: original
    note: "출처는 라플라스 변환으로 전달함수를 정한다. 이 항목은 변환을 쓰지 않고 유리함수를 성분으로 갖는 행렬로 정한다. 출처의 입력이 출력에 바로 더해지는 항 D는 두지 않는다. (3)의 실현은 p.13의 제어가능 표준형과 같은 세 행렬이다. 입력과 출력이 둘씩인 경우에 출처는 부분분수로 차수 3의 실현을 만들고, (4)는 성분마다의 실현을 이어 붙인다. p.151은 제어기 G를 되먹임한 계의 분모를 다항식 a·d + b·n으로 적는데, G = 1이면 (5)의 다항식이다. Exercise 7.5.6은 출력을 되먹임한 계의 행렬 A − BHC를 다룬다. (5)의 등식은 이 사이트에서 블록행렬의 행렬식으로 증명한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$, $m$, $p$는 자연수이고 $A$는 $n \times n$, $B$는 $n \times m$, $C$는 $p \times n$ 실행렬이다. 상태의 방정식이 $x' = Ax + Bu$이고 출력이 $y = Cx$인 계를 $(A, B, C)$로 쓰고, $n$을 그 **차수**(order)라 한다. $p_A = \det(XI_n - A)$는 [[controllable-decomposition|제어가능한 부분의 분해]]의 모닉 다항식이다.

**유리함수와 진분수식.** $\mathbb{R}(X)$는 다항식환 $\mathbb{R}[X]$의 [[field-of-fractions|분수체]]이고, 그 원소를 유리함수라 하며 $N/D$로 쓴다($N, D \in \mathbb{R}[X]$, $D \ne 0$). $N = 0$이거나 $\deg N < \deg D$일 때 $N/D$를 **진분수식**(strictly proper rational function)이라 한다. 이것은 분자와 분모를 어떻게 잡든 같다.

**값.** $s \in \mathbb{C}$이고 $g \in \mathbb{R}(X)$라 하자. $g = N/D$이고 $D(s) \ne 0$인 $N$, $D$가 있으면 $g$가 $s$에서 **값을 갖는다**고 하고 $g(s) = N(s)/D(s)$로 쓴다. 이 값도 $N$, $D$를 어떻게 잡든 같다.

**전달함수.** $XI_n - A$는 $\mathbb{R}(X)$ 위에서 가역이다.
$$
\begin{aligned}
G_{A,B,C} &= C(XI_n - A)^{-1}B \\
&= \frac{1}{p_A}\,C\operatorname{adj}(XI_n - A)B
\end{aligned}
$$
를 $(A, B, C)$의 **전달함수**(transfer function)라 한다. 성분이 $\mathbb{R}(X)$에 드는 $p \times m$ 행렬이고, 모든 성분은 진분수식이다. $G_{A,B,C} = G$일 때 $(A, B, C)$를 $G$의 **상태공간 실현**(state space realization)이라 한다.

다음이 성립한다.

1. (좌표변환) $P$가 가역인 $n \times n$ 실행렬이면 $(P^{-1}AP, P^{-1}B, CP)$의 전달함수는 $(A, B, C)$의 전달함수와 같다.
2. (복소수에서의 값) $p_A(s) \ne 0$인 모든 $s \in \mathbb{C}$에서 $G_{A,B,C}$의 모든 성분은 값을 갖고, $G_{A,B,C}(s) = C(sI_n - A)^{-1}B$이다. 또 $s \in \mathbb{C}$에서 값을 갖는 두 유리함수의 합과 곱은 $s$에서 값을 갖고, 그 값은 두 값의 합과 곱이다.
3. (유리함수 하나의 실현) $D = X^n + a_{n-1}X^{n-1} + \cdots + a_0$과 $N = N_0 + N_1X + \cdots + N_{n-1}X^{n-1}$이 실계수 다항식이라 하자. $C_D$가 $D$의 [[companion-matrix|동반행렬]]이고 $c = \begin{pmatrix} N_0 & N_1 & \cdots & N_{n-1} \end{pmatrix}$이면 $(C_D, e_n, c)$의 전달함수는 $N/D$이고 $p_{C_D} = D$이다.
4. (모든 진분수식의 실현) 성분이 모두 진분수식인 $p \times m$ 행렬은 상태공간 실현을 갖는다.
5. (출력을 되돌린 계) $m = p = 1$이고 $B = b$, $C = c$라 하자. 그러면 $\mathbb{R}(X)$에서
   $$
   p_{A-bc} = p_A\,(1 + G_{A,b,c})
   $$
   이다. $N = c\operatorname{adj}(XI_n - A)b$로 두면 $p_{A-bc} = p_A + N$이다. $A - bc$는 $u = -y + v$로 되먹임한 계의 행렬이다.
:::

:::english
Let $A$, $B$, $C$ be real matrices of sizes $n \times n$, $n \times m$, $p \times n$. We write $(A, B, C)$ for the system $x' = Ax + Bu$, $y = Cx$ and call $n$ its **order**. Let $p_A = \det(XI_n - A)$.

$\mathbb{R}(X)$ is the field of fractions of $\mathbb{R}[X]$. An element $N/D$ is **strictly proper** if $N = 0$ or $\deg N < \deg D$. An element $g$ **has a value** at $s \in \mathbb{C}$ if $g = N/D$ for some $N, D$ with $D(s) \ne 0$, and then $g(s) = N(s)/D(s)$. Neither notion depends on the choice of $N$ and $D$.

$XI_n - A$ is invertible over $\mathbb{R}(X)$. The $p \times m$ matrix $G_{A,B,C} = C(XI_n - A)^{-1}B = p_A^{-1}\,C\operatorname{adj}(XI_n - A)B$ is the **transfer function** of $(A, B, C)$; all its entries are strictly proper. If $G_{A,B,C} = G$, then $(A, B, C)$ is a **state space realization** of $G$.

1. For invertible real $P$, the system $(P^{-1}AP, P^{-1}B, CP)$ has the same transfer function as $(A, B, C)$.
2. If $s \in \mathbb{C}$ and $p_A(s) \ne 0$, every entry of $G_{A,B,C}$ has a value at $s$ and $G_{A,B,C}(s) = C(sI_n - A)^{-1}B$. Sums and products of rational functions having values at $s$ have values at $s$, namely the sums and products of the values.
3. Let $D = X^n + a_{n-1}X^{n-1} + \cdots + a_0$ and $N = N_0 + \cdots + N_{n-1}X^{n-1}$ be real polynomials, $C_D$ the companion matrix of $D$ and $c$ the row $(N_0, \dots, N_{n-1})$. Then $(C_D, e_n, c)$ has transfer function $N/D$, and $p_{C_D} = D$.
4. Every $p \times m$ matrix with strictly proper entries has a state space realization.
5. Let $m = p = 1$, $B = b$, $C = c$. Then $p_{A-bc} = p_A(1 + G_{A,b,c})$ in $\mathbb{R}(X)$. With $N = c\operatorname{adj}(XI_n - A)b$ this reads $p_{A-bc} = p_A + N$. The matrix $A - bc$ belongs to the feedback $u = -y + v$.
:::

## 직관

상태를 모르는 상자가 있고 입력을 넣으면 출력이 나온다고 합시다. 안의 상태를 어떤 좌표로 적었는지는 밖에서 알 수 없습니다. 전달함수는 밖에서 볼 수 있는 것만 남긴 기록입니다. (1)은 좌표를 바꾸어도 이 기록이 그대로라는 말입니다.

모양이 왜 이런지는 지수함수 꼴의 입력을 넣어 보면 알 수 있습니다. 입력을 $e^{st}w$로 넣고 출력도 같은 빠르기로 변하는 해 $x = e^{st}\xi$를 찾으면 $s\xi = A\xi + Bw$, 곧 $\xi = (sI_n - A)^{-1}Bw$이고 출력은 $e^{st}C(sI_n - A)^{-1}Bw$입니다. 입력이 $C(sI_n - A)^{-1}B$배가 되어 나온 셈입니다. 이 배수를 $s$마다 적은 것이 전달함수의 값입니다.

이 항목에서는 $s$에 수를 넣기 전에 문자 $X$로 계산합니다. 그러면 $s$가 고윳값일 때 분모가 $0$이 되는 일을 걱정하지 않고 분수의 등식을 다룰 수 있습니다.

## 증명

:::idea
수반행렬 공식으로 분모가 $p_A$ 하나라는 것과 분자의 차수를 읽는다. (3)은 벡터 $(1, X, \dots, X^{n-1})$에 $XI_n - C_D$를 곱해 본다.
:::

:::hint
(5)는 $\begin{pmatrix} XI_n - A & -b \\ c & 1 \end{pmatrix}$의 행렬식을 두 가지로 계산하십시오.
:::

:::proof
**정의의 확인.** $N/D = N'/D'$이면 $ND' = N'D$이다. $N = 0$은 $N' = 0$과 같고, $N \ne 0$이면 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\deg N - \deg D = \deg N' - \deg D'$이다. 따라서 진분수식이라는 것은 표현과 상관없다. $D(s) \ne 0$이고 $D'(s) \ne 0$이면 $N(s)D'(s) = N'(s)D(s)$이므로 $N(s)/D(s) = N'(s)/D'(s)$이다. $N/D$와 $N'/D'$이 진분수식이면 합 $(ND' + N'D)/(DD')$과 곱 $NN'/(DD')$도 진분수식이고, 실수배도 그렇다. 두 표현의 분모가 $s$에서 $0$이 아니면 $DD'$도 그러하므로 (2)의 뒤 문장을 얻는다.

$p_A$는 모닉이므로 $0$이 아니다. 따라서 $XI_n - A$는 체 $\mathbb{R}(X)$ 위에서 가역이고 역행렬은 $p_A^{-1}\operatorname{adj}(XI_n - A)$이다([[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (3)). $\operatorname{adj}(XI_n - A)$의 성분은 $n = 1$이면 $1$이고, $n \ge 2$이면 부호를 붙인 $(n-1) \times (n-1)$ 소행렬식이다. 소행렬의 성분은 $0$이거나 차수가 $1$ 이하이므로 소행렬식은 $0$이거나 차수가 $n - 1$ 이하이다. $p_A$의 차수가 $n$이므로 $G_{A,B,C}$의 성분은 진분수식이다.

**(1)** $XI_n - P^{-1}AP = P^{-1}(XI_n - A)P$이므로 그 역행렬은 $P^{-1}(XI_n - A)^{-1}P$이다. 왼쪽에 $CP$, 오른쪽에 $P^{-1}B$를 곱하면 $P$와 $P^{-1}$이 지워진다.

**(2)** 분모를 $p_A$로 잡으면 $p_A(s) \ne 0$이므로 값을 갖는다. $X$에 $s$를 대입하는 것은 환 준동형이므로 $\operatorname{adj}(XI_n - A)$는 $\operatorname{adj}(sI_n - A)$로 간다(수반행렬과 가역성의 (2)). 따라서 값은 $C\operatorname{adj}(sI_n - A)B/\det(sI_n - A) = C(sI_n - A)^{-1}B$이다.

**(3)** 동반행렬의 (2)에 의해 $p_{C_D} = D$이다. $v = (1, X, \dots, X^{n-1})$로 두자. $j < n$이면 $(XI_n - C_D)v$의 $j$번째 성분은 $X \cdot X^{j-1} - X^j = 0$이고, $n$번째 성분은 $X \cdot X^{n-1} + a_0 + a_1X + \cdots + a_{n-1}X^{n-1} = D$이다. 곧 $(XI_n - C_D)v = De_n$이고 $(XI_n - C_D)^{-1}e_n = D^{-1}v$이다. 따라서 전달함수는 $D^{-1}cv = N/D$이다.

**(4)** $G$의 $(i, j)$ 성분을 $g_{i,j}$라 하자. $g_{i,j}$를 모닉인 분모로 쓰면 진분수식이므로 (3)에 의해 실현 $(A_{i,j}, b_{i,j}, c_{i,j})$가 있다. $g_{i,j} = 0$이면 $0/X$로 쓴다. 쌍 $(i, j)$를 한 줄로 늘어놓고 $A_{i,j}$를 대각선에 놓은 블록대각행렬을 $A$라 하자. $B$는 $(i, j)$번째 블록행이 $b_{i,j}e_j^T$이고 $C$는 $(i, j)$번째 블록열이 $e_ic_{i,j}$이게 둔다. 여기서 $e_j \in \mathbb{R}^m$, $e_i \in \mathbb{R}^p$이다. $XI - A$의 역행렬은 $XI - A_{i,j}$의 역행렬을 대각선에 놓은 것이므로 전달함수는 $\sum_{i,j}e_i\,g_{i,j}\,e_j^T = G$이다.

**(5)** $\mathbb{R}(X)$ 위의 $(n + 1) \times (n + 1)$ 행렬
$$
M = \begin{pmatrix} XI_n - A & -b \\ c & 1 \end{pmatrix}
$$
을 생각하자. 왼쪽에 $\begin{pmatrix} I_n & b \\ O & 1 \end{pmatrix}$을 곱하면 $\begin{pmatrix} XI_n - A + bc & O \\ c & 1 \end{pmatrix}$이 되고, 왼쪽에 $\begin{pmatrix} I_n & O \\ -c(XI_n - A)^{-1} & 1 \end{pmatrix}$을 곱하면 $\begin{pmatrix} XI_n - A & -b \\ O & 1 + G_{A,b,c} \end{pmatrix}$이 된다. 곱한 두 행렬의 행렬식은 $1$이므로 [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6), (8)에 의해 $\det M = p_{A-bc}$이고 $\det M = p_A(1 + G_{A,b,c})$이다. $p_AG_{A,b,c} = N$이므로 $p_{A-bc} = p_A + N$이다. $u = -cx + v$를 $x' = Ax + bu$에 넣으면 $x' = (A - bc)x + bv$이다.
:::

## 예시와 반례

:::example[힘을 넣고 자리를 재는 수레]
$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, $b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $c = \begin{pmatrix} 1 & 0 \end{pmatrix}$이면 $p_A = X^2$이고 전달함수는 $1/X^2$입니다. (5)에 의해 $u = -y + v$로 되먹임하면 $p_{A-bc} = X^2 + 1$입니다. 근이 $\pm i$이므로 수레는 멈추지 않고 진동합니다. 자리만 되먹이면 이득을 바꾸어 $X^2 + k$로 만들 수 있을 뿐이어서 수레를 세우지 못합니다.
:::

:::counterexample[서로 다른 계가 같은 전달함수를 갖는 경우]
$(A, b, c) = \bigl(\operatorname{diag}(-1, 1), \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \begin{pmatrix} 1 & 1 \end{pmatrix}\bigr)$의 전달함수는 $1/(X + 1)$이고, 차수가 $1$인 계 $(-1, 1, 1)$의 전달함수도 같습니다. 두 계는 차수가 달라 좌표변환으로 옮겨지지 않습니다. 앞의 계에는 고윳값 $1$이 있지만 전달함수에는 보이지 않습니다. 입력이 그 성분에 닿지 않기 때문입니다.
:::

## 확인 질문

:::check[$C = O$이면 전달함수는 무엇이고, 그것은 진분수식인가?]
영행렬입니다. $0$은 정의에 따라 진분수식입니다.
:::

:::check[$\dfrac{X + 3}{X^2 + 3X + 2}$의 실현을 하나 쓰면?]
(3)에서 $a_0 = 2$, $a_1 = 3$, $N_0 = 3$, $N_1 = 1$이므로 $A = \begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix}$, $b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$, $c = \begin{pmatrix} 3 & 1 \end{pmatrix}$입니다.
:::
