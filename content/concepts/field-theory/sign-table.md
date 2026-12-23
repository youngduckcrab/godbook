---
title: 부호표
title_en: Sign Table of Polynomials
aliases: [sign table, sign diagram, 부호 도표, 다항식들의 부호표, 부호표 줄이기]
kind: definition
field: field-theory
msc: ["12D10", "14P10", "03C10"]
level: undergrad
summary: "실폐체 위의 다항식 몇 개의 근을 크기순으로 늘어놓고, 근과 근 사이에서 다항식들의 부호를 차례로 적은 유한한 열을 부호표라 한다. 부호표에는 다항식들이 동시에 갖는 부호가 빠짐없이 나온다. 다항식 하나를 그 도함수와 나머지들로 바꾼 부호표를 알면 원래의 부호표를 실폐체와 무관한 규칙으로 얻는다."
requires: [finite-set, ordered-field, real-closed-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, formal-derivative, pseudo-division-with-parameters, sqrt2-is-irrational]
sources:
  - ref: cohen-mahboubi-real-closed-fields
    loc: "1절 Introduction p.2; 4.2절 Root isolation, root neighborhoods pp.18–19; 5.1절 Motivations pp.21–22"
    checked: original
    note: "4.2절 첫 문단은 근이 없는 구간에서 다항식의 부호가 일정하다는 것이고, (1)과 같은 내용이다. 5.1절은 다항식들의 근의 순서 있는 목록을 겹쳐 놓고 살펴보면 부호 조건의 연립을 풀 수 있다고 적는다. (2)의 쓰임새이다. pp.18–19 는 도함수의 이웃한 두 근 사이에서 다항식이 단조라 근이 많아야 하나라는 것으로 근의 목록을 차수에 대한 귀납법으로 만든다. (4)의 4단계와 같은 발상이고, (4)는 끝점의 부호를 근의 값이 아니라 나머지의 부호로 읽는다. 출처가 양화사 제거에 쓰는 방법은 유사 나머지의 열과 부호 변화의 개수로 하는 다른 방법이다. p.2 는 헤르만더가 폴 코언의 발상을 따라 적은 증명이 있다고 하고, 그 방법이 'only used repeated Euclidean divisions and simple derivatives' 라고 적는다. (4)와 (5)의 진술과 증명, (4)의 규칙은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$(R, <)$가 [[real-closed-field|실폐체]]이고 $s$가 자연수이며 $f_1, \dots, f_s \in R[Y]$라 하자. 다항식에는 영다항식과 상수 다항식이 있어도 되고, 같은 다항식이 여러 번 있어도 된다. 부호 $\operatorname{sgn}$과 크기순으로 늘어놓은 열은 [[ordered-field|순서체]]의 것이고, $f'$은 [[formal-derivative|형식적 도함수]]이다. $y \in R$에 대하여
$$
\begin{aligned}
&\operatorname{sgn}(f_1, \dots, f_s)(y) \\
&\quad = (\operatorname{sgn} f_1(y), \dots, \operatorname{sgn} f_s(y))
\end{aligned}
$$
로 쓴다. 이것은 $\{-1, 0, 1\}^s$의 원소이고, $v \in \{-1, 0, 1\}^s$의 $i$번째 성분을 $v_i$로 쓴다.

**자리의 부호 열.** $E \subseteq R$이 유한집합이고 $0$이 아닌 모든 $f_i$의 근을 원소로 갖는다고 하자. $E$를 크기순으로 늘어놓은 열을 $y_1 < \cdots < y_N$이라 하자($N = 0$이어도 된다). $R - E$는 다음 $N + 1$개의 **열린 자리**로 나뉜다.

- $N = 0$이면 $J_0 = R$이다.
- $N \ge 1$이면 $J_0 = \{y : y < y_1\}$, $0 < j < N$일 때 $J_j = \{y : y_j < y < y_{j+1}\}$, $J_N = \{y : y_N < y\}$이다.

다음과 같이 정한 길이 $2N + 1$인 열 $\sigma_0, \sigma_1, \dots, \sigma_{2N}$을 $E$에 대한 $f_1, \dots, f_s$의 **부호 열**이라 한다. $\sigma_{2j}$는 $J_j$의 원소 $y$에서의 $\operatorname{sgn}(f_1, \dots, f_s)(y)$이고($0 \le j \le N$), $\sigma_{2j-1} = \operatorname{sgn}(f_1, \dots, f_s)(y_j)$이다($1 \le j \le N$). (1)에 의해 $\sigma_{2j}$는 $y \in J_j$를 무엇으로 잡아도 같다.

