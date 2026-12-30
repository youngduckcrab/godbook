---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[법 n의 정수 위의 행렬환]
$m$이 자연수이고 $n \ge 2$인 정수라 하자.

1. $n$이 서로 다른 소수 $p_1, \dots, p_h$의 곱이면
   $$
   M_{m \times m}(\mathbb{Z}_n) \cong \prod_{i=1}^{h} M_{m \times m}(\mathbb{Z}_{p_i})
   $$
   이고 이 환은 반단순환임을 보여라. 양쪽 아이디얼은 몇 개인가?
2. $p^2 \mid n$인 소수 $p$가 있으면 $M_{m \times m}(\mathbb{Z}_n)$은 반단순환이 아님을 보여라.
3. $M_{2 \times 2}(\mathbb{Z}_6)$의 가역원은 몇 개인가?
4. 성분이 $0$ 이상 $5$ 이하인 정수 행렬 가운데, 법 $2$로 $\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$과 합동이고 법 $3$으로 $\begin{pmatrix} 2 & 0 \\ 1 & 1 \end{pmatrix}$과 합동인 것을 구하라.
:::

:::solution
**1.** $i \ne j$이면 $p_i$와 $p_j$는 서로소이므로 $p_i\mathbb{Z} + p_j\mathbb{Z} = \mathbb{Z}$이다. [[ideals-and-center-of-a-semisimple-ring|반단순환의 아이디얼과 중심]]의 (3)의 (i)을 $\mathbb{Z}$와 $p_1\mathbb{Z}, \dots, p_h\mathbb{Z}$에 쓰면 $\mathbb{Z} \to \prod_{i=1}^{h} \mathbb{Z}_{p_i}$는 전사이고, 그 핵은 모든 $p_i$로 나누어떨어지는 정수 전체, 곧 $n\mathbb{Z}$이다. 따라서 $\mathbb{Z}_n \cong \prod_{i=1}^{h} \mathbb{Z}_{p_i}$이고, [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (6)의 (ii)에 의해 문제의 동형이 성립한다.

[[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_{p_i}$는 체이므로 [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (1)에 의해 이 환은 반단순환이다. [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (3)에 의해 인자 $h$개는 단순환이므로, 반단순환의 아이디얼과 중심 항목의 (1)에 의해 양쪽 아이디얼은 $2^h$개이다.

**2.** $n = p^2l$이라 하고 $c = [pl] \in \mathbb{Z}_n$으로 두자. $0 < pl < n$이므로 $c \ne 0$이고, $(pl)^2 = nl$이므로 $c^2 = 0$이다. $R = M_{m \times m}(\mathbb{Z}_n)$의 왼쪽 아이디얼 $L = R(cI_m)$은 $\{O\}$이 아니다. $cI_m$은 $R$의 모든 원소와 교환되므로 $L$의 두 원소의 곱은
$$
(xcI_m)(ycI_m) = xyc^2I_m = O
$$
이다. $R$이 반단순환이면 [[semisimple-ring|반단순환]]의 (1)에 의해 $L = Re$인 멱등원 $e$가 있다. $e \in L$이므로 $e = e^2 = O$이고 $L = \{O\}$이 되어 모순이다.

**3.** 1에 의해 가역원은 $M_{2 \times 2}(\mathbb{Z}_2)$의 가역원과 $M_{2 \times 2}(\mathbb{Z}_3)$의 가역원의 순서쌍에 대응한다. 원소가 $q$개인 체 위의 $2 \times 2$ 행렬이 가역인 것은 정확히 두 열이 일차독립일 때이다. 첫째 열은 $0$이 아닌 열 $q^2 - 1$개 가운데 하나이고, 둘째 열은 첫째 열의 스칼라배 $q$개를 뺀 $q^2 - q$개 가운데 하나이다. 따라서 가역원의 개수는 $q = 2$에서 $3 \cdot 2 = 6$이고 $q = 3$에서 $8 \cdot 6 = 48$이다. 답은 $6 \cdot 48 = 288$개이다.

**4.** 법 $2$로 $a$, 법 $3$으로 $b$와 합동인 정수로 $3a - 2b$가 있다. 성분마다 계산하면 $-4$, $3$, $1$, $1$이고, 법 $6$으로 $0$ 이상 $5$ 이하인 것으로 바꾸면
$$
\begin{pmatrix} 2 & 3 \\ 1 & 1 \end{pmatrix}
$$
이다. 법 $2$와 법 $3$에서 합동인 두 정수는 법 $6$에서 합동이므로 답은 이것 하나이다.
:::

:::exercise[10차원 반단순 대수의 종류]
$k$가 대수적으로 닫힌 체이고 $A$가 $\dim_k A = 10$인 반단순 $k$-대수라 하자.

1. $k$-대수의 동형을 빼면 $A$는 네 가지뿐임을 보여라.
2. $\dim_k Z(A)$를 알면 $A$가 네 가지 가운데 어느 것인지 정해짐을 보이고, 각각의 양쪽 아이디얼의 개수를 구하라.
3. $\operatorname{Ann}_A(M) = \{0\}$인 유한차원 왼쪽 $A$-가군 $M$의 차원 가운데 가장 작은 값을 네 경우에 각각 구하라.
4. $M_{5 \times 5}(k)$의 부분대수 가운데 $10$차원인 반단순 대수를 동형을 빼고 모두 구하라.
:::

:::solution
**1.** [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (3)의 (iii)에 의해 $A \cong \prod_{i=1}^{t} M_{d_i \times d_i}(k)$이고 $\sum_{i=1}^{t} d_i^2 = 10$이다. $d_1 \ge d_2 \ge \cdots \ge d_t \ge 1$이라 하자. $d_1^2 \le 10$이므로 $d_1 \le 3$이다.

- $d_1 = 3$이면 나머지의 제곱의 합이 $1$이므로 $(3, 1)$이다.
- $d_1 = 2$이면 $4$의 개수는 $1$이나 $2$이고, $(2, 1, 1, 1, 1, 1, 1)$과 $(2, 2, 1, 1)$이다.
- $d_1 = 1$이면 $1$이 열 개이다.

따라서 $A$는 다음 넷 가운데 하나와 동형이다.
$$
\begin{aligned}
&M_{3 \times 3}(k) \times k, \\
&M_{2 \times 2}(k)^2 \times k^2, \\
&M_{2 \times 2}(k) \times k^6, \\
&k^{10}
\end{aligned}
$$
여기서 $B^s$는 $B$를 $s$개 곱한 직곱이다.

**2.** [[ideals-and-center-of-a-semisimple-ring|반단순환의 아이디얼과 중심]]의 (4)의 (i)에 의해 $\dim_k Z(A) = t$이고, 네 경우에 차례로 $2$, $4$, $7$, $10$이다. 모두 다르므로 중심의 차원이 종류를 정한다. 그 항목의 (1)에 의해 양쪽 아이디얼은 $2^t$개, 곧 $4$, $16$, $128$, $1024$개이다.

**3.** $V_1, \dots, V_t$를 $\dim_k V_i = d_i$인 단순 왼쪽 $A$-가군의 종류라 하자. $M$이 유한차원이면 유한생성이므로 [[semisimple-ring|반단순환]]의 (2)의 (iii)에 의해 $M \cong \bigoplus_{i=1}^{t} V_i^{m_i}$이다. $i$번째 인자의 $1$에 해당하는 $c_i \in A$는 $V_i$에는 항등사상으로, $j \ne i$인 $V_j$에는 $0$으로 작용한다. $m_i = 0$이면 $c_iM = \{0\}$이므로 $\operatorname{Ann}_A(M) \ne \{0\}$이다. 따라서 $\operatorname{Ann}_A(M) = \{0\}$이면 모든 $m_i \ge 1$이고
$$
\dim_k M \ge \sum_{i=1}^{t} d_i
$$
이다. $M = V_1 \oplus \cdots \oplus V_t$이면 등호가 성립하고, 이 $M$에 $0$으로 작용하는 원소는 모든 인자의 성분이 $O$이므로 $\operatorname{Ann}_A(M) = \{0\}$이다. 가장 작은 값은 차례로 $4$, $6$, $8$, $10$이다.

**4.** $A$가 $M_{5 \times 5}(k)$의 부분대수이면 열의 공간 $k^5$은 $\operatorname{Ann}_A(k^5) = \{0\}$인 $5$차원 왼쪽 $A$-가군이다. 3에 의해 $A \cong M_{3 \times 3}(k) \times k$뿐이다. 실제로 $x \in M_{3 \times 3}(k)$와 $c \in k$를 대각선에 $x$, $c$, $c$로 늘어놓은 $5 \times 5$ 행렬 전체는 이것과 동형인 부분대수이다.
:::

:::exercise[반단순환에서 왼쪽과 오른쪽의 소멸]
$R$이 단위원을 갖는 환이라 하자. $R$의 부분집합 $X$에 대하여, 모든 $x \in X$에서 $xy = 0$인 $y \in R$ 전체의 집합을 $r(X)$, 모든 $x \in X$에서 $yx = 0$인 $y \in R$ 전체의 집합을 $l(X)$라 하자. $r(X)$는 오른쪽 아이디얼이고 $l(X)$는 왼쪽 아이디얼이다.

1. $e \in R$이 멱등원이면 $r(Re) = (1 - e)R$이고 $l((1 - e)R) = Re$임을 보여라.
2. $R$이 반단순환이면, $L$을 $r(L)$로 보내는 함수는 $R$의 왼쪽 아이디얼 전체의 집합에서 오른쪽 아이디얼 전체의 집합으로의 전단사이고 포함 관계를 뒤집음을 보여라.
3. $R = \mathbb{Z}$에서는 $l(r(L)) \ne L$인 아이디얼 $L$이 있음을 보여라.
:::

:::solution
**1.** $e \in Re$이므로 $y \in r(Re)$이면 $ey = 0$이고 $y = (1 - e)y \in (1 - e)R$이다. 거꾸로 $xe(1 - e)z = 0$이므로 $(1 - e)R \subseteq r(Re)$이다. $1 - e \in (1 - e)R$이므로 $y \in l((1 - e)R)$이면 $y(1 - e) = 0$이고 $y = ye \in Re$이다. 거꾸로 $xe(1 - e)z = 0$이므로 $Re \subseteq l((1 - e)R)$이다.

**2.** $L$이 왼쪽 아이디얼이면 [[semisimple-ring|반단순환]]의 (1)에 의해 $L = Re$인 멱등원 $e$가 있고, 1에 의해 $l(r(L)) = L$이다.

$K$가 오른쪽 아이디얼이라 하자. [[uniqueness-in-artin-wedderburn|아르틴–웨더번 분해의 유일성]]의 (3)에 의해 $R^{\mathrm{op}}$도 반단순환이고 $K$는 $R^{\mathrm{op}}$의 왼쪽 아이디얼이다. 방금 보인 것을 $R^{\mathrm{op}}$에 쓴다. $R^{\mathrm{op}}$에서 정한 $r$과 $l$은 각각 $R$의 $l$과 $r$이므로 $r(l(K)) = K$이다.

따라서 $L$을 $r(L)$로 보내는 함수와 $K$를 $l(K)$로 보내는 함수는 서로 역함수이고, 앞의 것은 전단사이다. $L \subseteq L'$이면 $L'$의 모든 원소를 소멸시키는 원소는 $L$의 모든 원소도 소멸시키므로 $r(L') \subseteq r(L)$이다. 같은 까닭으로 $r(L') \subseteq r(L)$이면 $L = l(r(L)) \subseteq l(r(L')) = L'$이다.

**3.** $L = 2\mathbb{Z}$이면 $2y = 0$인 정수는 $0$뿐이므로 $r(L) = \{0\}$이고 $l(r(L)) = \mathbb{Z} \ne L$이다.
:::

:::exercise[멱등원과 가역원의 곱]
$R$이 반단순환이고 $x \in R$이라 하자.

1. $xux = x$인 가역원 $u \in R$이 있음을 보여라.
2. $x = ev$인 멱등원 $e$와 가역원 $v$가 있음을 보여라.
3. $\mathbb{Z}$에서는 1이 성립하지 않는 원소가 있음을 보여라.
4. $k$가 체일 때 $\mathbb{N}$에서 $k$로 가는 함수 전체의 환 $F$(덧셈과 곱셈은 값마다 한다)의 모든 원소는 1의 성질을 갖지만, $F$는 반단순환이 아님을 보여라.
:::

:::solution
**1.** $y$를 $yx$로 보내는 $R$-준동형을 $\varphi : R \to R$이라 하고 $K = \operatorname{Ker} \varphi$라 하자. $\operatorname{Ran} \varphi = Rx$이다. [[semisimple-ring|반단순환]]의 (4)에 의해 여가군이 있으므로, $R$은 $K$, $C$의 내부 직합이고 $Rx$, $D$의 내부 직합이라 하자. $\varphi$를 $C$로 제한하면 핵이 $K \cap C = \{0\}$이고 상이 $\varphi(K + C) = Rx$이므로 동형사상 $\varphi_1 : C \to Rx$를 얻는다. 단순가군 $S$마다
$$
\begin{aligned}
[K : S] &= [R : S] - [C : S] \\
&= [R : S] - [Rx : S] \\
&= [D : S]
\end{aligned}
$$
이므로 반단순환 항목의 (2)의 (iii)에 의해 동형사상 $\eta : D \to K$가 있다. $Rx$에서는 $\varphi_1^{-1}$이고 $D$에서는 $\eta$인 $R$-준동형 $\psi : R \to R$은 $Rx$, $D$의 내부 직합을 $C$, $K$의 내부 직합으로 옮기는 동형사상이다.

[[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (2)에 의해 $\psi$는 $u = \psi(1)$을 오른쪽에 곱하는 함수이고, $\psi$가 $\operatorname{End}_R(R)$의 가역원이므로 $u$는 $R$의 가역원이다. $x = \varphi(1) \in Rx$이므로 $\psi(x) \in C$이고 $\varphi(\psi(x)) = x$이다. $\varphi(\psi(x)) = xux$이므로 $xux = x$이다.

**2.** 1의 $u$로 $e = xu$, $v = u^{-1}$로 두면 $e^2 = (xux)u = xu = e$이고 $ev = x$이다.

**3.** $x = 2$이면 $2u \cdot 2 = 2$인 정수 $u$가 없다. $4u = 2$가 되기 때문이다.

**4.** $x \in F$에 대하여 $x(n) \ne 0$이면 $u(n) = x(n)^{-1}$, $x(n) = 0$이면 $u(n) = 1$로 두자. 값이 모두 $0$이 아니므로 $u$는 가역원이고 모든 $n$에서 $x(n)u(n)x(n) = x(n)$이다.

자연수 $m$에 대하여 $L_m$을 $n > m$인 모든 $n$에서 $x(n) = 0$인 $x \in F$ 전체라 하자. $L_m$은 왼쪽 아이디얼이고 $L_m \subseteq L_{m+1}$이며, $m + 1$에서만 값이 $1$이고 나머지 값이 $0$인 함수는 $L_{m+1}$에 속하고 $L_m$에 속하지 않는다. $F$가 반단순환이면 반단순환 항목의 (1)에 의해 왼쪽 $F$-가군 $F$는 유한 길이이다. 그 길이를 $N$이라 하면 $L_1, \dots, L_{N+2}$는 한 항씩 커지는 부분가군의 열이고, [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (3)의 (ii)에 의해 $N + 1 \le N$이 되어 모순이다.
:::

:::exercise[행렬환과 직곱에서 되찾는 반단순환]
$R$과 $R'$이 반단순환이라 하자.

1. $M_{2 \times 2}(R) \cong M_{2 \times 2}(R')$이면 $R \cong R'$임을 보여라.
2. $R \times R \cong R' \times R'$이면 $R \cong R'$임을 보여라.
3. $M_{2 \times 2}(R) \cong M_{3 \times 3}(R')$이지만 $R$과 $R'$이 동형이 아닌 예를 들어라.
:::

:::solution
[[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (1)에 의해
$$
\begin{aligned}
R &\cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i), \\
R' &\cong \prod_{j=1}^{s} M_{m_j \times m_j}(D'_j)
\end{aligned}
$$
라 하자. $D_i$, $D'_j$는 나눗셈환이다.

**1.** [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (6)에 의해
$$
\begin{aligned}
M_{2 \times 2}(R) &\cong \prod_{i=1}^{r} M_{2n_i \times 2n_i}(D_i), \\
M_{2 \times 2}(R') &\cong \prod_{j=1}^{s} M_{2m_j \times 2m_j}(D'_j)
\end{aligned}
$$
이다. [[uniqueness-in-artin-wedderburn|아르틴–웨더번 분해의 유일성]]의 (2)에 의해 $r = s$이고, 모든 $i$에서 $2n_i = 2m_{\sigma(i)}$, $D_i \cong D'_{\sigma(i)}$인 전단사 $\sigma$가 있다. $n_i = m_{\sigma(i)}$이므로 $i$번째 인자와 $\sigma(i)$번째 인자는 동형이고, 직곱의 인자의 순서를 바꾸는 것은 동형사상이므로 $R \cong R'$이다.

**2.** 자연수 $n$과 나눗셈환 $D$에 대하여 $n_i = n$이고 $D_i \cong D$인 $i$의 개수를 $\nu(n, D)$, $m_j = n$이고 $D'_j \cong D$인 $j$의 개수를 $\nu'(n, D)$라 하자. $R \times R$은 $R$의 인자를 두 번씩 늘어놓은 직곱과 동형이므로, 그 분해에서 같은 개수는 $2\nu(n, D)$이다. $R' \times R'$에서는 $2\nu'(n, D)$이다. 유일성 항목의 (2)에 의해 둘은 같으므로 모든 $n$과 $D$에서 $\nu(n, D) = \nu'(n, D)$이다. 따라서 서로 동형인 인자끼리 짝지을 수 있고 $R \cong R'$이다.

**3.** $k$가 체이고 $R = M_{3 \times 3}(k)$, $R' = M_{2 \times 2}(k)$라 하면 두 행렬환은 모두 $M_{6 \times 6}(k)$와 동형이다. [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (6)에 의해 $R$과 $R'$은 동형이 아니다.
:::

:::exercise[단순 대수의 가장 작은 가군]
$k$가 체이고 $A$가 $k$ 위의 유한차원 단순 대수이며, $M \ne \{0\}$이 유한차원 왼쪽 $A$-가군이라 하자. $m = \dim_k M$으로 둔다.

1. $\dim_k A \le m^2$임을 보여라.
2. $\dim_k A = m^2$이면 $k$-대수로서 $A \cong M_{m \times m}(k)$임을 보여라.
3. $M_{2 \times 2}(\mathbf{H})$를 $\mathbb{R}$ 위의 대수로 보자. $M_{2 \times 2}(\mathbf{H})$와 동형인 부분대수를 갖는 $M_{n \times n}(\mathbb{R})$ 가운데 $n$이 가장 작은 것을 구하라.
:::

:::solution
**1.** $S$가 단순 왼쪽 $A$-가군이고 $L = \operatorname{End}_A(S)$라 하자. [[simple-ring|단순환]]의 (3)의 (ii)에 의해 $\dim_k S$는 $m$을 나누므로 $\dim_k S \le m$이다. 그 항목의 (3)의 (iii)에 의해
$$
\begin{aligned}
\dim_k A &\le \dim_k A \cdot \dim_k L \\
&= (\dim_k S)^2 \le m^2
\end{aligned}
$$
이다.

**2.** $\dim_k A = m^2$이면 1의 두 부등식이 모두 등식이다. 따라서 $\dim_k L = 1$이고 $\dim_k S = m$이다. $L$은 $S$의 항등사상의 스칼라배 전체이므로 $\operatorname{End}_L(S) = L(S, S)$이고, 단순환 항목의 (3)의 (iii)에 의해 $k$-대수로서 $A \cong L(S, S) \cong M_{m \times m}(k)$이다.

**3.** $A = M_{2 \times 2}(\mathbf{H})$라 하자. $\dim_{\mathbb{R}} \mathbf{H} = 4$이므로 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1), (3), (5)에 의해 $A$는 $16$차원 단순 대수이고 단순 왼쪽 $A$-가군 $S = \mathbf{H}^2$은 $8$차원이다.

$A$와 동형인 $M_{n \times n}(\mathbb{R})$의 부분대수가 있으면 $\mathbb{R}^n$은 $n$차원 왼쪽 $A$-가군이고, 단순환 항목의 (3)의 (ii)에 의해 $8 \mid n$이다. $n \ge 1$이므로 $n \ge 8$이다. 거꾸로 $a \in A$를 $s$를 $as$로 보내는 사상으로 보내는 $\mathbb{R}$-대수 준동형 $A \to L(S, S) \cong M_{8 \times 8}(\mathbb{R})$은 단순환 항목의 (4)에 의해 단사이다. 따라서 답은 $n = 8$이다. $16 = 4^2$이지만 2의 $m = 4$인 가군은 없다.
:::

:::exercise[부분대수와 중심화를 함께 보기]
$k$가 대수적으로 닫힌 체이고 $V \ne \{0\}$이 $k$ 위의 유한차원 벡터공간이라 하자. $A$가 $L(V, V)$의 부분대수이고 반단순환이며 $B = C_{L(V, V)}(A)$라 하자. 단순 왼쪽 $A$-가군의 종류는 $r$개라 하자.

1. $V$의 부분공간 가운데 $A$의 모든 원소와 $B$의 모든 원소로 보존되는 것은 정확히 $2^r$개임을 보여라.
2. $V = k^7$이고, $x \in M_{2 \times 2}(k)$와 $c \in k$를 대각선에 $x$, $x$, $c$, $c$, $c$로 늘어놓은 행렬 전체를 $A$라 하자. $B$와 동형인 행렬환의 직곱과 $\dim_k B$를 구하라.
3. $\dim_k V = 4$이고 $\dim_k A = \dim_k B$이면 $A \cong B$임을 보이고, 가능한 $\dim_k A$를 모두 구하라.
:::

:::solution
**1.** [[double-centralizer-theorem-for-semisimple-subalgebras|반단순 부분대수의 이중 중심화 정리]]의 (1)에 의해 모든 단순 왼쪽 $A$-가군이 $V$에 나온다. $A$로 보존되는 부분공간은 $V$의 부분 $A$-가군이고, $B = \operatorname{End}_A(V)$이다. [[isotypic-components|등형 성분과 자기준동형환]]의 (4)에 의해 $\operatorname{End}_A(V)$로 보존되는 부분가군은 $2^r$개이다.

**2.** $A \cong M_{2 \times 2}(k) \times k$는 반단순환이고, 단순 왼쪽 $A$-가군은 $x$가 작용하는 $S_1 = k^2$과 $c$가 작용하는 $S_2 = k$이다. $V \cong S_1^2 \oplus S_2^3$이므로 $m_1 = 2$, $m_2 = 3$이다. 이중 중심화 정리의 (1)에 의해
$$
B \cong M_{2 \times 2}(k) \times M_{3 \times 3}(k)
$$
이고 $\dim_k B = 4 + 9 = 13$이다.

**3.** $n_i = [A : S_i]$, $m_i = [V : S_i]$라 하자. $k$가 대수적으로 닫혀 있으므로 $D_i = k$이고, 이중 중심화 정리의 (1)과 (3)에 의해
$$
\begin{aligned}
A &\cong \prod_{i=1}^{r} M_{n_i \times n_i}(k), \\
B &\cong \prod_{i=1}^{r} M_{m_i \times m_i}(k), \\
4 &= \sum_{i=1}^{r} n_im_i
\end{aligned}
$$
이고 $n_i, m_i \ge 1$이다. $\dim_k A = \dim_k B$는 $\sum_{i=1}^{r} (n_i^2 - m_i^2) = 0$이라는 것이다. 곱 $n_im_i$에 따라 $n_i^2 - m_i^2$이 될 수 있는 값은 다음과 같다.

- $n_im_i = 1$이면 $0$이다.
- $n_im_i = 2$이면 $3$이나 $-3$이다.
- $n_im_i = 3$이면 $8$이나 $-8$이다.
- $n_im_i = 4$이면 $(2, 2)$에서 $0$이고, $(4, 1)$과 $(1, 4)$에서 $15$와 $-15$이다.

곱의 합이 $4$이고 이 값의 합이 $0$인 경우를 찾는다. 곱이 $4$ 하나이면 $(2, 2)$이다. $3$과 $1$이면 합이 $0$이 아니다. $2$와 $2$이면 $(1, 2)$와 $(2, 1)$이 하나씩이다. $2$, $1$, $1$이면 합이 $0$이 아니다. $1$이 넷이면 모두 $(1, 1)$이다. 따라서 $(n_i, m_i)$의 목록은 순서를 빼면
$$
\begin{aligned}
&(2, 2); \\
&(1, 2), (2, 1); \\
&(1, 1), (1, 1), (1, 1), (1, 1)
\end{aligned}
$$
이다. 세 경우 모두 $n_1, \dots, n_r$과 $m_1, \dots, m_r$은 순서만 다르므로 $A \cong B$이고, $\dim_k A$는 차례로 $4$, $5$, $4$이다.

세 경우는 실제로 있다. $M_{4 \times 4}(k)$에서 대각선에 $x$, $x$를 늘어놓은 행렬 전체, 대각선에 $c$, $c$, $x$를 늘어놓은 행렬 전체, 대각행렬 전체이다($x \in M_{2 \times 2}(k)$, $c \in k$). 따라서 가능한 $\dim_k A$는 $4$와 $5$이다.
:::
