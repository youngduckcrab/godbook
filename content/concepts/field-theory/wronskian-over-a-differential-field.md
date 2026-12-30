---
title: 미분체의 론스키안
title_en: The Wronskian over a Differential Field
aliases: [론스키 행렬식, 미분체 위의 선형 미분방정식, 해공간의 차원, 기본해 행렬, Wronskian, Wronskian determinant, linear differential equation over a differential field, fundamental solution matrix]
kind: theorem
field: field-theory
msc: ["12H05", "34A30"]
level: undergrad
summary: 미분체의 원소들이 미분 상수 위에서 일차종속인 것은 정확히 론스키안이 0 일 때이다. 미분체 위의 선형 미분방정식의 해들은 상수 위에서 일차독립이면 미분체 위에서도 일차독립이고, 해 공간의 차원은 방정식의 크기를 넘지 않는다.
requires: [derivation-of-a-ring, differential-constants, span-and-independence-over-a-field, dimension-over-a-field, basis-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, trace-over-a-field, wronskian, derivations-on-a-rational-function-field]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.2절 What is a Linear Differential Equation?, Definition 1.2.4, pp.3–4; Lemma 1.2.11, p.8; Corollary 1.2.12, p.8; Definition 1.2.13, p.9"
    checked: original
    note: "(3)은 Lemma 1.2.11 과 Corollary 1.2.12 의 (1), (5)는 Corollary 1.2.12 의 (2)와 (3)이다. (4)의 기본해 행렬은 Definition 1.2.13 의 것이고, 열이 해 공간의 기저라는 것은 출처가 그 정의 뒤에 증명 없이 적는다. (3)의 증명은 출처와 같은 방법이다. (5)의 (i)은 출처가 행들의 관계에서 방정식을 얻는 것과 달리, 원소의 개수에 대한 귀납법으로 열들의 관계의 계수가 상수라는 것을 보인다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분환, 미분체, $a'$, $a^{(k)}$는 [[derivation-of-a-ring|환의 미분]]의 것이고 $\operatorname{Const}$는 [[differential-constants|미분 상수]]의 것이다. 행렬과 $M_{m \times n}(R)$, $R^n$은 [[matrix-over-a-ring|환 위의 행렬]], 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]], $\operatorname{tr}$은 [[trace-over-a-field|체 위의 대각합]]의 것이다. 일차독립과 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다. $m$, $n$, $r$은 자연수이다. $R$이 미분환이고 $A \in M_{m \times n}(R)$이면 성분마다 미분한 행렬을 $A'$으로 쓰고, $v \in R^n$이면 성분마다 미분한 열을 $v'$으로 쓴다.

$K$는 미분체이고 $C = \operatorname{Const}(K)$이다. $A \in M_{n \times n}(K)$일 때 $v' = Av$인 $v \in K^n$을 $K$ 안의 $Y' = AY$의 **해**라 하고, $F' = AF$이고 가역인 $F \in M_{n \times n}(K)$를 $K$ 안의 $Y' = AY$의 **기본해 행렬**(fundamental solution matrix)이라 한다.

**론스키안.** $y_1, \dots, y_n \in K$일 때 $(j, k)$ 성분이 $y_k^{(j-1)}$인 $n \times n$ 행렬의 행렬식
$$
\begin{aligned}
&\operatorname{Wr}(y_1, \dots, y_n) \\
&\quad = \det \begin{pmatrix}
y_1 & \cdots & y_n \\
y_1' & \cdots & y_n' \\
\vdots & & \vdots \\
y_1^{(n-1)} & \cdots & y_n^{(n-1)}
\end{pmatrix}
\end{aligned}
$$
을 $y_1, \dots, y_n$의 **론스키안**(Wronskian)이라 한다.

다음이 성립한다.

1. (행렬의 미분) $R$이 미분환이라 하자.
   - (i) $A, A_1 \in M_{m \times n}(R)$, $B \in M_{n \times r}(R)$, $v \in R^n$이면 $(A + A_1)' = A' + A_1'$, $(AB)' = A'B + AB'$, $(Av)' = A'v + Av'$이다. $a \in R$이면 $(aA)' = a'A + aA'$이다.
   - (ii) $F, G \in M_{n \times n}(R)$이 $FG = GF = I_n$이면 $G' = -GF'G$이다. 특히 $F \in M_{n \times n}(K)$가 가역이면 $(F^{-1})' = -F^{-1}F'F^{-1}$이다.