**부호표.** $E$가 $0$이 아닌 $f_i$들의 근 전체의 집합일 때의 부호 열을 $f_1, \dots, f_s$의 **부호표**(sign table)라 하고 $\operatorname{ST}_R(f_1, \dots, f_s)$로 쓴다. 근은 유한 개이므로 이 $E$는 유한집합이다.

**줄이기.** $t$가 자연수이고 $\tau = (\tau_0, \dots, \tau_{2N})$이 $\{-1, 0, 1\}^t$의 원소로 된 길이가 홀수인 열이라 하자. $1 \le j \le N$ 가운데 "$(\tau_0)_i \ne 0$이고 $(\tau_{2j-1})_i = 0$인 $i$가 있다"를 만족하지 않는 $j$마다 두 항 $\tau_{2j-1}$, $\tau_{2j}$를 함께 지우고 남은 열을 $\operatorname{red}(\tau)$로 쓴다.

다음이 성립한다.

1. (열린 자리) $E$가 위와 같으면 열린 자리는 모두 공집합이 아니고, 한 열린 자리의 모든 $y$에서 $\operatorname{sgn}(f_1, \dots, f_s)(y)$는 같다. 또 $f_i = 0$인 것은 정확히 $(\sigma_0)_i = 0$일 때이다.
2. (부호표가 말해 주는 것) $v \in \{-1, 0, 1\}^s$에 대하여, $\operatorname{sgn}(f_1, \dots, f_s)(y) = v$인 $y \in R$가 있는 것은 정확히 $v$가 $\operatorname{ST}_R(f_1, \dots, f_s)$의 항일 때이다. 부호표의 길이는 $2N + 1$이고 $N$은 $0$이 아닌 $f_i$들의 서로 다른 근의 개수이다.
3. (줄이기) $\sigma$가 $E$에 대한 $f_1, \dots, f_s$의 부호 열이면 $\operatorname{red}(\sigma) = \operatorname{ST}_R(f_1, \dots, f_s)$이다. 또 $t$가 자연수이고 $i_1, \dots, i_t \in \{1, \dots, s\}$이면(되풀이가 있어도 된다), $\operatorname{ST}_R(f_1, \dots, f_s)$의 항마다 $i_1, \dots, i_t$번째 성분만 이 차례로 고른 열을 $\operatorname{red}$로 줄인 것이 $\operatorname{ST}_R(f_{i_1}, \dots, f_{i_t})$이다.
4. (도함수와 나머지로 바꾸기) $1 \le p \le s$이고 $d = \deg f_p \ge 1$이며 $\varepsilon$이 $f_p$의 최고차계수의 부호라 하자. $g_p = f_p'$, $i \ne p$이면 $g_i = f_i$로 둔다. $r_1, \dots, r_s \in R[Y]$가 다음을 만족한다고 하자.
   - $\deg g_i \ge 1$인 $i$마다 $\lambda_i f_p = u_i g_i + r_i$이고 $\lambda_i > 0$인 $\lambda_i \in R$와 $u_i \in R[Y]$가 있다.
   - $g_i = 0$이거나 $\deg g_i = 0$인 $i$에서는 $r_i = 0$이다.

   그러면
   $$
   \begin{aligned}
   &\operatorname{ST}_R(f_1, \dots, f_s) \\
   &\quad = \Phi(\operatorname{ST}_R( \\
   &\qquad\quad g_1, \dots, g_s, r_1, \dots, r_s))
   \end{aligned}
   $$
   이다. 여기서 $\Phi = \Phi_{s, p, d, \varepsilon}$은 아래의 규칙으로 정한, 길이가 홀수인 부호 열에서 부호 열로 가는 함수이고, $R$과 다항식들의 계수에는 달려 있지 않다.

   *규칙.* $\sigma = (\sigma_0, \dots, \sigma_{2N})$의 항이 $\{-1, 0, 1\}^{2s}$에 속한다고 하자.
   - (i) $1 \le j \le N$ 가운데 "$i \le s$이고 $(\sigma_0)_i \ne 0$, $(\sigma_{2j-1})_i = 0$인 $i$가 있다"를 만족하는 $j$를 모두 작은 것부터 $j_1 < \cdots < j_M$이라 한다. $j_m$마다 그런 $i$ 가운데 가장 작은 것을 잡아 $a_m = (\sigma_{2j_m - 1})_{s + i}$로 둔다. 또 $a_0 = (-1)^d \varepsilon$, $a_{M+1} = \varepsilon$, $j_0 = 0$으로 둔다.
   - (ii) $v \in \{-1, 0, 1\}^{2s}$와 $x \in \{-1, 0, 1\}$에 대하여, $v$의 앞의 $s$개 성분만 남기고 그 $p$번째를 $x$로 바꾼 것을 $v[x]$로 쓴다.
   - (iii) $0 \le m \le M$마다 $\rho = \sigma_{2j_m}$으로 두고 열 $A_m$을 정한다. $a_m a_{m+1} = -1$이면 $A_m$은 세 항 $\rho[a_m]$, $\rho[0]$, $\rho[a_{m+1}]$이다. 아니면 $A_m$은 항 하나 $\rho[x]$이고, $x$는 $a_m \ne 0$이면 $a_m$, $a_m = 0$이면 $a_{m+1}$이다.
   - (iv) $A_0$, $\sigma_{2j_1 - 1}[a_1]$, $A_1$, $\sigma_{2j_2 - 1}[a_2]$, $\dots$, $\sigma_{2j_M - 1}[a_M]$, $A_M$을 차례로 이은 열을 $\operatorname{red}$로 줄인 것이 $\Phi(\sigma)$이다.
