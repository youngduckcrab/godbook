---
title: 제어기 표준형과 아커만 공식
title_en: Controller canonical form and Ackermann's formula
aliases: [제어기 표준형, 제어가능 표준형, 브루놉스키 표준형, 아커만 공식, 입력이 하나인 계의 극배치, controller canonical form, controllable canonical form, Brunovsky normal form, Ackermann's formula]
kind: theorem
field: control-theory
msc: ["93B10", "93B55"]
level: undergrad
summary: 입력이 하나인 제어가능한 계는 좌표를 알맞게 바꾸면 고계 미분방정식 하나와 같은 꼴이 되고, 그 좌표변환은 하나뿐이다. 이 꼴에서는 되먹임이 특성다항식의 계수를 하나씩 옮기므로 원하는 특성다항식을 주는 이득이 정확히 하나 있고, 그 이득을 원래의 좌표에서 바로 적는 공식이 있다.
requires: [linear-control-system, state-feedback, kalman-rank-condition, standard-basis, companion-matrix, mathematical-induction, cayley-hamilton-theorem, rank-of-a-matrix, determinant-product-and-transpose-over-a-commutative-ring, polynomial-of-linear-map-over-a-field]
proof: full
sources:
  - ref: trelat-control-in-finite-and-infinite-dimension
    loc: "1.1.1절, Theorem 2와 증명 (p.13–14), 3.1.2절, Theorem 17의 증명에서 입력이 하나인 경우 (p.60), Remark 29 (p.61)"
    checked: original
    note: "(1)의 존재와 (2)의 존재는 출처의 증명을 따른다. 출처도 기저가 있다면 마지막 벡터가 상수배를 빼고 B여야 한다고 적는다. 아커만 공식은 Remark 29에 이름만 나온다."
  - ref: nguyen-control-theory-finite-dimensional
    loc: "7절, Lemma 7.2 (p.25), Corollary 7.1, Definition 7.2, Lemma 7.3, Proposition 7.1 (p.26)"
    checked: original
    note: "출처는 제어가능성 행렬을 좌표변환으로 써서 먼저 전치한 꼴의 표준형에 닿고, 특성다항식이 같은 두 제어가능한 쌍이 닮았다는 Corollary 7.1 로 이 항목의 표준형을 얻는다."
  - ref: basar-meyn-perkins-control-system-theory
    loc: "7.1절, 식 (7.4)와 그 앞뒤 (p.124)"
    checked: original
    note: "출처는 표준형에서 폐루프의 특성다항식을 읽고, 좌표변환을 두 제어가능성 행렬의 곱으로 적는다. 되먹임의 부호는 이 항목과 반대이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수, $A$는 $n \times n$ 행렬, $b$는 $n \times 1$ 행렬이고, $b$를 $\mathbb{R}^n$의 벡터로도 본다. $(A, b)$는 입력이 하나인 [[linear-control-system|선형 제어계]]이다. 되먹임 이득은 [[state-feedback|상태 되먹임]]의 것으로 여기서는 $1 \times n$ 행렬이고, $\mathcal{K}(A, b)$는 [[kalman-rank-condition|칼만의 계수 조건]]의 $n \times n$ 제어가능성 행렬이다. $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]]이고 $p_M = \det(XI_n - M)$이다. $f = p_A$라 하고
$$
\begin{aligned}
f &= X^n + a_{n-1}X^{n-1} \\
&\quad + \cdots + a_1X + a_0
\end{aligned}
$$
이라 쓴다. $C_f$는 $f$의 [[companion-matrix|동반행렬]]이다. 쌍 $(C_f, e_n)$을 $(A, b)$의 **제어기 표준형**(controller canonical form)이라 한다.

다음이 성립한다.

1. (표준형) $(A, b)$가 제어가능하면 $P^{-1}AP = C_f$이고 $P^{-1}b = e_n$인 가역행렬 $P$가 정확히 하나 있다. 그 열을 차례로 $t_1, \dots, t_n$이라 하면
   $$
   \begin{aligned}
   t_n &= b, \\
   t_{k-1} &= At_k + a_{k-1}b
   \end{aligned}
   $$
   이다($2 \le k \le n$). 거꾸로 이런 $P$가 있으면 $(A, b)$는 제어가능하다.
2. (원하는 특성다항식) $(A, b)$가 제어가능하고 $g = X^n + g_{n-1}X^{n-1} + \cdots + g_0$이 차수가 $n$인 모닉 실계수 다항식이면, $p_{A+bk} = g$인 $1 \times n$ 행렬 $k$가 정확히 하나 있다. (1)의 $P$에 대하여
   $$
   \begin{aligned}
   k &= k'P^{-1}, \\
   k'_j &= a_{j-1} - g_{j-1}
   \end{aligned}
   $$
   이다($1 \le j \le n$이고 $k'_j$는 $1 \times n$ 행렬 $k'$의 $j$번째 성분이다).
3. (아커만 공식) (2)에서 $\rho$가 $\mathcal{K}(A, b)^{-1}$의 마지막 행, 곧 $1 \times n$ 행렬이면
   $$
   k = -\rho\, g(A)
   $$
   이다.
:::

:::english
Let $A$ be a real $n \times n$ matrix and $b$ a real $n \times 1$ matrix, let $f = p_A = X^n + a_{n-1}X^{n-1} + \cdots + a_0$ be the monic characteristic polynomial, and let $C_f$ be its companion matrix. The pair $(C_f, e_n)$ is the **controller canonical form** of $(A, b)$.

1. (Canonical form) If $(A, b)$ is controllable, there is exactly one invertible $P$ with $P^{-1}AP = C_f$ and $P^{-1}b = e_n$. Its columns are $t_n = b$ and $t_{k-1} = At_k + a_{k-1}b$ for $2 \le k \le n$. Conversely, if such a $P$ exists, $(A, b)$ is controllable.
2. (Prescribed characteristic polynomial) If $(A, b)$ is controllable and $g = X^n + g_{n-1}X^{n-1} + \cdots + g_0$ is a real monic polynomial of degree $n$, there is exactly one $1 \times n$ matrix $k$ with $p_{A+bk} = g$, namely $k = k'P^{-1}$ with $k' = (a_0 - g_0, \dots, a_{n-1} - g_{n-1})$ and $P$ as in (1).
3. (Ackermann's formula) In (2), $k = -\rho\, g(A)$, where $\rho$ is the last row of $\mathcal{K}(A, b)^{-1}$.
:::

## 직관

음향 기기의 조절판에 손잡이가 여러 개 있는데 하나를 돌릴 때마다 저음과 고음이 함께 바뀐다면 원하는 소리를 맞추기 어렵습니다. 손잡이 하나가 소리의 성질 하나만 바꾸도록 배선을 다시 하면 일이 쉬워집니다. 제어기 표준형이 그런 배선입니다. 이 좌표에서는 되먹임의 $j$번째 성분이 특성다항식의 계수 하나만 바꿉니다.

새 좌표에서 방정식은 $z_1' = z_2$, $z_2' = z_3$, …이고 마지막 줄에만 입력이 나옵니다. 곧 $z_1$이 $n$계 방정식
$$
\begin{aligned}
&z_1^{(n)} + a_{n-1}z_1^{(n-1)} \\
&\quad + \cdots + a_0z_1 = u
\end{aligned}
$$
을 푸는 것과 같습니다. 입력이 하나이고 제어가능한 계는 모두 이런 방정식 하나를 좌표만 바꾸어 쓴 것입니다. $u$에 $z_1$과 그 도함수의 일차결합을 넣으면 왼쪽의 계수가 그만큼 바뀝니다.

(3)은 표준형을 거치지 않고 이득을 적습니다. $\mathcal{K}(A, b)$의 역행렬의 마지막 행과 $g(A)$만 계산하면 됩니다.

## 증명

:::idea
$P^{-1}b = e_n$과 $AP = PC_f$를 열마다 적으면 $P$의 열이 뒤에서부터 하나씩 정해진다. 마지막으로 남는 조건 $At_1 = -a_0b$는 케일리–해밀턴 정리이다. (3)에서는 표준형의 첫째 좌표를 읽는 행이 바로 $\rho P$임을 본다.
:::

:::hint
$C_f$의 $k$번째 열은 무엇인가? $AP = PC_f$의 $k$번째 열을 적어 보라.
:::

:::proof
"칼만 (n)"은 [[kalman-rank-condition|칼만의 계수 조건]]의 번호, "동반 (n)"은 [[companion-matrix|체 위의 동반행렬]]의 번호이다.

**(1)** $P$가 열이 $t_1, \dots, t_n$인 $n \times n$ 행렬이라 하자. $Pe_n = b$는 $t_n = b$라는 뜻이다. 동반 (1)에 의해 $C_fe_1 = -a_0e_n$이고 $2 \le k \le n$이면 $C_fe_k = e_{k-1} - a_{k-1}e_n$이다. 그래서 $t_n = b$일 때 $AP = PC_f$는 다음 둘이 성립한다는 것과 같다.
$$
\begin{aligned}
At_1 &= -a_0b, \\
At_k &= t_{k-1} - a_{k-1}b \quad (2 \le k \le n)
\end{aligned}
$$
가역인 $P$가 두 조건을 만족하면 $t_n = b$와 둘째 식이 $t_n, t_{n-1}, \dots, t_1$을 차례로 정하므로 $P$는 많아야 하나이고 열은 진술의 식을 따른다.

있음을 보이자. $t_n = b$, $t_{k-1} = At_k + a_{k-1}b$로 $t_n, \dots, t_1$을 정한다. $j$에 대한 [[mathematical-induction|귀납법]]으로 $0 \le j \le n - 1$에서
$$
\begin{aligned}
t_{n-j} &= A^jb + a_{n-1}A^{j-1}b \\
&\quad + \cdots + a_{n-j}b
\end{aligned}
$$
이다($j = 0$이면 $t_n = b$이다). $j = n - 1$의 식에 $A$를 곱하고 $a_0b$를 더하면 $At_1 + a_0b = f(A)b$이다. $f$는 특성다항식의 $(-1)^n$배이므로 [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (1)에 의해 $f(A) = O$이고 $At_1 = -a_0b$이다. 또 위의 식에서 $j$에 대한 귀납법으로 $A^jb$는 $t_n, \dots, t_{n-j}$의 일차결합이다. $(A, b)$가 제어가능하면 칼만 (2)에 의해 $b, Ab, \dots, A^{n-1}b$가 $\mathbb{R}^n$을 생성하므로 $t_1, \dots, t_n$도 $\mathbb{R}^n$을 생성하고, [[rank-of-a-matrix|행렬의 계수]]의 (3)과 (5)에 의해 $P$는 가역이다. $AP = PC_f$에서 $P^{-1}AP = C_f$를 얻는다.

거꾸로 이런 $P$가 있다고 하자. 동반 (5)에 의해 $e_n, C_fe_n, \dots, C_f^{\,n-1}e_n$은 $\mathbb{R}^n$의 기저이므로 $\mathcal{K}(C_f, e_n)$의 계수는 $n$이다. 칼만 (2)에 의해 $(C_f, e_n)$은 제어가능하고, 칼만 (3)에 의해 $(A, b)$도 제어가능하다.

**(2)** $k$가 $1 \times n$ 행렬이고 $k' = kP$라 하자. $P$는 가역이므로 $k$와 $k'$은 서로를 정한다. 상태 되먹임의 (3)에 의해 $P^{-1}(A + bk)P = C_f + e_nk'$이다. $e_nk'$은 마지막 행이 $k'$이고 나머지 행이 $0$인 행렬이므로, $k'$의 $j$번째 성분 $k'_j$에 대하여
$$
\begin{aligned}
h &= X^n + (a_{n-1} - k'_n)X^{n-1} \\
&\quad + \cdots + (a_0 - k'_1)
\end{aligned}
$$
로 두면 $C_f + e_nk' = C_h$이다. [[determinant-product-and-transpose-over-a-commutative-ring|가환환 위의 행렬식의 곱과 전치]]의 (6)과 동반 (2)에 의해 $p_{A+bk} = p_{C_h} = h$이다. $h = g$인 것은 정확히 $1 \le j \le n$인 모든 $j$에서 $k'_j = a_{j-1} - g_{j-1}$일 때이므로, 그런 $k$는 정확히 하나이고 진술의 식과 같다.

**(3)** 칼만 (2)와 행렬의 계수의 (5)에 의해 $\mathcal{K}(A, b)$는 가역이다. $1 \le i \le n$일 때 $\varepsilon_i$를 $i$번째 성분이 $1$이고 나머지가 $0$인 $1 \times n$ 행렬이라 하자. $\rho = \varepsilon_n\mathcal{K}(A, b)^{-1}$이다. $i < n$이면 $C_f$의 $i$번째 행은 $\varepsilon_{i+1}$이므로 $\varepsilon_iC_f = \varepsilon_{i+1}$이고, 따라서
$$
\varepsilon_1C_f^{\,j} = \varepsilon_{j+1} \quad (0 \le j \le n - 1)
$$
이다. 이 식의 양쪽에 $e_n$을 곱하면 $j < n - 1$일 때 $0$, $j = n - 1$일 때 $1$이므로 $\varepsilon_1\mathcal{K}(C_f, e_n) = \varepsilon_n$이다. 칼만 (3)에 의해 $\mathcal{K}(A, b) = P\mathcal{K}(C_f, e_n)$이므로
$$
\begin{aligned}
\rho P &= \varepsilon_n\mathcal{K}(C_f, e_n)^{-1} \\
&= \varepsilon_1
\end{aligned}
$$
이다. $P^{-1}g(A)P = g(C_f)$이고([[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (8)의 (iii)) 동반 (4)에 의해 $f(C_f) = O$이므로
$$
\begin{aligned}
&-\rho\,g(A)P = -\rho P\,g(C_f) \\
&\quad = -\varepsilon_1\bigl(g(C_f) - f(C_f)\bigr) \\
&\quad = \sum_{j=0}^{n-1} (a_j - g_j)\,\varepsilon_1C_f^{\,j} \\
&\quad = \sum_{j=0}^{n-1} (a_j - g_j)\,\varepsilon_{j+1} = k'
\end{aligned}
$$
이다. 셋째 줄에서 $X^n$의 항은 지워졌다. 오른쪽에 $P^{-1}$을 곱하면 $-\rho\,g(A) = k'P^{-1} = k$이다.
:::

## 예시와 반례

:::example[두 방법으로 이득 구하기]
$A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, $b = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이고 $g = (X + 1)^2 = X^2 + 2X + 1$이라 합시다. $f = (X - 1)(X - 2) = X^2 - 3X + 2$이므로 $t_2 = b = (0, 1)$이고 $t_1 = Ab - 3b = (1, -1)$입니다. $P$는 열이 $t_1$, $t_2$인 행렬이고
$$
\begin{aligned}
P^{-1} &= \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}, \\
k' &= \begin{pmatrix} 2 - 1 & -3 - 2 \end{pmatrix} \\
&= \begin{pmatrix} 1 & -5 \end{pmatrix}, \\
k &= k'P^{-1} = \begin{pmatrix} -4 & -5 \end{pmatrix}
\end{aligned}
$$
입니다. 아커만 공식으로는 $\mathcal{K}(A, b) = \begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$의 역행렬의 마지막 행이 $\rho = \begin{pmatrix} 1 & 0 \end{pmatrix}$이고
$$
g(A) = (A + I_2)^2 = \begin{pmatrix} 4 & 5 \\ 0 & 9 \end{pmatrix}
$$
이므로 $-\rho\,g(A) = \begin{pmatrix} -4 & -5 \end{pmatrix}$입니다. 두 답이 같습니다. $A + bk = \begin{pmatrix} 1 & 1 \\ -4 & -3 \end{pmatrix}$의 대각합은 $-2$, 행렬식은 $1$이므로 다항식은 $g$입니다.
:::

:::example[상태가 하나인 계]
$n = 1$이고 $A = (a)$, $b \ne 0$이면 $f = X - a$, $P = (b)$입니다. $g = X + g_0$이면 $k = -(a + g_0)/b$입니다. $a + g_0 \ne 0$이면 $|b|$가 작을수록 큰 이득이 듭니다.
:::

:::counterexample[제어가능하지 않으면 표준형이 없다]
$A = I_2$이면 $b$가 무엇이든 $b$와 $Ab$가 같아 제어가능하지 않습니다. $p_{I_2} = (X - 1)^2$의 동반행렬은 $\begin{pmatrix} 0 & 1 \\ -1 & 2 \end{pmatrix}$이고, $P^{-1}I_2P = I_2$이므로 $I_2$는 이 행렬과 닮지 않았습니다. 특성다항식이 같다고 두 행렬이 닮은 것은 아닙니다.
:::

## 확인 질문

:::check[입력이 둘 이상이면 (2)의 "정확히 하나"는 어떻게 되는가?]
하나가 아닐 수 있습니다. $A = O$, $B = I_2$이면 $A + BK = K$이므로, 특성다항식이 $X^2$인 $2 \times 2$ 행렬은 모두 답입니다. $O$도 되고 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$도 됩니다.
:::

:::check[$g = f$이면 (2)와 (3)의 $k$는 무엇인가?]
$k' = 0$이므로 $k = 0$입니다. 아커만 공식에서는 $g(A) = f(A) = O$이므로 역시 $0$입니다. 이미 원하는 다항식이면 되먹임이 필요 없고, 하나뿐이므로 다른 답도 없습니다.
:::