2. (행렬식의 미분) $R$이 미분환이고 $F \in M_{n \times n}(R)$이라 하자.
   - (i) $F$의 $j$번째 행만 미분한 행렬을 $F_{[j]}$로 쓰면 $(\det F)' = \sum_{j=1}^{n} \det F_{[j]}$이다.
   - (ii) $A \in M_{n \times n}(R)$이고 $F' = AF$이면 $(\det F)' = (a_{1,1} + \cdots + a_{n,n}) \det F$이다. $R = K$이면 $(\det F)' = \operatorname{tr} A \cdot \det F$이다.
3. (해의 일차독립) $A \in M_{n \times n}(K)$이고 $V = \{v \in K^n : v' = Av\}$라 하자. $v_1, \dots, v_r \in V$가 $C$ 위에서 일차독립이면 $K$ 위에서도 일차독립이다. $V$는 $C$ 위의 벡터공간 $K^n$의 부분공간이고 유한차원이며 $\dim_C V \le n$이다.
4. (기본해 행렬) $A \in M_{n \times n}(K)$이고 $V$가 (3)의 것이라 하자.
   - (i) $K$ 안의 $Y' = AY$의 기본해 행렬이 있는 것은 정확히 $\dim_C V = n$일 때이다. $V$의 $C$ 위의 기저를 열로 하는 행렬이 기본해 행렬이다.
   - (ii) $F$가 기본해 행렬이면 $V = \{Fc : c \in C^n\}$이고 $F$의 열은 $V$의 $C$ 위의 기저이다.
   - (iii) $F$가 기본해 행렬이고 $F_1 \in M_{n \times n}(K)$이면, $F_1' = AF_1$인 것은 정확히 $F_1 = Fg$인 $g \in M_{n \times n}(C)$가 있을 때이다. 이때 $g$는 하나뿐이고, $F_1$이 기본해 행렬인 것은 정확히 $g$가 가역일 때이다.
5. (론스키안과 일차종속)
   - (i) $y_1, \dots, y_n \in K$가 $C$ 위에서 일차종속인 것은 정확히 $\operatorname{Wr}(y_1, \dots, y_n) = 0$일 때이다.
   - (ii) $a_0, \dots, a_{n-1} \in K$이고
     $$
     \begin{aligned}
     &W = \{y \in K : \\
     &\quad y^{(n)} + a_{n-1}y^{(n-1)} \\
     &\qquad + \cdots + a_0y = 0\}
     \end{aligned}
     $$
     이라 하자. $W$는 $C$ 위의 벡터공간 $K$의 부분공간이고 $\dim_C W \le n$이다. $y_1, \dots, y_n \in W$이고 $w = \operatorname{Wr}(y_1, \dots, y_n)$이면 $w' = -a_{n-1}w$이고, $w \ne 0$인 것은 정확히 $y_1, \dots, y_n$이 $W$의 기저일 때이다.
6. (작은 $n$) $\operatorname{Wr}(y_1) = y_1$이고 $\operatorname{Wr}(y_1, y_2) = y_1y_2' - y_1'y_2$이다. 이것은 실함수의 [[wronskian|론스키안]]의 식과 같다.
:::

:::english
Differential rings and fields, $a'$ and $a^{(k)}$ are those of derivations of a ring, and $\operatorname{Const}$ is that of constants. Matrices, $M_{m \times n}(R)$, $R^n$, products, inverses, determinants, $\operatorname{tr}$, linear independence, subspaces and dimension have their usual meaning. Let $m$, $n$, $r$ be natural numbers. If $R$ is a differential ring and $A \in M_{m \times n}(R)$, then $A'$ denotes the matrix obtained by differentiating each entry, and $v'$ is obtained from $v \in R^n$ in the same way.

Let $K$ be a differential field and $C = \operatorname{Const}(K)$. For $A \in M_{n \times n}(K)$, an element $v \in K^n$ with $v' = Av$ is a **solution** of $Y' = AY$ in $K$, and an invertible $F \in M_{n \times n}(K)$ with $F' = AF$ is a **fundamental solution matrix** of $Y' = AY$ in $K$.

**The Wronskian.** For $y_1, \dots, y_n \in K$, the determinant
$$
\begin{aligned}
&\operatorname{Wr}(y_1, \dots, y_n) \\
&\quad = \det \begin{pmatrix}
y_1 & \cdots & y_n \\
y_1' & \cdots & y_n' \\
\vdots & & \vdots \\
y_1^{(n-1)} & \cdots & y_n^{(n-1)}
\end{pmatrix}
\end{aligned}
$$
of the $n \times n$ matrix with $(j, k)$ entry $y_k^{(j-1)}$ is the **Wronskian** of $y_1, \dots, y_n$.

The following hold.

1. (Derivatives of matrices) Let $R$ be a differential ring.
   - (i) If $A, A_1 \in M_{m \times n}(R)$, $B \in M_{n \times r}(R)$, $v \in R^n$, then $(A + A_1)' = A' + A_1'$, $(AB)' = A'B + AB'$, $(Av)' = A'v + Av'$. If $a \in R$, then $(aA)' = a'A + aA'$.
   - (ii) If $F, G \in M_{n \times n}(R)$ satisfy $FG = GF = I_n$, then $G' = -GF'G$. In particular $(F^{-1})' = -F^{-1}F'F^{-1}$ if $F \in M_{n \times n}(K)$ is invertible.
2. (Derivative of a determinant) Let $R$ be a differential ring and $F \in M_{n \times n}(R)$.
   - (i) If $F_{[j]}$ denotes the matrix obtained from $F$ by differentiating only the $j$-th row, then $(\det F)' = \sum_{j=1}^{n} \det F_{[j]}$.
   - (ii) If $A \in M_{n \times n}(R)$ and $F' = AF$, then $(\det F)' = (a_{1,1} + \cdots + a_{n,n}) \det F$. If $R = K$, then $(\det F)' = \operatorname{tr} A \cdot \det F$.
3. (Linear independence of solutions) Let $A \in M_{n \times n}(K)$ and $V = \{v \in K^n : v' = Av\}$. If $v_1, \dots, v_r \in V$ are linearly independent over $C$, they are linearly independent over $K$. The set $V$ is a subspace of the vector space $K^n$ over $C$, it is finite-dimensional, and $\dim_C V \le n$.
4. (Fundamental solution matrices) Let $A \in M_{n \times n}(K)$ and let $V$ be as in (3).
   - (i) There is a fundamental solution matrix of $Y' = AY$ in $K$ exactly when $\dim_C V = n$. A matrix whose columns form a basis of $V$ over $C$ is a fundamental solution matrix.
   - (ii) If $F$ is a fundamental solution matrix, then $V = \{Fc : c \in C^n\}$, and the columns of $F$ form a basis of $V$ over $C$.
   - (iii) If $F$ is a fundamental solution matrix and $F_1 \in M_{n \times n}(K)$, then $F_1' = AF_1$ exactly when $F_1 = Fg$ for some $g \in M_{n \times n}(C)$. This $g$ is unique, and $F_1$ is a fundamental solution matrix exactly when $g$ is invertible.
5. (The Wronskian and linear dependence)
   - (i) Elements $y_1, \dots, y_n \in K$ are linearly dependent over $C$ exactly when $\operatorname{Wr}(y_1, \dots, y_n) = 0$.
   - (ii) Let $a_0, \dots, a_{n-1} \in K$ and
     $$
     \begin{aligned}
     &W = \{y \in K : \\
     &\quad y^{(n)} + a_{n-1}y^{(n-1)} \\
     &\qquad + \cdots + a_0y = 0\}.
     \end{aligned}
     $$
     Then $W$ is a subspace of the vector space $K$ over $C$ and $\dim_C W \le n$. If $y_1, \dots, y_n \in W$ and $w = \operatorname{Wr}(y_1, \dots, y_n)$, then $w' = -a_{n-1}w$, and $w \ne 0$ exactly when $y_1, \dots, y_n$ is a basis of $W$.
6. (Small $n$) $\operatorname{Wr}(y_1) = y_1$ and $\operatorname{Wr}(y_1, y_2) = y_1y_2' - y_1'y_2$. These are the same formulas as for the Wronskian of real functions.
:::

## 직관

두 원소 $y_1 \ne 0$과 $y_2$가 있고 $y_2$가 $y_1$의 상수배인지 알고 싶다고 합시다. 비 $\dfrac{y_2}{y_1}$를 미분해 $0$인지 보면 됩니다. 그 분자가 $y_1y_2' - y_1'y_2$이고, 이것이 론스키안입니다. 원소가 여럿일 때 같은 일을 하는 것이 행렬식입니다.

해석학에서는 한 점에서의 값으로 해를 비교합니다. 미분체에는 점도 값도 없으므로 그 방법을 쓸 수 없습니다. 대신 일차관계를 미분합니다. 계수 하나를 $1$로 맞춘 관계를 미분하면 그 항이 사라진 더 짧은 관계가 남습니다. 짧은 관계가 있을 수 없으면 그 계수가 모두 $0$이고, 곧 원래의 계수가 상수입니다. 저울에 올린 물건들의 균형이 시간이 지나도 유지되면 추의 무게가 변하지 않았다고 추론하는 것과 비슷합니다.

(3)은 $C$ 위의 독립에서 $K$ 위의 독립을 얻습니다. 아무 벡터에나 성립하는 일은 아닙니다. $K$가 $C$보다 크면 $C$ 위에서 독립인 벡터들이 $K$ 위에서 종속일 수 있습니다. 증명에서 쓰는 것은 벡터들이 모두 같은 미분방정식의 해라는 것입니다.

(4)의 (iii)은 기본해 행렬이 상수 성분의 가역행렬만큼만 달라진다는 뜻입니다. 해를 다른 해로 옮기는 대칭을 상수 성분의 행렬로 적을 수 있는 근거가 됩니다.

## 증명

:::idea
(2)는 첫째 열 전개와 $n$에 대한 귀납법이다. (3)과 (5)에서는 일차관계에서 계수 하나를 $1$로 맞추고 미분한다. $1' = 0$이므로 그 항이 사라져 더 짧은 관계가 남는다.
:::

:::hint
(3)에서 $v_r = \sum_{i<r} a_iv_i$라는 관계를 미분하고 $v_i' = Av_i$를 넣어 보세요. $A$가 들어 있는 항은 어떻게 됩니까?
:::

:::hint
(5)의 (i)에서 처음 $n - 1$개의 론스키안이 $0$인 경우를 먼저 떼어 내세요. $0$이 아니면 론스키 행렬의 열들의 관계에서 마지막 계수를 $1$로 만들 수 있습니다.
:::

:::proof
**1.** (i) $(j, k)$ 성분을 보면 $\bigl(\sum_l a_{j,l}b_{l,k}\bigr)' = \sum_l (a_{j,l}'b_{l,k} + a_{j,l}b_{l,k}')$이다. $Av$의 식과 나머지도 성분의 식이다.

(ii) $I_n' = O$이므로 $O = (FG)' = F'G + FG'$이다. 왼쪽에 $G$를 곱하면 $G' = -GF'G$이다.

**2.** (i) $n$에 대한 귀납법을 쓴다. $n = 1$이면 양변이 $f_{1,1}'$이다. $n \ge 2$이고 $n - 1$에서 성립한다고 하자. 첫째 열 전개 $\det F = \sum_{j=1}^{n} (-1)^{j+1}f_{j,1}\det F^{(j,1)}$을 미분하면 $(-1)^{j+1}$이 상수이므로
$$
\begin{aligned}
&(\det F)' \\
&= \sum_{j=1}^{n} (-1)^{j+1}f_{j,1}'\det F^{(j,1)} \\
&\ + \sum_{j=1}^{n} (-1)^{j+1}f_{j,1}(\det F^{(j,1)})'
\end{aligned}
$$
이다. 귀납 가정에 의해 $(\det F^{(j,1)})'$은 $F^{(j,1)}$의 한 행만 미분한 행렬들의 행렬식의 합이다. $F^{(j,1)}$의 행은 $p \ne j$인 $F$의 $p$번째 행에서 첫 성분을 지운 것이고, 그 행을 미분한 행렬은 $(F_{[p]})^{(j,1)}$이다. 따라서 $(\det F^{(j,1)})' = \sum_{p \ne j} \det (F_{[p]})^{(j,1)}$이다.

한편 $F_{[p]}$의 첫째 열 전개에서 $j = p$인 항은 $(-1)^{p+1}f_{p,1}'\det F^{(p,1)}$이고($p$번째 행을 지우면 $F_{[p]}$와 $F$는 같다), $j \ne p$인 항은 $(-1)^{j+1}f_{j,1}\det (F_{[p]})^{(j,1)}$이다. $p$에 대해 더하면 위의 식과 같다.

(ii) $F_{[j]}$의 $j$번째 행은 $AF$의 $j$번째 행이고, 이것은 $\sum_{l=1}^{n} a_{j,l}$($F$의 $l$번째 행)이다. [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)와 (1)의 (iii)에 의해 $\det F_{[j]}$는 $F$의 $j$번째 행을 $l$번째 행으로 바꾼 행렬의 행렬식에 $a_{j,l}$을 곱해 더한 것이다. $l \ne j$이면 같은 두 행이 있어 $0$이고 $l = j$이면 $\det F$이다. 따라서 $\det F_{[j]} = a_{j,j}\det F$이고, (i)에 넣는다.

**3.** 환의 미분과 미분 상수의 (1)에 의해 $c \in C$이면 $(cv)' = cv'$이므로 $V$는 부분공간이다. 앞의 주장을 $r$에 대한 귀납법으로 보인다. $r = 1$이면 $v_1 \ne 0$이고, 영이 아닌 벡터 하나는 $K$ 위에서 일차독립이다. $r \ge 2$이고 $v_1, \dots, v_r$이 $C$ 위에서 일차독립이지만 $K$ 위에서 일차종속이라 하자. 귀납 가정에 의해 $v_1, \dots, v_{r-1}$은 $K$ 위에서 일차독립이므로, [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (i)에 의해 $v_r = \sum_{i=1}^{r-1} a_iv_i$인 $a_i \in K$가 있다. 미분하면
$$
\begin{aligned}
Av_r = v_r' &= \sum_{i=1}^{r-1} a_i'v_i + \sum_{i=1}^{r-1} a_iAv_i \\
&= \sum_{i=1}^{r-1} a_i'v_i + Av_r
\end{aligned}
$$
이므로 $\sum_{i=1}^{r-1} a_i'v_i = 0$이고, 일차독립에 의해 모든 $a_i' = 0$이다. 그러면 $v_1, \dots, v_r$은 $C$ 위에서 일차종속이므로 모순이다.

[[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)과 (6)에 의해 $K$ 위에서 일차독립인 $K^n$의 열의 길이는 $n$ 이하이다. 그러므로 $C$ 위에서 일차독립인 $V$의 열의 길이도 $n$ 이하이다(빈 열도 일차독립이다). 길이가 가장 긴 것을 잡으면 체 위의 생성과 일차독립의 (4)의 (ii)에 의해 그 열은 $V$를 생성하므로 $V$의 기저이고, $\dim_C V \le n$이다.

**4.** (ii) $F$의 열 $F e_k$는 $(Fe_k)' = F'e_k = AFe_k$이므로 $V$에 속한다. 가역행렬의 열이므로 $K$ 위에서 일차독립이고 $C$ 위에서도 그렇다. $c \in C^n$이면 $Fc$는 열들의 $C$ 위의 일차결합이므로 $V$에 속한다. $v \in V$이고 $c = F^{-1}v$라 하면 (1)에 의해
$$
\begin{aligned}
c' &= -F^{-1}F'F^{-1}v + F^{-1}v' \\
&= -F^{-1}Av + F^{-1}Av = 0
\end{aligned}
$$
이므로 $c \in C^n$이고 $v = Fc$이다. 따라서 열은 $V$의 기저이다.

(i) 기본해 행렬이 있으면 (ii)에 의해 $\dim_C V = n$이다. $\dim_C V = n$이고 $v_1, \dots, v_n$이 $V$의 $C$ 위의 기저이면 (3)에 의해 $K$ 위에서 일차독립이므로, 이것을 열로 하는 행렬 $F$는 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 가역이다. $AF$의 $k$번째 열은 $Av_k = v_k'$이므로 $F' = AF$이다.

(iii) $F_1' = AF_1$인 것은 $F_1$의 열이 모두 $V$에 속한다는 것이고, (ii)에 의해 $k$번째 열이 $Fg_k$, $g_k \in C^n$의 꼴이라는 것이다. $g_k$를 열로 하는 행렬이 $g$이다. $g = F^{-1}F_1$이므로 하나뿐이다. $F_1$이 가역인 것은 정확히 $\det g = (\det F)^{-1}\det F_1 \ne 0$일 때이고, $\det g \in C$이므로 이것은 $g$가 $M_{n \times n}(C)$에서 가역인 것과 같다([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)과 (4)).

**5.** (i) $(j, k)$ 성분이 $y_k^{(j-1)}$인 행렬을 $Y$라 하자. 모두 $0$은 아닌 $c_1, \dots, c_n \in C$에 대하여 $\sum_k c_ky_k = 0$이면, 되풀이해 미분하여 $0 \le i \le n - 1$인 모든 $i$에서 $\sum_k c_ky_k^{(i)} = 0$이다. 곧 $Y$의 열이 일차종속이므로 $\det Y = 0$이다.

거꾸로를 $n$에 대한 귀납법으로 보인다. $n = 1$이면 $y_1 = 0$이고, 이것은 일차종속이다. $n \ge 2$이고 $\operatorname{Wr}(y_1, \dots, y_n) = 0$이라 하자. $\operatorname{Wr}(y_1, \dots, y_{n-1}) = 0$이면 귀납 가정에 의해 $y_1, \dots, y_{n-1}$이 $C$ 위에서 일차종속이고, 따라서 $y_1, \dots, y_n$도 그렇다. $\operatorname{Wr}(y_1, \dots, y_{n-1}) \ne 0$이라 하자. $Y$의 열이 $K$ 위에서 일차종속이므로 모두 $0$은 아닌 $b_1, \dots, b_n \in K$가 있어
$$
\sum_{k=1}^{n} b_ky_k^{(i)} = 0 \quad (0 \le i \le n - 1)
$$
이다. $b_n = 0$이면 $0 \le i \le n - 2$인 식들에 의해 $y_1, \dots, y_{n-1}$의 론스키안을 정하는 행렬의 열이 일차종속이 되어 모순이다. $b_n$으로 나누어 $b_n = 1$이라 해도 된다. $0 \le i \le n - 2$인 식을 미분하고 $i + 1$의 식을 빼면, $b_n' = 0$이므로
$$
\sum_{k=1}^{n-1} b_k'y_k^{(i)} = 0 \quad (0 \le i \le n - 2)
$$
이다. $\operatorname{Wr}(y_1, \dots, y_{n-1}) \ne 0$이므로 모든 $b_k' = 0$이다. 그러면 $i = 0$의 식은 상수를 계수로 하고 $b_n = 1$인 일차관계이다.

(ii) $n \times n$ 행렬 $A$를, $1 \le j \le n - 1$이면 $(j, j + 1)$ 성분이 $1$이고, $n$번째 행이 $(-a_0, \dots, -a_{n-1})$이며, 나머지 성분이 $0$인 행렬이라 하자. $y \in K$에 $v = (y, y', \dots, y^{(n-1)})$을 대응시키는 함수는 $C$-[[linear-maps-over-a-field|선형]]이고 첫 성분이 $y$이므로 단사이다. $y \in W$이면 $v' = Av$이다. 거꾸로 $v' = Av$이면 처음 $n - 1$개의 식에 의해 $v = (y, y', \dots, y^{(n-1)})$이고($y$는 첫 성분이다) 마지막 식에 의해 $y \in W$이다. 그러므로 이 함수는 $W$에서 (3)의 $V$로의 동형사상이고 $\dim_C W = \dim_C V \le n$이다.

$y_1, \dots, y_n \in W$이면 (i)의 행렬 $Y$는 $Y' = AY$를 만족하고 $\operatorname{tr} A = -a_{n-1}$이므로 (2)의 (ii)에 의해 $w' = -a_{n-1}w$이다. (i)에 의해 $w \ne 0$인 것은 정확히 $y_1, \dots, y_n$이 $C$ 위에서 일차독립일 때이다. $\dim_C W \le n$이므로 이것은 $W$의 기저인 것과 같다.

**6.** 가환환 위의 행렬식의 (2)와 (3)이다.
:::

## 예시와 반례

:::example[이차 방정식의 두 해]
$K$가 표수가 $0$인 미분체이고 $z, e \in K$가 $z' = 1$, $e' = e \ne 0$을 만족한다고 합시다. $e$와 $ze$는 $y'' - 2y' + y = 0$의 해입니다. $(ze)' = e + ze$이고 $(ze)'' = 2e + ze$이므로 $(2e + ze) - 2(e + ze) + ze = 0$입니다. 론스키안은
$$
e(e + ze) - e \cdot ze = e^2
$$
이고 $0$이 아닙니다. (5)의 (ii)에 의해 해 공간은 $2$차원이고 모든 해는 상수 $c_1$, $c_2$로 $c_1e + c_2ze$입니다. $w = e^2$은 $w' = 2w$를 만족하고, $a_1 = -2$이므로 (5)의 (ii)와 맞습니다.
:::

:::example[해가 모자라는 미분체]
$k(z)$가 표수가 $0$인 체 $k$ 위의 $z$의 [[derivations-on-a-rational-function-field|유리함수체]]이고 $k$의 원소는 상수, $z' = 1$이라 합시다. $k(z)$ 안에서 $y' = y$의 해는 $0$뿐입니다. $y = ab^{-1}$이고 $a$와 $b$가 $z$의 $0$이 아닌 다항식이라면 $a'b - ab' = ab$인데, 왼쪽은 $0$이거나 $z$에 관한 차수가 오른쪽보다 작기 때문입니다. 따라서 해 공간의 차원은 $0$이고 $1$보다 작습니다.
:::

:::counterexample[상수 위에서는 독립이지만 미분체 위에서는 종속인 열]
$k(z)$를 위와 같이 두면 $K^1$의 원소 $1$과 $z$는 $k$ 위에서 일차독립이지만 $K = k(z)$ 위에서는 $z \cdot 1 - 1 \cdot z = 0$이므로 일차종속입니다. $1$은 $y' = 0$의 해이고 $z$는 $y' = \dfrac{1}{z}y$의 해여서 두 원소는 (3)이 요구하는 하나의 방정식 $Y' = AY$를 함께 만족하지 않습니다.
:::

:::counterexample[행마다 미분하지 않고 전체를 미분한 행렬]
$F = \begin{pmatrix} z & 0 \\ 0 & z \end{pmatrix}$이면 $\det F = z^2$이고 $(\det F)' = 2z$입니다. $F$의 모든 성분을 미분한 $F' = I_2$의 행렬식은 $1$입니다. (2)의 합은 한 번에 한 행만 미분하고, 이 예에서는 $\det F_{[1]} + \det F_{[2]} = z + z$입니다.
:::

## 확인 질문

:::check[미분체의 원소 y₁, y₂ 의 론스키안이 0 이고 y₁ ≠ 0 이면 y₂ 는 무엇인가?]
$y_1$의 상수배입니다. $\left(\dfrac{y_2}{y_1}\right)' = \dfrac{y_1y_2' - y_1'y_2}{y_1^2} = 0$이므로 $\dfrac{y_2}{y_1}$는 상수입니다.
:::

:::check[F 가 Y′ = AY 의 기본해 행렬이고 A 의 대각합이 0 이면 det F 는 어떤 원소인가?]
$0$이 아닌 상수입니다. (2)의 (ii)에 의해 $(\det F)' = 0$이고, $F$가 가역이므로 $\det F \ne 0$입니다.
:::