5. (나머지를 잡는 방법) (4)에서 $\deg g_i \ge 1$인 $i$마다 $e_i = \deg g_i$, $c_i$를 $g_i$의 최고차계수라 하고, $d < e_i + 2k_i$인 정수 $k_i \ge 0$을 잡는다. [[pseudo-division-with-parameters|매개변수가 있는 나머지]]의 (1)의, $f_p$를 $g_i$로 나눈 $c_i^{2k_i}$을 곱한 나머지를 $r_i$로 두면 (4)의 가정이 성립하고, $r_i = 0$이거나 $\deg r_i < e_i$이다. $d$가 $0$이 아닌 $f_1, \dots, f_s$의 차수 가운데 가장 크면, 이때 $g_1, \dots, g_s, r_1, \dots, r_s$에서 $0$이 아닌 것은 모두 차수가 $d$ 이하이고, 차수가 $d$인 번호의 개수는 $f_1, \dots, f_s$에서보다 정확히 하나 적다.
6. (상수뿐일 때) 모든 $f_i$가 $0$이거나 $0$차이고 그 값이 $b_i \in R$이면 $\operatorname{ST}_R(f_1, \dots, f_s)$은 항 하나 $(\operatorname{sgn} b_1, \dots, \operatorname{sgn} b_s)$로 된 열이다.
:::

:::english
Let $(R, <)$ be a real closed field, $s$ a natural number and $f_1, \dots, f_s \in R[Y]$. Zero and constant polynomials and repetitions are allowed. For $y \in R$ put
$$
\begin{aligned}
&\operatorname{sgn}(f_1, \dots, f_s)(y) \\
&\quad = (\operatorname{sgn} f_1(y), \dots, \operatorname{sgn} f_s(y)),
\end{aligned}
$$
an element of $\{-1, 0, 1\}^s$. The $i$-th component of $v \in \{-1, 0, 1\}^s$ is written $v_i$.

**Sign sequences.** Let $E \subseteq R$ be a finite set containing all roots of every nonzero $f_i$, with increasing listing $y_1 < \cdots < y_N$ (possibly $N = 0$). The set $R - E$ is divided into $N + 1$ **open places**:

- if $N = 0$, then $J_0 = R$;
- if $N \ge 1$, then $J_0 = \{y : y < y_1\}$, $J_j = \{y : y_j < y < y_{j+1}\}$ for $0 < j < N$, and $J_N = \{y : y_N < y\}$.

The **sign sequence** of $f_1, \dots, f_s$ with respect to $E$ is the sequence $\sigma_0, \dots, \sigma_{2N}$ in which $\sigma_{2j}$ is the value of $\operatorname{sgn}(f_1, \dots, f_s)$ at an element of $J_j$ for $0 \le j \le N$, and $\sigma_{2j-1} = \operatorname{sgn}(f_1, \dots, f_s)(y_j)$ for $1 \le j \le N$. By (1), $\sigma_{2j}$ does not depend on the element of $J_j$.

**Sign tables.** When $E$ is the set of all roots of the nonzero $f_i$, which is finite, this sequence is called the **sign table** of $f_1, \dots, f_s$ and is written $\operatorname{ST}_R(f_1, \dots, f_s)$.

**Reduction.** Let $t$ be a natural number and let $\tau = (\tau_0, \dots, \tau_{2N})$ be a sequence of odd length in $\{-1, 0, 1\}^t$. Let $\operatorname{red}(\tau)$ be the sequence that remains after deleting both $\tau_{2j-1}$ and $\tau_{2j}$ for every $j$ with $1 \le j \le N$ for which there is no $i$ with $(\tau_0)_i \ne 0$ and $(\tau_{2j-1})_i = 0$.

The following hold.

1. (Open places) For $E$ as above, every open place is nonempty and $\operatorname{sgn}(f_1, \dots, f_s)$ is constant on it. Moreover $f_i = 0$ if and only if $(\sigma_0)_i = 0$.
2. (What a sign table tells) For $v \in \{-1, 0, 1\}^s$, there is $y \in R$ with $\operatorname{sgn}(f_1, \dots, f_s)(y) = v$ if and only if $v$ is a term of $\operatorname{ST}_R(f_1, \dots, f_s)$. The length of the sign table is $2N + 1$, where $N$ is the number of distinct roots of the nonzero $f_i$.
3. (Reduction) If $\sigma$ is the sign sequence of $f_1, \dots, f_s$ with respect to $E$, then $\operatorname{red}(\sigma) = \operatorname{ST}_R(f_1, \dots, f_s)$. If $t$ is a natural number and $i_1, \dots, i_t \in \{1, \dots, s\}$, possibly with repetitions, then selecting the components $i_1, \dots, i_t$ in this order from every term of $\operatorname{ST}_R(f_1, \dots, f_s)$ and applying $\operatorname{red}$ gives $\operatorname{ST}_R(f_{i_1}, \dots, f_{i_t})$.
4. (Passing to the derivative and remainders) Let $1 \le p \le s$, $d = \deg f_p \ge 1$, and let $\varepsilon$ be the sign of the leading coefficient of $f_p$. Put $g_p = f_p'$ and $g_i = f_i$ for $i \ne p$. Let $r_1, \dots, r_s \in R[Y]$ satisfy the following.
   - For each $i$ with $\deg g_i \ge 1$ there are $\lambda_i \in R$ with $\lambda_i > 0$ and $u_i \in R[Y]$ such that $\lambda_i f_p = u_i g_i + r_i$.
   - If $g_i = 0$ or $\deg g_i = 0$, then $r_i = 0$.

   Then
   $$
   \begin{aligned}
   &\operatorname{ST}_R(f_1, \dots, f_s) \\
   &\quad = \Phi(\operatorname{ST}_R( \\
   &\qquad\quad g_1, \dots, g_s, r_1, \dots, r_s)),
   \end{aligned}
   $$
   where $\Phi = \Phi_{s, p, d, \varepsilon}$ is the function from sign sequences of odd length to sign sequences given by the rule below. It depends neither on $R$ nor on the coefficients of the polynomials.

   *Rule.* Let $\sigma = (\sigma_0, \dots, \sigma_{2N})$ have terms in $\{-1, 0, 1\}^{2s}$.
   - (i) Let $j_1 < \cdots < j_M$ be all $j$ with $1 \le j \le N$ for which there is $i \le s$ with $(\sigma_0)_i \ne 0$ and $(\sigma_{2j-1})_i = 0$. For each $j_m$ take the least such $i$ and put $a_m = (\sigma_{2j_m - 1})_{s + i}$. Put also $a_0 = (-1)^d \varepsilon$, $a_{M+1} = \varepsilon$ and $j_0 = 0$.
   - (ii) For $v \in \{-1, 0, 1\}^{2s}$ and $x \in \{-1, 0, 1\}$ let $v[x]$ be obtained by keeping the first $s$ components of $v$ and replacing the $p$-th one by $x$.
   - (iii) For $0 \le m \le M$ put $\rho = \sigma_{2j_m}$ and define a sequence $A_m$. If $a_m a_{m+1} = -1$, then $A_m$ consists of the three terms $\rho[a_m]$, $\rho[0]$, $\rho[a_{m+1}]$. Otherwise $A_m$ is the single term $\rho[x]$, where $x = a_m$ if $a_m \ne 0$ and $x = a_{m+1}$ if $a_m = 0$.
   - (iv) $\Phi(\sigma)$ is obtained by applying $\operatorname{red}$ to the concatenation of $A_0$, $\sigma_{2j_1 - 1}[a_1]$, $A_1$, $\sigma_{2j_2 - 1}[a_2]$, $\dots$, $\sigma_{2j_M - 1}[a_M]$, $A_M$.
5. (Choosing the remainders) In (4), for each $i$ with $\deg g_i \ge 1$ let $e_i = \deg g_i$, let $c_i$ be the leading coefficient of $g_i$, and take an integer $k_i \ge 0$ with $d < e_i + 2k_i$. If $r_i$ is the pseudo-remainder of $f_p$ on division by $g_i$ with factor $c_i^{2k_i}$, then the assumptions of (4) hold, and $r_i = 0$ or $\deg r_i < e_i$. If $d$ is the largest among the degrees of the nonzero $f_1, \dots, f_s$, then every nonzero polynomial among $g_1, \dots, g_s, r_1, \dots, r_s$ has degree at most $d$, and the number of indices with degree $d$ is exactly one less than for $f_1, \dots, f_s$.
6. (Constants only) If every $f_i$ is $0$ or of degree $0$, with value $b_i \in R$, then $\operatorname{ST}_R(f_1, \dots, f_s)$ is the sequence with the single term $(\operatorname{sgn} b_1, \dots, \operatorname{sgn} b_s)$.
:::

## 직관

함수의 증가와 감소를 조사할 때 그리는 표를 떠올리면 됩니다. 다항식들의 근을 모두 수직선에 찍으면 점과 열린 자리가 번갈아 나옵니다. 열린 자리 하나에서는 어느 다항식도 $0$이 되지 않으므로 부호가 바뀌지 않습니다. 그래서 무한히 많은 $y$에 대한 정보가 유한한 열 하나에 담깁니다. 부호표에는 근의 값이 적혀 있지 않습니다. 적혀 있는 것은 근이 몇 개이고, 어떤 차례로 놓이고, 자리마다 부호가 무엇인지입니다.

(4)는 $f_p$의 근을 구하지 않고 부호표를 얻는 방법입니다. $f_p$ 대신 도함수 $f_p'$의 근을 알면 이웃한 두 근 사이에서 $f_p$는 증가하거나 감소합니다. 그래서 두 끝에서의 $f_p$의 부호만 알면 그 사이의 모양이 정해집니다. 끝점 $z$는 어떤 $g_i$의 근이므로 $\lambda_i f_p(z) = r_i(z)$이고, $f_p$의 부호는 차수가 더 낮은 $r_i$의 부호로 읽습니다. 양쪽의 먼 곳에서는 최고차항이 부호를 정합니다.

이렇게 하면 $f_p$가 그보다 차수가 낮은 다항식들로 바뀝니다. (5)는 다항식의 개수는 늘어나더라도 가장 높은 차수를 갖는 것의 개수는 하나 줄어든다는 것을 말합니다. 그래서 이 일을 되풀이하면 상수만 남습니다.

## 증명

:::idea
근이 없는 자리에서 부호가 일정하다는 것이 (1)이고, (2)와 (3)은 거기서 바로 나온다. (4)는 $g_i$들의 근 사이의 열린 자리에서 $f_p$의 값이 두 끝의 값 사이에 있다는 것을 써서, 자리마다 $f_p$의 부호를 정하고 새로 생긴 근을 끼워 넣는다.
:::

:::hint
$E$에서 어느 $f_i$의 근도 아닌 점 $y_j$를 빼면, $J_{j-1}$, $y_j$, $J_j$가 한 열린 자리로 합쳐집니다. 세 곳의 부호는 어떤 관계일까요?
:::

:::hint
$f_p'$의 근이 없는 열린 자리의 두 끝이 $z < z'$이면, 그 사이의 $y$에서 $f_p(y)$는 $f_p(z)$와 $f_p(z')$ 사이에 있고 어느 쪽과도 같지 않습니다.
:::

:::proof
**쓰는 사실.** "순서체의 (n)"은 [[ordered-field|순서체]]의 (n), "실폐체의 (n)"은 [[real-closed-field|실폐체]]의 (n)이다. $0$이 아닌 다항식의 근은 유한 개이고([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)), $R$은 무한집합이며(순서체의 (2)의 (ii)), 유한집합의 유한 개의 합집합은 유한집합이다. 유한집합을 크기순으로 늘어놓은 열은 순서체의 (4)의 (ii)가 준다.

**1의 증명.** 순서체의 (4)의 (i)에 의해 $y_j$와 $y_{j+1}$ 사이, $y_1$보다 작은 쪽, $y_N$보다 큰 쪽에 모두 원소가 있고, $N = 0$이면 $J_0 = R$이다. 열린 자리는 모두 사이에 닫혀 있고 $0$이 아닌 $f_i$의 근을 갖지 않으므로 실폐체의 (3)의 (iii)에 의해 그 위에서 $\operatorname{sgn} f_i$는 하나이다. $f_i = 0$이면 $\operatorname{sgn} f_i(y)$는 언제나 $0$이다. $f_i \ne 0$이면 $J_0$에 $f_i$의 근이 없으므로 $(\sigma_0)_i \ne 0$이다.

**2의 증명.** 모든 $y \in R$는 $E$의 원소이거나 열린 자리 하나에 속하므로 $\operatorname{sgn}(f_1, \dots, f_s)(y)$는 부호표의 항이다. 거꾸로 부호표의 항은 정의와 (1)에 의해 어떤 $y$에서의 값이다. 길이는 정의에서 나온다.

**3의 증명.** $j$를 $1 \le j \le N$라 하자. (1)에 의해 $(\sigma_0)_i \ne 0$인 것은 $f_i \ne 0$인 것과 같으므로, "$(\sigma_0)_i \ne 0$이고 $(\sigma_{2j-1})_i = 0$인 $i$가 있다"는 $y_j$가 $0$이 아닌 어떤 $f_i$의 근이라는 뜻이다. 따라서 $\operatorname{red}$가 남기는 $j$는 정확히 $y_j$가 $0$이 아닌 $f_i$들의 근 전체의 집합 $E_0$에 속하는 $j$이다. 이 $j$를 $l_1 < \cdots < l_K$라 하고 $l_0 = 0$으로 두면 $\operatorname{red}(\sigma)$는
$$
\sigma_0, \sigma_{2l_1 - 1}, \sigma_{2l_1}, \dots, \sigma_{2l_K - 1}, \sigma_{2l_K}
$$
이다. $E_0$을 크기순으로 늘어놓은 열은 $y_{l_1}, \dots, y_{l_K}$이므로 점 자리의 항은 $\operatorname{ST}_R(f_1, \dots, f_s)$의 것과 같다. $E_0$에 대한 $k$번째 열린 자리($0 \le k \le K$)는 $J_{l_k}$를 부분집합으로 가지므로, (1)을 $E_0$에 쓰면 그 자리의 부호는 $\sigma_{2l_k}$이다. 따라서 두 열은 같다.

둘째 문장: $E$를 $0$이 아닌 $f_1, \dots, f_s$의 근 전체의 집합이라 하면, $E$는 $0$이 아닌 $f_{i_1}, \dots, f_{i_t}$의 근을 모두 원소로 갖는다. $\operatorname{ST}_R(f_1, \dots, f_s)$의 항마다 $i_1, \dots, i_t$번째 성분을 고른 열은 $E$에 대한 $f_{i_1}, \dots, f_{i_t}$의 부호 열이므로 첫째 문장을 쓴다.

**4의 증명.** $\sigma = \operatorname{ST}_R(g_1, \dots, g_s, r_1, \dots, r_s)$라 하고, 이것이 $E = \{y_1, \dots, y_N\}$에 대한 부호 열이라 하자. 다음 다섯 단계로 규칙이 옳음을 보인다.

*1단계: 남는 점.* 3의 증명의 첫 부분과 같이, (i)의 $j_1 < \cdots < j_M$은 $y_j$가 $0$이 아닌 어떤 $g_i$($i \le s$)의 근인 $j$ 전체이다. $z_m = y_{j_m}$으로 두면 $z_1 < \cdots < z_M$은 $0$이 아닌 $g_1, \dots, g_s$의 근 전체의 집합 $E_1$을 크기순으로 늘어놓은 열이다. $E_1$에 대한 열린 자리를 $J_0, \dots, J_M$이라 하면, $J_m$에서 $g_1, \dots, g_s$의 부호는 $\sigma_{2j_m}$의 앞의 $s$개 성분이다. $z_m$에서 $g_1, \dots, g_s$의 부호는 $\sigma_{2j_m - 1}$의 앞의 $s$개 성분이다.

*2단계: 남는 점에서 $f_p$의 부호.* $1 \le m \le M$이고 $i$가 (i)에서 $j_m$에 대하여 잡은 번호라 하자. $g_i \ne 0$이고 $g_i(z_m) = 0$이므로 $\deg g_i \ge 1$이다. 가정의 등식에 $z_m$을 대입하면 $\lambda_i f_p(z_m) = r_i(z_m)$이고, $\lambda_i > 0$이므로 순서체의 (6)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{sgn} f_p(z_m) &= \operatorname{sgn} r_i(z_m) \\
&= (\sigma_{2j_m - 1})_{s+i} = a_m
\end{aligned}
$$
이다.

*3단계: 열린 자리의 양 끝.* $R$의 표수는 $0$이고(순서체의 (2)의 (ii)) $d \ge 1$이므로 $f_p' \ne 0$이다. $f_p'$의 $d - 1$차 계수가 $f_p$의 최고차계수에 $d \cdot 1 \ne 0$을 곱한 것이기 때문이다. 그래서 $f_p' = g_p$의 근은 모두 $E_1$에 속하고, $J_m$에는 $f_p'$의 근이 없다.

$y \in J_m$이라 하자. $w < y < w'$이고
$$
\begin{aligned}
&\operatorname{sgn} f_p(w) = a_m, \\
&\operatorname{sgn} f_p(w') = a_{m+1}
\end{aligned}
$$
이며 $w < x < w'$인 $x$가 모두 $J_m$에 속하는 $w, w' \in R$를 잡는다. $m \ge 1$이면 $w = z_m$으로 둔다. $m = 0$이면 실폐체의 (3)의 (i)의 $B$에 대하여 $-B$와 $y$보다 모두 작은 $w$를 잡으면 $\operatorname{sgn} f_p(w) = (-1)^d \varepsilon = a_0$이다. $m \le M - 1$이면 $w' = z_{m+1}$로 두고, $m = M$이면 $B$와 $y$보다 모두 큰 $w'$을 잡아 $\operatorname{sgn} f_p(w') = \varepsilon = a_{M+1}$이 되게 한다. 어느 경우든 $w$와 $w'$ 사이의 원소는 $J_m$에 속한다.

*4단계: 열린 자리에서 $f_p$의 부호.* $J_m$에서 $f_p'$의 부호는 하나이다. 실폐체의 (6)의 (i)을 $w < y$와 $y < w'$에 쓰면
$$
\begin{aligned}
&f_p(w) < f_p(y) < f_p(w') \\
&\text{또는 } f_p(w) > f_p(y) > f_p(w')
\end{aligned}
$$
이다. 특히 $f_p(w) \ne f_p(w')$이므로 $a_m$과 $a_{m+1}$은 함께 $0$이 아니다.

$a_m a_{m+1} \ne -1$이면 $a_m$과 $a_{m+1}$은 $0$이 아닌 같은 부호이거나 정확히 하나가 $0$이다. $f_p(y)$는 $f_p(w)$와 $f_p(w')$의 사이에 있고 어느 것과도 같지 않으므로, 두 값이 모두 $0$ 이상이면 $f_p(y) > 0$, 모두 $0$ 이하이면 $f_p(y) < 0$이다. 곧 $\operatorname{sgn} f_p(y)$는 둘 가운데 $0$이 아닌 부호이고, (iii)의 $x$이다. 이때 $J_m$에 $f_p$의 근은 없다.

$a_m a_{m+1} = -1$이면 실폐체의 (1)에 의해 $w$와 $w'$ 사이에, 따라서 $J_m$에 $f_p$의 근이 있고, 실폐체의 (6)의 (ii)에 의해 하나뿐이다. 이것을 $x_m$이라 하자. $y \in J_m$이고 $y < x_m$이면, $f_p(y)$는 이 $y$에 대한 $f_p(w)$와 $f_p(x_m) = 0$의 사이에 있고 $0$이 아니므로 $\operatorname{sgn} f_p(y) = a_m$이다. $y > x_m$이면 같은 까닭으로 $\operatorname{sgn} f_p(y) = a_{m+1}$이다.

*5단계: 이어 붙이기.* $E_2$를 $E_1$에 $a_m a_{m+1} = -1$인 $m$의 $x_m$들을 더한 유한집합이라 하자. $f_1, \dots, f_s$ 가운데 $0$이 아닌 것의 근은 모두 $E_2$에 속한다. $i \ne p$이면 $f_i = g_i$이므로 $E_1$에 속하고, $f_p$의 근은 $E_1$에 속하거나 4단계에 의해 어떤 $x_m$이다. $E_2$에 대한 $f_1, \dots, f_s$의 부호 열을 적어 보자. $i \ne p$인 성분은 $g_i$의 부호이고, $J_m$ 전체에서 $\sigma_{2j_m}$의 것과 같으며 $z_m$에서 $\sigma_{2j_m - 1}$의 것과 같다. $p$번째 성분은 2단계와 4단계에서 정했다. 그래서 $J_m$에 속하는 부분이 주는 항들은 $A_m$이고 $z_m$이 주는 항은 $\sigma_{2j_m - 1}[a_m]$이다. 곧 이 부호 열은 (iv)에서 이은 열이다. (3)에 의해 그것을 $\operatorname{red}$로 줄인 것이 $\operatorname{ST}_R(f_1, \dots, f_s)$이다.

규칙 (i)–(iv)는 부호 열 $\sigma$와 $s$, $p$, $d$, $\varepsilon$만으로 적혀 있고, $a_m = a_{m+1} = 0$인 열에서도 (iii)의 $x = 0$으로 뜻을 가지므로, $\Phi$는 $R$과 무관한 함수이다.

**5의 증명.** $c_i^{2k_i} > 0$이고(순서체의 (6)의 (ii)) 매개변수가 있는 나머지의 (1)이 $c_i^{2k_i} f_p = u_i g_i + r_i$와 차수의 조건을 준다. $\deg g_i \ge 1$이 아닌 $i$에서는 (4)의 가정대로 $r_i = 0$으로 둔다.

$d$가 가장 큰 차수라 하자. $i \ne p$이면 $g_i = f_i$이다. $g_p = f_p'$은 차수가 $d - 1$이다. $0$이 아닌 $r_i$의 차수는 $e_i$보다 작고 $e_i \le d$이므로 $d$보다 작다. 따라서 차수가 $d$인 번호는 $f_1, \dots, f_s$에서 $p$를 뺀 것이다.

**6의 증명.** $0$이 아닌 $f_i$는 근을 갖지 않으므로 $N = 0$이고, $J_0 = R$에서 값은 $b_i$이다.
:::

## 예시와 반례

:::example[근을 구하지 않고 얻는 부호표]
$f = Y^3 - 3Y + 1$, $s = p = 1$이라 합시다. $d = 3$, $\varepsilon = 1$이고 $g = f' = 3Y^2 - 3$입니다. $f = \tfrac{1}{3}Y \cdot g + (-2Y + 1)$이므로 $\lambda = 1$, $r = -2Y + 1$로 둘 수 있습니다.

$g$의 근은 $-1$과 $1$이고 $r$의 근은 $\tfrac{1}{2}$입니다. $\operatorname{ST}_R(g, r)$은 다음 일곱 항입니다.
$$
\begin{aligned}
&(1, 1),\ (0, 1),\ (-1, 1),\ (-1, 0), \\
&(-1, -1),\ (0, -1),\ (1, -1)
\end{aligned}
$$
규칙 (i)에서 남는 점은 $g$의 근인 $-1$과 $1$, 곧 $j_1 = 1$, $j_2 = 3$입니다. 그곳에서 $r$의 부호를 읽으면 $a_1 = 1$, $a_2 = -1$이고, $a_0 = (-1)^3 = -1$, $a_3 = 1$입니다. $a_0 a_1$, $a_1 a_2$, $a_2 a_3$이 모두 $-1$이므로 세 열린 자리마다 근이 하나씩 생깁니다. 이은 열은
$$
\begin{aligned}
&-1, 0, 1, \quad 1, \quad 1, 0, -1, \\
&-1, \quad -1, 0, 1
\end{aligned}
$$
이고, $f$가 $0$이 아닌 두 점 $-1$과 $1$을 줄이면
$$
-1,\ 0,\ 1,\ 0,\ -1,\ 0,\ 1
$$
이 $\operatorname{ST}_R(f)$입니다. $f$는 어느 실폐체에서나 근을 정확히 세 개 갖습니다. $\mathbb{R}$에서 $f(-2) = -1$, $f(0) = 1$, $f(1) = -1$, $f(2) = 3$이어서 이 표와 맞습니다.
:::

:::example[영다항식과 같은 다항식이 있는 부호표]
$f_1 = Y^2$, $f_2 = 0$, $f_3 = Y^2$, $f_4 = -1$이라 합시다. $0$이 아닌 것의 근은 $0$ 하나이므로 부호표는 세 항
$$
\begin{aligned}
&(1, 0, 1, -1),\ (0, 0, 0, -1), \\
&(1, 0, 1, -1)
\end{aligned}
$$
입니다. $f_2$는 모든 $y$에서 $0$이지만 그 $y$들은 근의 목록에 넣지 않습니다. 성분 $f_2$와 $f_4$만 고르면 $(0, -1)$이 세 번 나오고, $\operatorname{red}$로 줄이면 $(0, -1)$ 하나가 남습니다. 이것이 $\operatorname{ST}_R(0, -1)$입니다.
:::

:::counterexample[유리수체에서 같은 방법으로 적은 표]
$\mathbb{Q}$에서 $f = Y^2 - 2$의 근은 없습니다([[sqrt2-is-irrational|√2는 무리수이다]]). 그래서 열린 자리는 $\mathbb{Q}$ 전체 하나입니다. 그런데 $f(0) < 0$이고 $f(2) > 0$이므로 이 자리의 부호가 하나로 정해지지 않습니다. (1)은 실폐체의 사잇값 성질을 씁니다.
:::

## 확인 질문

:::check[부호표를 보고 두 다항식에 공통근이 있는지 알 수 있나요?]
알 수 있습니다. (2)에 의해 $f_1(y) = f_2(y) = 0$인 $y$가 있는 것은 정확히 $(0, 0)$이 $\operatorname{ST}_R(f_1, f_2)$의 항일 때입니다. 부등식이 섞여 있어도 같습니다. 예를 들어 $f_1(y) = 0$이고 $f_2(y) > 0$인 $y$가 있는 것은 정확히 $(0, 1)$이 항일 때입니다.
:::

:::check[(4)의 규칙에서 r₁, …, r_s 의 근은 왜 (i)에서 버리나요?]
$r_i$는 $g_i$의 근에서 $f_p$의 부호를 읽으려고 넣은 것이고, $f_1, \dots, f_s$에는 들어 있지 않습니다. $r_i$의 근이면서 어느 $g_i$의 근도 아닌 점에서는 $r_i$의 부호가 $f_p$의 부호와 상관이 없습니다. 위의 예에서 $r$의 근 $\tfrac{1}{2}$에서 $f(\tfrac{1}{2}) = -\tfrac{3}{8}$은 $0$이 아닙니다.
:::
